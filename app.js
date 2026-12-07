/* My Gym Tracker — app logic. Data (plans, guides) lives in guides.js */
"use strict";

const KEY = "gymTrackerV2", OLD_KEY = "athleticGymTrackerV1";
const BODYWEIGHT = new Set(["Plank", "Dead bug", "Rowing intervals"]);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* suggested rest (sec) per lift — heavier compounds get more */
const REST = {
  "Goblet squat": 120, "Dumbbell bench press": 120, "Seated cable row": 90,
  "Dumbbell Romanian deadlift": 120, "Plank": 60, "Farmer's carry": 90,
  "Leg press": 120, "Dumbbell shoulder press": 90, "Lat pulldown": 90,
  "Reverse lunge": 90, "Hip thrust": 120, "Pallof press": 60,
  "Dumbbell step-up": 90, "Incline dumbbell press": 120, "Chest-supported row": 90,
  "Lateral raise": 60, "Dead bug": 60, "Rowing intervals": 60,
  "Barbell back squat": 180, "Barbell deadlift": 180, "Barbell bench press": 150,
  "Overhead press": 120, "Pull-up": 150, "Bent-over barbell row": 120,
  "Kettlebell swing": 60, "Box jump": 90, "Medicine ball slam": 60,
  "Bulgarian split squat": 90, "Jump squat": 90, "Dip": 120, "Cable woodchop": 60
};
const parseReps = s => (String(s ?? "").match(/\d+(\.\d+)?/g) || []).map(Number);
const parseTarget = t => { const m = String(t || "").match(/(\d+)\s*[×x]\s*(\d+)/); return m ? { sets: +m[1], reps: +m[2] } : null; };
const fmtMin = ms => { const m = Math.round(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m` : `${m} min`; };
const rnd25 = w => Math.round(w / 2.5) * 2.5;

/* ---------- state ---------- */
function mondayOf(d) {
  d = new Date(d);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  d.setHours(0, 0, 0, 0);
  return d;
}
const iso = d => d.toISOString().slice(0, 10);
const nice = dstr => new Date(dstr + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && s.v === 2) return s;
  } catch (e) {}
  const st = { v: 2, settings: { rest: 90, autoRest: false }, week: { start: iso(new Date()), data: {} }, history: [] };
  try {
    const old = JSON.parse(localStorage.getItem(OLD_KEY) || "{}");
    if (old && Object.keys(old).length) st.week.data = old;
  } catch (e) {}
  return st;
}
let state = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

/* program switching — plans is the live array; history entries store which plan they used */
const plansBase = plans.map(d => ({ ...d, items: d.items.map(i => [...i]) }));
let loadedProgram = "full";
function planFor(w) { return w.plan === "str" && typeof plansAlt !== "undefined" ? plansAlt : plansBase; }
function applyProgram() {
  const want = state.settings.program || "full";
  if (loadedProgram === want) return;
  const src = want === "str" && typeof plansAlt !== "undefined" ? plansAlt : plansBase;
  plans.splice(0, plans.length, ...src.map(d => ({ ...d, items: d.items.map(i => [...i]) })));
  loadedProgram = want;
}
function switchProgram(v) {
  const { done } = weekTotals();
  if (done && !confirm("Switch program? This archives the current week and starts fresh under the new plan.")) { render(); return; }
  if (done) state.history.push({ start: state.week.start, end: iso(new Date()), data: state.week.data, meta: state.week.meta, extra: state.week.extra, dayNotes: state.week.dayNotes, links: state.week.links, plan: state.week.plan });
  state.settings.program = v;
  applyProgram();
  state.week = { start: iso(new Date()), data: {}, meta: { dates: {}, sessions: {} }, extra: {}, dayNotes: {}, links: {}, plan: v };
  save(); render();
}
function toast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
}

const k = (d, i) => d + "-" + i;
const nameAt = (d, i) => plans[d].items[i][0];
function nameFor(key) {
  if (key.startsWith("x"))
    return Object.values(state.week.extra || {}).flat().find(x => "x" + x.id === key)?.name || "";
  const [d, i] = key.split("-").map(Number);
  return plans[d]?.items[i]?.[0] || "";
}
function targetFor(key) {
  const ov = state.week.data[key]?.target;
  if (ov) return ov;
  if (key.startsWith("x"))
    return Object.values(state.week.extra || {}).flat().find(x => "x" + x.id === key)?.target || "2–3 sets";
  const [d, i] = key.split("-").map(Number);
  return plans[d]?.items[i]?.[1] || "";
}
const allWeeks = () => [...state.history, { start: state.week.start, data: state.week.data, meta: state.week.meta, extra: state.week.extra, plan: state.week.plan || loadedProgram }];
const meta = () => state.week.meta || (state.week.meta = { dates: {}, sessions: {} });
const extras = () => state.week.extra || (state.week.extra = {});

/* all logged entries for an exercise name, oldest → newest */
function entriesFor(name) {
  const out = [];
  const push = (v, w) => {
    if (!v || !(v.done || v.weight || v.notes || (v.sets && v.sets.length))) return;
    const sets = (v.sets || []).filter(s => s.w != null && s.w !== "");
    const setBest = sets.length ? Math.max(...sets.map(s => +s.w || 0)) : null;
    out.push({ week: w.start, weight: Math.max(parseFloat(v.weight) || 0, setBest || 0) || null, notes: v.notes || "", done: !!v.done, sets });
  };
  allWeeks().forEach(w => {
    planFor(w).forEach((day, d) => day.items.forEach((it, i) => { if (it[0] === name) push(w.data[k(d, i)], w); }));
    Object.values(w.extra || {}).forEach(list => list.forEach(x => { if (x.name === name) push(w.data["x" + x.id], w); }));
  });
  return out;
}
function statsFor(name) {
  const e = entriesFor(name);
  const weights = e.map(x => x.weight).filter(w => w != null);
  let e1 = 0;
  e.forEach(x => {
    if (x.sets?.length) x.sets.forEach(s => { if (s.w && s.r) e1 = Math.max(e1, s.w * (1 + s.r / 30)); });
    else { const r = parseReps(x.notes), m = r.length ? Math.max(...r) : 0; if (x.weight && m) e1 = Math.max(e1, x.weight * (1 + m / 30)); }
  });
  const last3 = weights.slice(-3);
  const stall = last3.length >= 3 && last3[2] <= last3[0];
  return { last: e[e.length - 1] || null, best: weights.length ? Math.max(...weights) : null, count: e.length, e1rm: e1 ? Math.round(e1 * 2) / 2 : null, stall };
}
function weekVolume(w) {
  let v = 0;
  const acc = x => {
    if (!x) return;
    if (x.sets?.length) { x.sets.forEach(s => { v += (+s.w || 0) * (+s.r || 0); }); return; }
    v += (parseFloat(x.weight) || 0) * parseReps(x.notes).reduce((a, b) => a + b, 0);
  };
  planFor(w).forEach((day, d) => day.items.forEach((_, i) => acc(w.data[k(d, i)])));
  Object.values(w.extra || {}).forEach(list => list.forEach(x => acc(w.data["x" + x.id])));
  return Math.round(v);
}
/* muscle-group coverage for the current week (count of logged sets) */
function muscleCoverage() {
  const grp = { Legs: 0, Push: 0, Pull: 0, Core: 0, Other: 0 };
  const groupOf = name => {
    const p = (guides[name]?.primary || []).join(" ").toLowerCase();
    if (/quad|glute|hamstring|calv|adduct|leg/.test(p)) return "Legs";
    if (/abdomin|oblique|core|transverse|rotation|pelvic/.test(p)) return "Core";
    if (/lat|back|rhomboid|trap|rear|bicep|pull|row/.test(p)) return "Pull";
    if (/pec|chest|delt|tricep|shoulder|press/.test(p)) return "Push";
    if (/cardio|full-body|power/.test(p)) return "Other";
    return "Other";
  };
  const acc = (key, name) => {
    const v = state.week.data[key]; if (!v) return;
    const g = groupOf(name);
    if (v.sets?.length) grp[g] += v.sets.filter(s => s.w !== "" || s.r !== "").length;
    else if (v.done) grp[g] += 1;
  };
  plans.forEach((day, d) => day.items.forEach((it, i) => acc(k(d, i), it[0])));
  Object.entries(state.week.extra || {}).forEach(([d, list]) => list.forEach(x => acc("x" + x.id, x.name)));
  return grp;
}
function dayDone(d, w = state.week) {
  return planFor(w)[d].items.every((_, i) => w.data[k(d, i)]?.done) &&
    (w.extra?.[d] || []).every(x => w.data["x" + x.id]?.done);
}
/* double progression: all sets hit target reps at ≤RPE 8.5 → bump weight; else repeat */
function suggestion(name, targetStr) {
  const s = statsFor(name);
  if (!s.last || s.last.weight == null || BODYWEIGHT.has(name)) return null;
  const w = s.last.weight, step = w < 10 ? 1 : 2.5;
  const t = parseTarget(targetStr), sets = s.last.sets;
  if (t && sets && sets.length) {
    const allHit = sets.every(x => (+x.r || 0) >= t.reps);
    const avgRpe = sets.reduce((a, x) => a + (+x.rpe || 8), 0) / sets.length;
    return { w: allHit && avgRpe <= 8.5 ? rnd25(w + step) : w, up: allHit && avgRpe <= 8.5 };
  }
  return { w: rnd25(w + step), up: true };
}
/* warm-up ramp for a working weight */
function warmups(w) {
  if (!w || w < 15) return null;
  return `WU: ${rnd25(w * .4)}×8 · ${rnd25(w * .6)}×5 · ${rnd25(w * .8)}×3`;
}

/* ---------- tabs ---------- */
const DAYTAB = { 1: "0", 3: "1", 5: "2" };
let currentTab = DAYTAB[new Date().getDay()] || "0";
let searchQuery = "";

/* ---------- render ---------- */
function weekTotals() {
  let done = 0, total = 0;
  plans.forEach((day, d) => day.items.forEach((_, i) => { total++; if (state.week.data[k(d, i)]?.done) done++; }));
  Object.values(state.week.extra || {}).forEach(list => list.forEach(x => { total++; if (state.week.data["x" + x.id]?.done) done++; }));
  return { done, total };
}

function render() {
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("active", b.dataset.tab === currentTab));
  const { done, total } = weekTotals();
  document.getElementById("count").textContent = `${done} / ${total}`;
  document.getElementById("pct").textContent = `${Math.round(done / total * 100)}% complete this week`;
  document.getElementById("bar").style.width = (done / total * 100) + "%";
  document.getElementById("weeklabel").textContent = "Week of " + nice(state.week.start);

  const main = document.getElementById("workout");
  if (wo) { main.innerHTML = renderWorkout(); const pm = typeof POSEMAP !== "undefined" ? POSEMAP[wo.list[wo.idx].name] : null; if (pm) startPoser(document.getElementById("poser"), pm); return; }
  if (currentTab === "lib") { main.innerHTML = renderLibrary(); return; }
  if (currentTab === "prog") { main.innerHTML = renderProgress(); return; }
  main.innerHTML = renderDay(Number(currentTab));
}

const editDays = new Set();
/* materialize v.sets lazily from legacy fields or the target */
function getSets(key, target) {
  const v = state.week.data[key] || {};
  if (v.sets) return v.sets;
  if (v.weight || v.notes) {
    const reps = parseReps(v.notes);
    return reps.length ? reps.map(r => ({ w: v.weight || "", r })) : [{ w: v.weight || "", r: "" }];
  }
  const t = parseTarget(target);
  return Array.from({ length: t ? t.sets : 2 }, () => ({ w: "", r: "" }));
}
function ensureSets(key, target) {
  const v = state.week.data[key] || (state.week.data[key] = {});
  if (!v.sets) v.sets = getSets(key, target).map(s => ({ ...s }));
  return v;
}
function setRow(key, i, s) {
  const rpe = s.rpe || "";
  return `<div class="set-row2">
    <span class="setn">${i + 1}</span>
    <input type="number" min="0" step="0.5" inputmode="decimal" placeholder="kg" value="${esc(s.w ?? "")}" data-setw="${key}:${i}">
    <input type="number" min="0" step="1" inputmode="numeric" placeholder="reps" value="${esc(s.r ?? "")}" data-setr="${key}:${i}">
    <button class="how-btn rpe ${rpe >= 9 ? "hot" : ""}" data-rpe="${key}:${i}" title="Effort: tap to cycle 7–10">${rpe || "RPE"}</button>
    <button class="how-btn dim" data-delset="${key}:${i}" title="Delete set">×</button>
  </div>`;
}
function rowHTML(dayIdx, key, name, target, unex, edit, pos, totalRows) {
  const v = state.week.data[key] || {};
  const tgt = v.target || target;
  const s = statsFor(name), sug = suggestion(name, tgt);
  let hint = "";
  if (s.last || sug) {
    hint = `<div class="hint">` +
      (s.last?.weight != null ? `Last: <b>${s.last.weight} kg</b>` : "") +
      (s.best != null ? ` · PR: <b class="pr">${s.best} kg</b>` : "") +
      (sug ? ` · Try: <b>${sug.w} kg</b>${sug.up ? "" : " (repeat)"}` : "") +
      (s.stall ? ` · <b class="warn">stalled — deload?</b>` : "") + `</div>`;
  }
  const wu = warmups(parseFloat(v.weight) || sug?.w);
  const rest = REST[name] ?? state.settings.rest;
  const linked = state.week.links?.[dayIdx]?.[key];
  const sets = getSets(key, tgt);
  if (edit) {
    return `<div class="exercise">
      <div class="exhead"><label>${esc(name)}</label>
        ${unex ? `<button class="how-btn" data-unex="${dayIdx}:${key}" title="Remove">✕</button>` : `
        <button class="how-btn dim" data-mv="${dayIdx}:${key}:-1" ${pos === 0 ? "disabled" : ""}>↑</button>
        <button class="how-btn dim" data-mv="${dayIdx}:${key}:1" ${pos === totalRows - 1 ? "disabled" : ""}>↓</button>
        <button class="how-btn" data-link="${dayIdx}:${key}" title="Superset with next">${linked ? "unSS" : "SS"}</button>`}
      </div>
      <div class="fields"><div class="field"><span>Target (e.g. 3 × 10)</span>
        <input type="text" value="${esc(tgt)}" data-target="${key}"></div></div></div>`;
  }
  return `<div class="exercise${state.week.data[key]?.done ? "" : ""}" id="ex-${key}">
    <div class="exhead">
      <input type="checkbox" data-check="${key}" ${v.done ? "checked" : ""}>
      <label>${esc(name)}<span class="muted" style="font-weight:400"> · ${esc(tgt)}</span>${linked ? ' <span class="tag pri" style="margin-left:4px">SS</span>' : ""}</label>
      ${unex ? `<button class="how-btn" data-unex="${dayIdx}:${key}" title="Remove">✕</button>` : ""}
      <button class="how-btn" data-rest="${rest}" title="Start ${rest}s rest timer">${rest}s</button>
      <button class="how-btn" data-guide="${esc(name)}">How-to</button>
    </div>${hint}${wu ? `<div class="hint">${wu}</div>` : ""}
    <div class="sets">${sets.map((st, i) => setRow(key, i, st)).join("")}
      <div class="set-actions">
        <button class="how-btn" data-addset="${key}" data-target="${esc(tgt)}">+ set</button>
        <button class="how-btn dim" data-copyprev="${key}:${esc(name)}" title="Copy last week's sets">prev wk</button>
        ${v.voice
          ? `<button class="how-btn" data-vplay="${key}">note ▶</button><button class="how-btn dim" data-vdel="${key}">del</button>`
          : `<button class="how-btn dim" data-vrec="${key}">${recording === key ? "● stop" : "rec"}</button>`}
      </div>
      <input type="text" class="exnote" placeholder="note…" value="${esc(v.notes ?? "")}" data-field="${key}:notes">
    </div></div>`;
}
function renderDay(dayIdx) {
  const p = plans[dayIdx];
  const sess = state.week.meta?.sessions?.[dayIdx];
  const sessLine = sess?.s
    ? (sess.e
      ? `<span class="tag pri">Done in ${fmtMin(sess.e - sess.s)}</span>`
      : `<span class="tag">Session running · ${fmtMin(Date.now() - sess.s)}</span>`)
    : "";
  const editing = editDays.has(dayIdx);
  const order = state.settings.order?.[dayIdx] || p.items.map((_, i) => i);
  const extrasList = state.week.extra?.[dayIdx] || [];
  const totalRows = order.length + extrasList.length;
  let out = `<div class="card"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
      <div><h2>${p.title}</h2><div class="muted">${p.focus}</div></div>
      <button class="how-btn" data-editday="${dayIdx}">${editing ? "Done" : "Edit"}</button></div>
    <div class="small" style="margin-top:8px">Warm up 5–7 min. Start light, move with control, stop on sharp pain.</div>
    ${sessLine ? `<div class="tag-row" style="margin-top:8px">${sessLine}</div>` : ""}
    <div class="actions" style="margin-top:10px">
      <button class="primary" data-startwo="${dayIdx}">Start workout mode</button></div>`;
  order.forEach((i, pos) => { out += rowHTML(dayIdx, k(dayIdx, i), p.items[i][0], p.items[i][1], false, editing, pos, order.length - 1); });
  extrasList.forEach((x, i) => { out += rowHTML(dayIdx, "x" + x.id, x.name, x.target || "2–3 sets", true, editing, order.length + i, totalRows); });
  out += `<textarea class="daynote" placeholder="Day notes — sleep, energy, pain…" data-daynote="${dayIdx}">${esc(state.week.dayNotes?.[dayIdx] || "")}</textarea>
    <button class="add-ex" data-addex="${dayIdx}">+ Add exercise</button></div>`;
  return out;
}

function renderLibrary() {
  const names = Object.keys(guides).filter(n => {
    const g = guides[n];
    return (n + " " + g.days + " " + g.equipment + " " + g.primary.join(" ") + " " + g.secondary.join(" "))
      .toLowerCase().includes(searchQuery.toLowerCase().trim());
  });
  let out = `<div class="card"><h2>Exercise How-To Library</h2>
    <div class="muted" style="margin-bottom:10px">Tap any exercise for steps, muscles, breathing &amp; alternatives</div>
    <input type="search" id="libsearch" placeholder="Search exercise, muscle (glutes), or equipment…" value="${esc(searchQuery)}"><div style="margin-top:8px">`;
  if (!names.length) out += `<p class="muted" style="padding:12px 0">No matching exercises.</p>`;
  names.forEach(n => {
    const g = guides[n];
    out += `<div class="lib-item" data-guide="${esc(n)}"><div><strong>${esc(n)}</strong>
      <div class="small">${esc(g.days)} · ${esc(g.equipment)}</div>
      <div class="tag-row">${g.primary.map(m => `<span class="tag pri">${esc(m)}</span>`).join("")}</div></div>
      <button class="how-btn" type="button">Guide →</button></div>`;
  });
  return out + `</div></div>`;
}

/* ---------- progress tab ---------- */
function sparkline(vals) {
  const w = 130, h = 30;
  if (vals.length < 2) return `<span class="muted">—</span>`;
  const mx = Math.max(...vals), mn = Math.min(...vals), rg = mx - mn || 1;
  const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * w},${h - 3 - ((v - mn) / rg) * (h - 6)}`).join(" ");
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/></svg>`;
}

function weekDone(w) {
  let n = 0;
  planFor(w).forEach((day, d) => day.items.forEach((_, i) => { if (w.data[k(d, i)]?.done) n++; }));
  Object.values(w.extra || {}).forEach(list => list.forEach(x => { if (w.data["x" + x.id]?.done) n++; }));
  return n;
}
function weekCount(w) {
  let n = 0;
  planFor(w).forEach(day => { n += day.items.length; });
  Object.values(w.extra || {}).forEach(list => { n += list.length; });
  return n;
}

function renderProgress() {
  const { done, total } = weekTotals();
  const hist = state.history;
  const fullWeeks = hist.filter(w => weekDone(w) === weekCount(w)).length;
  let streak = 0;
  for (let i = hist.length - 1; i >= 0; i--) { if (weekDone(hist[i]) === weekCount(hist[i])) streak++; else break; }
  const curVol = weekVolume(state.week), lastVol = hist.length ? weekVolume(hist[hist.length - 1]) : 0;

  let out = `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
      <h2>Progress</h2><div style="display:flex;gap:6px"><button class="how-btn" onclick="deload()">Deload −10%</button>
      <button class="how-btn" onclick="shareCard()">Share PNG</button></div></div>
    <div class="stat-grid">
      <div class="stat"><b>${done}/${total}</b><span>this week</span></div>
      <div class="stat"><b>${hist.length}</b><span>weeks logged</span></div>
      <div class="stat"><b>${fullWeeks}</b><span>perfect weeks</span></div>
      <div class="stat"><b>${streak}</b><span>week streak</span></div>
      <div class="stat"><b>${curVol || "—"}</b><span>kg volume this week</span></div>
      <div class="stat"><b>${lastVol || "—"}</b><span>kg volume last week</span></div>
    </div>`;

  const weeks = allWeeks().slice(-8);
  out += `<h3>Training log</h3><div class="wk-list">` + [...weeks].reverse().map(w => {
    const dots = [0, 1, 2].map(d => {
      const touched = w.meta?.dates?.[d] || plans[d].items.some((_, i) => w.data[k(d, i)]?.done);
      const cls = dayDone(d, w) ? "full" : touched ? "part" : "";
      return `<span class="dot ${cls}" title="${["Mon", "Wed", "Fri"][d]}"></span>`;
    }).join("");
    const vol = weekVolume(w);
    return `<div class="wk-row"><span style="min-width:58px">${nice(w.start)}</span>
      <span style="display:flex;gap:6px;align-items:center">${dots}</span>
      <span class="muted" style="flex:1;text-align:right">${weekDone(w)}/${weekCount(w)} done${vol ? ` · ${vol} kg` : ""}</span></div>`;
  }).join("") + `</div>
  <div class="small" style="margin-top:2px">A / B / C dots fill as you train — solid = day complete.</div>`;

  const trained = new Set();
  allWeeks().forEach(w => Object.values(w.meta?.dates || {}).forEach(d => trained.add(d)));
  out += `<h3>Calendar — last 12 weeks</h3><div class="cal">`;
  for (let wk = 11; wk >= 0; wk--) {
    const mon = mondayOf(new Date()); mon.setDate(mon.getDate() - 7 * wk);
    out += `<div class="calwk">` + [...Array(7)].map((_, i) => {
      const d = new Date(mon); d.setDate(mon.getDate() + i);
      const s = iso(d);
      const cls = trained.has(s) ? "on" : "";
      return `<span class="cald ${cls} ${s === iso(new Date()) ? "today" : ""}" title="${s}"></span>`;
    }).join("") + `</div>`;
  }
  out += `</div><div class="small" style="margin-top:2px">Columns: oldest → this week. Green = trained.</div>`;

  const cov = muscleCoverage(), cmax = Math.max(1, ...Object.values(cov));
  out += `<h3>Muscle coverage — sets this week</h3>` +
    Object.entries(cov).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).map(([g, v]) =>
      `<div class="wk-row"><span style="min-width:50px">${g}</span>
      <div class="progress" style="flex:1;margin:0"><div class="bar" style="width:${v / cmax * 100}%"></div></div>
      <span class="muted" style="min-width:30px;text-align:right">${v}</span></div>`).join("");
  if (!Object.values(cov).some(v => v > 0)) out += `<p class="muted">Log sets to see coverage.</p>`;

  out += `<h3>Lifts over time</h3>`;
  Object.keys(guides).forEach(name => {
    const e = entriesFor(name), s = statsFor(name);
    if (!s.count) return;
    const weights = e.map(x => x.weight).filter(w => w != null);
    const goal = state.settings.goals?.[name];
    out += `<div class="prog-row"><div style="flex:1"><strong>${esc(name)}</strong>
      <div class="small">${s.best != null ? `PR ${s.best} kg · ` : ""}${s.e1rm ? `e1RM ~${s.e1rm} kg · ` : ""}${s.count} session${s.count > 1 ? "s" : ""} logged${s.stall ? ` · <b class="warn">stalled 3+ wks — try −10% deload</b>` : ""}
      <br><span class="goal-link" data-goal="${esc(name)}">${goal ? `Goal ${goal} kg — ${s.best ? Math.min(100, Math.round(s.best / goal * 100)) : 0}%` : "+ set a goal"}</span></div></div>
      ${BODYWEIGHT.has(name) ? `<span class="muted">bodyweight</span>` : sparkline(weights)}</div>`;
  });
  if (!Object.keys(guides).some(n => statsFor(n).count))
    out += `<p class="muted">Log weights during the week and they'll chart here.</p>`;

  const bw = state.bw || [];
  out += `<h3>Body weight</h3>
    <div class="wk-row"><input type="number" id="bw" min="0" step="0.1" inputmode="decimal" placeholder="kg" style="width:90px">
    <button class="how-btn" onclick="logBW()">Log today</button>
    <span style="flex:1;text-align:right">${bw.length ? sparkline(bw.slice(-20).map(x => x.w)) : `<span class="muted">No entries yet</span>`}</span></div>
    ${bw.length ? `<div class="small">Latest: <b>${bw[bw.length - 1].w} kg</b> · ${bw.length} entries</div>` : ""}`;
  return out + `</div>`;
}
function logBW() {
  const el = document.getElementById("bw"), w = parseFloat(el?.value);
  if (!w) return;
  (state.bw = state.bw || []).push({ d: iso(new Date()), w });
  save(); render();
}

/* ---------- exercise guide modal ---------- */
function openGuide(name) {
  const g = guides[name];
  if (!g) return;
  const pm = typeof POSEMAP !== "undefined" ? POSEMAP[name] : null;
  const diaBlock = pm
    ? `<div class="diagram-box"><div id="poser"></div>
      <div class="poser-ctl">
        <button class="how-btn" id="pose-play" type="button">Pause</button>
        <input type="range" id="pose-scrub" min="0" max="100" value="0">
        <select id="pose-speed" style="width:auto;padding:6px"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select>
      </div>
      <div class="diagram-cap"><span id="pose-phase" class="tag pri" style="margin-right:6px">${esc(pm[2])}</span>${esc(g.caption)}</div></div>`
    : `<div class="diagram-box">${g.diagram || ""}<div class="diagram-cap">${esc(g.caption)}</div></div>`;
  document.getElementById("exModalContent").innerHTML = `
    <div class="modal-top"><div><h2>${esc(name)}</h2>
      <div class="muted">${esc(g.days)} · ${esc(g.equipment)}</div></div>
      <button class="close-btn" onclick="closeGuide()">Close</button></div>
    ${diaBlock}
    <h3>Muscles Trained</h3><div class="tag-row">
      ${g.primary.map(m => `<span class="tag pri">Primary: ${esc(m)}</span>`).join("")}
      ${g.secondary.map(m => `<span class="tag">Secondary: ${esc(m)}</span>`).join("")}</div>
    <h3>Step-by-Step</h3><ol class="step-list">${g.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
    ${(() => { const e1 = statsFor(name).e1rm; return e1 ? `<h3>Estimated Rep Maxes</h3><div class="tag-row">${[1, 3, 5, 8, 10].map(r => `<span class="tag">${r}RM ~${rnd25(e1 / (1 + r / 30))} kg</span>`).join("")}</div>` : ""; })()}
    <h3>Breathing</h3><div class="callout">${esc(g.breathing)}</div>
    <h3>Common Mistakes &amp; Fixes</h3>
    ${g.mistakes.map(m => `<div class="mistake-item"><strong>Mistake:</strong> ${esc(m[0])}<br><strong>Fix:</strong> ${esc(m[1])}</div>`).join("")}
    <h3>Easier Alternative</h3><div class="callout">${esc(g.alternative)}</div>`;
  document.getElementById("exModal").classList.add("open");
  document.body.style.overflow = "hidden";
  if (pm) startPoser(document.getElementById("poser"), pm);
}
function closeGuide() {
  if (typeof stopPoser === "function") stopPoser();
  document.getElementById("exModal").classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- add-exercise picker ---------- */
function openPicker(d) {
  const inDay = new Set(plans[d].items.map(i => i[0]).concat((state.week.extra?.[d] || []).map(x => x.name)));
  const names = Object.keys(guides).filter(n => !inDay.has(n));
  document.getElementById("exModalContent").innerHTML = `
    <div class="modal-top"><div><h2>Add exercise</h2><div class="muted">${esc(plans[d].title)}</div></div>
      <button class="close-btn" onclick="closeGuide()">Close</button></div>
    <input type="search" id="picksearch" placeholder="Search exercises…" style="margin:12px 0">
    <div id="picklist"></div>
    <div class="field" style="margin-top:14px"><span>Or add a custom exercise</span>
      <div style="display:flex;gap:8px"><input type="text" id="customex" placeholder="e.g. Sled push 3×20m">
      <button class="how-btn" onclick="addCustom(${d})">Add</button></div></div>`;
  const list = q => {
    document.getElementById("picklist").innerHTML = names
      .filter(n => n.toLowerCase().includes((q || "").toLowerCase()))
      .map(n => `<div class="lib-item" data-pick="${d}:${esc(n)}"><div><strong>${esc(n)}</strong>
        <div class="small">${esc(guides[n].equipment)}</div></div><button class="how-btn" type="button">Add</button></div>`).join("");
  };
  list("");
  document.getElementById("picksearch").oninput = e => list(e.target.value);
  document.getElementById("exModal").classList.add("open");
  document.body.style.overflow = "hidden";
}
let extraSeq = 1;
function addExtra(d, name) {
  name = String(name || "").trim();
  if (!name) return;
  const list = extras()[d] || (extras()[d] = []);
  list.push({ id: Date.now().toString(36) + (extraSeq++), name, target: "2–3 sets" });
  save(); closeGuide(); render();
}
function addCustom(d) {
  const el = document.getElementById("customex");
  addExtra(d, el ? el.value : "");
}
function removeExtra(d, id) {
  const list = state.week.extra?.[d] || [];
  const i = list.findIndex(x => x.id === id);
  if (i < 0) return;
  list.splice(i, 1);
  delete state.week.data["x" + id];
  save(); render();
}

/* ---------- event delegation ---------- */
document.addEventListener("click", e => {
  wake();
  const r = e.target.closest("[data-rest]");
  if (r) { startTimer(+r.dataset.rest); return; }
  const a = e.target.closest("[data-addex]");
  if (a) { openPicker(+a.dataset.addex); return; }
  const u = e.target.closest("[data-unex]");
  if (u) { const [d, key] = u.dataset.unex.split(":"); removeExtra(+d, key.slice(1)); return; }
  const pk = e.target.closest("[data-pick]");
  if (pk) { const [d, ...nm] = pk.dataset.pick.split(":"); addExtra(+d, nm.join(":")); return; }
  const rp = e.target.closest("[data-rpe]");
  if (rp) {
    const [key, i] = rp.dataset.rpe.split(":");
    const v = ensureSets(key, targetFor(key)), s = v.sets[+i];
    s.rpe = s.rpe ? (s.rpe >= 10 ? 7 : s.rpe + 1) : 8;
    save(); render(); return;
  }
  const ds = e.target.closest("[data-delset]");
  if (ds) {
    const [key, i] = ds.dataset.delset.split(":");
    const v = state.week.data[key];
    if (v?.sets) { v.sets.splice(+i, 1); if (!v.sets.length) delete v.sets; }
    save(); render(); return;
  }
  const as = e.target.closest("[data-addset]");
  if (as) {
    const v = ensureSets(as.dataset.addset, as.dataset.target);
    v.sets.push({ w: v.sets.length ? v.sets[v.sets.length - 1].w : "", r: "" });
    save(); render(); return;
  }
  const cp = e.target.closest("[data-copyprev]");
  if (cp) {
    const [key, ...nm] = cp.dataset.copyprev.split(":");
    const name = nm.join(":"), s = statsFor(name);
    if (s.last?.sets?.length) {
      const v = state.week.data[key] || (state.week.data[key] = {});
      v.sets = s.last.sets.map(x => ({ w: x.w ?? "", r: "", rpe: x.rpe }));
      if (s.last.weight != null) v.weight = s.last.weight;
      save(); render();
    }
    return;
  }
  const mv = e.target.closest("[data-mv]");
  if (mv) {
    const [d, key, dir] = mv.dataset.mv.split(":");
    const idx = +key.split("-")[1];
    const o = state.settings.order?.[+d] || plans[+d].items.map((_, i) => i);
    const pos = o.indexOf(idx), np = pos + (+dir);
    if (pos >= 0 && np >= 0 && np < o.length) {
      [o[pos], o[np]] = [o[np], o[pos]];
      (state.settings.order = state.settings.order || {})[+d] = o;
      save(); render();
    }
    return;
  }
  const lk = e.target.closest("[data-link]");
  if (lk) {
    const [d, key] = lk.dataset.link.split(/:(.+)/);
    const l = (state.week.links = state.week.links || {})[d] || (state.week.links[d] = {});
    l[key] ? delete l[key] : (l[key] = true);
    save(); render(); return;
  }
  const ed = e.target.closest("[data-editday]");
  if (ed) { const d = +ed.dataset.editday; editDays.has(d) ? editDays.delete(d) : editDays.add(d); render(); return; }
  const wo = e.target.closest("[data-startwo]");
  if (wo) { startWorkout(+wo.dataset.startwo); return; }
  const vr = e.target.closest("[data-vrec]");
  if (vr) { toggleVoice(vr.dataset.vrec); return; }
  const vp = e.target.closest("[data-vplay]");
  if (vp) { const v = state.week.data[vp.dataset.vplay]; if (v?.voice) new Audio(v.voice).play(); return; }
  const vd = e.target.closest("[data-vdel]");
  if (vd) { delete state.week.data[vd.dataset.vdel]?.voice; save(); render(); return; }
  const gl = e.target.closest("[data-goal]");
  if (gl) {
    const cur = state.settings.goals?.[gl.dataset.goal];
    const v = prompt(`Goal weight (kg) for ${gl.dataset.goal}:`, cur ?? "");
    if (v !== null) {
      (state.settings.goals = state.settings.goals || {})[gl.dataset.goal] = parseFloat(v) || undefined;
      save(); render();
    }
    return;
  }
  const g = e.target.closest("[data-guide]");
  if (g) openGuide(g.dataset.guide);
});
document.addEventListener("change", e => {
  const c = e.target.closest("[data-check]");
  if (c) {
    const key = c.dataset.check, isX = key.startsWith("x");
    const d = isX ? -1 : +key.split("-")[0];
    if (navigator.vibrate) navigator.vibrate(15);
    state.week.data[key] = { ...(state.week.data[key] || {}), done: c.checked };
    if (!isX) {
      const m = meta();
      if (c.checked) {
        if (!m.dates[d]) m.dates[d] = iso(new Date());
        if (!m.sessions[d]) m.sessions[d] = { s: Date.now() };
        if (dayDone(d) && !m.sessions[d].e) {
          m.sessions[d].e = Date.now();
          if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
        }
      } else if (m.sessions[d]) delete m.sessions[d].e;
    }
    save(); render();
    if (c.checked && state.settings.autoRest) startTimer(REST[nameFor(key)] ?? state.settings.rest);
    return;
  }
  const f = e.target.closest("[data-field]");
  if (f) {
    const [key, field] = f.dataset.field.split(":");
    state.week.data[key] = { ...(state.week.data[key] || {}), [field]: f.value };
    save(); return;
  }
  const tg = e.target.closest("[data-target]");
  if (tg) {
    state.week.data[tg.dataset.target] = { ...(state.week.data[tg.dataset.target] || {}), target: tg.value };
    save(); return;
  }
  const dn = e.target.closest("[data-daynote]");
  if (dn) {
    (state.week.dayNotes = state.week.dayNotes || {})[+dn.dataset.daynote] = dn.value;
    save(); return;
  }
  const sw = e.target.closest("[data-setw],[data-setr]");
  if (sw) {
    const [key, i] = (sw.dataset.setw || sw.dataset.setr).split(":");
    const name = nameFor(key), before = statsFor(name).best;
    const v = ensureSets(key, targetFor(key));
    if (v.sets[+i]) v.sets[+i][sw.dataset.setw != null ? "w" : "r"] = sw.value;
    save();
    const after = statsFor(name).best;
    if (after != null && after > (before || 0)) toast(`New PR — ${name} ${after} kg`);
  }
});
document.addEventListener("input", e => {
  if (e.target.id === "libsearch") { searchQuery = e.target.value; render(); document.getElementById("libsearch").focus(); }
});
document.querySelectorAll("nav button").forEach(b => b.addEventListener("click", () => { currentTab = b.dataset.tab; wo = null; render(); }));

/* swipe between tabs */
let _tx = 0, _ty = 0;
document.addEventListener("touchstart", e => {
  if (e.target.closest(".modal, input, select, textarea, button")) return;
  _tx = e.touches[0].clientX; _ty = e.touches[0].clientY;
}, { passive: true });
document.addEventListener("touchend", e => {
  if (!_tx) return;
  const dx = e.changedTouches[0].clientX - _tx, dy = e.changedTouches[0].clientY - _ty;
  _tx = 0;
  if (Math.abs(dx) < 70 || Math.abs(dy) > 50) return;
  const tabs = ["0", "1", "2", "prog", "lib"];
  const i = tabs.indexOf(currentTab) + (dx < 0 ? 1 : -1);
  if (i >= 0 && i < tabs.length) { currentTab = tabs[i]; wo = null; render(); }
}, { passive: true });

/* ---------- voice notes ---------- */
let recording = null, recObj = null, recChunks = [];
async function toggleVoice(key) {
  if (recObj && recording === key) { recObj.stop(); return; }
  if (recObj) { recObj.stop(); }
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    recObj = new MediaRecorder(st); recChunks = []; recording = key;
    recObj.ondataavailable = e => recChunks.push(e.data);
    recObj.onstop = () => {
      const rd = new FileReader();
      rd.onload = () => {
        state.week.data[key] = { ...(state.week.data[key] || {}), voice: rd.result };
        save();
      };
      rd.readAsDataURL(new Blob(recChunks, { type: recObj.mimeType }));
      st.getTracks().forEach(t => t.stop());
      recObj = null; recording = null; render();
    };
    recObj.start(); render();
  } catch (e) { alert("Microphone unavailable or permission denied."); }
}


/* ---------- backup ---------- */
function exportJSON() {
  const blob = new Blob([JSON.stringify({ app: "gym-tracker", v: 2, exported: iso(new Date()), state }, null, 1)], { type: "application/json" });
  download(blob, "gym-tracker-backup.json");
}
function exportCSV() {
  const rows = [["week_start", "day", "exercise", "target", "done", "weight_kg", "notes"]];
  allWeeks().forEach(w => {
    const pl = planFor(w);
    pl.forEach((day, d) => day.items.forEach((it, i) => {
      const v = w.data[k(d, i)];
      if (v) rows.push([w.start, day.title.split(" ·")[0], it[0], it[1], v.done ? 1 : 0, v.weight ?? "", (v.notes || "").replace(/"/g, '""')]);
    }));
    Object.entries(w.extra || {}).forEach(([d, list]) => list.forEach(x => {
      const v = w.data["x" + x.id];
      if (v) rows.push([w.start, pl[d].title.split(" ·")[0], x.name, x.target || "", v.done ? 1 : 0, v.weight ?? "", (v.notes || "").replace(/"/g, '""')]);
    }));
  });
  const csv = rows.map(r => r.map(c => /[",\n]/.test(String(c)) ? `"${c}"` : c).join(",")).join("\n");
  download(new Blob([csv], { type: "text/csv" }), "gym-tracker-log.csv");
}
function download(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function importJSON(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const o = JSON.parse(r.result);
      const s = o.state || o;
      if (s.v !== 2 || !s.week || !Array.isArray(s.history)) throw 0;
      state = s; save(); render();
      alert("Backup imported.");
    } catch (e) { alert("Not a valid Gym Tracker backup file."); }
  };
  r.readAsText(file);
}

function finishWeek() {
  const { done, total } = weekTotals();
  if (done && !confirm(`Archive this week (${done}/${total} done) and start a fresh week?`)) return;
  if (done) state.history.push({ start: state.week.start, end: iso(new Date()), data: state.week.data, meta: state.week.meta, extra: state.week.extra, dayNotes: state.week.dayNotes, links: state.week.links, plan: state.week.plan || loadedProgram });
  state.week = { start: iso(new Date()), data: {}, meta: { dates: {}, sessions: {} }, extra: {}, dayNotes: {}, links: {} };
  save(); render();
}
/* seed this week at 90% of last session's weights (deload) */
function deload() {
  if (!confirm("Seed this week at 90% of your last logged weights?")) return;
  let n = 0;
  plans.forEach((day, d) => day.items.forEach((it, i) => {
    const s = statsFor(it[0]);
    if (s.last?.sets?.length) {
      const v = state.week.data[k(d, i)] || (state.week.data[k(d, i)] = {});
      v.sets = s.last.sets.map(x => ({ w: rnd25((+x.w || 0) * 0.9) || x.w, r: "", rpe: x.rpe }));
      n++;
    } else if (s.last?.weight != null) {
      const v = state.week.data[k(d, i)] || (state.week.data[k(d, i)] = {});
      v.sets = [{ w: rnd25(s.last.weight * 0.9), r: "" }];
      n++;
    }
  }));
  save(); render();
  toast(n ? `Deload seeded for ${n} lifts at 90%` : "No prior weights to deload from");
}
function setSetting(f, v) {
  state.settings[f] = f === "rest" ? +v : !!v;
  if (f === "wakeLock" && !v && wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
  if (f === "oled") document.body.classList.toggle("oled", !!v);
  save();
}

/* ---------- screen wake lock ---------- */
let wakeLock = null;
async function wake() {
  if (state.settings.wakeLock === false || !navigator.wakeLock) return;
  try { wakeLock = await navigator.wakeLock.request("screen"); } catch (e) {}
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) wake(); });

/* ---------- rest timer ---------- */
let tInt = null, endAt = 0, pausedLeft = 0;
const clock = () => document.getElementById("clock");
function showTime(sec) {
  clock().textContent = String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
}
function tick() {
  const r = Math.max(0, Math.round((endAt - Date.now()) / 1000));
  showTime(r);
  if (r <= 0) { clearInterval(tInt); tInt = null; alarm(); }
}
function startTimer(sec) {
  clearInterval(tInt); pausedLeft = 0;
  endAt = Date.now() + sec * 1000;
  showTime(sec);
  tInt = setInterval(tick, 250);
  document.getElementById("pausebtn").textContent = "Pause";
}
function pauseTimer() {
  if (tInt) {
    pausedLeft = Math.max(0, Math.round((endAt - Date.now()) / 1000));
    clearInterval(tInt); tInt = null;
    document.getElementById("pausebtn").textContent = "Resume";
  } else if (pausedLeft > 0) startTimer(pausedLeft);
}
function addTime(sec) {
  if (tInt) endAt += sec * 1000;
  else if (pausedLeft) pausedLeft += sec;
  showTime(tInt ? Math.max(0, Math.round((endAt - Date.now()) / 1000)) : pausedLeft);
}
function resetTimer() {
  clearInterval(tInt); tInt = null; pausedLeft = 0;
  showTime(state.settings.rest);
  document.getElementById("pausebtn").textContent = "Pause";
}
function alarm() {
  setTimeout(() => {
    const n = document.querySelector("[data-check]:not(:checked)")?.closest(".exercise");
    if (n) { n.classList.add("pulse"); n.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => n.classList.remove("pulse"), 3400); }
  }, 150);
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, .3, .6].forEach(t => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = 880;
      g.gain.setValueAtTime(.15, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + t + .25);
      o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + .25);
    });
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate([250, 100, 250]);
}

/* ---------- share card (PNG) ---------- */
function shareCard() {
  const { done, total } = weekTotals();
  const hist = state.history;
  let streak = 0;
  for (let i = hist.length - 1; i >= 0; i--) { if (weekDone(hist[i]) === weekCount(hist[i])) streak++; else break; }
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1350;
  const x = c.getContext("2d");
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, 1080, 1350);
  x.fillStyle = "#71d6a2"; x.font = "bold 44px sans-serif"; x.fillText("MY GYM TRACKER", 60, 100);
  x.fillStyle = "#9aabc2"; x.font = "30px sans-serif"; x.fillText("Week of " + nice(state.week.start), 60, 150);
  x.fillStyle = "#f4f7fb"; x.font = "bold 120px sans-serif"; x.fillText(`${done}/${total}`, 60, 300);
  x.fillStyle = "#9aabc2"; x.font = "28px sans-serif"; x.fillText("exercises completed", 60, 345);
  x.fillStyle = "#29364a"; x.fillRect(60, 380, 960, 26);
  x.fillStyle = "#71d6a2"; x.fillRect(60, 380, 960 * (done / total), 26);
  const vol = weekVolume(state.week);
  x.fillStyle = "#f4f7fb"; x.font = "bold 64px sans-serif"; x.fillText(vol ? `${vol} kg` : "—", 60, 500);
  x.fillStyle = "#9aabc2"; x.font = "28px sans-serif"; x.fillText("total volume this week", 60, 540);
  x.fillStyle = "#f4f7fb"; x.font = "bold 64px sans-serif"; x.fillText(`${streak} wk`, 60, 660);
  x.fillStyle = "#9aabc2"; x.font = "28px sans-serif"; x.fillText("perfect-week streak", 60, 700);
  x.fillStyle = "#71d6a2"; x.font = "bold 34px sans-serif"; x.fillText("TOP LIFTS", 60, 800);
  const top = Object.keys(guides).map(n => ({ n, s: statsFor(n) })).filter(t => t.s.best != null)
    .sort((a, b) => (b.s.e1rm || 0) - (a.s.e1rm || 0)).slice(0, 6);
  x.font = "30px sans-serif";
  top.forEach((t, i) => {
    x.fillStyle = "#f4f7fb"; x.fillText(t.n, 60, 860 + i * 56);
    x.fillStyle = "#f5b971"; x.fillText(`${t.s.best} kg`, 700, 860 + i * 56);
  });
  x.fillStyle = "#9aabc2"; x.font = "24px sans-serif"; x.fillText("Track. Progress. Repeat.", 60, 1290);
  c.toBlob(b => download(b, "gym-week.png"));
}

/* init at end of file */

/* ---------- workout mode ---------- */
let wo = null; // {day, list:[{key,name,target,ss}], idx}
function woList(d) {
  const order = state.settings.order?.[d] || plans[d].items.map((_, i) => i);
  const list = order.map(i => {
    const key = k(d, i);
    return { key, name: plans[d].items[i][0], target: state.week.data[key]?.target || plans[d].items[i][1], ss: !!state.week.links?.[d]?.[key] };
  });
  (state.week.extra?.[d] || []).forEach(x => list.push({ key: "x" + x.id, name: x.name, target: x.target || "2–3 sets", ss: false }));
  return list;
}
function startWorkout(d) {
  wo = { day: d, list: woList(d), idx: woList(d).findIndex(x => !state.week.data[x.key]?.done) };
  if (wo.idx < 0) wo.idx = 0;
  render();
}
function woLogSet() {
  const it = wo.list[wo.idx];
  const w = document.getElementById("wo-w").value, r = document.getElementById("wo-r").value;
  if (w === "" && r === "") return;
  const v = ensureSets(it.key, it.target);
  v.sets = v.sets.filter(s => s.w !== "" || s.r !== "");
  const before = statsFor(it.name).best;
  v.sets.push({ w, r });
  const after = statsFor(it.name).best || Math.max(before || 0, parseFloat(w) || 0);
  const t = parseTarget(it.target);
  const nSets = v.sets.length;
  if (after > (before || 0)) toast(`New PR — ${it.name} ${after} kg`);
  if (navigator.vibrate) navigator.vibrate(15);
  if (t && nSets >= t.sets) {
    v.done = true;
    const m = meta();
    if (!m.dates[wo.day]) m.dates[wo.day] = iso(new Date());
    if (!m.sessions[wo.day]) m.sessions[wo.day] = { s: Date.now() };
    if (dayDone(wo.day)) { m.sessions[wo.day].e = Date.now(); }
    save();
    woNext(true);
    return;
  }
  save();
  startTimer(REST[it.name] ?? state.settings.rest);
  render();
}
function woNext(finished) {
  const cur = wo.list[wo.idx];
  // superset: jump to partner with no rest prompt
  if (finished && cur.ss && wo.idx + 1 < wo.list.length) {
    wo.idx++;
    render();
    return;
  }
  if (finished) startTimer(REST[cur.name] ?? state.settings.rest);
  const nxt = wo.list.findIndex((x, i) => i > wo.idx && !state.week.data[x.key]?.done);
  wo.idx = nxt >= 0 ? nxt : wo.idx;
  render();
}
function woPrev() { if (wo.idx > 0) { wo.idx--; render(); } }
function woExit() { wo = null; render(); }
function renderWorkout() {
  const it = wo.list[wo.idx];
  const v = state.week.data[it.key] || {};
  const sets = (v.sets || []).filter(s => s.w !== "" || s.r !== "");
  const t = parseTarget(it.target);
  const lastW = sets.length ? sets[sets.length - 1].w : (statsFor(it.name).last?.weight ?? "");
  const chips = sets.map((s, i) => `<span class="setchip">${s.w || "—"}×${s.r || "—"}${s.rpe ? ` <i>R${s.rpe}</i>` : ""}</span>`).join("");
  const doneCt = wo.list.filter(x => state.week.data[x.key]?.done).length;
  const pm = typeof POSEMAP !== "undefined" ? POSEMAP[it.name] : null;
  return `<div class="card wo">
    <div class="wo-head"><div><div class="muted">Exercise ${wo.idx + 1} of ${wo.list.length} · ${doneCt} done</div>
      <h2>${esc(it.name)}</h2><div class="muted">${esc(it.target)}${it.ss ? ' · <span class="tag pri">SUPERSET — go straight to next, rest after</span>' : ""}</div></div>
      <button class="close-btn" onclick="woExit()">Exit</button></div>
    ${pm ? `<div class="diagram-box" style="margin:10px 0"><div id="poser"></div><div class="diagram-cap"><span id="pose-phase" class="tag pri">${esc(pm[2])}</span> <span class="small">${esc(guides[it.name]?.caption || "")}</span></div></div>` : ""}
    <div class="wo-sets">${chips || `<span class="muted">No sets logged yet</span>`}</div>
    <div class="wo-log">
      <input type="number" id="wo-w" min="0" step="0.5" inputmode="decimal" placeholder="kg" value="${esc(lastW)}">
      <input type="number" id="wo-r" min="0" step="1" inputmode="numeric" placeholder="reps" value="${esc(t?.reps ?? "")}">
      <button class="primary" onclick="woLogSet()">Log set</button>
    </div>
    <div class="actions" style="margin-top:12px">
      <button onclick="woPrev()">← Prev</button>
      <button data-rest="${REST[it.name] ?? state.settings.rest}">Rest ${REST[it.name] ?? state.settings.rest}s</button>
      <button onclick="woNext(true)">Done →</button>
    </div>
    <div class="small" style="margin-top:10px">${esc(guides[it.name]?.steps?.[0] || "")}</div>
  </div>`;
}

/* ---------- init ---------- */
document.getElementById("rest-sel").value = String(state.settings.rest);
document.getElementById("autorest").checked = !!state.settings.autoRest;
document.getElementById("wakelock").checked = state.settings.wakeLock !== false;
document.getElementById("oled").checked = !!state.settings.oled;
document.getElementById("prog-sel").value = state.settings.program || "full";
document.body.classList.toggle("oled", !!state.settings.oled);
applyProgram();
resetTimer();
render();
if (!(typeof matchMedia === "function" && matchMedia("(display-mode: standalone)").matches) && !localStorage.getItem("a2hsDismissed")) {
  const b = document.getElementById("a2hs");
  if (b) b.hidden = false;
}
if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
  navigator.serviceWorker.register("./sw.js").catch(() => {});
