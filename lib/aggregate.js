/**
 * dsh-usage-stats — 聚合层
 *
 * 输入：扁平 usage 记录 { time, provider, model, inputTokens, outputTokens, cacheReadTokens }
 * 输出：
 *   summary(range)      → 总览：整体合计 + 按 provider/model 分组合计 + 按天分桶
 *   modelSeries(range)  → 单模型：按天的 input/output/cache 三序列
 *
 * 时间范围（本地时区）：
 *   day  = 今天 00:00 起
 *   7d   = 6 天前 00:00 起（含今天共 7 天）
 *   30d  = 29 天前 00:00 起（含今天共 30 天）
 *   all  = 全部
 */

/** 本地时区某时间戳所在天的 00:00（ms） */
export function dayStart(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** 时间范围起点（ms）；all 返回 0 */
export function rangeStart(range, now = Date.now()) {
  const today = dayStart(now);
  switch (range) {
    case 'day': return today;
    case '7d': return today - 6 * 86400000;
    case '30d': return today - 29 * 86400000;
    case 'all': return 0;
    default: return today;
  }
}

/** 'YYYY-MM-DD'（本地时区）——分桶键与前端展示 */
export function dayKey(ts) {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

function zero() {
  return { inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, requests: 0 };
}

function add(acc, r) {
  acc.inputTokens += r.inputTokens;
  acc.outputTokens += r.outputTokens;
  acc.cacheReadTokens += r.cacheReadTokens;
  acc.requests += 1;
}

/**
 * 总览聚合。
 * @returns {{
 *   range, from, to,
 *   total: {inputTokens,outputTokens,cacheReadTokens,requests},
 *   models: Array<{provider,model,inputTokens,outputTokens,cacheReadTokens,requests}>,
 *   days: Array<{day, inputTokens,outputTokens,cacheReadTokens,requests}>
 * }}
 */
export function summarize(records, range, now = Date.now()) {
  const from = rangeStart(range, now);
  const total = zero();
  const byModel = new Map();
  const byDay = new Map();
  for (const r of records) {
    if (r.time < from) continue;
    add(total, r);
    const mk = `${r.provider}/${r.model}`;
    if (!byModel.has(mk)) byModel.set(mk, { provider: r.provider, model: r.model, ...zero() });
    add(byModel.get(mk), r);
    const dk = dayKey(r.time);
    if (!byDay.has(dk)) byDay.set(dk, { day: dk, ...zero() });
    add(byDay.get(dk), r);
  }
  const models = [...byModel.values()].sort(
    (a, b) => (b.inputTokens + b.outputTokens) - (a.inputTokens + a.outputTokens));
  const days = [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day));
  return { range, from, to: now, total, models, days };
}

/**
 * 单模型按天序列。
 * @returns {{ provider, model, range, days: Array<{day,inputTokens,outputTokens,cacheReadTokens,requests}> }}
 */
export function modelSeries(records, provider, model, range, now = Date.now()) {
  const from = rangeStart(range, now);
  const byDay = new Map();
  const total = zero();
  for (const r of records) {
    if (r.time < from) continue;
    if (r.provider !== provider || r.model !== model) continue;
    add(total, r);
    const dk = dayKey(r.time);
    if (!byDay.has(dk)) byDay.set(dk, { day: dk, ...zero() });
    add(byDay.get(dk), r);
  }
  const days = [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day));
  return { provider, model, range, total, days };
}
