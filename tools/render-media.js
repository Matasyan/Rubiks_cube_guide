/* Makes everything in media/. Needs Node, Playwright (npm i playwright) and ffmpeg.
   node tools/render-media.js <guide> [stills | gifs [move]]   guide: 3x3, cfop, 2x2, 4x4, pyraminx or megaminx */
const { execFileSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path"), http = require("http");
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const ROOT = path.join(__dirname, ".."), OUT = path.join(ROOT, "media"), [id, what, only] = process.argv.slice(2);
const G = require(`../js/guide-${id}.js`), old = id === "3x3" || id === "cfop", pre = old ? "" : id + "-", slug = m => (/^[a-v]/.test(m) ? "wide-" : "") + m.replace("'", "-prime");
const start = (step, k) => { const s = G.steps.find(x => x.id === step); return G.startOf(s, s.cases.find(c => c.id === k)); };

// Pictures of the finished steps: [step, turns before the picture, mask, view]
function goals() {
  if (id === "3x3") return [["daisy", G.steps[0].base, "daisy"], ["cross", "", "cross", "low"], ["corners", "", "layer1", "low"], ["middle", "", "layer2"], ["yellow-cross", start("yellow-edges", "neighbors"), "ycross"], ["yellow-edges", "", "yedges"], ["yellow-corners", start("twist", "pair")], ["twist", ""]];
  if (id === "cfop") return [["fast-top", start("fast-corners", G.steps[4].cases[1].id), "ytop"], ["fast-corners", start("fast-edges", G.steps[5].cases[2].id)]];
  // A step's goalPic may borrow the start of a later case, where the later work isn't done yet.
  const borrow = { pair: () => start("twist-top", "pair"), EDGES: () => start("gray-edges", "once"), TWIST: () => start("gray-twist", "right") };
  return G.steps.map(s => { const o = s.goalPic, k = o.from || o.start || ""; return [s.id, borrow[k] ? borrow[k]() : o.base ? s.base : k, o.show, o.view]; });
}
(async () => {
  const srv = http.createServer((q, r) => fs.readFile(path.join(ROOT, q.url), (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": q.url.endsWith("html") ? "text/html" : q.url.endsWith("js") ? "text/javascript" : "font/woff2" }); r.end(d); }));
  await new Promise(k => srv.listen(0, k));
  const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const p = await b.newPage(); p.on("pageerror", e => { console.error(e.message); process.exit(1); });
  await p.goto(`http://localhost:${srv.address().port}/tools/film.html`);
  const save = (f, d) => fs.writeFileSync(path.join(OUT, f), Buffer.from(d, "base64")), still = (o, px) => p.evaluate(a => still(...a), [id, o, px]);
  if (what !== "gifs") {
    for (const [step, start, show, view] of goals()) save(`${pre}goal-${step}.webp`, await still({ start, show, view }));
    for (const [, , mask] of G.facts || []) save(`${pre}piece-${mask}.webp`, await still({ show: mask }));
    if (id !== "cfop") save(`puzzle-${id}.webp`, await still({}, 240));
  }
  if (what !== "stills") for (const [m] of G.moves.filter(k => !only || k[0].startsWith(only))) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gif")), N = 32, view = /^(L|l|DL)/.test(m) ? "left" : "right";
    for (let i = 0; i < N; i++) { const t = Math.max(0, Math.min(1, (i - 7) / 13)); fs.writeFileSync(path.join(dir, String(i).padStart(3, "0") + ".png"), Buffer.from(await p.evaluate(a => gif(...a), [id, m, t, t < 1, view]), "base64")); }
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "20", "-i", dir + "/%03d.png", "-vf", "split[a][b];[a]palettegen=max_colors=96:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle", "-loop", "0", path.join(OUT, `${pre}move-${slug(m)}.gif`)]);
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", dir + "/000.png", path.join(OUT, `${pre}move-${slug(m)}.webp`)]);
    fs.rmSync(dir, { recursive: true });
  }
  await b.close(); srv.close();
})();
