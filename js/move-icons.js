/* Flat arrow pictures for each move, drawn as SVG, and the words that go with them. */
(function (root) {
  let now = { names: {}, half: {}, size: 3 }, made = {};
  /* Choose the puzzle and language: names {move: words}, half {letter: words} for half turns of a cube,
     two(words) for double steps elsewhere, size for cubes, core for the other puzzles. */
  const use = o => { now = o; made = {}; };
  const words = m => now.names[m] || (m.includes("2") ? now.core ? now.two(now.names[m.replace("2", "")] || m) : now.half[m[0]] : "") || m;
  const pretty = m => m.replace("'", "′");
  const svg = (shapes, d) => `<svg class="ic" viewBox="0 0 40 40" aria-hidden="true">${shapes}<path class="halo" d="${d}"/><path class="arr" d="${d}"/></svg>`;

  function cubeIcon(m) {
    const f = m[0], n = now.size, back = m.endsWith("'"), cell = 33 / n, whole = "xyz".includes(f), wide = /[rludf]/.test(f), F = f.toUpperCase();
    const near = i => i === 0 || (wide && i === 1), on = (r, c) => f === "M" ? c > 0 && c < n - 1 : F === "R" ? near(n - 1 - c) : F === "L" ? near(c) : F === "U" ? near(r) : F === "D" ? near(n - 1 - r) : true;
    let s = whole ? '<rect class="on" x="4" y="4" width="32" height="32" rx="4"/>' : "";
    if (!whole) for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) s += `<rect class="${on(r, c) ? "on" : "off"}" x="${+(4 + c * cell).toFixed(1)}" y="${+(4 + r * cell).toFixed(1)}" width="${+(cell - 1).toFixed(1)}" height="${+(cell - 1).toFixed(1)}" rx="2"/>`;
    const lane = +(3.5 + cell * (wide ? 1 : 0.5)).toFixed(1), far = 40 - lane; // middle of the turning layer
    const v = (x, up) => up ? `M${x} 35V7M${x - 5} 12l5-6 5 6` : `M${x} 5V33M${x - 5} 28l5 6 5-6`;
    const h = (y, left) => left ? `M35 ${y}H7M12 ${y - 5}l-6 5 6 5` : `M5 ${y}H33M28 ${y - 5}l6 5-6 5`;
    const d = f === "x" ? v(20, !back) : f === "y" ? h(20, !back) : f === "M" ? v(20, back) : F === "R" ? v(far, !back) : F === "L" ? v(lane, back) : F === "U" ? h(lane, !back) : F === "D" ? h(far, back)
      : back ? "M27.500 29A11 11 0 1 0 12 28M18 29.500l-7-0.500 0.500-7" : "M12.500 29A11 11 0 1 1 28 28M22 29.500l7-0.500-0.500-7";
    return svg(s, d);
  }

  // The other puzzles are seen the way you hold them; the arrow follows the same ring as in the 3D picture.
  const LOOK = { pyraminx: { eye: [0, 0.42, 1], k: 7.2, mid: 0.9 }, megaminx: { eye: [0, 0.42, 1], k: 7.4, mid: 0 } };
  function polyIcon(m) {
    const { dot, cross, unit } = root.PolyCore, core = now.core, L = LOOK[now.id], mv = core.info(m), e = unit(L.eye), right = unit(cross([0, 1, 0], e)), up = cross(e, right);
    const at = p => [+(20 + dot(p, right) * L.k).toFixed(1), +(20 - (dot(p, up) - L.mid) * L.k).toFixed(1)], line = ps => "M" + ps.map(p => at(p).join(" ")).join("L");
    const seen = core.faces.filter(f => dot(f.n, e) > 0.08); let s = "";
    if (now.id === "megaminx") s = seen.map(f => `<path class="${mv.whole || f.name === core.base(m) ? "on" : "off"}" d="${line(f.poly)}Z"/>`).join("");
    else for (const on of [false, true]) s += `<path class="${on ? "on" : "off"}" d="${core.pieces.flatMap((p, i) => mv.whole || dot(p.home, mv.vec) > mv.cut === on ? p.tiles.filter(t => seen.some(f => f.name === t.face)) : []).filter(() => on || !mv.whole).map(t => line(t.poly) + "Z").join("")}"/>`;
    const r = root.PolyView.ring(core, now.id, m, L.eye), a = r.mid - r.dir * r.span / 2, N = 14, head = 6, pts = [];
    for (let i = 0; i <= N; i++) { const t = a + r.dir * r.span * i / N; pts.push([0, 1, 2].map(k => r.ax.n[k] * r.along + (r.ax.u[k] * Math.cos(t) + r.ax.v[k] * Math.sin(t)) * (r.flat ? 1.2 : r.r))); }
    const [x, y] = at(pts[N]), [px, py] = at(pts[N - 2]), t = Math.atan2(y - py, x - px), tip = q => `${(x - head * Math.cos(t + q)).toFixed(1)} ${(y - head * Math.sin(t + q)).toFixed(1)}`;
    return svg(s, `${line(pts)}M${tip(0.75)}L${x} ${y}L${tip(-0.75)}`);
  }
  const icon = m => made[m] || (made[m] = now.core ? polyIcon(m) : cubeIcon(m));
  root.MoveIcons = { use, words, pretty, icon };
})(window);
