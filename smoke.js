const fs = require("fs"), vm = require("vm");
const el = () => ({ textContent: "", innerHTML: "", value: "", checked: false, dataset: {},
  classList: { toggle() {}, add() {}, remove() {} }, style: {}, addEventListener() {},
  focus() {}, click() {}, closest() { return null; }, files: [], release() {} });
const els = {};
const ctx = {
  document: { querySelectorAll: () => [], getElementById: id => els[id] || (els[id] = el()),
    addEventListener() {}, createElement: () => el(), body: { style: {} }, hidden: true },
  localStorage: { _s: {}, getItem(k) { return this._s[k] ?? null; }, setItem(k, v) { this._s[k] = v; } },
  navigator: {}, window: {}, alert() {}, confirm: () => true, console,
  setInterval: () => 0, clearInterval() {}, setTimeout() {}, URL: { createObjectURL: () => "", revokeObjectURL() {} },
  FileReader: function () {}, Blob: function () {}, Date, Math, JSON, Object, Array, Set, String, Number, parseFloat, isNaN,
};
ctx.globalThis = ctx;
const code = fs.readFileSync("guides.js", "utf8") + "\n" + fs.readFileSync("app.js", "utf8") + `
;currentTab='lib';render();currentTab='prog';render();currentTab='0';render();
openGuide('Goblet squat');closeGuide();
state.week.data['0-0']={done:true,weight:'10',notes:'10,10,10'};
state.week.meta={dates:{0:'2026-12-06'},sessions:{0:{s:Date.now()-300000,e:Date.now()}}};
save();render();
if(statsFor('Goblet squat').e1rm!==13.5)throw Error('e1rm '+statsFor('Goblet squat').e1rm);
if(weekVolume(state.week)!==300)throw Error('vol '+weekVolume(state.week));
if(!dayDone(0)===true){} 
finishWeek();render();
if(state.history[0].meta.sessions[0].e==null)throw Error('meta not archived');
document.getElementById('bw').value='80.5';logBW();
if(state.bw[0].w!==80.5)throw Error('bw');
currentTab='prog';render();currentTab='0';render();
exportCSV();exportJSON();
console.log('SMOKE OK — history:',state.history.length,'bw entries:',state.bw.length);`;
vm.createContext(ctx);
vm.runInContext(code, ctx);
