/* Drawing for the Pyraminx and the Megaminx: shapes from poly-core.js, looks from cube-view.js. */
(function (root) {
  const T = root.THREE, P = root.PolyCore, { dot, cross, unit, add, middle } = P;
  const kind = p => p.stickers.length, has = (p, f) => p.stickers.includes(f);

  const LOW = ["DR", "DL", "DBL", "DB", "DBR"], lows = p => p.stickers.filter(f => LOW.includes(f)).length;
  const M = { // Megaminx, step by step. Each step keeps what came before.
    all: () => true, centers: p => kind(p) === 1, edges: p => kind(p) === 2, corners: p => kind(p) === 3,
    "m-star": p => kind(p) === 1 || (kind(p) === 2 && has(p, "D")),
    "m-corners": p => kind(p) === 1 || has(p, "D"),
    "m-second": p => M["m-corners"](p) || (kind(p) === 2 && lows(p) === 2),
    "m-blocks": p => M["m-second"](p) || (!has(p, "U") && (kind(p) === 2 ? lows(p) === 1 : lows(p) === 2)),
    "m-sides": p => kind(p) === 1 || !has(p, "U"),
    "m-gray-star": (p, f) => M["m-sides"](p) || (kind(p) === 2 && f === "U"),
    "m-gray-edges": p => M["m-sides"](p) || kind(p) === 2
  };
  const starts = (p, s) => p.name.startsWith(s);
  const Y = {
    all: () => true, tips: p => starts(p, "tip:"), mids: p => starts(p, "mid:"), edges: p => kind(p) === 2,
    "tips-mids": p => kind(p) === 3, "p-bottom": p => kind(p) === 3 || has(p, "D")
  };
  const KINDS = {
    pyraminx: { masks: Y, views: { right: [0.72, 0.6, 0.85], left: [-0.72, 0.6, 0.85], low: [0.55, -0.75, 1], front: [0.12, 0.42, 1] }, look: [0, 0.55, 0], far: () => 13.4, gap: 0.05, round: 0.09 },
    megaminx: { masks: M, views: { right: [0.6, 0.55, 1], left: [-0.6, 0.55, 1], low: [0.55, -0.1, 1], front: [0.12, 0.5, 1] }, look: [0, 0, 0], far: () => 12, gap: 0.028, round: 0.05 }
  };

  // Move every side of a flat shape inward, then round its corners.
  function tileShape(pts, gap, round) {
    const n = pts.length, turn = pts.reduce((a, p, i) => { const q = pts[(i + 1) % n]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? 1 : -1;
    const side = pts.map((p, i) => { const q = pts[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l * turn, ny = (q[0] - p[0]) / l * turn; return [nx, ny, nx * p[0] + ny * p[1] + gap]; });
    const at = side.map((b, i) => { const a = side[(i + n - 1) % n], d = a[0] * b[1] - a[1] * b[0]; return [(a[2] * b[1] - a[1] * b[2]) / d, (a[0] * b[2] - a[2] * b[0]) / d]; });
    const s = new T.Shape();
    at.forEach((p, i) => {
      const go = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(round / l, 0.45); return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; };
      const a = go(at[(i + n - 1) % n]), b = go(at[(i + 1) % n]); i ? s.lineTo(...a) : s.moveTo(...a); s.quadraticCurveTo(...p, ...b);
    });
    return s;
  }
  function tile(poly, n, gap, round) {
    const bevel = 0.02, mid = middle(poly), u = unit(add(poly[0], mid, -1)), v = cross(n, u);
    const flat = poly.map(p => add(p, mid, -1)).map(p => [dot(p, u), dot(p, v)]);
    const clean = flat.filter((p, i) => { const q = flat[(i + 1) % flat.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-4; });
    const g = new T.ExtrudeGeometry(tileShape(clean, gap + bevel, round), { depth: 0.03, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 5 });
    return g.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(...u), new T.Vector3(...v), new T.Vector3(...n)).setPosition(...mid));
  }
  function bodyOf(faces, home) {
    const pos = [], put = v => pos.push(...add(home, add(v, home, -1), 0.985));
    for (const f of faces) for (let i = 1; i < f.poly.length - 1; i++) { put(f.poly[0]); put(f.poly[i]); put(f.poly[i + 1]); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
  }
  function make(core, K, S) {
    const g = new T.Group(), body = S.body.clone(); body.side = T.DoubleSide; body.flatShading = true;
    const pieces = core.pieces.map(p => {
      const o = new T.Group(); o.matrixAutoUpdate = false; o.add(new T.Mesh(bodyOf(p.body, p.home), body));
      const st = p.tiles.map(t => { const m = new T.Mesh(tile(t.poly, core.spec.faces[t.face], K.gap, K.round), S.mat(K.grey)); m.userData.f = t.face; o.add(m); return m; });
      g.add(o); return { o, st };
    });
    S.scene.add(g); return { g, pieces, inPlace: true };
  }

  // Where the arrow of a move goes: a ring round the turning part, or on its face when that looks at you.
  function ring(core, id, move, eye) {
    const mv = core.info(move), n = mv.vec, e = unit(eye), facing = dot(n, e), side = unit(add(e, n, -facing)), u = side, v = cross(n, side), dir = Math.sign(mv.angle), half = move.includes("2");
    const o = { ax: { n, u, v }, dir, mid: 0, span: half ? 2.2 : 1.7, width: 0.34, flat: false };
    if (mv.whole) return { ...o, ax: { n, u, v }, along: id === "pyraminx" ? 0 : 0.2, r: id === "pyraminx" ? 2.4 : 2.75, width: 0.5, span: 1.5, head: 0.24 };
    if (id === "pyraminx") return mv.cut > 1 ? { ...o, along: 2.05, r: 0.95, width: 0.3, span: 2.1, head: 0.5 } : { ...o, along: 1.05, r: 1.72, span: 1.8 };
    if (facing > 0.5) return { ...o, flat: true, along: 2.04, r: 0.7, width: 0.24, span: half ? 4.9 : 4.1, mid: Math.PI, head: 0.45 };
    return { ...o, along: 1.62, r: 1.78, span: half ? 2 : 1.6, width: 0.32, head: 0.3 };
  }
  const known = {};
  function kindFor(core) {
    const id = Object.keys(KINDS).find(k => P.get(k) === core); if (known[id]) return known[id];
    const K = KINDS[id];
    Object.assign(K, { grey: id === "megaminx" ? "#4d423e" : root.CubeView.GREY, id: () => id, make: (c, S) => make(core, K, S),
      arrow: (m, c, view) => root.CubeView.arrow(ring(core, id, m, K.views[view])),
      turn: (m, t) => { const mv = core.info(m); return { m4: new T.Matrix4().makeRotationAxis(new T.Vector3(...mv.vec), mv.angle * t), moves: p => core.inLayer(p, mv) }; } });
    return (known[id] = K);
  }
  root.PolyView = { kind: kindFor, ring, KINDS };
})(window);
