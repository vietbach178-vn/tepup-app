/* ============================================================================
   Tepup-app · Demo Multi-Agent — Logic
   ----------------------------------------------------------------------------
   FAKE: runAnalysis() trả về SAMPLE dựng sẵn. Để cắm agent THẬT:
   thay thân hàm runAnalysis(text) bằng lời gọi backend trả về cùng cấu trúc.
   ============================================================================ */

/* ---------- tiện ích ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* Cấu trúc 4 tầng: ĐỀ TÀI → LUẬN ĐỀ (theses) → LUẬN ĐIỂM (points) → LUẬN CỨ (claims).
   Một bài có thể có NHIỀU luận đề. Sample cũ chỉ có 1 luận đề (thesis+points) sẽ được
   chuẩn hoá về dạng theses=[{...}] để engine xử lý đồng nhất. */
const CLAIM_MAP = {};   // id luận cứ -> { claim, point, thesis }
const POINT_MAP = {};   // id luận điểm -> { point, thesis }
const CLAIMS = [];
let THESES = [];

function normTheses(s) {
  if (Array.isArray(s.theses)) return s.theses;
  // tương thích ngược: 1 luận đề
  return [{ id: "T1", label: "Luận đề", phrase: s.thesis.phrase, text: s.thesis.text, points: s.points }];
}
function allPoints() { return THESES.flatMap(t => t.points); }

function rebuildClaims() {
  for (const k in CLAIM_MAP) delete CLAIM_MAP[k];
  for (const k in POINT_MAP) delete POINT_MAP[k];
  CLAIMS.length = 0;
  THESES = normTheses(SAMPLE);
  THESES.forEach(t => t.points.forEach(p => {
    POINT_MAP[p.id] = { point: p, thesis: t };
    p.claims.forEach(c => {
      CLAIM_MAP[c.id] = { claim: c, point: p, thesis: t };
      CLAIMS.push(c);
    });
  }));
}
rebuildClaims();

/* đổi bài mẫu đang hoạt động (FB ↔ sách…) rồi dựng lại map luận cứ */
function setActiveSample(key) {
  if (!SAMPLES[key]) return;
  SAMPLE = SAMPLES[key];
  rebuildClaims();
}

/* trạng thái — selected: null | {type:'thesis'|'point'|'claim', id} */
let selected = null;
let activeTab = "tree";          // context | terms | tree | bias
let runToken = 0;

/* ---------- màn hình ---------- */
function show(id) {
  $$(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo(0, 0);
}

/* ============================================================================
   SCREEN 1 · INPUT
   ============================================================================ */
const inputEl = $("#input"), analyzeBtn = $("#analyze"), hintEl = $("#hint");

function refreshInputState() {
  const has = inputEl.value.trim().length > 0;
  analyzeBtn.disabled = !has;
  hintEl.textContent = has ? "Sẵn sàng phân tích." : "Dán text hoặc chọn bài mẫu để bắt đầu.";
}
inputEl.addEventListener("input", refreshInputState);

function loadSample(key) {
  setActiveSample(key);
  inputEl.value = SAMPLE.paragraphs.join("\n\n");
  refreshInputState();
  $$(".sample-chip").forEach(c => c.classList.toggle("picked", c.dataset.sample === key));
  hintEl.textContent = "Đã nạp “" + SAMPLE.title + "”. Bấm “Phân tích →”.";
  inputEl.scrollTop = 0;
}
$$(".sample-chip").forEach(chip =>
  chip.addEventListener("click", () => loadSample(chip.dataset.sample)));

analyzeBtn.addEventListener("click", () => startRun());

/* ============================================================================
   SWAP POINT · runAnalysis()  ← thay phần này khi cắm agent thật
   ============================================================================ */
function runAnalysis(_text) {
  // DEMO: luôn trả về kết quả dựng sẵn cho bài mẫu.
  return SAMPLE;
}

/* ============================================================================
   SCREEN 2 · ORCHESTRATION (mô phỏng)
   ============================================================================ */
function setStat(sfx, cls, txt) {
  const el = $("#ag-" + sfx + " .stat");
  el.className = "stat " + cls;
  el.innerHTML = txt;
}
function resetAgents() {
  ["orch", "1", "2", "3"].forEach(sfx => {
    const el = $("#ag-" + sfx);
    el.classList.remove("live", "done");
    setStat(sfx, "queued", "chờ");
    $(".log", el).textContent = "";
    const bar = $(".bar i", el);
    bar.style.transition = "none"; bar.style.width = "0%";
  });
}

async function runAgent(sfx, dur, logs) {
  const my = runToken;
  const el = $("#ag-" + sfx);
  el.classList.add("live");
  setStat(sfx, "running", '<span class="spinner"></span> đang chạy');
  const bar = $(".bar i", el), logEl = $(".log", el);
  // chạy thanh tiến trình
  requestAnimationFrame(() => {
    bar.style.transition = `width ${dur}ms linear`;
    bar.style.width = "100%";
  });
  // luân phiên log
  for (let i = 0; i < logs.length; i++) {
    logEl.textContent = "› " + logs[i];
    await sleep(dur / logs.length);
    if (my !== runToken) return;
  }
  setStat(sfx, "doneb", "✓ xong");
  el.classList.add("done");
}

function fmtNum(n) { return n.toLocaleString("vi-VN"); }
function badgeTally() {
  const c = {};
  CLAIMS.forEach(x => { c[x.j2.status] = (c[x.j2.status] || 0) + 1; });
  const order = [["match", "✅"], ["skew", "⚠️"], ["untrace", "🔍"], ["none", "❌"], ["self", "🗣️"]];
  return order.filter(([k]) => c[k]).map(([k, ic]) => ic + c[k]).join(" ");
}

async function startRun() {
  const my = ++runToken;
  resetAgents();
  show("s-run");

  // số liệu động theo bài đang phân tích
  const words = SAMPLE.paragraphs.join(" ").trim().split(/\s+/).length;
  const paras = SAMPLE.paragraphs.length;
  const nCtx = SAMPLE.context.length, nTerm = SAMPLE.terms.length;
  const nThesis = THESES.length, nPoint = allPoints().length, nClaim = CLAIMS.length;
  const nTech = SAMPLE.j3overview.length;

  // Orchestrator
  await runAgent("orch", 900, [
    `nhận văn bản (${fmtNum(words)} từ)…`,
    `tách ${fmtNum(paras)} đoạn · phát hiện ngôn ngữ: vi`,
    "lập kế hoạch: J1 → (J2 ‖ J3)",
  ]);
  if (my !== runToken) return;

  // J1 (chạy trước — dựng cây lập luận)
  await runAgent("1", 1800, [
    `quét bối cảnh nền → ${nCtx} mục context`,
    `giải mã thuật ngữ → ${nTerm} thuật ngữ`,
    `dựng cây: ${nThesis} luận đề · ${nPoint} luận điểm · ${nClaim} luận cứ`,
    "khoá cây lập luận ✓",
  ]);
  if (my !== runToken) return;

  // J2 ‖ J3 (song song, bám vào cây của J1)
  await Promise.all([
    runAgent("2", 2300, [
      `nhận ${nClaim} luận cứ từ J1`,
      "gắn huy hiệu nguồn cho từng luận cứ…",
      "đối chiếu nguồn ↔ trích dẫn",
      badgeTally(),
    ]),
    runAgent("3", 2300, [
      `nhận ${nClaim} luận cứ từ J1`,
      "phơi chứng cứ thuận–nghịch…",
      "quét bias bỏ sót · cherry-pick",
      `khớp ${nTech} thủ thuật có tên`,
    ]),
  ]);
  if (my !== runToken) return;

  await sleep(450);
  if (my !== runToken) return;
  showResults(runAnalysis(inputEl.value));
}

$("#skip").addEventListener("click", () => {
  runToken++;                       // huỷ animation đang chạy
  showResults(runAnalysis(inputEl.value));
});

/* ============================================================================
   SCREEN 3 · RESULT
   ============================================================================ */
function showResults(data) {
  selected = null;
  activeTab = "tree";
  syncTextLens();
  $("#docTitle").textContent = data.title;
  $("#docMeta").textContent  = data.meta;
  $("#artTitle").textContent = data.title;
  $("#artMeta").textContent  = data.meta;
  renderBody(data);
  renderAside();
  show("s-result");
}

/* ---- highlight inline trong văn bản ---- */
function pushFirst(arr, text, phrase, info) {
  const i = text.indexOf(phrase);
  if (i >= 0) arr.push({ start: i, end: i + phrase.length, ...info });
}
function pushAll(arr, text, phrase, info) {
  let from = 0, i;
  while ((i = text.indexOf(phrase, from)) >= 0) {
    arr.push({ start: i, end: i + phrase.length, ...info });
    from = i + phrase.length;
  }
}
function wrapMatch(m, raw) {
  if (m.kind === "thesis")
    return `<span class="h-thesis" data-tid="${m.thesis.id}" title="Luận đề (◆)">${esc(raw)}</span>`;
  if (m.kind === "point")
    return `<span class="h-point" data-pid="${m.point.id}" title="Luận điểm ${m.point.id}">${esc(raw)}</span>`;
  if (m.kind === "claim") {
    const bias = (m.claim.j3 && m.claim.j3.techniques.length) ? " bias" : "";
    const icon = BADGE[m.claim.j2.status].icon;
    return `<span class="h-claim${bias}" data-id="${m.claim.id}">${esc(raw)}<sup class="b2">${icon}</sup></span>`;
  }
  return `<span class="h-term" data-term="${esc(m.term.term)}">${esc(raw)}</span>`;
}
function annotate(text) {
  const matches = [];
  THESES.forEach(t => { if (t.phrase) pushFirst(matches, text, t.phrase, { kind: "thesis", thesis: t }); });
  allPoints().forEach(p => { if (p.phrase) pushFirst(matches, text, p.phrase, { kind: "point", point: p }); });
  CLAIMS.forEach(c => pushFirst(matches, text, c.phrase, { kind: "claim", claim: c }));
  SAMPLE.terms.forEach(t => pushAll(matches, text, t.term, { kind: "term", term: t }));
  // ưu tiên match dài hơn, không chồng lấn
  matches.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
  const chosen = []; let last = -1;
  for (const m of matches) if (m.start >= last) { chosen.push(m); last = m.end; }
  let html = "", i = 0;
  for (const m of chosen) { html += esc(text.slice(i, m.start)); html += wrapMatch(m, text.slice(m.start, m.end)); i = m.end; }
  html += esc(text.slice(i));
  return html;
}
function renderBody(data) {
  const body = $("#artBody");
  body.innerHTML = data.paragraphs.slice(1).map(p => {
    if (p.startsWith("§ ")) return `<h3 class="chap">${esc(p.slice(2))}</h3>`;
    if (/^[—\s]+$/.test(p)) return `<p class="sep">· · ·</p>`;
    if (p.includes("P.S.")) return `<p class="sep">· P.S. ·</p>`;
    return `<p>${annotate(p)}</p>`;
  }).join("");
}

/* ---- panel: 4 tab theo nội dung ---- */
const TABS = [
  { id: "context", label: "Bối cảnh nền" },
  { id: "terms",   label: "Thuật ngữ" },
  { id: "tree",    label: "Cây lập luận" },
  { id: "bias",    label: "Bias" },
];

function renderAside() {
  const tabbar = `<div class="tabs">` +
    TABS.map(t => `<button class="tab ${t.id === activeTab ? "on" : ""}" data-tab="${t.id}">${t.label}</button>`).join("") +
    `</div>`;
  let body;
  if (activeTab === "context") body = renderContextTab();
  else if (activeTab === "terms") body = renderTermsTab();
  else if (activeTab === "tree") body = selected ? renderDetail() : renderTreeTab();
  else body = (selected && selected.type === "claim") ? renderDetail() : renderBiasTab();
  $("#aside").innerHTML = tabbar + `<div class="tabbody">` + body + disclaimer() + `</div>`;
  updateTextSel();
}

/* dòng luận cứ: huy hiệu nguồn + cờ bias */
function claimRow(c) {
  const flag = (c.j3 && c.j3.techniques.length) ? `<span class="mini">⚑</span>` : "";
  return `<div class="cl" data-sel="claim" data-id="${c.id}">
    <span class="ci" title="${esc(BADGE[c.j2.status].label)}">${BADGE[c.j2.status].icon}</span>
    <span class="clab">${esc(c.label)}</span>${flag}</div>`;
}

/* === TAB · Bối cảnh nền === */
function renderContextTab() {
  const must = SAMPLE.context.filter(c => c.level === "must");
  const should = SAMPLE.context.filter(c => c.level === "should");
  const card = c => `<div class="ctx">
      <div class="ct"><span class="pin">${c.level === "must" ? "🔴" : "⚪"}</span>${esc(c.title)}</div>
      <div class="cs">${esc(c.short)}</div>
      <div class="deep">${esc(c.deep)}</div>
      <button class="dig">＋ Đào sâu</button></div>`;
  return `<div class="tabhint">Những điều nên biết <b>trước khi đọc</b> để không bị “điểm mù”.</div>
    <div class="ctx-group-lbl must">🔴 Phải biết</div>${must.map(card).join("")}
    <div class="ctx-group-lbl should" style="margin-top:14px">⚪ Nên biết</div>${should.map(card).join("")}`;
}

/* === TAB · Thuật ngữ === */
function renderTermsTab() {
  return `<div class="tabhint">Thuật ngữ trong bài được <b>gạch chân chấm</b>. Bấm vào đây hoặc tap trong bài để xem nghĩa.</div>` +
    SAMPLE.terms.map(t => `<div class="termrow" data-term="${esc(t.term)}">
      <div class="tn">${esc(t.term)}</div><div class="td">${esc(t.def)}</div></div>`).join("");
}

/* === TAB · Cây lập luận === */
function thesisCrumbLabel(t) { return t.label || "Luận đề"; }

function renderTreeTab() {
  const multi = THESES.length > 1;
  let h = `<div class="legend">
      <span><i class="sw-thesis"></i> Luận đề</span>
      <span><i class="sw-point"></i> Luận điểm</span>
      <span><i class="sw-claim"></i> Luận cứ</span></div>
    <div class="tabhint">${multi ? `Bài này bảo vệ <b>${THESES.length} luận đề</b> riêng (dưới cùng một đề tài). ` : ""}Bấm từng cấp để xem chi tiết. Ở mỗi <b>luận cứ</b> có kiểm chứng nguồn.</div>`;
  THESES.forEach((t, i) => {
    const tl = `◆ Luận đề${multi ? " " + (i + 1) : ""}${multi && t.label ? " · " + esc(t.label) : ""} · xem chi tiết →`;
    h += `<div class="thesis-box pickable" data-sel="thesis" data-tid="${t.id}">
      <div class="tl">${tl}</div>
      <div class="tt">${esc(t.text)}</div></div>
      <div class="tree" style="margin-bottom:${multi ? "22px" : "0"}">`;
    t.points.forEach(p => {
      h += `<div class="pt"><div class="ptl pickable" data-sel="point" data-pid="${p.id}"><span class="pid">▸</span><span>${esc(p.label)}</span></div>`;
      p.claims.forEach(c => { h += claimRow(c); });
      h += `</div>`;
    });
    h += `</div>`;
  });
  return h;
}

/* === TAB · Bias === */
function renderBiasTab() {
  let h = `<div class="tabhint">Các kiểu lập luận thiên lệch phát hiện trong bài. Bấm một luận cứ để xem chứng cứ <b>thuận–nghịch</b>.</div>`;
  h += `<div class="pnl"><div class="ph">Thủ thuật phát hiện trên toàn bài</div>`;
  SAMPLE.j3overview.forEach(o => {
    h += `<div class="ov"><div class="on">${esc(o.name)}</div><div class="od">${esc(o.desc)}</div></div>`;
  });
  h += `</div>`;
  const flagged = CLAIMS.filter(c => c.j3 && c.j3.techniques.length);
  h += `<div class="pnl"><div class="ph">${flagged.length} luận cứ bị gắn cờ</div><div class="tree">`;
  flagged.forEach(c => {
    h += `<div class="cl" data-sel="claim" data-id="${c.id}"><span class="ci">⚑</span><span class="clab">${esc(c.label)}</span></div>`;
  });
  return h + `</div></div>`;
}

/* === Chi tiết theo cấp đang chọn === */
function renderDetail() {
  if (selected.type === "thesis") return detailThesis();
  if (selected.type === "point") return detailPoint();
  return detailClaim();
}

function detailThesis() {
  const t = THESES.find(x => x.id === selected.id) || THESES[0];
  let h = `<button class="dig" id="clearSel">← Cây lập luận</button>`;
  h += `<div class="thesis-box"><div class="tl">◆ Luận đề${t.label ? " · " + esc(t.label) : ""}</div><div class="tt">${esc(t.text)}</div></div>`;
  h += `<div class="tabhint">Luận đề là khung gốc. Kiểm chứng nguồn và bắt thiên lệch bám vào từng <b>luận cứ</b> bên dưới — bấm một luận điểm để đi xuống.</div>`;
  h += `<div class="pnl"><div class="ph">${t.points.length} luận điểm chống đỡ luận đề</div><div class="tree">`;
  t.points.forEach(p => {
    h += `<div class="cl" data-sel="point" data-pid="${p.id}"><span class="ci">▸</span><span class="clab">${esc(p.label)}</span><span class="mini" style="color:var(--muted)">${p.claims.length} luận cứ ›</span></div>`;
  });
  return h + `</div></div>`;
}

function detailPoint() {
  const { point: p, thesis: t } = POINT_MAP[selected.id];
  let h = `<button class="dig" id="clearSel">← Cây lập luận</button>`;
  h += `<div class="crumb"><b data-sel="thesis" data-tid="${t.id}" class="pickable">◆ ${esc(thesisCrumbLabel(t))}</b> ▸ Luận điểm</div>`;
  h += `<div class="thesis-box"><div class="tl">▸ Luận điểm</div><div class="tt">${esc(p.label)}</div></div>`;
  if (p.desc) h += `<div class="note" style="margin:-4px 0 16px">${esc(p.desc)}</div>`;
  if (!p.phrase)
    h += `<div class="tabhint">Luận điểm này không có câu tổng kết gọn trong bài — nó được dựng từ các luận cứ bên dưới.</div>`;
  h += `<div class="pnl"><div class="ph">${p.claims.length} luận cứ · bấm để xem nguồn &amp; bias</div><div class="tree">`;
  p.claims.forEach(c => { h += claimRow(c); });
  return h + `</div></div>`;
}

function detailClaim() {
  const { claim: c, point: p, thesis: t } = CLAIM_MAP[selected.id];
  const b = BADGE[c.j2.status];
  let h = `<button class="dig" id="clearSel">← Quay lại</button>`;
  h += `<div class="crumb"><b data-sel="thesis" data-tid="${t.id}" class="pickable">◆ ${esc(thesisCrumbLabel(t))}</b> ▸ <b data-sel="point" data-pid="${p.id}" class="pickable" style="color:var(--j1)">${esc(p.label)}</b></div>`;
  h += `<div class="claim-quote">“${esc(c.phrase)}”</div>`;
  h += `<div class="det j2"><div class="dh">🔎 Kiểm chứng nguồn</div>
    <div class="badge-big ${b.cls}">${b.icon} ${b.label}</div>
    <div class="note">${esc(c.j2.note)}</div></div>`;
  h += `<div class="det j3"><div class="dh">⚑ Bias · thiên lệch</div>
    <div class="tech-row">${c.j3.techniques.map(t => `<span class="tech">${esc(t)}</span>`).join("")}</div>
    <div class="vs">
      <div class="cell pro"><span class="lbl">Chứng cứ bài dùng (thuận)</span>${esc(c.j3.thuan)}</div>
      <div class="cell con"><span class="lbl">Điểm cần cân nhắc (nghịch)</span>${esc(c.j3.nghich)}</div>
    </div></div>`;
  return h;
}

function disclaimer() {
  return `<div class="disclaimer">Tepup <b>phơi bằng chứng &amp; mô tả</b>, không kết luận “bài này lệch” thay bạn.
    Kết quả demo do dữ liệu dựng sẵn · tầng AI luôn được gắn cờ “chưa duyệt”.</div>`;
}

/* đồng bộ highlight đang chọn trong văn bản */
function selTextSelector() {
  if (!selected) return null;
  if (selected.type === "thesis") return `#artBody .h-thesis[data-tid="${selected.id}"]`;
  if (selected.type === "point")  return `#artBody .h-point[data-pid="${selected.id}"]`;
  return `#artBody .h-claim[data-id="${selected.id}"]`;
}
function updateTextSel() {
  $$("#artBody .sel").forEach(el => el.classList.remove("sel"));
  const sel = selTextSelector();
  if (sel) $$(sel).forEach(el => el.classList.add("sel"));
}

function select(type, id, scrollToText) {
  selected = { type, id };
  renderAside();
  if (scrollToText) {
    const el = $(selTextSelector());
    if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}
function clearSel() { selected = null; renderAside(); }

/* ============================================================================
   WIRING · tương tác trên màn kết quả
   ============================================================================ */
/* click trong văn bản: luận cứ / thuật ngữ */
$("#artBody").addEventListener("click", e => {
  const claim = e.target.closest(".h-claim");
  if (claim) { select("claim", claim.dataset.id, false); return; }
  const point = e.target.closest(".h-point");
  if (point) { select("point", point.dataset.pid, false); return; }
  const thesis = e.target.closest(".h-thesis");
  if (thesis) { select("thesis", thesis.dataset.tid, false); return; }
  const term = e.target.closest(".h-term");
  if (term) { showPop(term.dataset.term, e.clientX, e.clientY); }
});

/* click trong panel: tab / chọn cấp / thuật ngữ / mở context / quay lại */
$("#aside").addEventListener("click", e => {
  const tab = e.target.closest(".tab");
  if (tab) { activeTab = tab.dataset.tab; selected = null; syncTextLens(); renderAside(); return; }

  if (e.target.id === "clearSel") { clearSel(); return; }

  const pick = e.target.closest("[data-sel]");
  if (pick) {
    const t = pick.dataset.sel;
    if (t === "thesis") select("thesis", pick.dataset.tid || null, true);
    else if (t === "point") select("point", pick.dataset.pid, true);
    else select("claim", pick.dataset.id, true);
    return;
  }

  const tr = e.target.closest(".termrow");
  if (tr) { flashTerm(tr.dataset.term); return; }

  if (e.target.classList.contains("dig")) {
    const ctx = e.target.closest(".ctx");
    if (ctx) {
      ctx.classList.toggle("open");
      e.target.textContent = ctx.classList.contains("open") ? "－ Thu gọn" : "＋ Đào sâu";
    }
  }
});

/* lens highlight trong văn bản theo tab đang mở */
function syncTextLens() {
  const b = document.body;
  b.classList.toggle("lens-context", activeTab === "context");
  b.classList.toggle("lens-terms", activeTab === "terms");
  b.classList.toggle("lens-tree", activeTab === "tree");
  b.classList.toggle("lens-bias", activeTab === "bias");
}

/* nhấp thuật ngữ trong tab → cuộn tới & nháy trong bài */
function flashTerm(term) {
  const els = $$(`#artBody .h-term[data-term="${term}"]`);
  els.forEach(el => { el.classList.add("termflash"); setTimeout(() => el.classList.remove("termflash"), 1300); });
  if (els[0]) els[0].scrollIntoView({ block: "center", behavior: "smooth" });
}

/* núm độ sâu (chỉ minh hoạ) */
$("#depth").addEventListener("click", () => $("#depth").classList.toggle("deep"));

/* quay lại nhập liệu */
$("#back").addEventListener("click", () => { runToken++; show("s-input"); });

/* popup thuật ngữ */
const pop = $("#pop");
function showPop(term, x, y) {
  const t = SAMPLE.terms.find(t => t.term === term);
  if (!t) return;
  pop.innerHTML = `<div class="pt">${esc(t.term)} <span class="lk">thuật ngữ</span></div>${esc(t.def)}`;
  pop.classList.add("show");
  const w = pop.offsetWidth, h = pop.offsetHeight, pad = 12;
  let left = x + 14, top = y + 14;
  if (left + w + pad > innerWidth) left = x - w - 14;
  if (top + h + pad > innerHeight) top = y - h - 14;
  pop.style.left = Math.max(pad, left) + "px";
  pop.style.top = Math.max(pad, top) + "px";
}
document.addEventListener("click", e => {
  if (!e.target.closest(".h-term") && !e.target.closest("#pop")) pop.classList.remove("show");
});

/* init */
syncTextLens();
refreshInputState();
