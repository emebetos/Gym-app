const fs = require("fs"), vm = require("vm");
const el = () => ({ textContent: "", innerHTML: "", value: "", checked: false, dataset: {},
  classList: { toggle() {}, add() {}, remove() {} }, style: {}, addEventListener() {},
  focus() {}, click() {}, closest() { return null; }, files: [] });
const els = {};
const ctx = {
  document: { querySelectorAll: () => [], getElementById: id => els[id] || (els[id] = el()),
    addEventListener() {}, createElement: () => el(), body: { style: {} } },
  localStorage: { _s: {}, getItem(k) { return this._s[k] ?? null; }, setItem(k, v) { this._s[k] = v; } },
  navigator: {}, window: {}, alert() {}, confirm: () => true, console,
  setInterval: () => 0, clearInterval() {}, setTimeout() {}, URL: { createObjectURL: () => "", revokeObjectURL() {} },
  FileReader: function () {}, Blob: function () {}, Date, Math, JSON, Object, Array, Set, String, Number, parseFloat, isNaN,
};
ctx.globalThis = ctx;
const code = fs.readFileSync("guides.js", "utf8") + "\n" + fs.readFileSync("app.js", "utf8") + `
;currentTab='lib';render();currentTab='prog';render();currentTab='0';render();
openGuide('Goblet squat');closeGuide();
state.week.data['0-0']={done:true,weight:'10',notes:'10,10,10'};save();
finishWeek();render();
exportCSV();exportJSON();
const s=statsFor('Goblet squat');if(s.best!==10)throw Error('stats '+JSON.stringify(s));
if(suggestion('Goblet squat')!==12.5)throw Error('sug '+suggestion('Goblet squat'));
console.log('SMOKE OK — history:',state.history.length,'streakCheck done');`;
vm.createContext(ctx);
vm.runInContext(code, ctx);
