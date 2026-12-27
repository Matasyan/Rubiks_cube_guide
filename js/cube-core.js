/* Cube logic. No drawing here, so it also runs in Node for the tests.
   A cube is a list of small pieces. Each piece has a home position and a 3x3 rotation
   matrix; where it sits now is matrix * home. Axes: x = right, y = up, z = toward you.
   `size` is a parameter, so other cube sizes can use the same code later. */
(function (root) {
  const AXES = { R: [0, 1], L: [0, -1], U: [1, 1], D: [1, -1], F: [2, 1], B: [2, -1], x: [0, 0], y: [1, 0], z: [2, 0],
    // r, l, u, d, f: the outer layer together with the one beside it. M: only the middle layer, turning the way L does.
    r: [0, 1, "wide"], l: [0, -1, "wide"], f: [2, 1, "wide"], u: [1, 1, "wide"], d: [1, -1, "wide"], M: [0, -1, "middle"] };
  const FACES = { R: [1, 0, 0], L: [-1, 0, 0], U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1] };
  const ID = [1, 0, 0, 0, 1, 0, 0, 0, 1];

  const mulV = (m, v) => [0, 3, 6].map(r => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
  const mulM = (a, b) => {
    const o = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o.push(a[r * 3] * b[c] + a[r * 3 + 1] * b[c + 3] + a[r * 3 + 2] * b[c + 6]);
    return o;
  };
  // Quarter turn, counter-clockwise seen from the positive end of the axis.
  const QUARTER = [[1, 0, 0, 0, 0, -1, 0, 1, 0], [0, 0, 1, 0, 1, 0, -1, 0, 0], [0, -1, 0, 1, 0, 0, 0, 0, 1]];

  const parse = s => (Array.isArray(s) ? s : s.trim().split(/\s+/).filter(Boolean));
  const invert = s => parse(s).slice().reverse().map(m => m.endsWith("2") ? m : m.endsWith("'") ? m[0] : m + "'");
  const faceOf = n => Object.keys(FACES).find(f => FACES[f].every((v, i) => v === n[i]));

  const base = m => m[0];

  // What a move does: axis, which side, and signed quarter turns (counter-clockwise positive).
  function info(m) {
    const a = AXES[m[0]];
    if (!a) throw new Error("Unknown move " + m);
    const amount = m.endsWith("2") ? 2 : m.endsWith("'") ? -1 : 1;
    return { axis: a[0], side: a[1], span: a[1] ? a[2] || "outer" : "all", turns: -amount * (a[1] || 1) };
  }

  function solved(size = 3) {
    const h = (size - 1) / 2, out = [];
    for (let x = -h; x <= h; x++) for (let y = -h; y <= h; y++) for (let z = -h; z <= h; z++) {
      const home = [x, y, z];
      if (!home.some(v => Math.abs(v) === h)) continue;
      const stickers = Object.keys(FACES).filter(f => FACES[f].some((v, i) => v && home[i] === v * h));
      out.push({ home, stickers, name: stickers.join(""), m: ID });
    }
    out.size = size;
    return out;
  }
  const posOf = p => mulV(p.m, p.home);
  const inLayer = (p, mv, size) => {
    if (!mv.side) return true;
    const deep = (size - 1) / 2 - posOf(p)[mv.axis] * mv.side; // 0 is the outer layer
    return mv.span === "outer" ? deep === 0 : mv.span === "wide" ? deep <= 1 : deep > 0 && deep < size - 1;
  };

  function apply(cube, alg) {
    let c = cube;
    for (const m of parse(alg)) {
      const mv = info(m), n = ((mv.turns % 4) + 4) % 4;
      const next = c.map(p => {
        if (!inLayer(p, mv, c.size)) return p;
        let r = p.m;
        for (let i = 0; i < n; i++) r = mulM(QUARTER[mv.axis], r);
        return { ...p, m: r };
      });
      next.size = c.size;
      c = next;
    }
    return c;
  }

  // Which color (named by its home face) shows at a place: look(cube, "UF", "F")
  function look(cube, place, face) {
    const h = (cube.size - 1) / 2, pos = [0, 0, 0];
    for (const f of place) FACES[f].forEach((v, i) => { pos[i] += v * h; });
    const p = cube.find(q => posOf(q).every((v, i) => v === pos[i]));
    return p.stickers.find(f => faceOf(mulV(p.m, FACES[f])) === face);
  }
  const pieceAt = (cube, place) => {
    const h = (cube.size - 1) / 2, pos = [0, 0, 0];
    for (const f of place) FACES[f].forEach((v, i) => { pos[i] += v * h; });
    return cube.find(q => posOf(q).every((v, i) => v === pos[i])).name;
  };
  // Solved however the whole cube is held.
  const isSolved = cube => Object.keys(FACES).every(f => {
    const seen = new Set();
    for (const p of cube) for (const s of p.stickers) if (faceOf(mulV(p.m, FACES[s])) === f) seen.add(s);
    return seen.size === 1;
  });

  root.CubeCore = { FACES, parse, base, invert, info, solved, apply, look, pieceAt, posOf, inLayer, isSolved, mulV };
  if (typeof module !== "undefined") module.exports = root.CubeCore;
})(typeof window !== "undefined" ? window : globalThis);
