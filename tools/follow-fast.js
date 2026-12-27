/* Solves scrambles using only the faster method the page teaches.
   node tools/follow-fast.js 200 1         test 200 scrambles, random seed 1
   node tools/follow-fast.js 200 1 write   also solve the page's example mix and write js/fast-solve.js */
const C = require("../js/cube-core.js"), G = require("../js/guide-cfop.js"), fs = require("fs"), path = require("path");
const { scramble, rnd, tidy, turn, crossed, SIDES, slots } = require("./follow-guide.js");
const look = C.look, seqs = id => G.steps.find(s => s.id === id).cases, centers = c => Object.fromEntries(SIDES.map(f => [f, look(c, f, f)]));

// Cross: shortest answer, searched on the four white edges alone.
const TURNS = [..."URFDL"].flatMap(f => [f, f + "'", f + "2"]);
const EDGES = [..."FRBL"].flatMap(f => ["U" + f, "D" + f]).concat(slots).flatMap(p => [[p, p[0]], [p, p[1]]]);
const id = (p, f) => [...p].sort().join("") + f, index = new Map(EDGES.map(([p, f], i) => [id(p, f), i]));
const table = {};
for (const t of TURNS) {
  // Where a sticker goes: compare every place before and after on a cube with unique pieces.
  const before = C.solved(), after = C.apply(before, t);
  table[t] = EDGES.map(([p, f]) => { const name = C.pieceAt(before, p); const to = EDGES.find(([q, g]) => C.pieceAt(after, q) === name && look(after, q, g) === f); return index.get(id(...to)); });
}
const GOAL = SIDES.map(f => index.get(id("D" + f, "D")));
let dist = null;
function crossMap() { // turns left for every position of the four edges
  dist = new Map([[GOAL.join(), 0]]); let edge = [GOAL];
  for (let d = 1; edge.length; d++) { const next = []; for (const s of edge) for (const t of TURNS) { const n = s.map(i => table[t][i]), k = n.join(); if (!dist.has(k)) { dist.set(k, d); next.push(n); } } edge = next; }
}
function crosses(c, most) {
  if (!dist) crossMap();
  const now = SIDES.map(f => index.get(id(...EDGES.find(([p, g]) => look(c, p, g) === "D" && look(c, p, [...p].find(q => q !== g)) === f)))), out = [];
  (function walk(s, path) { const d = dist.get(s.join()); if (!d) return out.push(path); for (const t of TURNS) { if (out.length >= most) return; const n = s.map(i => table[t][i]); if (dist.get(n.join()) === d - 1) walk(n, [...path, t]); } })(now, []);
  return out;
}

// Pairs are searched on a flat list of the 54 stickers, which is much quicker than whole cubes.
const pairsIn = c => slots.filter(s => look(c, "D" + s, "D") === "D" && [...s].every(f => look(c, "D" + s, f) === look(c, f, f) && look(c, s, f) === look(c, f, f))).length;
const SPOTS = [], at = new Map();
{ const S = C.solved(); for (const p of S) for (const f of p.name) { at.set(id(p.name, f), SPOTS.length); SPOTS.push([p.name, f]); } }
const flat = c => SPOTS.map(([p, f]) => look(c, p, f)), perms = {};
function perm(alg) { // where each spot's sticker comes from
  if (perms[alg]) return perms[alg];
  const c = C.apply(C.solved(), alg);
  return (perms[alg] = SPOTS.map(([p, f]) => { const name = C.pieceAt(c, p), sticker = look(c, p, f); return at.get(id(name, sticker)); }));
}
const run = (s, p) => p.map(i => s[i]), n = (p, f) => at.get(id(p, f));
const CROSS4 = SIDES.map(f => [n("D" + f, "D"), n("D" + f, f), n(f, f)]);
const SLOT4 = slots.map(q => [n("D" + q, "D"), ...[...q].flatMap(f => [n("D" + q, f), n(q, f), n(f, f)])]);
const crossOk = s => CROSS4.every(([d, e, m]) => s[d] === "D" && s[e] === s[m]);
const pairs = s => SLOT4.filter(([d, a, b, c, e, f, g]) => s[d] === "D" && s[a] === s[c] && s[b] === s[c] && s[e] === s[g] && s[f] === s[g]).length;
const held = algs => algs.flatMap(a => [0, 1, 2, 3].flatMap(y => [0, 1, 2, 3].map(u => { const ms = [...turn("y", y), ...turn("U", u), ...C.parse(a)]; return { ms, p: perm(ms.join(" ")) }; }))).sort((a, b) => a.ms.length - b.ms.length);
const PICTURES = held(seqs("fast-pairs").map(k => k.moves)), LIFTS = held(["R U R'", "R U' R'", "F' U' F", "F' U F"]);
const used = [0, 0, 0, 0];
function pairStep(c) { // a picture right away, or after lifting pieces out once, twice or three times
  let edge = [{ s: flat(c), ms: [] }]; const now = pairs(edge[0].s), seen = new Set([edge[0].s.join("")]);
  for (let lifts = 0; lifts < 4; lifts++) {
    let best = null;
    for (const e of edge) for (const k of PICTURES) {
      if (best && e.ms.length + k.ms.length >= best.length) break;
      const s = run(e.s, k.p); if (pairs(s) > now && crossOk(s)) best = [...e.ms, ...k.ms];
    }
    if (best) { used[lifts]++; return best; }
    const next = [];
    for (const e of edge) for (const l of LIFTS) { const s = run(e.s, l.p), key = s.join(""); if (!seen.has(key) && crossOk(s) && pairs(s) === now) { seen.add(key); next.push({ s, ms: [...e.ms, ...l.ms] }); } }
    edge = next;
  }
}
const topIs = (c, ps) => ps.every(p => look(c, p, "U") === "U"), E4 = SIDES.map(f => "U" + f), C4 = slots.map(s => "U" + s);
const placed = (c, ps) => ps.every(p => [...p].slice(1).every(f => look(c, p, f) === look(c, f, f)));
function finish(c, stepId, ok) { // one picture from the step, held the right way
  for (let u = 0; u < 4; u++) if (ok(C.apply(c, turn("U", u)))) return turn("U", u);
  let best = null;
  for (const k of seqs(stepId)) for (let y = 0; y < 4; y++) for (let u = 0; u < 4; u++) for (let e = 0; e < 4; e++) {
    const ms = [...turn("U", u), ...turn("y", y), ...C.parse(k.moves), ...turn("U", e)];
    if ((!best || ms.length < best.length) && ok(C.apply(c, ms))) best = ms;
  }
  if (!best) throw new Error("no picture fits at " + stepId);
  return best;
}
function solve(start, cross) {
  let c = start; const stages = [], add = (step, ms) => { c = C.apply(c, ms); return ms; };
  const put = (step, ms) => stages.push({ step, moves: tidy(ms) });
  put("fast-cross", add("", cross)); if (crossed(c) !== 4) throw new Error("cross");
  let ms = []; while (pairsIn(c) < 4) { const m = pairStep(c); if (!m) throw new Error("no pair"); ms.push(...add("", m)); } put("fast-pairs", ms);
  put("fast-top-cross", add("", finish(c, "fast-top-cross", d => topIs(d, E4))));
  put("fast-top", add("", finish(c, "fast-top", d => topIs(d, [...E4, ...C4]))));
  put("fast-corners", add("", finish(c, "fast-corners", d => topIs(d, C4) && placed(d, C4))));
  put("fast-edges", add("", finish(c, "fast-edges", C.isSolved)));
  if (!C.isSolved(c)) throw new Error("not solved");
  return stages;
}
module.exports = { solve, crosses };
if (require.main === module) {
  for (const s of G.steps) for (const k of s.cases) if (!C.isSolved(C.apply(C.solved(), G.startOf(s, k) + " " + k.moves))) throw new Error(s.id + "/" + k.id);
  const N = +process.argv[2] || 200, r = rnd(+process.argv[3] || 1), turns = st => st.flatMap(s => s.moves).filter(m => m[0] !== "y").length; let sum = 0, longest = 0;
  for (let i = 0; i < N; i++) { const c = C.apply(C.solved(), scramble(r)), x = crosses(c, 1)[0]; longest = Math.max(longest, x.length); sum += turns(solve(c, x)); }
  console.log(`${N} scrambles solved, average ${Math.round(sum / N)} turns, longest cross ${longest} of ${[...dist.values()].reduce((a, b) => Math.max(a, b))}; pairs needing 0, 1, 2, 3 lifts: ${used}`);
  if (process.argv[4] === "write") {
    const mix = require("../js/full-solve.js").scramble, c = C.apply(C.solved(), mix); let best = null;
    for (const x of crosses(c, 60)) { const st = solve(c, x), count = turns(st); if (st.every(s => s.moves.length > 3) && (!best || count < best.n)) best = { n: count, st }; }
    if (!best) throw new Error("no example uses every step");
    for (const s of best.st) console.log(" ", s.step, s.moves.join(" "));
    console.log("  turns", best.n);
    fs.writeFileSync(path.join(__dirname, "../js/fast-solve.js"), `/* Written by tools/follow-fast.js */\n(function (r) {\n  r.FastSolve3x3 = ${JSON.stringify({ scramble: mix, stages: best.st.map(s => ({ step: s.step, moves: s.moves.join(" ") })) }, null, 2)};\n})(typeof window !== "undefined" ? window : globalThis);\n`);
  }
}
