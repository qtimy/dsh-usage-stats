window.__ModuleLoader__.load({
	id: "dsh-usage-stats",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		const react = require("react");
		const reactDomClient = require("react-dom/client");
		const h = react.createElement;

		//#region 样式
		const css = [
			".dshUsage_entry{width:calc(100% - 16px);margin:2px 8px;display:flex;align-items:center;gap:8px;padding:7px 10px;border:0;border-radius:8px;background:0 0;color:var(--dsw-alias-label-secondary,#b8bcc8);font:inherit;font-size:13px;cursor:pointer;text-align:left}",
			".dshUsage_entry:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.06));color:var(--dsw-alias-label-primary,#fff)}",
			".dshUsage_entryIcon{display:inline-flex;flex:none}",
			".dshUsage_overlay{position:fixed;inset:0;z-index:1200;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45)}",
			".dshUsage_panel{display:flex;flex-direction:column;width:min(1080px,94vw);height:min(760px,92vh);overflow:hidden;border:1px solid var(--dsw-alias-border-l2,#33363f);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#17181c);color:var(--dsw-alias-label-primary,#e8eaf0);box-shadow:0 24px 64px rgba(0,0,0,.5)}",
			".dshUsage_head{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid var(--dsw-alias-border-l2,#33363f)}",
			".dshUsage_title{font-size:15px;font-weight:600;margin-right:auto;display:flex;align-items:center;gap:8px}",
			".dshUsage_tabs{display:flex;gap:4px;background:var(--dsw-alias-bg-layer-3,#22242b);border-radius:8px;padding:3px}",
			".dshUsage_tab{border:0;background:0 0;color:var(--dsw-alias-label-secondary,#b8bcc8);font:inherit;font-size:12px;padding:4px 12px;border-radius:6px;cursor:pointer}",
			".dshUsage_tabActive{background:var(--dsw-alias-interactive-bg-hover-accent,rgba(88,132,255,.18));color:var(--dsw-alias-state-business-primary,#6f9dff)}",
			".dshUsage_close{border:0;background:0 0;color:var(--dsw-alias-label-tertiary,#8a8f9c);font-size:18px;cursor:pointer;padding:2px 8px;border-radius:6px}",
			".dshUsage_close:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.06));color:var(--dsw-alias-label-primary,#fff)}",
			".dshUsage_body{flex:1;overflow:auto;padding:16px 18px;display:flex;flex-direction:column;gap:16px}",
			".dshUsage_cards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}",
			".dshUsage_card{border:1px solid var(--dsw-alias-border-l2,#33363f);border-radius:10px;padding:12px 14px;background:var(--dsw-alias-bg-layer-2,#1d1f25)}",
			".dshUsage_cardLabel{font-size:12px;color:var(--dsw-alias-label-tertiary,#8a8f9c);display:flex;align-items:center;gap:6px}",
			".dshUsage_cardValue{font-size:22px;font-weight:600;margin-top:4px;font-variant-numeric:tabular-nums}",
			".dshUsage_dot{width:8px;height:8px;border-radius:50%;display:inline-block;flex:none}",
			".dshUsage_charts{display:grid;grid-template-columns:2fr 1fr;gap:12px}",
			".dshUsage_chartBox{border:1px solid var(--dsw-alias-border-l2,#33363f);border-radius:10px;padding:12px 14px;background:var(--dsw-alias-bg-layer-2,#1d1f25);min-width:0}",
			".dshUsage_chartTitle{font-size:12px;color:var(--dsw-alias-label-tertiary,#8a8f9c);margin-bottom:8px}",
			".dshUsage_legend{display:flex;flex-wrap:wrap;gap:10px;font-size:11px;color:var(--dsw-alias-label-secondary,#b8bcc8);margin-top:8px}",
			".dshUsage_legendItem{display:flex;align-items:center;gap:5px;min-width:0}",
			".dshUsage_table{width:100%;border-collapse:collapse;font-size:12.5px}",
			".dshUsage_table th{text-align:right;font-weight:500;color:var(--dsw-alias-label-tertiary,#8a8f9c);padding:6px 10px;border-bottom:1px solid var(--dsw-alias-border-l2,#33363f);white-space:nowrap}",
			".dshUsage_table th:first-child{text-align:left}",
			".dshUsage_table td{text-align:right;padding:7px 10px;border-bottom:1px solid var(--dsw-alias-border-l1,#2a2c33);font-variant-numeric:tabular-nums;white-space:nowrap}",
			".dshUsage_table td:first-child{text-align:left;max-width:320px;overflow:hidden;text-overflow:ellipsis}",
			".dshUsage_rowBtn{cursor:pointer}",
			".dshUsage_rowBtn:hover td{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.05))}",
			".dshUsage_share{display:inline-block;height:6px;border-radius:3px;background:var(--dsw-alias-state-business-primary,#6f9dff);vertical-align:middle;margin-right:8px}",
			".dshUsage_back{border:0;background:0 0;color:var(--dsw-alias-state-business-primary,#6f9dff);font:inherit;font-size:13px;cursor:pointer;padding:0;display:inline-flex;align-items:center;gap:4px}",
			".dshUsage_back:hover{text-decoration:underline}",
			".dshUsage_note{font-size:11px;color:var(--dsw-alias-label-dimmed,#6b7080)}",
			".dshUsage_center{display:flex;align-items:center;justify-content:center;flex:1;color:var(--dsw-alias-label-tertiary,#8a8f9c);font-size:13px}",
			".dshUsage_modelName{font-weight:600;font-size:14px}",
		].join("");
		const cssTag = "dsh-usage-stats/styles";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(cssTag) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-usage-stats";
			tag.dataset.pluginCss = cssTag;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		//#endregion

		//#region 常量与工具
		const COLORS = { input: "#5b8def", output: "#3fbf83", cache: "#b08cf0" };
		const RANGES = [["day", "今日"], ["7d", "7日"], ["30d", "30日"], ["all", "总和"]];

		function fmt(n) {
			if (!Number.isFinite(n)) return "0";
			if (Math.abs(n) >= 1e9) return (n / 1e9).toFixed(2) + "B";
			if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(2) + "M";
			if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(1) + "k";
			return String(n);
		}
		function fmtFull(n) { return Number(n ?? 0).toLocaleString("en-US"); }

		function dayKeyLocal(ts) {
			const d = new Date(ts);
			return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
		}
		/** 为 7d/30d 补齐零值天，使横轴连续；day/all 用原始天 */
		function fillDays(days, range) {
			if (range !== "7d" && range !== "30d") return days;
			const n = range === "7d" ? 7 : 30;
			const today = new Date(); today.setHours(0, 0, 0, 0);
			const map = new Map(days.map((d) => [d.day, d]));
			const out = [];
			for (let i = n - 1; i >= 0; i--) {
				const key = dayKeyLocal(today.getTime() - i * 86400000);
				out.push(map.get(key) ?? { day: key, inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, requests: 0 });
			}
			return out;
		}

		async function apiGet(path) {
			const res = await fetch(path);
			const body = await res.json();
			if (!body.ok) throw new Error(body.error ?? "request failed");
			return body.data;
		}
		//#endregion

		//#region SVG 图表（纯手绘，零依赖）
		/** 按天堆叠柱状图：input(下)+output(上) 一根柱，cacheRead 细柱在旁 */
		function DailyBars({ days }) {
			const W = 640, H = 220, PT = 8, PB = 26, PL = 44, PR = 8;
			const iw = W - PL - PR, ih = H - PT - PB;
			const max = Math.max(1, ...days.map((d) => Math.max(d.inputTokens + d.outputTokens, d.cacheReadTokens)));
			const y = (v) => PT + ih - (v / max) * ih;
			const n = Math.max(1, days.length);
			const slot = iw / n;
			const bw = Math.max(2, Math.min(26, slot * 0.34));
			const gap = Math.max(1, bw * 0.18);
			const bars = [];
			days.forEach((d, i) => {
				const cx = PL + slot * i + slot / 2;
				const x1 = cx - bw - gap / 2, x2 = cx + gap / 2;
				const hIn = ih * (d.inputTokens / max), hOut = ih * (d.outputTokens / max), hCache = ih * (d.cacheReadTokens / max);
				const title = d.day + "\ninput " + fmtFull(d.inputTokens) + "\noutput " + fmtFull(d.outputTokens) + "\ncacheRead " + fmtFull(d.cacheReadTokens) + "\nrequests " + fmtFull(d.requests);
				bars.push(h("g", { key: d.day },
					h("title", null, title),
					h("rect", { x: x1, y: PT + ih - hIn, width: bw, height: Math.max(hIn, d.inputTokens > 0 ? 1 : 0), fill: COLORS.input, rx: 1 }),
					h("rect", { x: x1, y: PT + ih - hIn - hOut, width: bw, height: Math.max(hOut, d.outputTokens > 0 ? 1 : 0), fill: COLORS.output, rx: 1 }),
					h("rect", { x: x2, y: PT + ih - hCache, width: bw, height: Math.max(hCache, d.cacheReadTokens > 0 ? 1 : 0), fill: COLORS.cache, opacity: 0.8, rx: 1 }),
				));
			});
			const labels = [];
			if (days.length > 0) {
				const step = Math.ceil(days.length / 8);
				days.forEach((d, i) => {
					if (i % step !== 0 && i !== days.length - 1) return;
					labels.push(h("text", { key: "l" + d.day, x: PL + slot * i + slot / 2, y: H - 8, fontSize: 9.5, fill: "#8a8f9c", textAnchor: "middle" }, d.day.slice(5)));
				});
			}
			return h("svg", { viewBox: "0 0 " + W + " " + H, style: { width: "100%", height: "auto", display: "block" } },
				h("line", { x1: PL, y1: PT + ih, x2: W - PR, y2: PT + ih, stroke: "#33363f" }),
				h("text", { x: PL - 6, y: y(max) + 8, fontSize: 9.5, fill: "#8a8f9c", textAnchor: "end" }, fmt(max)),
				h("text", { x: PL - 6, y: PT + ih, fontSize: 9.5, fill: "#8a8f9c", textAnchor: "end" }, "0"),
				bars, labels,
			);
		}

		/** 模型占比环（按 input+output 占比） */
		function ModelDonut({ models }) {
			const palette = ["#5b8def", "#3fbf83", "#b08cf0", "#f0a35b", "#ef6f8b", "#4fc3d9", "#c9d05a", "#9aa2b1"];
			const total = models.reduce((s, m) => s + m.inputTokens + m.outputTokens, 0);
			const size = 160, r = 58, cx = size / 2, cy = size / 2, C = 2 * Math.PI * r;
			let offset = 0;
			const segs = [];
			const top = models.slice(0, 8);
			top.forEach((m, i) => {
				const share = total > 0 ? (m.inputTokens + m.outputTokens) / total : 0;
				const len = share * C;
				segs.push(h("circle", {
					key: m.provider + "/" + m.model,
					cx, cy, r, fill: "none",
					stroke: palette[i % palette.length], strokeWidth: 20,
					strokeDasharray: len + " " + (C - len),
					strokeDashoffset: -offset,
					transform: "rotate(-90 " + cx + " " + cy + ")",
				}, h("title", null, m.provider + "/" + m.model + " " + (share * 100).toFixed(1) + "%")));
				offset += len;
			});
			return h("div", null,
				h("svg", { viewBox: "0 0 " + size + " " + size, style: { width: 160, height: 160, display: "block", margin: "0 auto" } },
					segs,
					h("text", { x: cx, y: cy - 4, fontSize: 15, fill: "#e8eaf0", textAnchor: "middle", fontWeight: 600 }, fmt(total)),
					h("text", { x: cx, y: cy + 14, fontSize: 9.5, fill: "#8a8f9c", textAnchor: "middle" }, "in+out tokens"),
				),
				h("div", { className: "dshUsage_legend" }, top.map((m, i) =>
					h("span", { key: m.provider + "/" + m.model, className: "dshUsage_legendItem" },
						h("span", { className: "dshUsage_dot", style: { background: palette[i % palette.length] } }),
						h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 150 } }, m.model)))),
			);
		}

		/** 单模型三折线（input/output/cacheRead 按天） */
		function ModelLines({ days }) {
			const W = 640, H = 240, PT = 10, PB = 26, PL = 44, PR = 8;
			const iw = W - PL - PR, ih = H - PT - PB;
			const max = Math.max(1, ...days.map((d) => Math.max(d.inputTokens, d.outputTokens, d.cacheReadTokens)));
			const n = Math.max(1, days.length);
			const x = (i) => n === 1 ? PL + iw / 2 : PL + (i / (n - 1)) * iw;
			const y = (v) => PT + ih - (v / max) * ih;
			const line = (key, color) => {
				const pts = days.map((d, i) => x(i) + "," + y(d[key])).join(" ");
				return h("g", { key },
					h("polyline", { points: pts, fill: "none", stroke: color, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }),
					days.map((d, i) => h("circle", { key: d.day, cx: x(i), cy: y(d[key]), r: 2.5, fill: color },
						h("title", null, d.day + " " + key + " " + fmtFull(d[key])))),
				);
			};
			const labels = [];
			if (days.length > 0) {
				const step = Math.ceil(days.length / 8);
				days.forEach((d, i) => {
					if (i % step !== 0 && i !== days.length - 1) return;
					labels.push(h("text", { key: "l" + d.day, x: x(i), y: H - 8, fontSize: 9.5, fill: "#8a8f9c", textAnchor: "middle" }, d.day.slice(5)));
				});
			}
			return h("svg", { viewBox: "0 0 " + W + " " + H, style: { width: "100%", height: "auto", display: "block" } },
				h("line", { x1: PL, y1: PT + ih, x2: W - PR, y2: PT + ih, stroke: "#33363f" }),
				h("text", { x: PL - 6, y: y(max) + 8, fontSize: 9.5, fill: "#8a8f9c", textAnchor: "end" }, fmt(max)),
				h("text", { x: PL - 6, y: PT + ih, fontSize: 9.5, fill: "#8a8f9c", textAnchor: "end" }, "0"),
				line("inputTokens", COLORS.input),
				line("outputTokens", COLORS.output),
				line("cacheReadTokens", COLORS.cache),
				labels,
			);
		}
		//#endregion

		//#region 面板组件
		function SummaryCards({ total }) {
			const items = [
				["输入 tokens", total.inputTokens, COLORS.input],
				["输出 tokens", total.outputTokens, COLORS.output],
				["缓存读取 tokens", total.cacheReadTokens, COLORS.cache],
				["请求数", total.requests, "#8a8f9c"],
			];
			return h("div", { className: "dshUsage_cards" }, items.map(([label, value, color]) =>
				h("div", { key: label, className: "dshUsage_card" },
					h("div", { className: "dshUsage_cardLabel" }, h("span", { className: "dshUsage_dot", style: { background: color } }), label),
					h("div", { className: "dshUsage_cardValue", title: fmtFull(value) }, fmt(value)))));
		}

		function Legend() {
			return h("div", { className: "dshUsage_legend" },
				h("span", { className: "dshUsage_legendItem" }, h("span", { className: "dshUsage_dot", style: { background: COLORS.input } }), "输入"),
				h("span", { className: "dshUsage_legendItem" }, h("span", { className: "dshUsage_dot", style: { background: COLORS.output } }), "输出（堆叠于输入之上）"),
				h("span", { className: "dshUsage_legendItem" }, h("span", { className: "dshUsage_dot", style: { background: COLORS.cache } }), "缓存读取（右侧细柱）"),
			);
		}

		function Overview({ data, range, onPick }) {
			const days = fillDays(data.days, range);
			const maxShare = Math.max(1, ...data.models.map((m) => m.inputTokens + m.outputTokens));
			return h(react.Fragment, null,
				h(SummaryCards, { total: data.total }),
				h("div", { className: "dshUsage_charts" },
					h("div", { className: "dshUsage_chartBox" },
						h("div", { className: "dshUsage_chartTitle" }, "按天用量"),
						h(DailyBars, { days }), h(Legend)),
					h("div", { className: "dshUsage_chartBox" },
						h("div", { className: "dshUsage_chartTitle" }, "模型占比（输入+输出）"),
						h(ModelDonut, { models: data.models }))),
				h("div", { className: "dshUsage_chartBox" },
					h("div", { className: "dshUsage_chartTitle" }, "按模型明细（点击行查看单模型图表）"),
					h("table", { className: "dshUsage_table" },
						h("thead", null, h("tr", null,
							h("th", null, "provider/model"), h("th", null, "输入"), h("th", null, "输出"), h("th", null, "缓存读取"), h("th", null, "请求"))),
						h("tbody", null, data.models.map((m) => h("tr", {
							key: m.provider + "/" + m.model, className: "dshUsage_rowBtn",
							onClick: () => onPick(m),
						},
							h("td", null,
								h("span", { className: "dshUsage_share", style: { width: Math.max(3, 64 * (m.inputTokens + m.outputTokens) / maxShare) } }),
								m.provider + "/" + m.model),
							h("td", { title: fmtFull(m.inputTokens) }, fmt(m.inputTokens)),
							h("td", { title: fmtFull(m.outputTokens) }, fmt(m.outputTokens)),
							h("td", { title: fmtFull(m.cacheReadTokens) }, fmt(m.cacheReadTokens)),
							h("td", null, fmtFull(m.requests)))))),
					data.models.length === 0 ? h("div", { className: "dshUsage_center", style: { padding: 24 } }, "该时间范围内没有用量记录") : null),
			);
		}

		function ModelView({ data, range, onBack }) {
			const days = fillDays(data.days, range);
			return h(react.Fragment, null,
				h("div", null,
					h("button", { className: "dshUsage_back", onClick: onBack }, "← 返回总览"),
					h("div", { className: "dshUsage_modelName", style: { marginTop: 6 } }, data.provider + "/" + data.model)),
				h(SummaryCards, { total: data.total }),
				h("div", { className: "dshUsage_chartBox" },
					h("div", { className: "dshUsage_chartTitle" }, "按天走势"),
					h(ModelLines, { days }),
					h("div", { className: "dshUsage_legend" },
						h("span", { className: "dshUsage_legendItem" }, h("span", { className: "dshUsage_dot", style: { background: COLORS.input } }), "输入"),
						h("span", { className: "dshUsage_legendItem" }, h("span", { className: "dshUsage_dot", style: { background: COLORS.output } }), "输出"),
						h("span", { className: "dshUsage_legendItem" }, h("span", { className: "dshUsage_dot", style: { background: COLORS.cache } }), "缓存读取"))),
				h("div", { className: "dshUsage_chartBox" },
					h("div", { className: "dshUsage_chartTitle" }, "按天明细"),
					h("table", { className: "dshUsage_table" },
						h("thead", null, h("tr", null,
							h("th", null, "日期"), h("th", null, "输入"), h("th", null, "输出"), h("th", null, "缓存读取"), h("th", null, "请求"))),
						h("tbody", null, data.days.slice().reverse().map((d) => h("tr", { key: d.day },
							h("td", null, d.day),
							h("td", { title: fmtFull(d.inputTokens) }, fmt(d.inputTokens)),
							h("td", { title: fmtFull(d.outputTokens) }, fmt(d.outputTokens)),
							h("td", { title: fmtFull(d.cacheReadTokens) }, fmt(d.cacheReadTokens)),
							h("td", null, fmtFull(d.requests))))))),
			);
		}

		function Panel({ onClose }) {
			const [range, setRange] = react.useState("day");
			const [view, setView] = react.useState({ kind: "overview" });
			const [state, setState] = react.useState({ status: "loading" });
			react.useEffect(() => {
				let stale = false;
				setState({ status: "loading" });
				const load = view.kind === "overview"
					? apiGet("/usage-stats/summary?range=" + range)
					: apiGet("/usage-stats/model?provider=" + encodeURIComponent(view.provider) + "&model=" + encodeURIComponent(view.model) + "&range=" + range);
				load.then((data) => { if (!stale) setState({ status: "ready", data }); })
					.catch((error) => { if (!stale) setState({ status: "error", error: String(error?.message ?? error) }); });
				return () => { stale = true; };
			}, [range, view]);
			react.useEffect(() => {
				const onKey = (e) => { if (e.key === "Escape") onClose(); };
				document.addEventListener("keydown", onKey);
				return () => document.removeEventListener("keydown", onKey);
			}, [onClose]);
			return h("div", { className: "dshUsage_overlay", onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); } },
				h("div", { className: "dshUsage_panel" },
					h("div", { className: "dshUsage_head" },
						h("span", { className: "dshUsage_title" }, "📊 模型用量统计"),
						h("div", { className: "dshUsage_tabs" }, RANGES.map(([key, label]) =>
							h("button", { key, className: "dshUsage_tab" + (range === key ? " dshUsage_tabActive" : ""), onClick: () => setRange(key) }, label))),
						h("button", { className: "dshUsage_close", onClick: onClose, "aria-label": "关闭" }, "×")),
					h("div", { className: "dshUsage_body" },
						state.status === "loading" ? h("div", { className: "dshUsage_center" }, "统计中…")
							: state.status === "error" ? h("div", { className: "dshUsage_center" }, "加载失败：" + state.error)
								: view.kind === "overview"
									? h(Overview, { data: state.data, range, onPick: (m) => setView({ kind: "model", provider: m.provider, model: m.model }) })
									: h(ModelView, { data: state.data, range, onBack: () => setView({ kind: "overview" }) }),
						h("div", { className: "dshUsage_note" }, "缓存为读取命中量（cacheReadTokens）；DSH 会话日志不记录缓存写入量。统计来源：本机全部会话日志（含子代理会话）。")),
				));
		}
		//#endregion

		//#region 侧边栏入口 + overlay 挂载
		const ICON = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M2 14h12M3.5 14V8.5M7 14V4.5M10.5 14V6.5M14 14V2.5"/></svg>';

		function sidebarRoot() {
			const column = document.querySelector('[data-pane="sidebar"], [class*="sidebarCol"]');
			if (column === null) return void 0;
			return column.querySelector('[class*="logoRow"]')?.parentElement ?? column.firstElementChild;
		}
		function newSessionButton(root) {
			const nested = root.querySelector('button[class*="newSession"]');
			if (nested !== null) return nested;
			for (const child of root.children) if (child.tagName === "BUTTON") return child;
		}
		function createEntry(onToggle) {
			const entry = document.createElement("button");
			entry.type = "button";
			entry.dataset.dshUsageStatsEntry = "";
			entry.className = "dshUsage_entry";
			entry.setAttribute("aria-label", "用量统计");
			entry.innerHTML = '<span class="dshUsage_entryIcon">' + ICON + '</span><span>用量统计</span>';
			entry.addEventListener("click", onToggle);
			return entry;
		}
		function placeEntry(root, entry) {
			const button = newSessionButton(root);
			if (button === void 0) return false;
			if (entry.parentElement !== root) {
				const row = button.closest('[class*="logoRow"]');
				const base = row !== null && row.parentElement === root ? row : button;
				const family = Array.from(root.children).filter((el) => el instanceof HTMLElement && el.matches("[data-dsh-taskboard-entry], [data-dsh-ssh-entry], [data-dsh-usage-stats-entry]"));
				const anchor = family.length > 0 ? family[family.length - 1].nextElementSibling : base.nextElementSibling;
				root.insertBefore(entry, anchor);
			}
			return true;
		}
		function mountSidebarEntry(onToggle) {
			const entry = createEntry(onToggle);
			let root;
			let placed = false;
			const tryPlace = () => {
				if (placed && document.body.contains(entry)) return;
				placed = false;
				root = sidebarRoot();
				if (root === void 0) return;
				placed = placeEntry(root, entry);
			};
			const observer = new MutationObserver(tryPlace);
			observer.observe(document.body, { childList: true, subtree: true });
			tryPlace();
			return () => { observer.disconnect(); entry.remove(); };
		}
		function mountOverlayController() {
			let container;
			let reactRoot;
			const close = () => {
				reactRoot?.unmount(); reactRoot = void 0;
				container?.remove(); container = void 0;
			};
			const open = () => {
				if (container !== void 0) return close();
				container = document.createElement("div");
				document.body.appendChild(container);
				reactRoot = reactDomClient.createRoot(container);
				reactRoot.render(h(Panel, { onClose: close }));
			};
			return { toggle: open, dispose: close };
		}
		//#endregion

		const inject = [];
		function apply(ctx) {
			const overlay = mountOverlayController();
			ctx.effect(() => mountSidebarEntry(overlay.toggle), "usage-stats: sidebar entry");
			ctx.effect(() => overlay.dispose, "usage-stats: overlay");
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
