const fs = require("fs");
const code = fs.readFileSync("poser.js", "utf8") + `
const errs = [];
Object.entries(POSEMAP).forEach(([name, [pa, pb]]) => {
  try {
    const s = drawFrame(POSES[pa], POSES[pb], 0.5);
    if (!s.includes("line") || !s.includes("circle")) errs.push(name + ":empty");
  } catch (e) { errs.push(name + ":" + e.message); }
});
console.log(errs.length ? errs.join("; ") : "all " + Object.keys(POSEMAP).length + " posemaps draw OK");
let uncov = Object.keys(guidesMock = {}).length;`;
new Function(code)();
