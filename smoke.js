const fs = require("fs"), vm = require("vm");
const el = () => ({ textContent: "", innerHTML: "", value: "", checked: false, dataset: {},
  classList: { toggle() {}, add() {}, remove() {} }, style: {}, addEventListener() {},
  focus() {}, click() {}, closest() { return null; }, files: [], release() {}, firstChild: {} });
const els = {};
const ctx = {
  document: { querySelectorAll: () => [], getElementById: id => els[id] || (els[id] = el()),
    addEventListener() {}, createElement: () => el(), body: { style: {} }, hidden: true },
  localStorage: { _s: {}, getItem(k) { return this._s[k] ?? null; }, setItem(k, v) { this._s[k] = v; } },
  navigator: {}, window: {}, alert() {}, confirm: () => true, console,
  setInterval: () => 0, clearInterval() {}, setTimeout() {}, URL: { createObjectURL: () => "", revokeObjectURL() {} },
  requestAnimationFrame: () => 0, cancelAnimationFrame() {},
  FileReader: function () {}, Blob: function () {}, Date, Math, JSON, Object, Array, Set, String, Number, parseFloat, isNaN,
};
ctx.globalThis = ctx;
const code = ["guides.js", "guides-extra.js", "poser.js", "app.js"].map(f => fs.readFileSync(f, "utf8")).join("\n") + `
;currentTab='lib';render();currentTab='prog';render();currentTab='0';render();
if(Object.keys(guides).length!==31)throw Error('guides '+Object.keys(guides).length);
openGuide('Goblet squat');
if(!document.getElementById('exModalContent').innerHTML.includes('poser'))throw Error('no poser in modal');
openGuide('Pull-up');closeGuide();
openPicker(0);addExtra(0,'Kettlebell swing');addExtra(0,'Sled push 3x20m');
if(state.week.extra[0].length!==2)throw Error('extra');
state.week.data['x'+state.week.extra[0][0].id]={done:true,weight:'24',notes:'15,15,15'};
const t=weekTotals();if(t.total!==21||t.done!==1)throw Error('totals '+JSON.stringify(t));
if(weekVolume(state.week)!==1080)throw Error('vol '+weekVolume(state.week));
if(weekCount(state.week)!==21)throw Error('count');
removeExtra(0,state.week.extra[0][1].id);
if(state.week.extra[0].length!==1)throw Error('remove');
if(entriesFor('Kettlebell swing').length!==1)throw Error('entries');
finishWeek();
if(!state.history[0].extra)throw Error('extra not archived');
exportCSV();exportJSON();
console.log('SMOKE OK — guides:',Object.keys(guides).length,'poses:',Object.keys(POSES).length);`;
vm.createContext(ctx);
vm.runInContext(code, ctx);
