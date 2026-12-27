# Rubik's cube guide

A plain website with no build step: serve this folder with any static host.
It teaches the 3×3 (beginner and faster method), 2×2, 4×4, Pyraminx and Megaminx, in English and Spanish.
The visitor picks a puzzle and sees one part of one guide at a time; the beginner 3×3 is the default.
Every part has its own address, such as `#3x3-daisy`, `#3x3-fast-pairs` or `#megaminx-solve`.

## Content
- `js/guide-<id>.js`: the sequences and English text of a guide. Start here for content changes. `cfop` is the faster 3×3 method.
- `js/guide-<id>.es.js`: the Spanish text of that guide. `js/ui-text.js`: buttons and labels in both languages.
- `js/full-solve.js`, `js/fast-solve.js`, `js/solve-<id>.js`: the worked examples, written by the tools below.

## Code
- `js/app.js`: the chooser, the addresses, and the pages. A guide's scripts are fetched the first time it is opened.
- `js/player.js`: the animation controls. `js/move-icons.js`: the small arrow pictures.
- `js/cube-core.js`, `js/cube-view.js`: logic and 3D drawing for cubes of any size.
- `js/poly-core.js`, `js/poly-view.js`: the same for the Pyraminx and Megaminx.
- `css/site.css`: the look.
- `favicon.svg`: the logo as the browser tab icon. `favicon.ico` and `apple-touch-icon.png` are copies for older browsers and phone home screens.

## Tools (need Node)
- `tools/follow-guide.js`, `tools/follow-fast.js`: solve random scrambles using only what the 3×3 guides teach. Run after changing a sequence.
- `tools/follow-others.js <2x2|4x4|pyraminx|megaminx> <count> <seed>`: the same for the other puzzles (`follow-4x4.js` is part of it). Add `write` to remake the worked example.
- `tools/check-text.js`: checks that the Spanish covers all of the English.
- `tools/render-media.js <id>`: remakes a guide's pictures and GIFs in `media/`. Also needs Playwright and ffmpeg.

The page uses the visitor's browser language, remembers a manual choice, and accepts `?lang=es` or `?lang=en` in the address.

## Hosting
GitHub Pages serves the `main` branch from its root, so a push to `main` updates the site. `.nojekyll` tells GitHub to serve the files as they are.

## Third-party parts
three.js r128 (`vendor/`, MIT license) and the Rubik font (`fonts/`, SIL Open Font License, see `fonts/OFL.txt`).
