/* The page: a chooser at the top and one part of one guide below it. The address decides what
   shows, such as #3x3, #3x3-daisy, #3x3-fast-cross or #megaminx-solve. The beginner 3x3 is the
   default. The other guides are fetched the first time someone opens them. */
{
  const C = CubeCore, I = MoveIcons, P = CubePlayer, V = CubeView, $ = id => document.getElementById(id), ok = V.works();
  const extra = id => [`guide-${id}`, `guide-${id}.es`, `solve-${id}`], cubePad = "R R' L L' U U' D D' F F'".split(" ");
  // id in the address: guide data, puzzle tab, extra scripts, buttons of the practice puzzle, speed of the opening animation
  const GUIDES = {
    "3x3": { guide: "3x3", puzzle: "3x3", files: [], pad: cubePad, solve: () => FullSolve3x3, sheet: 2 },
    "3x3-fast": { guide: "cfop", puzzle: "3x3", files: ["guide-cfop", "guide-cfop.es", "fast-solve"], pad: "r r' f f' M M' R R' U U'".split(" "), solve: () => FastSolve3x3, sheet: 1 },
    "2x2": { guide: "2x2", puzzle: "2x2", files: extra("2x2"), pad: cubePad },
    "4x4": { guide: "4x4", puzzle: "4x4", files: extra("4x4"), pad: "R R' L L' U U' F F' r r' l l' u u'".split(" ") },
    pyraminx: { guide: "pyraminx", puzzle: "pyraminx", files: ["poly-core", "poly-view", ...extra("pyraminx")], pad: "U U' L L' R R' B B' u u'".split(" ") },
    megaminx: { guide: "megaminx", puzzle: "megaminx", files: ["poly-core", "poly-view", ...extra("megaminx")], pad: "R R' L L' U U' F F' DR DR'".split(" ") }
  };
  const PUZZLES = ["3x3", "2x2", "4x4", "pyraminx", "megaminx"], STEPS = { "3x3": 8, "2x2": 3, "4x4": 5, pyraminx: 4, megaminx: 9 };
  // Cases left out of the "whole step" animation because another one already shows them.
  const SKIP = { "yellow-cross": ["dot"], "yellow-corners": ["two"], twist: ["right", "front"], "twist-top": ["right", "front"], "place-top": ["two"], "gray-edges": ["twice"], "gray-corners": ["two"] };
  // Pictures the faster method shares with the first one.
  const SHARED = { "fast-cross": "cross", "fast-pairs": "middle", "fast-top-cross": "yellow-cross", "fast-edges": "twist" };

  /* Pictures. The two 3x3 methods have plain names, the others start with their puzzle. Some computers
     treat r.gif and R.gif as one file, so small letters get "wide-". */
  const pre = g => g.id === "3x3" || g.id === "cfop" ? "" : g.id + "-", slug = m => (/^[a-v]/.test(m) ? "wide-" : "") + m.replace("'", "-prime");
  const goalPic = (g, s) => `media/${pre(g)}goal-${SHARED[s.id] || s.id}.webp`, movePic = (g, m, type) => `media/${pre(g)}move-${slug(m)}.${type}`;
  const pic = (src, size, alt = "") => `<img loading="lazy" width="${size}" height="${size}" src="${src}" alt="${alt}">`;

  const partOf = s => s.id.replace(/^fast-/, "");
  // Read the address. Anything unknown opens the start page.
  function read() {
    const h = decodeURIComponent(location.hash.slice(1)), id = Object.keys(GUIDES).sort((a, b) => b.length - a.length).find(k => h === k || h.startsWith(k + "-"));
    return id ? { id, part: h.slice(id.length + 1) } : { id: "3x3", part: "" };
  }

  // Fetch the scripts of a guide once, in order.
  const have = {};
  const script = f => have[f] || (have[f] = new Promise((yes, no) => { const s = document.createElement("script"); s.src = `js/${f}.js`; s.onload = yes; s.onerror = () => { delete have[f]; s.remove(); no(new Error(f)); }; document.head.append(s); }));
  const fetchGuide = async id => { for (const f of GUIDES[id].files) await script(f); };

  // Guide text in the chosen language, laid over the shared sequences.
  function guideIn(G, lang) {
    const T = (CubeGuideText[G.id] || {})[lang]; if (!T) return G;
    return { ...G, page: T.page, help: T.help, facts: G.facts && G.facts.map((f, i) => [...T.facts[i], f[2]]), moves: G.moves.map(([m]) => [m, ...T.moves[m]]),
      steps: G.steps.map(s => { const t = T.steps[s.id]; return { ...s, ...t, cases: s.cases.map(c => ({ ...c, title: t.cases[c.id][0], see: t.cases[c.id][1] })) }; }) };
  }

  let lang, W, here, g, core, turn = 0;
  const count = ms => core.parse(ms).filter(m => !/^[w-z]/.test(m)).length; // turning the whole puzzle isn't a turn
  const written = ms => core.parse(ms).map(m => `<li>${I.icon(m)}<b>${I.pretty(m)}</b><span class="sr"> ${I.words(m)}</span></li>`).join("");
  const inline = t => t.replace(/\b(?:DR|[RUFLDrfM])'?2?(?: (?:DR|[RUFLDrfM])'?2?){2,}/g, s => `<b class="nw">${s.replace(/'/g, "′")}</b>`).replace(/\bDR?\b(?=,)/g, "<b>$&</b>");
  const link = (part, id = here.id) => "#" + id + (part ? "-" + part : "");

  /* ---- Pages of a guide ---- */
  const solveOf = () => (GUIDES[here.id].solve || (() => CubeSolves[g.id]))();
  const nameOf = id => g.steps.find(s => s.id === id).name;

  function parts() {
    return [["", W.overview], ["turns", here.id === "3x3-fast" ? W.fastTurnsTab : W.turnsTab], ...g.steps.map((s, i) => [partOf(s), s.name, i + 1]), ["solve", W.solve], ["summary", W.summary], ...(g.help ? [["help", W.help]] : [])];
  }
  const nextBar = part => {
    const list = parts(), i = list.findIndex(p => p[0] === part), a = list[i - 1], b = list[i + 1], say = p => (p[2] ? `${p[2]}. ` : "") + p[1];
    return `<p class="walk">${a ? `<a class="btn ghost" href="${link(a[0])}"><span class="sr">${W.back}: </span><span aria-hidden="true">←</span>${say(a)}</a>` : ""}${b ? `<a class="btn" href="${link(b[0])}">${W.next1}: ${say(b)}</a>` : ""}</p>`;
  };
  const cap = `<p class="cap"><span id="hero-step"></span><button type="button" id="hero-play"></button></p>`;

  const PAGES = {
    home() {
      const solve = solveOf(), first = g.steps[0];
      $("hero").innerHTML = `<section class="hero"><div class="in"><div class="say"><h1>${g.page.h1}</h1><p>${g.page.intro}</p><p class="go"><a class="btn" href="${link("turns")}">${W.learnTurns}</a><a class="btn ghost" href="${link(partOf(first))}">${W.startStep}</a></p></div>
        <div class="stage">${ok ? `<canvas id="hero-cube" role="img" aria-label="${W.heroLabel} ${W.drag}"></canvas>${cap}` : `<img width="480" height="480" src="media/puzzle-${GUIDES[here.id].puzzle}.webp" alt="">`}</div></div></section>`;
      const fast = here.id === "3x3-fast", all = s => count(s.stages.map(x => x.moves).join(" "));
      const bars = () => { const long = all(FullSolve3x3); return `<section class="bars"><h2>${W.compare}</h2>${[[W.beginner, long], [W.faster, all(solve)]].map(([t, n]) => `<p><span>${t}</span><b style="width:${n / long * 100}%">${W.turns(n)}</b></p>`).join("")}</section>`; };
      $("view").innerHTML = `${fast ? bars() : ""}<section><h2>${W.stepsTitle}</h2><p class="lead">${W.stepsLead}</p><ol class="road">${g.steps.map((s, i) => `<li><a href="${link(partOf(s))}">${pic(goalPic(g, s), 480)}<span><b>${i + 1}</b> ${s.name}</span></a></li>`).join("")}</ol>${g.page.plan ? `<p class="lead">${g.page.plan}</p>` : ""}</section>`;
      if (!ok) return;
      const cuts = []; solve.stages.forEach(s => cuts.push((cuts[cuts.length - 1] || 0) + core.parse(s.moves).length));
      const total = cuts[cuts.length - 1]; let hero;
      const tell = () => { const i = Math.floor(hero.pos), k = cuts.findIndex(n => i < n); $("hero-step").textContent = i >= total ? W.solved : i === 0 ? W.mixed : nameOf(solve.stages[k].step); $("hero-play").textContent = hero.playing ? W.pause : W.play; };
      hero = new P.Player({ canvas: $("hero-cube"), core, colors: g.colors, start: solve.scramble, moves: solve.stages.map(s => s.moves).join(" "), plain: true, loop: true, speed: total > 200 ? 2.4 : 1.7, onState: () => hero && tell() });
      $("hero-play").onclick = () => { hero.stopped = hero.playing; hero.toggle(); };
      tell(); if (!P.calm.matches) hero.play();
    },

    turns() {
      const fast = here.id === "3x3-fast";
      $("view").innerHTML = `${g.facts ? `<section><h2>${W.facts}</h2><p class="lead">${g.page.facts}</p><div class="trio">${g.facts.map(([t, x, mask]) => `<figure>${pic(`media/${pre(g)}piece-${mask}.webp`, 480)}<figcaption><h3>${t}</h3><p>${x}</p></figcaption></figure>`).join("")}</div></section>` : ""}
        <section><h2>${fast ? W.fastTurns : W.turnsTitle}</h2><p class="lead">${g.page.turns}</p>
        <ul class="turns">${g.moves.map(([m, name, text]) => `<li><picture><source media="(prefers-reduced-motion: reduce)" srcset="${movePic(g, m, "webp")}">${pic(movePic(g, m, "gif"), 320, name)}</picture><h3>${I.icon(m)}${I.pretty(m)}</h3><p><b>${name}.</b> ${text}</p></li>`).join("")}</ul></section>
        ${ok ? `<section class="try"><div class="stage"><canvas id="try-cube" role="img" aria-label="${W.tryLabel}. ${W.drag}"></canvas></div>
          <div><h3>${W.tryTitle}</h3><p>${W.tryText}</p><div class="pad" id="pad">${GUIDES[here.id].pad.map(m => `<button type="button" data-m="${m}" aria-label="${m.replace("'", W.prime)}, ${I.words(m)}">${I.icon(m)}<b>${I.pretty(m)}</b></button>`).join("")}</div>
          <p class="go"><button type="button" class="btn small" id="undo">${W.undo}</button><button type="button" class="btn small ghost" id="reset">${W.reset}</button></p><p class="log" id="log" aria-live="polite"></p></div></section>` : ""}${nextBar("turns")}`;
      if (!ok) return;
      let done = []; const pad = new P.Player({ canvas: $("try-cube"), core, colors: g.colors, start: "", moves: "", speed: 3.6 });
      const tell = () => { $("log").textContent = done.length ? done.slice(-14).map(I.pretty).join("  ") : W.none; $("undo").disabled = !done.length; };
      const go = (m, from) => { pad.load(from, m); pad.next(); tell(); };
      $("pad").onclick = e => { const b = e.target.closest("button"); if (b) { const from = done.join(" "); done.push(b.dataset.m); go(b.dataset.m, from); } };
      $("undo").onclick = () => { if (done.length) { const from = done.join(" "), m = done.pop(); go(core.invert(m)[0], from); } };
      $("reset").onclick = () => { done = []; pad.load("", ""); tell(); };
      tell();
    },

    step(s) {
      const i = g.steps.indexOf(s), clip = c => ({ title: c.title, start: g.startOf(s, c), moves: c.moves, show: c.show, view: c.view });
      $("view").innerHTML = `<section><div class="head"><div><h1><span class="num">${i + 1}</span>${s.title}</h1><p class="hold"><b>${W.hold}</b> ${s.hold}</p>${s.text.map(t => `<p>${inline(t)}</p>`).join("")}${s.link ? `<p><a class="btn small" href="#3x3-daisy">${W.to3x3}</a></p>` : ""}${s.tip ? `<p class="tip">${inline(s.tip)}</p>` : ""}</div>
        ${ok ? `<div class="film"><h2>${W.watch}</h2><div id="film"></div></div>` : pic(goalPic(g, s), 480)}</div></section>
        <section><h2 class="which">${W.which}</h2><div class="cases">${s.cases.map((c, k) => `<article><h3>${c.title}</h3><p>${c.see}</p><div data-case="${k}">${ok ? "" : `<ol class="moves">${written(c.moves)}</ol>`}</div></article>`).join("")}</div>
        <p class="done">${pic(goalPic(g, s), 480)}<span><b>${s.goal}</b> ${s.check}</span></p></section>${nextBar(partOf(s))}`;
      if (!ok) return;
      const shown = s.cases.filter(c => !(SKIP[s.id] || []).includes(c.id));
      P.mount($("film"), { text: W, core, colors: g.colors, clips: shown.map(clip) });
      $("view").querySelectorAll("[data-case]").forEach(el => P.mount(el, { text: W, core, colors: g.colors, clips: [clip(s.cases[el.dataset.case])] }));
    },

    // The worked example: one clip per step, with the list beside it as the index.
    solve() {
      const solve = solveOf(), rows = solve.stages.map((s, i) => [`${i + 1}. ${nameOf(s.step)}`, s]);
      $("view").innerHTML = `<section><h1>${W.solveTitle}</h1><p class="lead">${g.page.begin}</p><ol class="moves big">${written(solve.scramble)}</ol>
        <div class="follow"><div class="solve" id="full">${ok ? "" : `<p>${W.no3d}</p>`}</div><ol class="stages" id="stages">${rows.map(([t, s], i) => ok ? `<li><button type="button" data-s="${i}">${t}<span>${W.turns(count(s.moves))}</span></button></li>` : `<li><p>${t}</p><ol class="moves">${written(s.moves)}</ol></li>`).join("")}</ol></div></section>${nextBar("solve")}`;
      if (!ok) return;
      let at = solve.scramble; const list = $("stages");
      const clips = solve.stages.map(s => { const c = { title: `${W.solve}, ${nameOf(s.step)}`, start: at, moves: s.moves }; at += " " + s.moves; return c; });
      const mark = i => list.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
      const full = P.mount($("full"), { text: W, core, colors: g.colors, clips, quiet: true, onClip: mark });
      list.onclick = e => { const b = e.target.closest("button"); if (b) full.pick(+b.dataset.s); };
      mark(0);
    },

    summary() {
      const from = GUIDES[here.id].sheet || 0;
      $("view").innerHTML = `<section><h1>${W.summaryTitle}</h1><p class="lead">${W.summaryLead}</p><div class="sheet">${g.steps.slice(from).map((s, i) => `<section><h2>${i + 1 + from}. ${s.name}</h2>${s.cases.filter(c => !["trapped", "opposite", "pair"].includes(c.id)).map(c => `<div><p>${c.title}</p><ol class="moves">${written(c.moves)}</ol></div>`).join("")}</section>`).join("")}</div></section>${nextBar("summary")}`;
    },

    help() { $("view").innerHTML = `<section><h1>${W.helpTitle}</h1><div class="help">${g.help.map(([q, a]) => `<details open><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>${nextBar("help")}`; }
  };

  /* ---- The frame around them ---- */
  function frame() {
    document.documentElement.lang = lang; $("skip").textContent = W.skip; $("brand").textContent = W.title; $("foot").textContent = W.foot;
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    const puzzle = GUIDES[here.id].puzzle, at = on => on ? ' aria-current="true"' : "";
    $("puzzles").setAttribute("aria-label", W.choose);
    $("puzzles").innerHTML = PUZZLES.map(p => `<a href="#${p}"${at(p === puzzle)}><img width="240" height="240" src="media/puzzle-${p}.webp" alt=""><span><b>${W.puzzles[p]}</b><small>${W.steps(STEPS[p])}</small></span></a>`).join("");
    $("method").hidden = puzzle !== "3x3"; $("method").setAttribute("aria-label", W.method);
    $("method").innerHTML = [["3x3", W.beginner], ["3x3-fast", W.faster]].map(([id, t]) => `<a href="#${id}"${at(id === here.id)}>${t}</a>`).join("");
  }
  function show(keep) {
    const step = g.steps.find(s => partOf(s) === here.part), page = step ? "step" : here.part && PAGES[here.part] && here.part !== "step" && here.part !== "home" ? here.part : "home";
    if (page === "home") here.part = "";
    I.use({ id: g.id, size: g.size, core: g.poly ? core : null, names: { ...W.moves[g.poly || "cube"], ...(g.poly ? {} : base), ...Object.fromEntries(g.moves.map(m => [m[0], m[1]])) }, half: W.half, two: W.two });
    const list = parts(), now = list.find(p => p[0] === here.part);
    document.title = page === "home" ? W.title : `${now[1]} · ${W.puzzles[GUIDES[here.id].puzzle]}`;
    $("parts").setAttribute("aria-label", W.parts);
    $("parts").innerHTML = list.map(([p, t, n]) => `<a href="${link(p)}"${p === here.part ? ' aria-current="page"' : ""}>${n ? `<b>${n}</b>` : ""}${t}</a>`).join("");
    $("hero").innerHTML = ""; $("view").className = "page-" + page;
    PAGES[page](step); P.sweep();
    const tab = $("parts").querySelector("[aria-current]"); $("parts").scrollLeft = tab.offsetLeft - $("parts").clientWidth / 2 + tab.offsetWidth / 2;
    if (keep) return;
    // A new page starts at its top; on the way between parts the chooser stays out of view if it was.
    const top = page === "home" ? 0 : Math.min(scrollY, $("parts").parentNode.getBoundingClientRect().top + scrollY);
    scrollTo({ top, behavior: "instant" });
  }
  let base = {}; // the 3x3 names for ordinary turns, used by every cube
  async function open(keep) {
    const mine = ++turn, want = read(); W = UiText[lang];
    const old = here; here = want; frame();
    try { await fetchGuide(want.id); } catch (e) {
      if (mine !== turn) return;
      $("hero").innerHTML = ""; $("parts").innerHTML = ""; $("view").innerHTML = `<p class="lead">${W.loadFailed}</p><p class="go"><button type="button" class="btn">${W.retry}</button></p>`; $("view").querySelector("button").onclick = () => open(); P.sweep(); return;
    }
    if (mine !== turn) return; // something else was opened meanwhile
    base = Object.fromEntries(guideIn(CubeGuides["3x3"], lang).moves.map(m => [m[0], m[1]]));
    g = guideIn(CubeGuides[GUIDES[want.id].guide], lang); core = V.coreOf(g);
    show(keep || !old);
    if (old && !keep) $("view").focus({ preventScroll: true });
  }

  const saved = () => { try { return localStorage.getItem("cube-guide-lang"); } catch (e) { return null; } };
  const store = l => { try { localStorage.setItem("cube-guide-lang", l); } catch (e) { /* fine without it */ } };
  const wish = new URLSearchParams(location.search).get("lang") || saved() || (navigator.language || "en").slice(0, 2);
  lang = UiText[wish] ? wish : "en";
  document.querySelectorAll("[data-lang]").forEach(b => { b.onclick = () => { lang = b.dataset.lang; store(lang); open(true); }; });
  $("skip").onclick = e => { e.preventDefault(); $("view").focus(); };
  addEventListener("hashchange", () => open());
  open();
}
