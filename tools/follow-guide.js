/* Solves scrambles using only what the guide teaches, to prove that the guide works.
   node tools/follow-guide.js 750 1         test 750 scrambles, random seed 1
   node tools/follow-guide.js 750 1 write   also pick the worked example and write js/full-solve.js */
const C = require("../js/cube-core.js"), fs = require("fs"), path = require("path");
const G = require("../js/guide-3x3.js");
const alg = (step, id) => C.parse(G.steps.find(s => s.id === step).cases.find(c => c.id === id).moves).join(" ");
const SIDES = ["F", "R", "B", "L"], turn = (m, n) => [[], [m], [m + "2"], [m + "'"]][n];
const look = C.look, center = (c, f) => look(c, f, f);
const rnd = seed => () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;

// A quarter of the test mixes use only the turns the page teaches; the example comes from those.
function scramble(r, n = 20, faces = "URFDLB") {
  const out = []; let last = "";
  while (out.length < n) { const f = faces[Math.floor(r() * faces.length)]; if (f === last) continue; last = f; out.push(f + ["", "'", "2"][Math.floor(r() * 3)]); }
  return out;
}
const petals = c => SIDES.filter(f => look(c, "U" + f, "U") === "D").length;
const crossed = c => SIDES.filter(f => look(c, "D" + f, "D") === "D" && look(c, "D" + f, f) === center(c, f)).length;
const slots = ["FR", "RB", "BL", "LF"];
const cornersIn = c => slots.filter(s => look(c, "D" + s, "D") === "D" && [...s].every(f => look(c, "D" + s, f) === center(c, f))).length;
const midIn = c => slots.filter(s => [...s].every(f => look(c, s, f) === center(c, f))).length;

// Shortest [whole-cube turn] + [top turn] + known sequence that raises the count.
function improve(c, count, algs, keep = () => true) {
  let best = null; const now = count(c);
  for (const a of algs) for (let y = 0; y < 4; y++) for (let u = 0; u < 4; u++) {
    const ms = [...turn("y", y), ...turn("U", u), ...C.parse(a)], n = C.apply(c, ms);
    if (count(n) > now && keep(n) && (!best || ms.length < best.length)) best = ms;
  }
  return best;
}
// Joins neighboring turns of the top or the whole cube. Sequences stay exactly as taught.
function tidy(ms) {
  const out = [], n = m => m.endsWith("2") ? 2 : m.endsWith("'") ? 3 : 1;
  for (const m of ms) {
    const p = out[out.length - 1];
    if (p && p[0] === m[0] && "Uy".includes(m[0])) { out.pop(); out.push(...turn(m[0], (n(p) + n(m)) % 4)); } else out.push(m);
  }
  return out;
}
function solve(start, only) { // only: ids of the steps to do, for the 4x4
  let c = start; const stages = [];
  const stage = (id, done, next) => {
    if (only && !only.includes(id)) return;
    const moves = []; let guard = 0;
    while (!done(c)) {
      if (++guard > 40) throw new Error("stuck at " + id);
      const m = next(c); if (!m) throw new Error("no move at " + id);
      moves.push(...m); c = C.apply(c, m);
    }
    stages.push({ step: id, moves });
  };
  stage("daisy", c => petals(c) === 4, c => improve(c, petals, ["mid-right", "mid-left", "bottom", "side-low", "side-top"].map(i => alg("daisy", i))));
  stage("cross", c => crossed(c) === 4, c => improve(c, crossed, ["F2"]));
  const kick = (c, count, moves) => { // free a trapped piece
    for (let y = 0; y < 4; y++) { const ms = [...turn("y", y), ...C.parse(moves)]; const s = C.apply(c, turn("y", y)); if (!slotOk(s, count)) return ms; }
  };
  const slotOk = (s, count) => (count === midIn ? [..."FR"].every(f => look(s, "FR", f) === center(s, f)) : look(s, "DFR", "D") === "D" && [..."FR"].every(f => look(s, "DFR", f) === center(s, f)));
  stage("corners", c => cornersIn(c) === 4, c => improve(c, cornersIn, ["right", "front", "up"].map(i => alg("corners", i))) || kick(c, cornersIn, alg("corners", "trapped")));
  stage("middle", c => midIn(c) === 4, c => improve(c, midIn, ["right", "left"].map(i => alg("middle", i))) || kick(c, midIn, alg("middle", "right")));
  const up = c => SIDES.filter(f => look(c, "U" + f, "U") === "U").join("");
  stage("yellow-cross", c => up(c).length === 4, c => {
    if (!up(c)) return C.parse(alg("yellow-cross", "dot"));
    const line = up(c) === "FB" || up(c) === "RL";
    for (let u = 0; u < 4; u++) { const s = up(C.apply(c, turn("U", u))); if (s === (line ? "RL" : "BL")) return [...turn("U", u), ...C.parse(alg("yellow-cross", line ? "line" : "corner"))]; }
  });
  const match = c => SIDES.filter(f => look(c, "U" + f, f) === center(c, f)).join("");
  stage("yellow-edges", c => match(c).length === 4, c => {
    for (const want of ["FRBL", "RB", "FB"]) for (let y = 0; y < 4; y++) for (let u = 0; u < 4; u++) {
      const pre = [...turn("U", u), ...turn("y", y)];
      if (match(C.apply(c, pre)) === want) return want === "FRBL" ? pre : [...pre, ...C.parse(alg("yellow-edges", "neighbors"))];
    }
  });
  const home = c => ["FR", "RB", "BL", "LF"].filter(s => [...C.pieceAt(c, "U" + s)].sort().join("") === ["U", ...[...s].map(f => center(c, f))].sort().join(""));
  stage("yellow-corners", c => home(c).length === 4, c => {
    if (!home(c).length) return C.parse(alg("yellow-corners", "one"));
    for (let y = 0; y < 4; y++) if (home(C.apply(c, turn("y", y))).includes("FR")) return [...turn("y", y), ...C.parse(alg("yellow-corners", "one"))];
  });
  stage("twist", C.isSolved, c => {
    const f = [..."UFR"].find(f => look(c, "UFR", f) === "U");
    return f === "R" ? C.parse(alg("twist", "right")) : f === "F" ? C.parse(alg("twist", "front")) : ["U"];
  });
  return stages;
}
module.exports = { solve, scramble, rnd, tidy, turn, crossed, midIn, cornersIn, SIDES, slots };
if (require.main === module) {
  // Every case shown on the page must end in the state the step promises.
  for (const s of G.steps) for (const k of s.cases) if (!s.base && !k.partial && !C.isSolved(C.apply(C.solved(), G.startOf(s, k) + " " + k.moves))) throw new Error(s.id + "/" + k.id);
  const N = +process.argv[2] || 750, r = rnd(+process.argv[3] || 42); let best = null, total = 0;
  for (let i = 0; i < N; i++) {
    const sc = i % 4 ? scramble(r) : scramble(r, 16, "URFDL"), st = solve(C.apply(C.solved(), sc)).map(s => ({ step: s.step, moves: tidy(s.moves) })), n = st.reduce((a, s) => a + s.moves.length, 0);
    total += n;
    if (!sc.some(m => m[0] === "B") && st.every(s => s.moves.length > 5) && (!best || n < best.n)) best = { n, sc, st };
  }
  if (!C.isSolved(C.apply(C.solved(), [...best.sc, ...best.st.flatMap(s => s.moves)]))) throw new Error("example does not solve");
  console.log(`${N} scrambles solved, average ${Math.round(total / N)} turns; example ${best.n}:`);
  for (const s of best.st) console.log(" ", s.step, s.moves.join(" "));
  console.log("  scramble", best.sc.join(" "));
  if (process.argv[4] === "write") fs.writeFileSync(path.join(__dirname, "../js/full-solve.js"),
    `/* Written by tools/follow-guide.js */\n(function (r) {\n  r.FullSolve3x3 = ${JSON.stringify({ scramble: best.sc.join(" "), stages: best.st.map(s => ({ step: s.step, moves: s.moves.join(" ") })) }, null, 2)};\n  if (typeof module !== "undefined") module.exports = r.FullSolve3x3;\n})(typeof window !== "undefined" ? window : globalThis);\n`);
}
