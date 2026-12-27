/* An on-page animation: play, pause, step, speed, tap any move, drag to look around. */
(function (root) {
  const V = root.CubeView, I = root.MoveIcons, calm = matchMedia("(prefers-reduced-motion: reduce)");
  // Milliseconds for one turn, and the pause before the next. Slow enough to copy on a real puzzle.
  const TURN = 1400, HOLD = 950, live = new Set(), seen = new Map();
  const io = new IntersectionObserver(es => es.forEach(e => { const p = seen.get(e.target); p.visible = e.isIntersecting; if (p.visible) { p.dirty = true; wake(); } else if (!p.o.loop) p.pause(); }), { rootMargin: "80px" });
  let raf = 0, last = 0;
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  function tick(now) {
    const dt = Math.max(0, Math.min(60, now - last)); last = now; raf = 0;
    let more = false;
    for (const p of live) if (p.visible && p.frame(dt)) more = true;
    if (more) raf = requestAnimationFrame(tick);
  }

  class Player {
    /* o: canvas, core, colors, start, moves, show, view, speed, loop, onMove(index), onState(playing) */
    constructor(o) {
      this.o = o; this.speed = o.speed || 1; this.spin = [0, 0]; this.visible = false;
      this.load(o.start, o.moves); live.add(this); seen.set(o.canvas, this); io.observe(o.canvas);
      const c = o.canvas; let from = null;
      c.addEventListener("pointerdown", e => { from = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); });
      c.addEventListener("pointermove", e => { if (from) { this.spin = [-(e.clientX - from[0]) / 90, -(e.clientY - from[1]) / 90]; this.back = false; this.draw(); } });
      const drop = () => { if (from) { from = null; this.back = true; wake(); } };
      c.addEventListener("pointerup", drop); c.addEventListener("pointercancel", drop);
      new ResizeObserver(() => this.draw()).observe(c);
    }
    load(start, moves) { this.seq = V.sequence(this.o.core, start, moves); this.pos = 0; this.wait = HOLD; this.goal = null; this.playing = false; this.tell(); this.draw(); }
    get end() { return this.seq.moves.length; }
    play() { if (this.pos >= this.end) this.pos = 0; this.goal = null; this.wait = HOLD; this.playing = true; this.tell(); wake(); }
    pause() { if (this.playing) { this.playing = false; this.goal = Math.ceil(this.pos); this.tell(); wake(); } }
    toggle() { this.playing ? this.pause() : this.play(); }
    go(i) { this.playing = false; this.goal = null; this.pos = Math.max(0, Math.min(this.end, i)); this.tell(); this.draw(); }
    next() { if (this.pos < this.end) { const to = Math.floor(this.pos) + 1; this.playing = false; this.goal = to; this.tell(); wake(); } }
    prev() { this.go(Math.ceil(this.pos) - 1); }
    tell() {
      const i = Math.min(Math.floor(this.pos), this.end), k = i + "/" + this.playing;
      if (k !== this.was) { this.was = k; this.o.onMove && this.o.onMove(i); this.o.onState && this.o.onState(this.playing); }
    }
    draw() { this.dirty = true; wake(); }
    frame(dt) {
      let busy = false, ended = false;
      if (this.back) {
        const k = Math.pow(0.99, dt); this.spin = this.spin.map(v => v * k); busy = true; this.dirty = true;
        if (Math.abs(this.spin[0]) + Math.abs(this.spin[1]) < 0.01) { this.spin = [0, 0]; this.back = false; }
      }
      const running = this.playing || (this.goal !== null && this.pos < this.goal);
      if (running) {
        busy = true; const at = Math.floor(this.pos);
        if (this.playing && this.pos === at && this.wait > 0 && this.pos < this.end) this.wait -= dt * this.speed;
        else {
          this.pos = Math.min(at + 1, this.pos + dt * this.speed / TURN); this.dirty = true;
          if (this.pos === at + 1) {
            this.wait = HOLD;
            if (this.goal === this.pos) this.goal = null;
            if (this.pos >= this.end) { const ran = this.playing; this.playing = false; if (ran && this.o.onEnd) ended = true; if (this.o.loop) { clearTimeout(this.again); this.again = setTimeout(() => this.visible && !this.stopped && this.play(), 2600); } }
          }
          this.tell();
          if (ended) this.o.onEnd();
        }
      }
      if (this.dirty) { this.dirty = false; this.paint(); }
      return busy;
    }
    paint() {
      const c = this.o.canvas, px = Math.min(900, Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1)));
      if (!px) return;
      if (c.width !== px) c.width = c.height = px;
      const s = this.seq.at(this.pos), x = c.getContext("2d");
      const img = V.render({ ...s, colors: this.o.colors, show: this.o.show, view: this.o.view, arrow: !this.o.plain, spin: this.spin, px });
      x.clearRect(0, 0, px, px); x.drawImage(img, 0, 0);
    }
  }

  const SVG = { play: "M8 5l12 7-12 7z", pause: "M7 5h4v14H7zM14 5h4v14h-4z", next: "M6 5l9 7-9 7zM16 5h3v14h-3z", prev: "M18 5l-9 7 9 7zM5 5h3v14H5z", again: "M12 5V1L6 6.500l6 5.500V8a5 5 0 1 1-5 5H4a8 8 0 1 0 8-8z" };
  const shape = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SVG[k]}"/></svg>`;
  const btn = (k, label) => `<button type="button" data-a="${k}" aria-label="${label}">${shape(k)}</button>`;

  /* Fills `el` with a puzzle, its controls and tappable moves.
     o.clips: [{title, start, moves, show, view}], played one after another. With more than
     one clip, a line above the cube says which is showing. o.text: words from ui-text.js.
     o.onClip(index) is called when the clip changes. Returns { pick(index) }. */
  function mount(el, o) {
    const W = o.text, many = o.clips.length > 1; let k = 0, gap = 0, p = null;
    el.classList.add("player");
    el.innerHTML = `${many && !o.quiet ? '<p class="clip"></p>' : ""}<canvas role="img"></canvas><p class="now"></p>
      <div class="ctl">${btn("again", W.again)}${btn("prev", W.prev)}${btn("play", W.play)}${btn("next", W.next)}<button type="button" data-a="slow" aria-pressed="false">${W.slow}</button></div><ol class="moves"></ol>`;
    const q = s => el.querySelector(s), list = q(".moves"), now = q(".now"), pb = q('[data-a="play"]'), canvas = q("canvas"), line = q(".clip");
    let ms = [];
    const face = on => { pb.innerHTML = shape(on ? "pause" : "play"); pb.setAttribute("aria-label", on ? W.pause : W.play); };
    const label = () => {
      const c = o.clips[k]; ms = o.core.parse(c.moves);
      canvas.setAttribute("aria-label", `${W.moving}: ${c.title}. ${W.drag}`);
      if (line) line.textContent = W.clip(k + 1, o.clips.length, c.title);
      list.innerHTML = ms.map((m, i) => `<li><button type="button" data-i="${i}" title="${I.words(m)}" aria-label="${i + 1}: ${m.replace("'", W.prime)}, ${I.words(m)}">${I.icon(m)}<b>${I.pretty(m)}</b></button></li>`).join("");
    };
    const stopGap = () => { clearTimeout(gap); gap = 0; };
    function pick(i) {
      stopGap(); k = i; const c = o.clips[k]; label();
      p.o.show = c.show; p.o.view = c.view; p.was = null; p.load(c.start, c.moves);
      if (o.onClip) o.onClip(k);
    }
    label();
    p = new Player({ ...o.clips[0], canvas, core: o.core, colors: o.colors,
      onMove: i => {
        list.querySelectorAll("button").forEach((b, n) => { b.classList.toggle("done", n < i); n === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); });
        now.textContent = ms[i] ? `${I.pretty(ms[i])}  ${I.words(ms[i])}` : W.done;
      },
      onState: face,
      onEnd: () => {
        if (k + 1 >= o.clips.length) return;
        face(true);
        gap = setTimeout(() => { gap = 0; if (p.visible) { pick(k + 1); p.play(); } else face(false); }, 2000);
      } });
    el.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const waiting = gap, last = k + 1 >= o.clips.length, atEnd = p.pos >= p.end; stopGap();
      if (b.dataset.i) { p.go(+b.dataset.i); if (waiting) face(false); return; }
      const a = b.dataset.a;
      if (a === "play") {
        if (waiting) face(false);
        else if (!p.playing && atEnd && many) { pick(last ? 0 : k + 1); p.play(); } else p.toggle();
      } else if (a === "next") { if (atEnd && !last) pick(k + 1); else { p.next(); if (waiting) face(false); } }
      else if (a === "prev") { if (p.pos === 0 && k) { pick(k - 1); p.go(p.end); } else p.prev(); if (waiting) face(false); }
      else if (a === "again") { p.go(0); face(false); }
      else if (a === "slow") { const on = p.speed === 1; p.speed = on ? 0.6 : 1; b.setAttribute("aria-pressed", on); if (waiting) face(false); }
    });
    return { pick, player: p };
  }
  // Forget players whose canvas has left the page, after the page changes.
  function sweep() { for (const p of live) if (!p.o.canvas.isConnected) { live.delete(p); seen.delete(p.o.canvas); io.unobserve(p.o.canvas); } }
  root.CubePlayer = { Player, mount, sweep, calm };
})(window);
