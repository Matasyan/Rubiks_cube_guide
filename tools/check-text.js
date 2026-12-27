/* Checks that the Spanish covers every guide and every button. node tools/check-text.js */
const U = require("../js/ui-text.js"), bad = [], need = (ok, what) => ok || bad.push(what);
for (const id of ["3x3", "cfop", "2x2", "4x4", "pyraminx", "megaminx"]) {
  const G = require(`../js/guide-${id}.js`), es = require(`../js/guide-${id}.es.js`), at = k => `${id} ${k}`, same = (a, b) => Object.keys(a).sort().join() === Object.keys(b).sort().join();
  need(same(G.page, es.page), at("page")); need((G.facts || []).length === (es.facts || []).length, at("facts")); need((G.help || []).length === (es.help || []).length, at("help"));
  need(same(Object.fromEntries(G.moves), es.moves), at("moves")); need(G.moves.every(([m]) => (es.moves[m] || []).length === 2), at("move text"));
  for (const s of G.steps) {
    const t = es.steps[s.id]; need(t, at(s.id)); if (!t) continue;
    for (const k of ["name", "title", "goal", "hold", "check"]) need(t[k] && s[k], at(s.id + "." + k));
    need(t.text.length === s.text.length, at(s.id + ".text")); need(!!t.tip === !!s.tip, at(s.id + ".tip"));
    need(same(t.cases, Object.fromEntries(s.cases.map(c => [c.id, 1]))) && s.cases.every(c => t.cases[c.id].length === 2), at(s.id + ".cases"));
  }
}
const deep = (a, b, k) => { for (const x of new Set([...Object.keys(a), ...Object.keys(b)])) { need(typeof a[x] === typeof b[x], `ui ${k}${x}`); if (a[x] && typeof a[x] === "object" && b[x]) deep(a[x], b[x], `${k}${x}.`); } };
deep(U.en, U.es, "");
if (bad.length) { console.error("Missing:", bad.join(", ")); process.exit(1); }
console.log("Spanish text is complete");
