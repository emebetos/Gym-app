/* Animated stick-figure poser. Each pose = 13 joints:
   [head, neck, hip, shL, elL, haL, shR, elR, haR, knL, ftL, knR, ftR] */
"use strict";
const POSES = {
  stand:    { j: [[180,30],[180,50],[180,100],[168,54],[162,78],[158,100],[192,54],[198,78],[202,100],[172,136],[170,172],[188,136],[190,172]] },
  goblet:   { j: [[180,30],[180,50],[180,100],[168,54],[164,72],[170,62],[192,54],[196,72],[190,62],[172,136],[170,172],[188,136],[190,172]], prop: { kb: [180,60] } },
  squat:    { j: [[182,72],[178,90],[184,124],[168,94],[158,112],[172,92],[194,94],[200,112],[188,92],[162,134],[166,172],[202,134],[198,172]], prop: { kb: [180,90] } },
  squatBar: { j: [[182,72],[178,90],[184,124],[168,94],[158,116],[172,92],[194,94],[200,116],[188,92],[162,134],[166,172],[202,134],[198,172]], prop: { bar: [136,224,84] } },
  standBar: { j: [[180,30],[180,50],[180,100],[168,54],[162,74],[170,52],[192,54],[198,74],[190,52],[172,136],[170,172],[188,136],[190,172]], prop: { bar: [136,224,46] } },
  hinge:    { j: [[140,84],[152,92],[200,110],[150,96],[152,122],[152,146],[164,96],[166,122],[166,146],[204,146],[200,172],[216,146],[216,172]], prop: { db: 1 } },
  dlBottom: { j: [[140,80],[152,88],[196,104],[150,92],[152,118],[152,140],[164,92],[166,118],[166,140],[206,140],[202,172],[216,140],[216,172]], prop: { bar: [142,176,140] } },
  dlTop:    { j: [[180,30],[180,50],[180,100],[168,54],[162,80],[160,100],[192,54],[198,80],[200,100],[172,136],[170,172],[188,136],[190,172]], prop: { bar: [140,220,100] } },
  plank:    { j: [[84,124],[96,130],[185,140],[104,132],[104,148],[104,158],[112,132],[112,148],[112,158],[238,136],[264,152],[244,140],[270,156]] },
  carry1:   { j: [[180,30],[180,50],[180,100],[168,54],[164,80],[162,102],[192,54],[196,80],[198,102],[172,140],[160,172],[192,132],[208,168]], prop: { db: 1 } },
  carry2:   { j: [[180,30],[180,50],[180,100],[168,54],[164,80],[162,102],[192,54],[196,80],[198,102],[170,132],[150,168],[188,140],[196,172]], prop: { db: 1 } },
  lpOut:    { j: [[92,138],[104,144],[158,152],[110,148],[136,156],[164,160],[118,144],[142,152],[168,158],[232,116],[284,92],[240,124],[292,100]], prop: { plate: [300,60,18,80] } },
  lpIn:     { j: [[92,138],[104,144],[158,152],[110,148],[136,156],[164,160],[118,144],[142,152],[168,158],[196,118],[258,92],[204,126],[266,100]], prop: { plate: [300,60,18,80] } },
  ohpRack:  { j: [[180,36],[180,56],[180,104],[168,60],[156,66],[162,52],[192,60],[204,66],[198,52],[172,140],[170,172],[188,140],[190,172]], prop: { bar: [150,210,50] } },
  ohpTop:   { j: [[180,36],[180,56],[180,104],[168,60],[156,44],[168,26],[192,60],[204,44],[192,26],[172,140],[170,172],[188,140],[190,172]], prop: { bar: [148,212,22] } },
  seatRack: { j: [[180,40],[180,60],[182,110],[168,64],[156,70],[162,56],[192,64],[204,70],[198,56],[174,144],[170,172],[190,144],[192,172]], prop: { db: 1, bench: [150,112,60,60] } },
  seatTop:  { j: [[180,40],[180,60],[182,110],[168,64],[156,46],[168,28],[192,64],[204,46],[192,28],[174,144],[170,172],[190,144],[192,172]], prop: { db: 1, bench: [150,112,60,60] } },
  latUp:    { j: [[180,46],[180,64],[182,112],[168,68],[158,46],[158,26],[192,68],[202,46],[202,26],[176,144],[172,170],[190,144],[192,170]], prop: { bar: [142,218,22], bench: [150,112,60,60] } },
  latDown:  { j: [[180,46],[180,64],[182,112],[168,68],[152,84],[166,70],[192,68],[208,84],[194,70],[176,144],[172,170],[190,144],[192,170]], prop: { bar: [152,208,70], bench: [150,112,60,60] } },
  rowReach: { j: [[132,78],[144,88],[176,128],[146,92],[172,100],[198,104],[156,88],[180,96],[204,102],[204,116],[212,152],[214,112],[220,148]], prop: { cable: [256,104] } },
  rowPull:  { j: [[146,72],[156,80],[174,128],[160,84],[158,108],[172,96],[166,82],[168,104],[180,94],[204,118],[212,154],[214,114],[220,150]], prop: { cable: [256,104] } },
  lungeDn:  { j: [[182,58],[182,76],[186,126],[170,80],[164,102],[160,122],[194,80],[200,102],[204,122],[150,140],[150,172],[212,150],[240,168]], prop: { db: 1 } },
  hipLow:   { j: [[134,106],[146,112],[196,140],[150,114],[166,126],[186,136],[156,110],[172,122],[192,132],[230,122],[236,172],[240,126],[246,172]], prop: { bench: [92,96,42,58] } },
  hipTop:   { j: [[134,98],[146,104],[202,106],[150,106],[166,112],[188,110],[156,102],[172,108],[194,106],[230,118],[236,172],[240,120],[246,172]], prop: { bench: [92,96,42,58] } },
  pallofIn: { j: [[186,36],[186,56],[186,104],[174,60],[168,74],[172,64],[198,60],[200,74],[196,64],[178,140],[176,172],[194,140],[196,172]], prop: { cable: [40,66] } },
  pallofOut:{ j: [[186,36],[186,56],[186,104],[174,60],[194,66],[212,66],[198,60],[216,66],[228,66],[178,140],[176,172],[194,140],[196,172]], prop: { cable: [40,66] } },
  stepUp:   { j: [[172,44],[174,62],[176,106],[164,66],[160,88],[158,108],[184,66],[188,88],[190,108],[164,140],[150,172],[192,104],[206,132]], prop: { box: [190,132,64,40], db: 1 } },
  stepTop:  { j: [[204,20],[206,38],[208,72],[196,42],[192,64],[190,84],[216,42],[220,64],[222,84],[200,104],[196,140],[212,104],[214,132]], prop: { box: [190,132,64,40], db: 1 } },
  benchDn:  { j: [[88,92],[102,96],[176,100],[106,98],[120,108],[132,94],[114,96],[128,104],[140,92],[192,124],[198,168],[200,120],[206,168]], prop: { bench: [70,104,150,10], db: 1 } },
  benchUp:  { j: [[88,92],[102,96],[176,100],[106,98],[116,80],[130,62],[114,96],[124,76],[138,60],[192,124],[198,168],[200,120],[206,168]], prop: { bench: [70,104,150,10], db: 1 } },
  benchBarDn:{j: [[88,92],[102,96],[176,100],[106,98],[120,106],[136,92],[114,96],[128,102],[142,90],[192,124],[198,168],[200,120],[206,168]], prop: { bench: [70,104,150,10], bar: [126,154,90] } },
  benchBarUp:{j: [[88,92],[102,96],[176,100],[106,98],[114,78],[130,58],[114,96],[122,74],[140,58],[192,124],[198,168],[200,120],[206,168]], prop: { bench: [70,104,150,10], bar: [110,180,58] } },
  inclDn:   { j: [[118,80],[130,88],[172,114],[134,90],[134,106],[146,92],[142,88],[144,102],[154,90],[188,148],[194,172],[196,144],[202,172]], prop: { bench2: [182,152,110,64], db: 1 } },
  inclUp:   { j: [[118,80],[130,88],[172,114],[134,90],[128,72],[144,54],[142,88],[136,68],[152,52],[188,148],[194,172],[196,144],[202,172]], prop: { bench2: [182,152,110,64], db: 1 } },
  csrHang:  { j: [[256,78],[244,86],[182,116],[238,90],[238,116],[238,140],[248,88],[248,114],[248,138],[170,142],[162,172],[178,140],[170,172]], prop: { bench2: [176,122,266,68], db: 1 } },
  csrPull:  { j: [[256,78],[244,86],[182,116],[238,90],[226,100],[222,88],[248,88],[236,98],[230,86],[170,142],[162,172],[178,140],[170,172]], prop: { bench2: [176,122,266,68], db: 1 } },
  raiseDn:  { j: [[180,30],[180,50],[180,100],[168,54],[162,80],[156,104],[192,54],[198,80],[204,104],[172,136],[170,172],[188,136],[190,172]], prop: { db: 1 } },
  raiseUp:  { j: [[180,30],[180,50],[180,100],[168,54],[140,62],[108,64],[192,54],[220,62],[252,64],[172,136],[170,172],[188,136],[190,172]], prop: { db: 1 } },
  bugA:     { j: [[92,142],[108,146],[184,150],[114,148],[108,124],[104,98],[120,146],[114,122],[110,96],[206,118],[206,146],[218,120],[218,148]] },
  bugB:     { j: [[92,142],[108,146],[184,150],[114,148],[92,134],[70,120],[120,146],[114,122],[110,96],[236,138],[282,146],[218,120],[218,148]] },
  ergCatch: { j: [[118,82],[130,92],[172,128],[136,94],[172,102],[206,106],[146,90],[180,98],[212,104],[202,112],[210,150],[212,108],[218,146]], prop: { cable: [260,106] } },
  ergBack:  { j: [[148,70],[158,78],[172,130],[162,82],[160,104],[174,94],[168,80],[168,102],[182,92],[202,114],[210,152],[212,110],[218,148]], prop: { cable: [260,106] } },
  hang:     { j: [[180,66],[180,80],[180,122],[168,84],[162,58],[164,32],[192,84],[198,58],[196,32],[176,146],[174,170],[186,146],[188,170]], prop: { bar: [144,216,28] } },
  chinUp:   { j: [[180,42],[180,56],[180,100],[168,60],[150,72],[164,34],[192,60],[210,72],[196,34],[176,124],[174,150],[186,124],[188,150]], prop: { bar: [144,216,28] } },
  rowBar:   { j: [[140,84],[152,92],[200,110],[150,96],[152,122],[152,146],[164,96],[166,122],[166,146],[204,146],[200,172],[216,146],[216,172]], prop: { bar: [140,180,146] } },
  rowBarUp: { j: [[140,84],[152,92],[200,110],[150,96],[142,104],[158,100],[164,96],[170,102],[186,98],[204,146],[200,172],[216,146],[216,172]], prop: { bar: [148,196,98] } },
  swingBack:{ j: [[146,86],[158,94],[200,108],[156,98],[172,110],[190,120],[168,96],[182,108],[198,118],[204,144],[200,172],[214,144],[214,172]], prop: { kb: [196,126] } },
  swingTop: { j: [[180,30],[180,50],[180,100],[168,54],[188,58],[208,62],[192,54],[212,58],[232,62],[172,136],[170,172],[188,136],[190,172]], prop: { kb: [236,64] } },
  jumpUp:   { j: [[180,18],[180,38],[180,88],[168,42],[150,34],[132,26],[192,42],[210,34],[228,26],[174,124],[168,146],[190,124],[194,146]] },
  slamUp:   { j: [[180,30],[180,50],[180,100],[168,54],[160,36],[166,20],[192,54],[200,36],[194,20],[172,136],[170,172],[188,136],[190,172]], prop: { ball: [180,16] } },
  slamDn:   { j: [[186,76],[182,92],[188,126],[172,96],[186,112],[204,122],[196,96],[204,110],[216,120],[168,136],[170,172],[206,136],[202,172]], prop: { ball: [222,130] } },
  bssUp:    { j: [[204,38],[204,58],[204,108],[192,62],[188,84],[186,104],[216,62],[220,84],[222,104],[238,134],[238,172],[158,116],[112,116]], prop: { bench: [60,118,54,54], db: 1 } },
  bssDn:    { j: [[204,56],[204,76],[206,132],[192,80],[188,100],[186,118],[216,80],[220,100],[222,118],[240,148],[240,172],[148,132],[110,118]], prop: { bench: [60,118,54,54], db: 1 } },
  dipTop:   { j: [[180,52],[180,72],[180,116],[168,76],[166,98],[166,118],[192,76],[194,98],[194,118],[176,140],[198,152],[184,138],[206,148]], prop: { bars: [[150,120],[210,120]] } },
  dipDn:    { j: [[180,72],[180,92],[180,134],[168,96],[158,108],[166,120],[192,96],[202,108],[194,120],[176,156],[198,166],[184,154],[206,162]], prop: { bars: [[150,122],[210,122]] } },
  chopHi:   { j: [[176,36],[176,56],[178,104],[164,60],[190,48],[212,38],[188,60],[210,50],[226,42],[170,140],[168,172],[188,140],[190,172]], prop: { cable: [262,30] } },
  chopLo:   { j: [[176,36],[176,56],[178,104],[164,60],[152,88],[140,112],[188,60],[168,84],[152,108],[170,140],[168,172],[188,140],[190,172]], prop: { cable: [262,30] } },
};
/* exercise name -> [poseA, poseB, labelA, labelB] */
const POSEMAP = {
  "Goblet squat": ["goblet", "squat", "Tall & braced", "Elbows inside knees"],
  "Dumbbell bench press": ["benchUp", "benchDn", "Press up", "Lower to chest"],
  "Seated cable row": ["rowReach", "rowPull", "Full reach", "Pull to ribs"],
  "Dumbbell Romanian deadlift": ["dlTop", "hinge", "Stand tall", "Hips back"],
  "Plank": ["plank", "plank", "Hold", "Hold"],
  "Farmer's carry": ["carry1", "carry2", "Step", "Step"],
  "Leg press": ["lpOut", "lpIn", "Press out", "Control down"],
  "Dumbbell shoulder press": ["seatRack", "seatTop", "At ears", "Press overhead"],
  "Lat pulldown": ["latUp", "latDown", "Full stretch", "Bar to chest"],
  "Reverse lunge": ["stand", "lungeDn", "Stand tall", "90 / 90"],
  "Hip thrust": ["hipLow", "hipTop", "Hips low", "Tabletop squeeze"],
  "Pallof press": ["pallofIn", "pallofOut", "At sternum", "Press & resist"],
  "Dumbbell step-up": ["stepUp", "stepTop", "Foot on box", "Drive through heel"],
  "Incline dumbbell press": ["inclDn", "inclUp", "Upper chest", "Press up"],
  "Chest-supported row": ["csrHang", "csrPull", "Arms hang", "Elbows to hips"],
  "Lateral raise": ["raiseDn", "raiseUp", "At sides", "Shoulder height"],
  "Dead bug": ["bugA", "bugB", "Back flat", "Extend opposite"],
  "Rowing intervals": ["ergCatch", "ergBack", "Catch", "Drive"],
  "Barbell back squat": ["standBar", "squatBar", "Unrack tall", "Below parallel"],
  "Barbell deadlift": ["dlBottom", "dlTop", "Set & slack out", "Stand tall"],
  "Barbell bench press": ["benchBarDn", "benchBarUp", "Touch chest", "Lock out"],
  "Overhead press": ["ohpRack", "ohpTop", "At shoulders", "Press overhead"],
  "Pull-up": ["hang", "chinUp", "Dead hang", "Chin over bar"],
  "Bent-over barbell row": ["rowBar", "rowBarUp", "Hinge, bar low", "Bar to ribs"],
  "Kettlebell swing": ["swingBack", "swingTop", "Hike back", "Snap hips"],
  "Box jump": ["squat", "jumpUp", "Load hips", "Explode & land soft"],
  "Medicine ball slam": ["slamUp", "slamDn", "Ball overhead", "Slam & hinge"],
  "Bulgarian split squat": ["bssUp", "bssDn", "Tall stance", "Rear knee drops"],
  "Jump squat": ["squat", "jumpUp", "Load", "Explode"],
  "Dip": ["dipTop", "dipDn", "Locked out", "90 deg elbows"],
  "Cable woodchop": ["chopHi", "chopLo", "High anchor", "Rotate through"],
};

/* ---------- renderer & animation ---------- */
let poser = null; // {raf, t, dir, playing, speed, els, a, b, labels}
const LIMBS = [["neck", "hip"], ["shL", "elL"], ["elL", "haL"], ["shR", "elR"], ["elR", "haR"], ["hip", "knL"], ["knL", "ftL"], ["hip", "knR"], ["knR", "ftR"]];
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

function poseAt(a, b, t) {
  const e = ease(t);
  const j = {};
  for (const name of ["head", "neck", "hip", "shL", "elL", "haL", "shR", "elR", "haR", "knL", "ftL", "knR", "ftR"])
    j[name] = 0;
  const idx = ["head", "neck", "hip", "shL", "elL", "haL", "shR", "elR", "haR", "knL", "ftL", "knR", "ftR"];
  const out = {};
  idx.forEach((n, i) => {
    out[n] = [a.j[i][0] + (b.j[i][0] - a.j[i][0]) * e, a.j[i][1] + (b.j[i][1] - a.j[i][1]) * e];
  });
  return out;
}

function drawProp(svg, prop, j, t) {
  if (!prop) return;
  const W = "#f5b971", L = "#2a3850";
  if (prop.bench) { const [x, y, w, h] = prop.bench; svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${L}" rx="4"/>`; }
  if (prop.bench2) { const [x1, y1, x2, y2] = prop.bench2; svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${L}" stroke-width="8" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x1}" y2="172" stroke="${L}" stroke-width="5"/><line x1="${x2}" y1="${y2}" x2="${x2}" y2="172" stroke="${L}" stroke-width="5"/>`; }
  if (prop.box) { const [x, y, w, h] = prop.box; svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${L}" rx="4"/>`; }
  if (prop.plate) { const [x, y, w, h] = prop.plate; svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${W}" rx="4"/>`; }
  if (prop.cable) svg += `<line x1="${prop.cable[0]}" y1="${prop.cable[1]}" x2="${(j.haL[0] + j.haR[0]) / 2}" y2="${(j.haL[1] + j.haR[1]) / 2}" stroke="${W}" stroke-width="2"/><circle cx="${prop.cable[0]}" cy="${prop.cable[1]}" r="4" fill="${W}"/>`;
  if (prop.bar) { const [x1, x2, y] = prop.bar; svg += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${W}" stroke-width="4"/><rect x="${x1 - 5}" y="${y - 9}" width="6" height="18" rx="2" fill="${W}"/><rect x="${x2 - 1}" y="${y - 9}" width="6" height="18" rx="2" fill="${W}"/>`; }
  if (prop.db) { svg += `<rect x="${j.haL[0] - 7}" y="${j.haL[1] - 4}" width="14" height="8" rx="3" fill="${W}"/><rect x="${j.haR[0] - 7}" y="${j.haR[1] - 4}" width="14" height="8" rx="3" fill="${W}"/>`; }
  if (prop.kb) svg += `<circle cx="${prop.kb[0]}" cy="${prop.kb[1]}" r="8" fill="${W}"/>`;
  if (prop.ball) svg += `<circle cx="${prop.ball[0]}" cy="${prop.ball[1]}" r="9" fill="${W}"/>`;
  if (prop.bars) prop.bars.forEach(([x, y]) => { svg += `<line x1="${x - 14}" y1="${y}" x2="${x + 14}" y2="${y}" stroke="${L}" stroke-width="5"/><line x1="${x}" y1="${y}" x2="${x}" y2="172" stroke="${L}" stroke-width="5"/>`; });
  return svg;
}

function drawFrame(a, b, t) {
  const j = poseAt(a, b, t);
  const A = "#71d6a2";
  let s = `<line x1="16" y1="172" x2="344" y2="172" stroke="#2a3850" stroke-width="2"/>`;
  s = drawProp(s, a.prop || b.prop, j, t) || s;
  LIMBS.forEach(([p, q]) => { s += `<line x1="${j[p][0]}" y1="${j[p][1]}" x2="${j[q][0]}" y2="${j[q][1]}" stroke="${A}" stroke-width="3" stroke-linecap="round"/>`; });
  s += `<circle cx="${j.head[0]}" cy="${j.head[1]}" r="9" fill="none" stroke="${A}" stroke-width="3"/>`;
  return s;
}

function stopPoser() { if (poser) { cancelAnimationFrame(poser.raf); poser = null; } }

function startPoser(container, map) {
  stopPoser();
  const [pa, pb, la, lb] = map;
  const a = POSES[pa], b = POSES[pb];
  container.innerHTML = `<svg viewBox="0 0 360 190" style="width:100%;max-height:200px;display:block" id="poser-svg"></svg>`;
  poser = { t: 0, dir: 1, playing: pa !== pb, speed: 1, last: 0, svg: container.firstChild, a, b, la, lb };
  const svg = poser.svg;
  function frame(ts) {
    if (!poser || !document.body.contains(poser.svg)) { stopPoser(); return; }
    const dt = poser.last ? (ts - poser.last) / 1000 : 0;
    poser.last = ts;
    if (poser.playing) {
      poser.t += poser.dir * dt * 0.55 * poser.speed;
      if (poser.t >= 1) { poser.t = 1; poser.dir = -1; }
      if (poser.t <= 0) { poser.t = 0; poser.dir = 1; }
      const sc = document.getElementById("pose-scrub");
      if (sc) sc.value = Math.round(poser.t * 100);
    }
    svg.innerHTML = drawFrame(poser.a, poser.b, poser.t);
    const ph = document.getElementById("pose-phase");
    if (ph) ph.textContent = poser.t < .5 ? poser.la : poser.lb;
    poser.raf = requestAnimationFrame(frame);
  }
  poser.raf = requestAnimationFrame(frame);
  const play = document.getElementById("pose-play");
  if (play) play.onclick = () => { poser.playing = !poser.playing; poser.last = 0; play.textContent = poser.playing ? "Pause" : "Play"; };
  const scrub = document.getElementById("pose-scrub");
  if (scrub) scrub.oninput = () => { poser.playing = false; if (play) play.textContent = "Play"; poser.t = scrub.value / 100; };
  const spd = document.getElementById("pose-speed");
  if (spd) spd.onchange = () => { poser.speed = +spd.value; };
}
