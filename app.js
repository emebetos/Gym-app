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
  "Lateral raise": 60, "Dead bug": 60, "Rowing intervals": 60
};
const parseReps = s => (String(s ?? "").match(/\d+(\.\d+)?/g) || []).map(Number);
const fmtMin = ms => { const m = Math.round(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m` : `${m} min`; };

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

const k = (d, i) => d + "-" + i;
const nameAt = (d, i) => plans[d].items[i][0];
const allWeeks = () => [...state.history, { start: state.week.start, data: state.week.data, meta: state.week.meta }];
const meta = () => state.week.meta || (state.week.meta = { dates: {}, sessions: {} });

/* all logged entries for an exercise name, oldest → newest */
function entriesFor(name) {
  const out = [];
  allWeeks().forEach(w => {
    plans.forEach((day, d) => day.items.forEach((it, i) => {
      if (it[0] !== name) return;
      const v = w.data[k(d, i)];
      if (v && (v.done || v.weight || v.notes))
        out.push({ week: w.start, weight: parseFloat(v.weight) || null, notes: v.notes || "", done: !!v.done });
    }));
  });
  return out;
}
function statsFor(name) {
  const e = entriesFor(name);
  const weights = e.map(x => x.weight).filter(w => w != null);
  let e1 = 0;
  e.forEach(x => {
    const r = parseReps(x.notes), m = r.length ? Math.max(...r) : 0;
    if (x.weight && m) e1 = Math.max(e1, x.weight * (1 + m / 30));
  });
  return { last: e[e.length - 1] || null, best: weights.length ? Math.max(...weights) : null, count: e.length, e1rm: e1 ? Math.round(e1 * 2) / 2 : null };
}
function weekVolume(w) {
  let v = 0;
  plans.forEach((day, d) => day.items.forEach((_, i) => {
    const x = w.data[k(d, i)]; if (!x) return;
    v += (parseFloat(x.weight) || 0) * parseReps(x.notes).reduce((a, b) => a + b, 0);
  }));
  return Math.round(v);
}
function dayDone(d, w = state.week) { return plans[d].items.every((_, i) => w.data[k(d, i)]?.done); }
/* simple progression: if last session hit target at weight w, suggest w + step */
function suggestion(name) {
  const s = statsFor(name);
  if (!s.last || s.last.weight == null || BODYWEIGHT.has(name)) return null;
  return Math.round((s.last.weight + (s.last.weight < 10 ? 1 : 2.5)) * 2) / 2;
}

/* ---------- tabs ---------- */
const DAYTAB = { 1: "0", 3: "1", 5: "2" };
let currentTab = DAYTAB[new Date().getDay()] || "0";
let searchQuery = "";

/* ---------- render ---------- */
function weekTotals() {
  let done = 0, total = 0;
  plans.forEach((day, d) => day.items.forEach((_, i) => { total++; if (state.week.data[k(d, i)]?.done) done++; }));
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
  if (currentTab === "lib") { main.innerHTML = renderLibrary(); return; }
  if (currentTab === "prog") { main.innerHTML = renderProgress(); return; }
  main.innerHTML = renderDay(Number(currentTab));
}

function renderDay(dayIdx) {
  const p = plans[dayIdx];
  const sess = state.week.meta?.sessions?.[dayIdx];
  const sessLine = sess?.s
    ? (sess.e
      ? `<span class="tag pri">Done in ${fmtMin(sess.e - sess.s)}</span>`
      : `<span class="tag">Session running · ${fmtMin(Date.now() - sess.s)}</span>`)
    : "";
  let out = `<div class="card"><h2>${p.title}</h2><div class="muted">${p.focus}</div>
    <div class="small" style="margin-top:8px">Warm up 5–7 min. Start light, move with control, stop on sharp pain.</div>
    ${sessLine ? `<div class="tag-row" style="margin-top:8px">${sessLine}</div>` : ""}`;
  p.items.forEach((it, i) => {
    const key = k(dayIdx, i), v = state.week.data[key] || {};
    const s = statsFor(it[0]), sug = suggestion(it[0]);
    let hint = "";
    if (s.last || sug) {
      hint = `<div class="hint">` +
        (s.last?.weight != null ? `Last: <b>${s.last.weight} kg</b>` : "") +
        (s.best != null ? ` · PR: <b class="pr">${s.best} kg</b>` : "") +
        (sug ? ` · Try: <b>${sug} kg</b>` : "") + `</div>`;
    }
    const rest = REST[it[0]] ?? state.settings.rest;
    out += `<div class="exercise">
      <div class="exhead">
        <input type="checkbox" data-check="${key}" ${v.done ? "checked" : ""}>
        <label>${esc(it[0])}<span class="muted" style="font-weight:400"> · ${esc(it[1])}</span></label>
        <button class="how-btn" data-rest="${rest}" title="Start ${rest}s rest timer">${rest}s</button>
        <button class="how-btn" data-guide="${esc(it[0])}">How-to</button>
      </div>${hint}
      <div class="fields">
        <div class="field"><span>Weight (kg)</span>
          <input type="number" min="0" step="0.5" placeholder="e.g. 10" value="${esc(v.weight ?? "")}" data-field="${key}:weight"></div>
        <div class="field"><span>Reps / notes</span>
          <input type="text" placeholder="e.g. 10, 10, 9" value="${esc(v.notes ?? "")}" data-field="${key}:notes"></div>
      </div></div>`;
  });
  return out + `</div>`;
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
  plans.forEach((day, d) => day.items.forEach((_, i) => { if (w.data[k(d, i)]?.done) n++; }));
  return n;
}

function renderProgress() {
  const { done, total } = weekTotals();
  const hist = state.history;
  const fullWeeks = hist.filter(w => weekDone(w) === total).length;
  let streak = 0;
  for (let i = hist.length - 1; i >= 0; i--) { if (weekDone(hist[i]) === total) streak++; else break; }
  const curVol = weekVolume(state.week), lastVol = hist.length ? weekVolume(hist[hist.length - 1]) : 0;

  let out = `<div class="card"><h2>Progress</h2>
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
      <span class="muted" style="flex:1;text-align:right">${weekDone(w)}/${total} done${vol ? ` · ${vol} kg` : ""}</span></div>`;
  }).join("") + `</div>
  <div class="small" style="margin-top:2px">A / B / C dots fill as you train — solid = day complete.</div>`;

  out += `<h3>Lifts over time</h3>`;
  Object.keys(guides).forEach(name => {
    const e = entriesFor(name), s = statsFor(name);
    if (!s.count) return;
    const weights = e.map(x => x.weight).filter(w => w != null);
    out += `<div class="prog-row"><div style="flex:1"><strong>${esc(name)}</strong>
      <div class="small">${s.best != null ? `PR ${s.best} kg · ` : ""}${s.e1rm ? `e1RM ~${s.e1rm} kg · ` : ""}${s.count} session${s.count > 1 ? "s" : ""} logged</div></div>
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
  document.getElementById("exModalContent").innerHTML = `
    <div class="modal-top"><div><h2>${esc(name)}</h2>
      <div class="muted">${esc(g.days)} · ${esc(g.equipment)}</div></div>
      <button class="close-btn" onclick="closeGuide()">Close</button></div>
    <div class="diagram-box">${g.diagram}<div class="diagram-cap">${esc(g.caption)}</div></div>
    <h3>Muscles Trained</h3><div class="tag-row">
      ${g.primary.map(m => `<span class="tag pri">Primary: ${esc(m)}</span>`).join("")}
      ${g.secondary.map(m => `<span class="tag">Secondary: ${esc(m)}</span>`).join("")}</div>
    <h3>Step-by-Step</h3><ol class="step-list">${g.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
    <h3>Breathing</h3><div class="callout">${esc(g.breathing)}</div>
    <h3>Common Mistakes &amp; Fixes</h3>
    ${g.mistakes.map(m => `<div class="mistake-item"><strong>Mistake:</strong> ${esc(m[0])}<br><strong>Fix:</strong> ${esc(m[1])}</div>`).join("")}
    <h3>Easier Alternative</h3><div class="callout">${esc(g.alternative)}</div>`;
  document.getElementById("exModal").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeGuide() {
  document.getElementById("exModal").classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- event delegation ---------- */
document.addEventListener("click", e => {
  wake();
  const r = e.target.closest("[data-rest]");
  if (r) { startTimer(+r.dataset.rest); return; }
  const g = e.target.closest("[data-guide]");
  if (g) openGuide(g.dataset.guide);
});
document.addEventListener("change", e => {
  const c = e.target.closest("[data-check]");
  if (c) {
    const [d, i] = c.dataset.check.split("-").map(Number);
    state.week.data[c.dataset.check] = { ...(state.week.data[c.dataset.check] || {}), done: c.checked };
    const m = meta();
    if (c.checked) {
      if (!m.dates[d]) m.dates[d] = iso(new Date());
      if (!m.sessions[d]) m.sessions[d] = { s: Date.now() };
      if (dayDone(d) && !m.sessions[d].e) {
        m.sessions[d].e = Date.now();
        if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
      }
    } else if (m.sessions[d]) delete m.sessions[d].e;
    save(); render();
    if (c.checked && state.settings.autoRest) startTimer(REST[nameAt(d, i)] ?? state.settings.rest);
    return;
  }
  const f = e.target.closest("[data-field]");
  if (f) {
    const [key, field] = f.dataset.field.split(":");
    state.week.data[key] = { ...(state.week.data[key] || {}), [field]: f.value };
    save();
  }
});
document.addEventListener("input", e => {
  if (e.target.id === "libsearch") { searchQuery = e.target.value; render(); document.getElementById("libsearch").focus(); }
});
document.querySelectorAll("nav button").forEach(b => b.addEventListener("click", () => { currentTab = b.dataset.tab; render(); }));


/* ---------- backup ---------- */
function exportJSON() {
  const blob = new Blob([JSON.stringify({ app: "gym-tracker", v: 2, exported: iso(new Date()), state }, null, 1)], { type: "application/json" });
  download(blob, "gym-tracker-backup.json");
}
function exportCSV() {
  const rows = [["week_start", "day", "exercise", "target", "done", "weight_kg", "notes"]];
  allWeeks().forEach(w => plans.forEach((day, d) => day.items.forEach((it, i) => {
    const v = w.data[k(d, i)];
    if (v) rows.push([w.start, day.title.split(" ·")[0], it[0], it[1], v.done ? 1 : 0, v.weight ?? "", (v.notes || "").replace(/"/g, '""')]);
  })));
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
  if (done) state.history.push({ start: state.week.start, end: iso(new Date()), data: state.week.data, meta: state.week.meta });
  state.week = { start: iso(new Date()), data: {}, meta: { dates: {}, sessions: {} } };
  save(); render();
}
function setSetting(f, v) {
  state.settings[f] = f === "rest" ? +v : !!v;
  if (f === "wakeLock" && !v && wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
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

/* ---------- init ---------- */
document.getElementById("rest-sel").value = String(state.settings.rest);
document.getElementById("autorest").checked = !!state.settings.autoRest;
document.getElementById("wakelock").checked = state.settings.wakeLock !== false;
resetTimer();
render();
if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
  navigator.serviceWorker.register("./sw.js").catch(() => {});
