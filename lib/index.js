/**
 * dsh-usage-stats — host 半边
 *
 * 模型用量统计：扫描全部 session 日志的 assistant/message usage 字段，
 * 按 provider/model 与时间范围聚合，经 /usage-stats/* 路由供浏览器半边渲染。
 *
 * 路由：
 *   GET /usage-stats/summary?range=day|7d|30d|all
 *   GET /usage-stats/model?provider=..&model=..&range=..
 *
 * 说明：DSH 的 usage 只记录 inputTokens/outputTokens/cacheReadTokens（读缓存
 * 命中）；不存在写缓存字段，前端已标注。
 */
import { scanAll, defaultSessionsRoot } from './scan.js';
import { summarize, modelSeries } from './aggregate.js';

export const name = 'usage-stats';
export const inject = ['webServer'];

const RANGES = new Set(['day', '7d', '30d', 'all']);
/** 请求间的最小重扫间隔：短时间多次刷新只扫一次（增量缓存本身也很快） */
const RESCAN_MIN_MS = 5000;

export function apply(ctx) {
  const cache = new Map();
  let lastScan = 0;
  let lastRecords = [];
  let scanning = null;

  async function records() {
    const now = Date.now();
    if (now - lastScan < RESCAN_MIN_MS) return lastRecords;
    if (scanning) return scanning;
    scanning = (async () => {
      try {
        lastRecords = await scanAll(defaultSessionsRoot(), cache);
        lastScan = Date.now();
        return lastRecords;
      } finally {
        scanning = null;
      }
    })();
    return scanning;
  }

  const json = (res, status, body) => {
    res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(body));
  };

  const handler = async (req, res) => {
    let url;
    try { url = new URL(req.url ?? '/', 'http://local'); } catch { return json(res, 400, { ok: false, error: 'bad-url' }); }
    const path = url.pathname;
    try {
      if (path === '/usage-stats/summary') {
        const range = url.searchParams.get('range') ?? 'day';
        if (!RANGES.has(range)) return json(res, 400, { ok: false, error: 'bad-range' });
        const data = summarize(await records(), range);
        return json(res, 200, { ok: true, data });
      }
      if (path === '/usage-stats/model') {
        const range = url.searchParams.get('range') ?? 'day';
        const provider = url.searchParams.get('provider');
        const model = url.searchParams.get('model');
        if (!RANGES.has(range)) return json(res, 400, { ok: false, error: 'bad-range' });
        if (!provider || !model) return json(res, 400, { ok: false, error: 'missing-provider-or-model' });
        const data = modelSeries(await records(), provider, model, range);
        return json(res, 200, { ok: true, data });
      }
      return json(res, 404, { ok: false, error: 'not-found' });
    } catch (error) {
      return json(res, 500, { ok: false, error: String(error?.message ?? error) });
    }
  };

  ctx.effect(
    () => ctx.webServer.register({ kind: 'prefix', path: '/usage-stats', handler }),
    'dsh-usage-stats: /usage-stats routes',
  );
}
