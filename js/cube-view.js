/* Draws a puzzle with three.js. One WebGL renderer is shared by the whole page: every
   player asks for a picture and copies it to its own canvas, so any number can exist.
   Cubes of any size are drawn here; poly-view.js adds the Pyraminx and the Megaminx. */
(function (root) {
  const T = root.THREE, C = root.CubeCore, GREY = "#75655f";
  const white = p => p.name.includes("D"), kind = p => p.stickers.length;
  // Which stickers keep their color at each point of the guide.
  const MASKS = {
    all: () => true,
    daisy: p => kind(p) === 1 || (kind(p) === 2 && white(p)),
    layer1: p => kind(p) === 1 || white(p),
    layer2: p => kind(p) === 1 || white(p) || (kind(p) === 2 && !p.name.includes("U")),
    ycross: (p, f) => MASKS.layer2(p) || (kind(p) === 2 && f === "U"),
    ytop: (p, f) => MASKS.layer2(p) || f === "U",
    yedges: p => kind(p) < 3 || white(p),
    ycorners: () => true,
    centers: p => kind(p) === 1, edges: p => kind(p) === 2, corners: p => kind(p) === 3,
    "white-center": p => p.name === "D", "centers-edges": p => kind(p) < 3, white
  };
  MASKS.cross = MASKS.daisy;
  // "names:FL,FR" colors the centers and just those pieces.
  function maskOf(masks, show) {
    if (!show) return masks.all;
    if (masks[show]) return masks[show];
    if (!show.startsWith("names:")) throw new Error("Unknown mask " + show);
    const sort = n => [...n].sort().join(""), names = show.slice(6).split(",").map(sort);
    return (masks[show] = p => kind(p) === 1 || names.includes(sort(p.name)));
  }
  /* What players, icons and pictures need to know about a puzzle: the same functions for all of them. */
  function coreOf(guide) {
    if (guide.poly) return root.PolyCore.get(guide.poly);
    const size = guide.size; return { ...C, size, solved: () => C.solved(size) };
  }
  const VIEWS = { right: [0.66, 0.62, 1], left: [-0.66, 0.62, 1], low: [0.5, -0.62, 1], front: [0.3, 0.42, 1] };

  function roundedSquare(half, r) {
    const s = new T.Shape(), a = half - r;
    s.moveTo(-a, -half); s.lineTo(a, -half); s.absarc(a, -a, r, -Math.PI / 2, 0); s.lineTo(half, a);
    s.absarc(a, a, r, 0, Math.PI / 2); s.lineTo(-a, half); s.absarc(-a, a, r, Math.PI / 2, Math.PI);
    s.lineTo(-half, -a); s.absarc(-a, -a, r, Math.PI, Math.PI * 1.5);
    return s;
  }
  function slab(half, r, depth, bevel, seg) {
    const g = new T.ExtrudeGeometry(roundedSquare(half - bevel, r), { depth: depth - 2 * bevel, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: 6 });
    g.translate(0, 0, -(depth - 2 * bevel) / 2);
    return g;
  }

  let S = null; // shared scene, made on first use
  function setup() {
    const canvas = document.createElement("canvas");
    const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
    gl.outputEncoding = T.sRGBEncoding;
    // A small photo-studio: warm walls and soft light panels, used only for reflections.
    const room = new T.Scene(), box = new T.BoxGeometry(1, 1, 1);
    const panel = (c, k, x, y, z, sx, sy, sz) => {
      const m = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide }));
      m.position.set(x, y, z); m.scale.set(sx, sy, sz); room.add(m);
    };
    panel("#b89a88", 0.55, 0, 0, 0, 20, 14, 20);
    panel("#fff6ea", 7, -3, 6.8, 2, 7, 0.1, 5);
    panel("#fff0dd", 4, 9.8, 2, 4, 0.1, 5, 4);
    panel("#ffe2c4", 2.5, -9.8, 2, 3, 0.1, 6, 3);
    panel("#ffffff", 2, 2, 3, 9.8, 5, 3, 0.1);
    const pm = new T.PMREMGenerator(gl), env = pm.fromScene(room, 0.03).texture;

    const scene = new T.Scene(); scene.environment = env;
    const key = new T.DirectionalLight("#fff4e6", 0.75); key.position.set(3, 8, 6); scene.add(key);
    const under = new T.DirectionalLight("#ffe9d2", 0.7); under.position.set(2, -7, 6); scene.add(under);
    const cam = new T.PerspectiveCamera(26, 1, 1, 60);
    const mats = {};
    const mat = c => mats[c] || (mats[c] = new T.MeshStandardMaterial({ color: new T.Color(c).convertSRGBToLinear(), roughness: 0.32, envMapIntensity: 0.62 }));
    const body = new T.MeshStandardMaterial({ color: new T.Color("#1b1412").convertSRGBToLinear(), roughness: 0.42, envMapIntensity: 0.8 });
    const bodyGeo = slab(0.49, 0.06, 0.98, 0.07, 3), tile = slab(0.42, 0.09, 0.06, 0.022, 3);
    const cubeFor = size => {
      const g = new T.Group();
      const pieces = C.solved(size).map(p => {
        const o = new T.Group(); o.matrixAutoUpdate = false;
        o.add(new T.Mesh(bodyGeo, body));
        const st = p.stickers.map(f => {
          const m = new T.Mesh(tile, mat(GREY)), n = new T.Vector3(...C.FACES[f]);
          m.position.copy(n).multiplyScalar(0.5); m.lookAt(n.multiplyScalar(5)); m.userData.f = f; o.add(m); return m;
        });
        g.add(o); return { o, st };
      });
      scene.add(g); return { g, pieces };
    };
    const arrows = new T.Group(); scene.add(arrows);
    const inkM = new T.MeshBasicMaterial({ color: new T.Color("#4a0d28").convertSRGBToLinear(), side: T.DoubleSide });
    const litM = new T.MeshBasicMaterial({ color: "#ffffff", side: T.DoubleSide });
    S = { canvas, gl, scene, cam, mat, body, cubeFor, sets: {}, arrow: arrows, inkM, litM, arrows: {} };
  }

  /* A curved ribbon arrow around an axis. `ax` holds the axis n and two directions u, v across it.
     Usually it wraps round the turning layer; `flat` makes a ring that lies on a face instead. */
  function ribbon({ n, u, v }, along, r, width, from, to, grow, head, flat) {
    const pos = [], idx = [], dir = Math.sign(to - from), N = 36;
    const pt = (t, w) => { const q = flat ? r + w : r, a = Math.cos(t) * q, b = Math.sin(t) * q, d = flat ? along + (grow ? 0 : 0.02) : along + w; for (let i = 0; i < 3; i++) pos.push(n[i] * d + u[i] * a + v[i] * b); };
    const tipAt = to + dir * grow / r * 2.2, neck = to - dir * (head + grow / r), start = from - dir * grow / r;
    for (let i = 0; i <= N; i++) { const t = start + (neck - start) * i / N; pt(t, -width / 2 - grow); pt(t, width / 2 + grow); }
    for (let i = 0; i < N; i++) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    const h0 = pos.length / 3, M = 14;
    for (let i = 0; i <= M; i++) { const t = neck + (tipAt - neck) * i / M, w = (width * 1.15 + grow * 1.6) * (1 - i / M); pt(t, -w); pt(t, w); }
    for (let i = 0; i < M; i++) { const k = h0 + i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
  }
  // o: ax, along, r, width, mid (where on the ring), span, dir, flat, head
  function arrow(o) {
    const g = new T.Group(), a = o.mid - o.dir * o.span / 2, b = o.mid + o.dir * o.span / 2, head = o.head || 0.36;
    const dark = new T.Mesh(ribbon(o.ax, o.along, o.r, o.width, a, b, 0.09, head, o.flat), S.inkM), lit = new T.Mesh(ribbon(o.ax, o.along, o.r + (o.flat ? 0 : 0.02), o.width, a, b, 0, head, o.flat), S.litM);
    lit.renderOrder = 2; g.add(dark, lit); return g;
  }
  function cubeArrow(move, size, view) {
    const mv = C.info(move), v = VIEWS[view], h = (size - 1) / 2, whole = !mv.side, wide = mv.span === "wide", unit = k => [0, 1, 2].map(i => +(i === k % 3));
    // Front and back turns get the flat ring, which reads better from the front.
    const flat = mv.axis === 2 && !whole;
    return arrow({ ax: { n: unit(mv.axis), u: unit(mv.axis + 1), v: unit(mv.axis + 2) }, flat, dir: Math.sign(mv.turns),
      along: flat ? mv.side * (h + 0.6) : mv.span === "middle" ? 0 : mv.side * (h - (wide ? 0.5 : 0)),
      r: flat ? 0.98 * size / 3 : size * 0.7072 + (whole ? 0.42 : 0.2), width: whole ? 0.6 : flat ? (wide ? 0.44 : 0.3) : wide ? 0.72 : 0.42,
      mid: flat ? Math.PI / 2 : Math.atan2(v[(mv.axis + 2) % 3], v[(mv.axis + 1) % 3]), span: flat ? 4.1 : Math.abs(mv.turns) === 2 ? 1.95 : 1.75 });
  }

  const forCube = {
    masks: MASKS, views: VIEWS, grey: GREY, look: [0, 0, 0],
    id: c => c.size, make: c => S.cubeFor(c.size), far: c => c.size * 4.05 + 0.4, arrow: (m, c, view) => cubeArrow(m, c.size, view),
    turn: (m, t) => { const mv = C.info(m), ax = new T.Vector3(); ax.setComponent(mv.axis, 1); return { m4: new T.Matrix4().makeRotationAxis(ax, mv.turns * Math.PI / 2 * t), moves: (p, c) => C.inLayer(p, mv, c.size) }; }
  };
  const kindOf = c => c.core ? root.PolyView.kind(c.core) : forCube;

  /* render({cube, move, t, colors, show, view, arrow, spin:[yaw,pitch], px}) -> canvas
     t runs from 0 to 1 through `move`. */
  function render(o) {
    if (!S) setup();
    const K = kindOf(o.cube), id = K.id(o.cube), px = o.px, view = o.view || "right", set = S.sets[id] || (S.sets[id] = K.make(o.cube, S)), mask = maskOf(K.masks, o.show);
    if (S.canvas.width !== px) S.gl.setSize(px, px, false);
    for (const k in S.sets) S.sets[k].g.visible = S.sets[k] === set;
    const turn = o.move ? K.turn(o.move, o.t || 0, o.cube) : null, m4 = new T.Matrix4(), hm = new T.Matrix4();
    o.cube.forEach((p, i) => {
      const m = p.m, q = set.pieces[i];
      m4.set(m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0, 0, 0, 0, 1);
      if (!set.inPlace) m4.multiply(hm.makeTranslation(...p.home));
      if (turn && turn.moves(p, o.cube)) m4.premultiply(turn.m4);
      q.o.matrix.copy(m4); q.o.matrixWorldNeedsUpdate = true;
      for (const s of q.st) s.material = S.mat(mask(p, s.userData.f) ? o.colors[s.userData.f] : K.grey);
    });
    S.arrow.clear();
    if (o.arrow && o.move) { const k = [id, o.move, view].join(); S.arrow.add(S.arrows[k] || (S.arrows[k] = K.arrow(o.move, o.cube, view))); }
    const v = new T.Vector3(...K.views[view]).normalize().multiplyScalar(K.far(o.cube));
    if (o.spin) { const s = new T.Spherical().setFromVector3(v); s.theta += o.spin[0]; s.phi = Math.min(2.9, Math.max(0.25, s.phi + o.spin[1])); v.setFromSpherical(s); }
    const mid = new T.Vector3(...K.look);
    S.cam.position.copy(v).add(mid); S.cam.lookAt(mid);
    S.gl.render(S.scene, S.cam);
    return S.canvas;
  }
  // A sequence as a line of positions: 0 is the start, 2.5 is halfway through the third move.
  function sequence(core, start, alg) {
    const moves = core.parse(alg), cubes = [core.apply(core.solved(), start)];
    for (const m of moves) cubes.push(core.apply(cubes[cubes.length - 1], m));
    return { moves, at: pos => { const i = Math.min(Math.floor(pos), moves.length); return { cube: cubes[i], move: moves[i], t: ease(pos - i) }; } };
  }
  const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  function works() {
    try { if (!S) setup(); return true; } catch (e) { return false; }
  }
  root.CubeView = { render, sequence, coreOf, arrow, ease, works, VIEWS, GREY };
})(window);
