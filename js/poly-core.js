/* Logic for puzzles that are not cubes: the Pyraminx and the Megaminx.
   A puzzle is a solid, a list of turning axes, and flat cuts across each axis. The pieces are
   found by cutting the solid up, so their shapes come out of the same description.
   Same functions as cube-core.js, so players and tests can use either one. */
(function (root) {
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
  const mulV = (m, v) => [0, 3, 6].map(r => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
  const mulM = (a, b) => { const o = []; for (let r = 0; r < 9; r += 3) for (let c = 0; c < 3; c++) o.push(a[r] * b[c] + a[r + 1] * b[c + 3] + a[r + 2] * b[c + 6]); return o; };
  const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-4);
  function spin([x, y, z], t) { // rotation about an axis, counter-clockwise seen from its tip
    const c = Math.cos(t), s = Math.sin(t), k = 1 - c;
    return [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k];
  }
  const middle = ps => ps.reduce((a, p) => add(a, p), [0, 0, 0]).map(v => v / ps.length);

  // Cut a polygon by a plane n.x = d, keeping one side.
  function clip(poly, n, d, keep) {
    const out = [];
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length], a = (dot(n, p) - d) * keep, b = (dot(n, q) - d) * keep;
      if (a > -1e-9) out.push(p);
      if ((a > 1e-9 && b < -1e-9) || (a < -1e-9 && b > 1e-9)) out.push(add(p, add(q, p, -1), a / (a - b)));
    });
    return out;
  }
  function clipSolid(faces, n, d, keep) {
    const out = [], rim = [];
    for (const f of faces) {
      const p = clip(f.poly, n, d, keep); if (p.length < 3) continue;
      out.push({ ...f, poly: p }); p.forEach(v => { if (Math.abs(dot(n, v) - d) < 1e-7 && !rim.some(r => near(r, v))) rim.push(v); });
    }
    if (rim.length > 2 && !out.some(f => f.poly.every(v => Math.abs(dot(n, v) - d) < 1e-7))) {
      const c = middle(rim), out1 = n.map(v => -v * keep), u = unit(add(rim[0], c, -1)), w = cross(out1, u);
      rim.sort((a, b) => Math.atan2(dot(add(a, c, -1), w), dot(add(a, c, -1), u)) - Math.atan2(dot(add(b, c, -1), w), dot(add(b, c, -1), u)));
      out.push({ poly: rim, n: out1 });
    }
    return out;
  }

  /* spec: faces {name: normal} at distance r, axes {name: direction}, cuts [distances], step (radians),
     turns {letter: [axis, cut index or null for the whole puzzle]}. */
  function make(spec) {
    const F = Object.keys(spec.faces), A = Object.keys(spec.axes), big = 40;
    let solid = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(n => { const u = Math.abs(n[1]) ? [0, 0, 1] : [0, 1, 0], w = cross(n, u); return { n, poly: [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => add(add(n.map(v => v * big), u, a * big), w, b * big)) }; });
    for (const f of F) { solid = clipSolid(solid, spec.faces[f], spec.r, -1); solid.forEach(s => { if (near(s.n, spec.faces[f])) s.name = f; }); }
    solid = solid.filter(s => s.name);
    // Every sticker is a part of a face; stickers on the same side of all cuts are one piece.
    const groups = new Map();
    for (const face of solid) {
      let parts = [{ poly: face.poly, key: "" }];
      for (const a of A) for (const d of spec.cuts) parts = parts.flatMap(p => [1, -1].map(s => ({ poly: clip(p.poly, spec.axes[a], d, s), key: p.key + (s > 0 ? "+" : "-") })).filter(q => q.poly.length > 2 && Math.hypot(...cross(add(q.poly[1], q.poly[0], -1), add(q.poly[2], q.poly[0], -1))) > 1e-4));
      for (const p of parts) { if (!groups.has(p.key)) groups.set(p.key, []); groups.get(p.key).push({ face: face.name, poly: p.poly }); }
    }
    const pieces = [...groups].map(([key, tiles]) => {
      let body = solid, i = 0;
      for (const a of A) for (const d of spec.cuts) body = clipSolid(body, spec.axes[a], d, key[i++] === "+" ? 1 : -1);
      const stickers = tiles.map(t => t.face).sort((a, b) => F.indexOf(a) - F.indexOf(b));
      return { home: middle(body.flatMap(f => f.poly)), stickers, name: (spec.kind ? spec.kind(key, stickers) : "") + stickers.join("-"), tiles, body };
    });
    // All the ways the puzzle can be held.
    const all = [[1, 0, 0, 0, 1, 0, 0, 0, 1]], gens = A.map(a => spin(spec.axes[a], spec.step));
    for (let i = 0; i < all.length; i++) for (const g of gens) { const m = mulM(g, all[i]); if (!all.some(o => near(o, m))) all.push(m); }
    const idOf = m => all.findIndex(o => near(o, m)), times = all.map(a => all.map(b => idOf(mulM(a, b))));
    // Tables: where each piece sits, and which way each sticker looks, for every rotation.
    const spot = pieces.map(p => all.map(m => { const at = mulV(m, p.home); return pieces.findIndex(q => near(q.home, at)); }));
    const looks = Object.fromEntries(F.map(f => [f, all.map(m => { const n = mulV(m, spec.faces[f]); return F.find(g => near(spec.faces[g], n)); })]));
    const index = new Map(pieces.map((p, i) => [p.name, i]));

    const parse = s => (Array.isArray(s) ? s : s.trim().split(/\s+/).filter(Boolean)), base = m => m.replace(/2?'?$/, "");
    const full = Math.round(2 * Math.PI / spec.step);
    const invert = s => parse(s).slice().reverse().map(m => m.endsWith("'") ? m.slice(0, -1) : m + "'");
    const known = {};
    function info(m) {
      if (known[m]) return known[m];
      const t = spec.turns[base(m)]; if (!t) throw new Error("Unknown move " + m);
      const n = (m.includes("2") ? 2 : 1) * (m.endsWith("'") ? -1 : 1), axis = spec.axes[t[0]];
      return (known[m] = { vec: axis, angle: -n * spec.step, cut: t[1] === null ? -Infinity : spec.cuts[t[1]], whole: t[1] === null, rot: idOf(spin(axis, -n * spec.step)), base: base(m) });
    }
    const wrap = list => { list.core = api; return list; };
    const solved = () => wrap(pieces.map((p, i) => ({ i, home: p.home, stickers: p.stickers, name: p.name, g: 0, m: all[0] })));
    const inLayer = (p, mv) => dot(pieces[spot[p.i][p.g]].home, mv.vec) > mv.cut;
    function apply(c, alg) {
      for (const m of parse(alg)) { const mv = info(m); c = c.map(p => { if (!inLayer(p, mv)) return p; const g = times[mv.rot][p.g]; return { ...p, g, m: all[g] }; }); }
      return wrap(c);
    }
    const at = (c, place) => { const k = index.get(place); return c.find(p => spot[p.i][p.g] === k); };
    const look = (c, place, face) => { const p = at(c, place); return p.stickers.find(f => looks[f][p.g] === face); };
    const isSolved = c => F.every(f => new Set(c.flatMap(p => p.stickers.filter(s => looks[s][p.g] === f))).size === 1);
    const api = { spec, pieces, faces: solid, full, parse, base, invert, info, solved, apply, inLayer, look, isSolved, place: p => pieces[spot[p.i][p.g]].name, faceNow: (p, s) => looks[s][p.g], pieceAt: (c, place) => at(c, place).name, at };
    return api;
  }

  const makers = {
    pyraminx() {
      const k = 3, s = Math.sqrt(3) / 2, b = Math.sqrt(8) / 3;
      const V = { U: [0, 1, 0], L: [-b * s, -1 / 3, b / 2], R: [b * s, -1 / 3, b / 2], B: [0, -1 / 3, -b] }, neg = v => v.map(x => -x);
      return make({ faces: { F: neg(V.B), RF: neg(V.L), LF: neg(V.R), D: neg(V.U) }, r: k / 3, axes: V, cuts: [k * 5 / 9, k / 9], step: 2 * Math.PI / 3,
        kind: (key, st) => st.length === 2 ? "" : /\+\+/.test(key.match(/../g).find(x => x[1] === "+")) ? "tip:" : "mid:",
        turns: { U: ["U", 1], L: ["L", 1], R: ["R", 1], B: ["B", 1], u: ["U", 0], l: ["L", 0], r: ["R", 0], b: ["B", 0], y: ["U", null] } });
    },
    megaminx() {
      const up = Math.acos(1 / Math.sqrt(5)), dir = (p, a) => [Math.sin(p) * Math.sin(a), Math.cos(p), Math.sin(p) * Math.cos(a)], q = Math.PI / 180;
      const N = { U: [0, 1, 0], F: dir(up, 0), R: dir(up, 72 * q), BR: dir(up, 144 * q), BL: dir(up, 216 * q), L: dir(up, 288 * q),
        DR: dir(Math.PI - up, 36 * q), DBR: dir(Math.PI - up, 108 * q), DB: dir(Math.PI - up, 180 * q), DBL: dir(Math.PI - up, 252 * q), DL: dir(Math.PI - up, 324 * q), D: [0, -1, 0] };
      const r = 1.9, side = r / 1.1135, cut = r - Math.sin(up) * 0.37 * side * Math.sin(72 * q);
      return make({ faces: N, r, axes: N, cuts: [cut], step: 72 * q, turns: { ...Object.fromEntries(Object.keys(N).map(f => [f, [f, 0]])), y: ["U", null], w: ["DR", null] } });
    }
  };
  const made = {};
  root.PolyCore = { get: k => made[k] || (made[k] = makers[k]()), dot, cross, unit, add, middle };
  if (typeof module !== "undefined") module.exports = root.PolyCore;
})(typeof window !== "undefined" ? window : globalThis);
