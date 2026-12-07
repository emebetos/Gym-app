const fs = require("fs"), vm = require("vm");
const el = () => ({ textContent: "", innerHTML: "", value: "", checked: false, dataset: {},
  classList: { toggle() {}, add() {}, remove() {}, contains: () => false }, style: {}, addEventListener() {},
  focus() {}, click() {}, closest() { return null; }, files: [], release() {}, firstChild: {},
  querySelector: () => null, scrollIntoView() {}, getContext: () => null });
const els = {};
const ctx = {
  document: { querySelectorAll: () => [], querySelector: () => null, getElementById: id => els[id] || (els[id] = el()),
    addEventListener() {}, createElement: () => el(), body: { style: {}, classList: { toggle() {} }, contains: () => false }, hidden: true },
  localStorage: { _s: {}, getItem(k) { return this._s[k] ?? null; }, setItem(k, v) { this._s[k] = v; } },
  navigator: {}, window: {}, alert() {}, confirm: () => true, console, Audio: function(){ return {play(){}}; },
  setInterval: () => 0, clearInterval() {}, setTimeout: f => 0, clearTimeout() {}, URL: { createObjectURL: () => "", revokeObjectURL() {} },
  matchMedia: () => ({ matches: false }),requestAnimationFrame: () => 0, cancelAnimationFrame() {},
  FileReader: function () {}, Blob: function () {}, Date, Math, JSON, Object, Array, Set, String, Number, parseFloat, isNaN,
};
ctx.globalThis = ctx;
const code = ["guides.js", "guides-extra.js", "poser.js", "app.js"].map(f => fs.readFileSync(f, "utf8")).join("\n") + `
;currentTab='lib';render();currentTab='prog';render();currentTab='0';render();
openGuide('Goblet squat');
if(!document.getElementById('exModalContent').innerHTML.includes('poser'))throw Error('no poser');
closeGuide();
/* set logging */
let v=ensureSets('0-0','3 × 10');
if(v.sets.length!==3)throw Error('seed '+v.sets.length);
v.sets=[{w:'10',r:'10',rpe:8},{w:'10',r:'10',rpe:8},{w:'10',r:'10',rpe:8}];
state.week.data['0-0'].done=true;
if(weekVolume(state.week)!==300)throw Error('vol '+weekVolume(state.week));
if(statsFor('Goblet squat').e1rm!==13.5)throw Error('e1rm '+statsFor('Goblet squat').e1rm);
const sg=suggestion('Goblet squat','3 × 10');if(!sg.up||sg.w!==12.5)throw Error('sug '+JSON.stringify(sg));
if(warmups(60)!=='WU: 25×8 · 35×5 · 47.5×3')throw Error('wu '+warmups(60));
/* extras + totals */
addExtra(0,'Kettlebell swing');
let t2=weekTotals();if(t2.total!==20||t2.done!==1)throw Error('tot '+JSON.stringify(t2));
/* day note + target override */
state.week.data['0-1']={target:'4 × 8'};
if(targetFor('0-1')!=='4 × 8')throw Error('targetFor');
state.week.dayNotes={0:'felt strong'};
/* workout mode */
startWorkout(0);
if(wo.list[0].key!=='0-0')throw Error('wo list '+wo.list[0].key);
wo.idx=1;
document.getElementById('wo-w').value='15';document.getElementById('wo-r').value='10';
woLogSet();
let sets=state.week.data['0-1'].sets.filter(s=>s.w!==''||s.r!=='');
if(sets.length!==1||sets[0].w!=='15')throw Error('wolog '+JSON.stringify(sets));
woExit();
/* calendar + finish */
finishWeek();
if(!state.history[0].dayNotes||!state.history[0].extra)throw Error('archive fields');
render();currentTab='prog';render();
exportCSV();exportJSON();
  /* program switch */
  switchProgram('str');
  if(plans[0].items[0][0]!=='Barbell back squat')throw Error('program '+plans[0].items[0][0]);
  if(planFor(state.week)!==plansAlt)throw Error('planFor');
  render();
  /* coverage */
  state.week.data['0-0']={sets:[{w:'100',r:'6'}],done:true};
  const cov=muscleCoverage();if(cov.Legs<1)throw Error('cov '+JSON.stringify(cov));
  /* deload */
  deload();
  if(!state.week.data['0-0'].sets[0].w||+state.week.data['0-0'].sets[0].w>=100)throw Error('deload');
  /* goals */
  state.settings.goals={'Barbell back squat':120};
  currentTab='prog';render();
  if(!document.getElementById('workout').innerHTML.includes('data-goal'))throw Error('goal');
  switchProgram('full');
  console.log('SMOKE OK');`;
vm.createContext(ctx);
vm.runInContext(code, ctx);
