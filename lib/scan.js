/**
 * dsh-usage-stats — session 日志扫描层
 *
 * 扫描 ~/.dsh/sessions/<workspace>/<sessionId>/session.jsonl[.zstd]，
 * 提取 assistant/message 事件的 usage + source，产出扁平记录：
 *   { time, provider, model, inputTokens, outputTokens, cacheReadTokens }
 *
 * 增量缓存：按文件 (path → { mtimeMs, size, records }) 缓存，未变化的文件不重扫。
 * zstd 解压：spawn 系统 zstd -dc（DSH 部署环境自带 zstd）。
 */
import { readdir, stat, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { spawn } from 'node:child_process';

/** 默认 session 根目录。
 *  尊重 $DSH_HOME（优先级与官方 dsh-home-paths 一致）：设置且非空白则用
 *  `${DSH_HOME}/sessions`，否则回退 ~/.dsh/sessions。 */
export function defaultSessionsRoot() {
  const envHome = process.env.DSH_HOME;
  if (envHome !== undefined && envHome.trim().length > 0) {
    return join(envHome, 'sessions');
  }
  return join(homedir(), '.dsh', 'sessions');
}

/** spawn zstd -dc 解压一个文件为字符串（流式收集） */
function unzstd(path) {
  return new Promise((resolve, reject) => {
    const child = spawn('zstd', ['-dc', path], { stdio: ['ignore', 'pipe', 'pipe'] });
    const chunks = [];
    let stderr = '';
    child.stdout.on('data', (c) => chunks.push(c));
    child.stderr.on('data', (c) => { stderr += c; });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve(Buffer.concat(chunks).toString('utf8'));
      else reject(new Error(`zstd -dc exited ${code}: ${stderr.slice(0, 200)}`));
    });
  });
}

/** 读取一个 session 日志文件的文本内容（.zstd 解压 / 明文直读） */
async function readLog(path) {
  if (path.endsWith('.zstd')) return unzstd(path);
  return readFile(path, 'utf8');
}

/**
 * 从一个 session 日志文本中提取 usage 记录。
 * 只认 assistant/message 事件；usage 或 source 缺失的行跳过。
 */
export function parseUsageRecords(text) {
  const records = [];
  for (const line of text.split('\n')) {
    if (line.length === 0) continue;
    // 便宜的预过滤：绝大多数行没有 usage
    if (!line.includes('"assistant/message"') || !line.includes('"usage"')) continue;
    let event;
    try { event = JSON.parse(line); } catch { continue; }
    if (event?.type !== 'assistant/message') continue;
    const usage = event.data?.usage;
    const source = event.data?.message?.source;
    if (!usage || typeof usage !== 'object') continue;
    const provider = typeof source?.provider === 'string' ? source.provider : 'unknown';
    const model = typeof source?.model === 'string' ? source.model : 'unknown';
    const time = typeof event.time === 'number' ? event.time : 0;
    records.push({
      time,
      provider,
      model,
      inputTokens: Number(usage.inputTokens) || 0,
      outputTokens: Number(usage.outputTokens) || 0,
      cacheReadTokens: Number(usage.cacheReadTokens) || 0,
    });
  }
  return records;
}

/**
 * 枚举 sessions 根目录下的所有 session 日志文件路径。
 * 结构：root/<workspaceDir>/<sessionDir>/session.jsonl[.zstd]
 */
export async function listLogFiles(root) {
  const out = [];
  let workspaces = [];
  try { workspaces = await readdir(root, { withFileTypes: true }); } catch { return out; }
  for (const ws of workspaces) {
    if (!ws.isDirectory()) continue;
    const wsDir = join(root, ws.name);
    let sessions = [];
    try { sessions = await readdir(wsDir, { withFileTypes: true }); } catch { continue; }
    for (const s of sessions) {
      if (!s.isDirectory()) continue;
      const dir = join(wsDir, s.name);
      for (const candidate of ['session.jsonl.zstd', 'session.jsonl']) {
        const p = join(dir, candidate);
        try {
          const st = await stat(p);
          if (st.isFile()) { out.push({ path: p, mtimeMs: st.mtimeMs, size: st.size }); break; }
        } catch { /* 不存在则试下一个 */ }
      }
    }
  }
  return out;
}

/**
 * 带增量缓存的全量扫描：返回全部 usage 记录（扁平数组）。
 * cache: Map<path, { mtimeMs, size, records }> —— 由调用方持有（跨请求复用）。
 */
export async function scanAll(root, cache) {
  const files = await listLogFiles(root);
  const alive = new Set();
  const all = [];
  for (const f of files) {
    alive.add(f.path);
    const hit = cache.get(f.path);
    if (hit && hit.mtimeMs === f.mtimeMs && hit.size === f.size) {
      all.push(...hit.records);
      continue;
    }
    let records = [];
    try {
      const text = await readLog(f.path);
      records = parseUsageRecords(text);
    } catch { records = []; }
    cache.set(f.path, { mtimeMs: f.mtimeMs, size: f.size, records });
    all.push(...records);
  }
  // 清理已删除文件的缓存
  for (const key of cache.keys()) if (!alive.has(key)) cache.delete(key);
  return all;
}
