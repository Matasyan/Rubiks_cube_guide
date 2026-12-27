/* The 4x4 part of follow-others.js: centers, pairs, then the 3x3 beginner guide, with the two special cases. */
module.exports = ({ seqs, to, info, stickers, turns, both, Run }) => {
  const Cube = require("../js/cube-core.js"), basic = require("./follow-guide.js"), F6 = Cube.FACES;
  const words = a => a.split(" ").filter(Boolean), centers = info.map((s, i) => i).filter(i => info[i].piece.length === 1), colour = i => info[i].face;
  const place = new Map(centers.map((s, k) => [s, k])); // only the 24 center spots matter in step one and two
  const small = memoise(ms => { const t = to(ms); return centers.map(s => place.get(t[s])); });
  function memoise(f) { const m = new Map(); return ms => { const k = ms.join(" "); if (!m.has(k)) m.set(k, f(ms)); return m.get(k); }; }
  const NEXT = { white: "D", yellow: "U" };

  function centerStep(run) {
    const spotsOf = f => centers.filter(i => info[i].face === f).map(s => place.get(s));
    const faceOfColour = c => info[run.hold[centers.find(i => colour(i) === c)]].face; // where that color belongs in this hold
    const view = () => { const at = Array(24); centers.forEach((s, k) => { at[place.get(run.where[s])] = colour(s); }); return at; };
    const tricks = both(both(turns("F"), turns("U")), [["r", "U", "r'"], ["r", "U'", "r'"], ["r", "U2", "r'"]]);
    const under = both(turns("U"), [["r2", "U", "r2"], ["r2", "U'", "r2"], ["r2", "U2", "r2"]]).concat(both(turns("U"), both(turns("D").slice(1), [["r2", "U", "r2"], ["r2", "U'", "r2"], ["r2", "U2", "r2"]])));
    // Fill the top with one color. `spin`: whole-cube turns allowed while doing it. `keep`: finished colors.
    function fill(c, spin, keep, extra) {
      const top = spotsOf("U"), opts = both(turns(spin), []).concat(turns(spin).slice(1).flatMap(s => tricks.map(t => [...s, ...t, ...undo(s)])), tricks, extra);
      const score = at => top.filter(k => at[k] === c).length, whole = at => keep.every(k => spotsOf(faceOfColour(k)).every(i => at[i] === k));
      const go = (at, ms) => { const t = small(ms), n = Array(24); for (let k = 0; k < 24; k++) n[t[k]] = at[k]; return n; };
      for (let guard = 0; score(view()) < 4; guard++) {
        if (guard > 8) throw new Error("center " + c);
        const now = view(), had = score(now); let best = null;
        for (const o of opts) { const n = go(now, o); if (score(n) > had && whole(n) && (!best || o.length < best.length)) best = o; }
        if (!best) outer: for (const a of opts) { const n1 = go(now, a); if (!whole(n1)) continue; for (const b of opts) { const n = go(n1, b); if (score(n) > had && whole(n)) { best = [...a, ...b]; break outer; } } }
        if (!best) throw new Error("no center turn for " + c);
        run.do(best);
      }
    }
    const undo = ms => ms.slice().reverse().map(m => m.endsWith("2") ? m : m.endsWith("'") ? m[0] : m + "'");
    run.do("x2"); fill("D", "y", [], under); run.end("first-center");
    run.do("x2"); fill("U", "y", ["D"], []);
    run.do("z'"); // white and yellow to the sides; the other four form a ring
    const ring = ["F", "R", "B", "L"].sort((a, b) => ("UFDB".indexOf(faceOfColour(a)) - "UFDB".indexOf(faceOfColour(b))));
    const done = ["D", "U"];
    for (const c of [ring[0], ring[3], ring[2]]) { for (const t of turns("x")) { const r = run.copy(); r.do(t); if (info[r.hold[centers.find(i => colour(i) === c)]].face === "U") { run.do(t); break; } } fill(c, "x", done, under.filter(o => !o.includes("D") || true)); done.push(c); }
    if (!centers.every(i => info[run.where[i]].face === info[run.hold[i]].face)) throw new Error("last center");
    for (const t of both(turns("x"), both([[], ["z"], ["z'"]], turns("y")))) { const r = run.copy(); r.do(t); if (centers.every((i) => info[r.hold[i]].face === colour(i))) { run.do(t); break; } }
    run.end("other-centers");
  }

  // Pairs: two neighbours on the same edge with the same colors.
  const wings = info.map((s, i) => i).filter(i => info[i].piece.length === 2), wingAt = new Map(wings.map((s, k) => [s, k]));
  const wing = memoise(ms => { const t = to(ms); return Int16Array.from(wings, s => wingAt.get(t[s])); });
  const slots = []; for (const a of wings) for (const b of wings) if (a < b && info[a].piece === info[b].piece && info[a].face === info[b].face && info[a].face === info[a].piece[0]) { const mate = i => wings.find(j => j !== i && info[j].at === info[i].at); slots.push([a, b, mate(a), mate(b)].map(s => wingAt.get(s))); }
  function pairStep(run) {
    const code = Object.fromEntries("UDFBRL".split("").map((c, i) => [c, i])), seqList = seqs("pairs").map(words), [join, other, flip, last] = seqList;
    const ends = [join, other, [...flip, ...join], [...flip, ...other], last];
    const outer = "RLUDF".split("").flatMap(f => turns(f).slice(1));
    const go = (at, t) => { const n = new Int8Array(48); for (let k = 0; k < 48; k++) n[t[k]] = at[k]; return n; };
    const pairs = at => slots.filter(([a, b, c, d]) => at[a] === at[b] && at[c] === at[d]).length;
    for (let guard = 0; guard < 20; guard++) {
      let at = new Int8Array(48); wings.forEach((s, k) => { at[wingAt.get(run.where[s])] = code[colour(s)]; });
      const had = pairs(at); if (had === 12) break;
      let edge = [[at, []]], best = null; const seen = new Set();
      for (let d = 0; d < 5 && !best; d++) {
        let top = had;
        for (const [a, ms] of edge) for (const e of ends) { const n = pairs(go(a, wing(e))); if (n > top || (n === top && n > had && ms.length + e.length < best.length)) { top = n; best = [...ms, ...e]; } }
        if (best) break;
        const next = []; for (const [a, ms] of edge) for (const o of outer) { if (ms.length && ms[ms.length - 1][0] === o[0][0]) continue; const n = go(a, wing(o)), k = String.fromCharCode(...n.map(v => v + 65)); if (!seen.has(k)) { seen.add(k); next.push([n, [...ms, ...o]]); } }
        edge = next;
      }
      if (!best) throw new Error("pairs");
      run.do(best);
    }
    run.end("pairs");
  }

  // Read the reduced cube as a 3x3, so the beginner guide's own solver can finish it.
  const small3 = Cube.solved(3), spins = [];
  { let edge = [[]]; const seen = new Set(); while (edge.length) { const next = []; for (const h of edge) { const m = Cube.apply(small3, h.length ? h : "").find(p => p.name === "RUF").m, k = m.join(); if (seen.has(k)) continue; seen.add(k); spins.push(m); for (const f of ["x", "y"]) next.push([...h, f]); } edge = next; } }
  const faceAfter = (m, f) => { const v = Cube.mulV(m, F6[f]); return Object.keys(F6).find(g => F6[g].every((x, i) => x === v[i])); };
  function as3(run) {
    const c = small3.map(p => { const i = info.findIndex(s => s.piece === p.name && s.face === p.stickers[0]), j = p.stickers.map(f => info[run.where[info.findIndex((s, k) => s.at === info[i].at && s.face === f)]].face); return { ...p, m: p.stickers.length === 1 ? spins.find(m => faceAfter(m, p.stickers[0]) === info[run.hold[i]].face) : spins.find(m => p.stickers.every((f, k) => faceAfter(m, f) === j[k])) }; });
    c.size = 3; return c;
  }
  return run => {
    centerStep(run); pairStep(run);
    const play = ids => { for (const s of basic.solve(as3(run), ids)) run.do(s.moves); }, U4 = ["F", "R", "B", "L"];
    play(["daisy", "cross", "corners", "middle"]);
    const up = () => U4.filter(f => Cube.look(as3(run), "U" + f, "U") === "U").length; run.special = 0;
    if (up() % 2) { for (const t of turns("y")) { const r = run.copy(); r.do(t); if (Cube.look(as3(r), "UF", "U") !== "U") { run.do(t); break; } } const hold = run.hold; run.do(seqs("special")[0]); run.hold = hold; /* its x is undone by the l turn */ run.special++; if (up() % 2) throw new Error("flip"); play(["corners", "middle"]); }
    play(["yellow-cross", "yellow-edges"]);
    const c = as3(run), home = ["FR", "RB", "BL", "LF"].filter(s => [...Cube.pieceAt(c, "U" + s)].sort().join("") === ["U", ...[...s].map(f => Cube.look(c, f, f))].sort().join("")).length;
    const odd = r => { try { basic.solve(as3(r), ["yellow-corners", "twist"]); return false; } catch (e) { return true; } };
    if (odd(run)) { if (home > 2) throw new Error("unexpected"); run.do(seqs("special")[1]); run.special++; play(["yellow-cross", "yellow-edges"]); }
    play(["yellow-corners", "twist"]); run.end("like-3x3");
  };
};
