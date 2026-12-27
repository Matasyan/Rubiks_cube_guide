/* Solves the 2x2, 4x4, Pyraminx and Megaminx using only what their guides teach.
   node tools/follow-others.js megaminx 50 1         test 50 scrambles, random seed 1
   node tools/follow-others.js megaminx 50 1 write   also write a worked example to js/solve-megaminx.js */
const fs = require("fs"), path = require("path"), Cube = require("../js/cube-core.js"), Poly = require("../js/poly-core.js"), basic = require("./follow-guide.js");
const [which, count = "20", seed = "1", write] = process.argv.slice(2);
const G = require(`../js/guide-${which}.js`), core = G.poly ? Poly.get(G.poly) : null, rnd = basic.rnd(+seed);
const seqs = id => G.steps.find(s => s.id === id).cases.map(c => c.moves);
const start = () => core ? core.solved() : Cube.solved(G.size), apply = (c, m) => core ? core.apply(c, m) : Cube.apply(c, m);

/* The puzzle as a flat list: spot number -> sticker number. A turn is a list too, so long
   searches are cheap. `to` says where the sticker on each spot goes. */
const S0 = start(), F6 = Cube.FACES, face6 = v => Object.keys(F6).find(f => F6[f].every((x, i) => x === v[i]));
const spotKey = (p, f) => core ? core.place(p) + "|" + core.faceNow(p, f) : Cube.posOf(p).join() + "|" + face6(Cube.mulV(p.m, F6[f]));
const ids = new Map(), info = [];
for (const p of S0) for (const f of p.stickers) { ids.set(spotKey(p, f), info.length); info.push({ piece: p.name, face: f, key: spotKey(p, f), at: p.home }); }
const memo = new Map();
function to(alg) {
  const k = Array.isArray(alg) ? alg.join(" ") : alg; if (memo.has(k)) return memo.get(k);
  const out = new Int16Array(info.length), list = k.split(" ").filter(Boolean);
  if (list.length > 1) { const parts = list.map(to); for (let i = 0; i < out.length; i++) out[i] = parts.reduce((a, t) => t[a], i); }
  else { const c = apply(S0, list); for (const p of c) for (const f of p.stickers) { const home = S0.find(q => q.home === p.home); out[ids.get(spotKey(home, f))] = ids.get(spotKey(p, f)); } }
  memo.set(k, out); return out;
}
const spot = (place, f) => info.findIndex(s => s.piece === place && s.face === f);
class Run {
  constructor(mix) { this.where = to(mix).slice(); this.hold = to("").slice(); this.stages = []; this.now = []; } // where each sticker is; where it belongs in this hold
  copy() { const r = Object.create(Run.prototype); r.where = this.where; r.hold = this.hold; r.now = []; r.stages = []; return r; }
  do(ms) { ms = Array.isArray(ms) ? ms : ms.split(" ").filter(Boolean); if (!ms.length) return this; for (const m of ms) { const t = to(m); this.where = this.where.map(i => t[i]); if (WHOLE.test(m)) this.hold = this.hold.map(i => t[i]); } this.now.push(...ms); return this; }
  ok(stickers) { return stickers.every(i => this.where[i] === this.hold[i]); }
  end(id) { this.stages.push({ step: id, moves: tidy(this.now) }); this.now = []; }
}
const WHOLE = /^[xyzw]/, base = m => m.replace(/2?'?$/, ""), FIFTH = which === "megaminx" ? 5 : which === "pyraminx" ? 3 : 4;
const amount = m => ((m.includes("2") ? 2 : 1) * (m.endsWith("'") ? -1 : 1) + FIFTH) % FIFTH;
const power = (f, n) => { n = ((n % FIFTH) + FIFTH) % FIFTH; return !n ? [] : n === 1 ? [f] : n === FIFTH - 1 ? [f + "'"] : n === 2 ? [f + "2"] : [f + "2'"]; };
function tidy(ms) { const out = []; for (const m of ms) { const p = out[out.length - 1]; if (p && base(p) === base(m) && (which === "megaminx" ? /./ : /^[Uyxzwu]$/).test(base(m))) { out.pop(); out.push(...power(base(m), amount(p) + amount(m))); } else out.push(m); } return out; }
const stickers = test => info.map((s, i) => test(s) ? i : -1).filter(i => i >= 0);
const pieces = test => [...new Set(info.filter(test).map(s => s.piece))].map(n => stickers(s => s.piece === n));

// Repeat until done: try holding the puzzle every allowed way and doing one or more pictures.
function repeat(run, done, options, most = 6) {
  let edge = [{ r: run.copy(), ms: [] }]; if (done(run)) return;
  const seen = new Set();
  for (let d = 0; d < most; d++) {
    const next = [];
    for (const e of edge) for (const o of options) {
      const r = e.r.copy(); r.do(o); const k = r.where.map((w, i) => w * 1000 + r.hold[i]).join(); if (seen.has(k)) continue; seen.add(k);
      const ms = [...e.ms, ...o]; if (done(r)) return run.do(ms); next.push({ r, ms });
    }
    edge = next;
  }
  throw new Error("no way to finish " + JSON.stringify(run.stages.map(s => s.step)));
}
const around = (tokens, algs) => tokens.flatMap(t => algs.map(a => [...t, ...a.split(" ").filter(Boolean)])).sort((a, b) => a.length - b.length);
const turns = (f, n = FIFTH) => [...Array(n)].map((_, i) => power(f, i));
const both = (a, b) => a.flatMap(x => b.map(y => [...x, ...y]));

const solvers = {
  "2x2"(run) {
    const white = pieces(s => s.piece.includes("D")), top = pieces(s => s.piece.includes("U")), whole = both(turns("x"), turns("y")).concat(both([["z"], ["z'"]], turns("y")));
    // The first white corner decides how the cube is held.
    let best = null;
    for (const h of whole) for (const w of white) { const r = run.copy(), t = to(h); r.do(h); const spots = w.map(i => r.where[i]); if (info[spots[w.findIndex(i => info[i].face === "D")]].face === "D" && (!best || h.length < best.h.length)) best = { h, w }; }
    run.do(best.h);
    // From here "home" is counted from that corner.
    const turnsOfHome = both(turns("y"), [[]]).map(t => to(t)); run.hold = turnsOfHome.map(t => to("").map(i => t[i])).find(h => best.w.every(i => h[i] === run.where[i]));
    const algs = seqs("first-layer"), opts = around(both(turns("y"), turns("U")), algs);
    while (!white.every(w => run.ok(w))) {
      const n = white.filter(w => run.ok(w)).length;
      repeat(run, r => white.filter(w => r.ok(w)).length > n, opts, 3);
    }
    run.end("first-layer");
    const homes = r => top.filter(t => { const a = new Set(t.map(i => info[r.where[i]].piece)), b = new Set(t.map(i => info[r.hold[i]].piece)); return [...a][0] === [...b][0]; }).length;
    repeat(run, r => homes(r) === 4, [...turns("U").slice(1), ...around(both(turns("U"), turns("y")), [seqs("place-top")[0]])], 4); run.end("place-top");
    twist(run, top, "RUF", "twist-top"); run.end("twist-top");
  },
  pyraminx(run) {
    const of = k => stickers(s => s.piece.startsWith(k));
    const tip = f => ["u", "l", "r", "b"].includes(f);
    // Tips: match each to the piece behind it.
    for (const t of ["u", "l", "r", "b"]) { const T = power(t, 0); const good = r => pieces(s => s.piece.startsWith("tip:") && r.where[info.indexOf(s)] !== undefined).filter(p => p.every(i => { const m = info.findIndex(s => s.piece === info[i].piece.replace("tip:", "mid:") && s.face === info[i].face); return info[r.where[i]].face === info[r.where[m]].face; })).length; const n = good(run); let ms = T; for (const o of turns(t)) { const r = run.copy(); r.do(o); if (good(r) > n) ms = o; } run.do(ms); }
    run.end("tips");
    for (const f of ["L", "R", "B", "U"]) for (const o of turns(f)) { const r = run.copy(); r.do(o); const m = pieces(s => s.piece.startsWith("mid:")).filter(p => r.ok(p)).length, n = pieces(s => s.piece.startsWith("mid:")).filter(p => run.ok(p)).length; if (m > n) { run.do(o); break; } }
    if (!run.ok(of("mid:"))) throw new Error("centers"); run.end("centers");
    const edges = pieces(s => !s.piece.includes(":") && /\bD\b/.test(s.piece)), mids = of("mid:").filter(i => !["mid:F-RF-LF"].includes(info[i].piece));
    const opts = around(both(turns("y"), turns("U")), seqs("bottom-edges"));
    for (let n = 0; n < 3;) { repeat(run, r => r.ok(mids) && edges.filter(e => r.ok(e)).length > n, opts, 3); n = edges.filter(e => run.ok(e)).length; }
    const all = info.map((_, i) => i), topMid = of("mid:"); repeat(run, r => r.ok(topMid), turns("U").slice(1), 1); run.end("bottom-edges");
    repeat(run, r => r.ok(all), around(turns("y"), seqs("top-edges")), 3); run.end("top-edges");
  },
  megaminx(run) {
    const faces = Object.keys(core.spec.faces), has = f => s => s.piece.split("-").includes(f), size = s => s.piece.split("-").length;
    const LOW5 = ["DR", "DL", "DBL", "DB", "DBR"], TOP5 = ["F", "R", "BR", "BL", "L"], n = s => s.piece.split("-").filter(f => LOW5.includes(f)).length;
    const FRONT = ["U", "F", "R", "L", "DR", "DL"]; // the sides you can see and reach from the front
    const placed = new Set(), P = test => pieces(s => size(s) > 1 && test(s));
    // Every way to hold it, as whole-puzzle turns.
    const holds = []; { let edge = [[]]; const seen = new Set(); while (edge.length) { const next = []; for (const h of edge) { const k = to(h).join(); if (seen.has(k)) continue; seen.add(k); holds.push(h); for (const f of ["y", "w"]) for (const t of turns(f).slice(1)) next.push([...h, ...t]); } edge = next; } }
    const faceSpots = Object.fromEntries(faces.map(f => [f, new Set(stickers(s => size(s) > 1 && has(f)(s)))]));
    const intact = r => [...placed].every(i => r.where[i] === r.hold[i]);
    /* Put one piece in: hold the puzzle so its gap fits the picture, bring the piece there by turning only
       sides without finished pieces, then do the picture. Stuck pieces are lifted out first. */
    const TAUGHT = ["R U R'", ...seqs("second-edges")], LIFTS = [...TAUGHT, ...TAUGHT.map(a => `F' ${a} F`)].map(a => a.split(" ")).concat(TOP5.flatMap(f => turns(f).slice(1)));
    function put(piece, ways, allowed, extra = [], tries = 2) {
      const key = piece[0]; let best = null;
      for (const reach of [FRONT, faces]) { // the hidden sides only if nothing else works
        for (const h of holds) {
          if (allowed && !allowed(h)) continue;
          const r = run.copy(); r.do(h); const goal = r.hold[key];
          for (const w of ways) {
            if (best && h.length + w.pre.length >= best.cost) continue;
            const aim = goalAfter(goal, w.post); if (info[aim].piece !== w.slot) continue; // this picture fills another gap
            const q = r.copy(); q.do(w.pre); // e.g. turning the front one step
            const free = faces.filter(f => ![...placed].some(i => faceSpots[f].has(q.where[i])) && !(w.keep || []).includes(f));
            const usable = free.filter(f => reach.includes(f)).flatMap(f => turns(f).slice(1)).concat(extra);
            const from = q.where[key];
            {
              let edge = [[from, []]]; const seen = new Set([from]);
              for (let d = 0; d <= 5 && edge.length; d++) {
                const next = [];
                for (const [at, path] of edge) for (const alg of w.algs) {
                  if (to(alg)[at] !== aim) continue;
                  const ms = [...h, ...w.pre, ...path, ...alg.split(" ").filter(Boolean), ...w.post], cost = ms.length + path.length;
                  if (best && cost >= best.cost) continue;
                  const t = run.copy(); t.do(ms); if (intact(t) && t.ok(piece)) best = { ms, cost };
                }
                if (best && d > 2) break;
                for (const [at, path] of edge) for (const u of usable) { const a = to(u)[at]; if (!seen.has(a)) { seen.add(a); next.push([a, [...path, ...u]]); } }
                edge = next;
              }
            }
          }
        }
        if (best) break;
      }
      if (!best) { // stuck in another gap: hold that gap at the front right and lift it out
        if (!tries) return false;
        let out = null;
        for (const h of holds) for (const l of LIFTS) {
          const r = run.copy(); r.do(h); if (info[r.where[key]].piece.split("-").includes("U")) continue;
          r.do(l); if (!intact(r) || !info[r.where[key]].piece.split("-").includes("U")) continue;
          const cost = h.length + l.length + (allowed && !allowed(h) ? 9 : 0); if (!out || cost < out.cost) out = { ms: [...h, ...l], cost };
        }
        if (!out) return false;
        const before = [run.where, run.hold, run.now.length]; run.do(out.ms); if (put(piece, ways, allowed, extra, tries - 1)) return true;
        [run.where, run.hold] = before; run.now.length = before[2]; return false;
      }
      run.do(best.ms); piece.forEach(i => placed.add(i)); return true;
    }
    const goalAfter = (goal, post) => { const t = to(post); return t.indexOf(goal); };
    const mustPut = (list, ways, ok, name, extra) => { list = [...list]; while (list.length) { const sorted = list.map(p => p); let did = false; for (const p of sorted) if (put(p, ways, ok, extra)) { list.splice(list.indexOf(p), 1); did = true; break; } if (!did) throw new Error("stuck at " + name + " " + info[list[0][0]].piece); } };
    const way = (slot, algs, pre = [], post = [], keep) => ({ slot, algs, pre, post, keep });
    const lowHold = h => info[to(h)[run.hold[spot("D", "D")]]].face === "DR", upHold = h => info[to(h)[run.hold[spot("U", "U")]]].face === "U";
    mustPut(P(s => has("D")(s) && size(s) === 2), [way("F-DR", ["", ...seqs("star")])], lowHold, "star"); run.end("star");
    mustPut(P(s => has("D")(s) && size(s) === 3), [way("F-R-DR", seqs("white-corners"))], lowHold, "white corners"); run.end("white-corners");
    mustPut(P(s => size(s) === 2 && n(s) === 2), [way("F-R", seqs("second-edges"))], lowHold, "lower edges"); run.end("second-edges");
    const corner = seqs("white-corners"), edge = seqs("second-edges");
    const aside = (slot, algs) => turns("U").map(u => way(slot, algs, [...u, "F'"], ["F"], ["F"])); // clear the top of the front, then turn it one step
    for (const f of TOP5) { // one block per upper side
      const mine = P(s => has(f)(s) && n(s) >= 1 && (size(s) === 2 || n(s) === 2)), front = h => upHold(h) && info[to(h)[run.hold[spot(f, f)]]].face === "F";
      const left = mine.find(p => p.length === 2 && ringNext(p, f)), right = mine.find(p => p.length === 2 && p !== left), low = mine.find(p => p.length === 3);
      if (!put(left, [way("F-DL", ["", "F2'", "R' F R F2"].concat(seqs("blocks").slice(0, 2)))], front, [["R'", "F", "R"], ["R'", "F'", "R"]])) throw new Error("block edge");
      if (!put(low, aside("F-R-DR", corner), front)) throw new Error("block corner");
      if (!put(right, aside("F-R", edge), front)) throw new Error("block edge 2");
    }
    run.end("blocks");
    function ringNext(p, f) { // the lower-left edge when side f is in front
      const h = holds.find(h => info[to(h)[spot("U", "U")]].face === "U" && info[to(h)[spot(f, f)]].face === "F"); return info[to(h)[p[0]]].piece === "F-DL";
    }
    mustPut(P(s => size(s) === 3 && n(s) === 1 && !has("U")(s)), [way("F-R-DR", corner)], upHold, "upper corners");
    mustPut(P(s => size(s) === 2 && n(s) === 0 && !has("U")(s)), [way("F-R", edge)], upHold, "upper edges"); run.end("sides");
    const hold = both(turns("y"), [[]]), top = P(has("U")), tE = top.filter(p => p.length === 2), tC = top.filter(p => p.length === 3), gray = p => p.find(i => info[i].face === "U");
    repeat(run, r => tE.every(p => info[r.where[gray(p)]].face === "U"), around(hold, seqs("gray-star")), 2); run.end("gray-star");
    repeat(run, r => tE.every(p => r.ok(p)), [...turns("U").slice(1), ...around(both(turns("U"), hold), [seqs("gray-edges")[0]])], 4); run.end("gray-edges");
    const homes = r => tC.filter(p => info[r.where[p[0]]].piece === info[r.hold[p[0]]].piece).length;
    repeat(run, r => homes(r) === 5, around(hold, [seqs("gray-corners")[0]]), 5); run.end("gray-corners");
    twist(run, tC, "U-F-R", "gray-twist"); run.end("gray-twist");
  }
};
// The last step of three guides: twist the top corners one by one at the front right.
function twist(run, corners, place, id) {
  const algs = seqs(id).slice(0, 2), up = i => info[i].face === "U";
  for (let i = 0; i < FIFTH; i++) {
    const c = corners.find(p => info[run.where[p[0]]].piece === place) || (() => { throw new Error("twist"); })();
    const f = info[run.where[c.find(up)]].face; if (f !== "U") run.do(f === "R" ? algs[0] : algs[1]);
    run.do("U");
  }
  repeat(run, r => r.ok(corners.flat()), turns("U"), 1);
}

if (which === "4x4") solvers["4x4"] = require("./follow-4x4.js")({ G, seqs, to, info, Run, stickers, turns, both, apply, spotKey, ids });
function mix() {
  const letters = { "2x2": "RUF", "4x4": "RUFLDrul", pyraminx: "RULB", megaminx: null }[which], front = ["U", "F", "R", "L", "DR", "DL"], sides = letters ? [...letters] : write ? front : Object.keys(core.spec.faces), n = { "2x2": 9, "4x4": 30, pyraminx: 9, megaminx: write ? 30 : 60 }[which], out = [];
  while (out.length < n) { const f = sides[Math.floor(rnd() * sides.length)]; if (out.length && base(out[out.length - 1]).toLowerCase() === f.toLowerCase()) continue; out.push(...power(f, 1 + Math.floor(rnd() * (FIFTH - 1)))); }
  if (which === "pyraminx") for (const t of "ulrb") out.push(...power(t, Math.floor(rnd() * 3)));
  return out;
}
let sum = 0, special = 0, best = null; const quiet = m => !WHOLE.test(m);
for (let i = 0; i < +count; i++) {
  const m = mix(), run = new Run(m); solvers[which](run);
  const all = [...m, ...run.stages.flatMap(s => s.moves)], end = apply(start(), all);
  if (!(core ? core.isSolved(end) : Cube.isSolved(end))) throw new Error("not solved after " + m.join(" "));
  const n = run.stages.flatMap(s => s.moves).filter(quiet).length; sum += n; special += run.special ? 1 : 0;
  // A good example uses every step, has a normal length and no special case.
  const off = Math.abs(n - { "2x2": 52, pyraminx: 28, megaminx: 300, "4x4": 200 }[which]);
  const seen = which !== "megaminx" || run.stages.every(s => s.moves.every(m => !/^(BR|BL|DB)/.test(m)));
  if (seen && !run.special && run.stages.every(s => s.moves.length > 1) && (!best || off < best.off)) best = { off, m, stages: run.stages };
}
// Every picture must start from what the text says and end where the step promises: checked by eye and by the solves above.
console.log(`${which}: ${count} solved, average ${Math.round(sum / count)} turns${special ? `, ${special} with a special case` : ""}`);
if (write === "write") {
  for (const s of best.stages) console.log("  ", s.step, s.moves.join(" "));
  fs.writeFileSync(path.join(__dirname, `../js/solve-${which}.js`), `/* Written by tools/follow-others.js */\n(function (r) {\n  r.CubeSolves = r.CubeSolves || {};\n  r.CubeSolves["${which}"] = ${JSON.stringify({ scramble: best.m.join(" "), stages: best.stages.map(s => ({ step: s.step, moves: s.moves.join(" ") })) }, null, 2)};\n  if (typeof module !== "undefined") module.exports = r.CubeSolves["${which}"];\n})(typeof window !== "undefined" ? window : globalThis);\n`);
}
