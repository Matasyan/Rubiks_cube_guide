/* The 4x4 guide: make it look like a 3x3, then solve it like one. Same shape as guide-3x3.js, which explains the fields. */
(function (root) {
  const FLIP = "R U R' F R' F' R", ODD_FLIP = "r U2 x r U2 r U2 r' U2 l U2 r' U2 r U2 r' U2 r'", ODD_SWAP = "r2 F2 U2 r2 R2 U2 F2 r2";
  const guide = {
    id: "4x4", size: 4,
    colors: { U: "#ffd31a", D: "#fbf7f0", F: "#16a04a", B: "#1657c9", R: "#ff7a14", L: "#d3202f" },
    page: {
      h1: "Solve the 4×4 cube in five steps",
      intro: "First you turn it into a big 3×3: gather the centers and join the edges into pairs. Then you solve it with the beginner method you already know.",
      turns: "Capital letters turn one layer, as on the 3×3. Small letters turn that layer together with the one beside it. A small mark, as in R′, means the opposite direction.",
      begin: "Start with a solved cube, yellow on top and green in front. Mix it with the turns below, then solve it along with this cube. It’s long, so take it one step at a time.",
      facts: "The 4×4 has no fixed centers, and every long edge is made of two small ones. That’s what the first three steps are for."
    },
    facts: [
      ["24 centers", "Four on each side, one color each. They can move, so no side has a fixed color until you build it.", "centers"],
      ["24 edges", "Two colors each. They come in pairs, and you’ll join each pair to make one long edge.", "edges"],
      ["8 corners", "Three colors each, just like on a 3×3.", "corners"]
    ],
    moves: [
      ["R", "Right side up", "The right side turns away from you over the top."],
      ["R'", "Right side down", "The right side turns toward you."],
      ["L", "Left side down", "The left side turns toward you."],
      ["L'", "Left side up", "The left side turns away from you over the top."],
      ["r", "Right two layers up", "A small letter moves two layers together. Some guides write it as Rw."],
      ["r'", "Right two layers down", "The two right layers turn toward you."],
      ["l", "Left two layers down", "The two left layers turn toward you."],
      ["u", "Top two layers to the left", "The front of the two top layers slides left."],
      ["u'", "Top two layers to the right", "The front of the two top layers slides right."],
      ["U", "Top to the left", "The front edge of the top layer slides left."],
      ["U'", "Top to the right", "The front edge of the top layer slides right."],
      ["F", "Front clockwise", "The front turns the way a clock runs."],
      ["F'", "Front counterclockwise", "The front turns against the clock."],
      ["x", "Whole cube up", "Nothing twists. The front side becomes the top."]
    ],
    steps: [
      {
        id: "first-center", base: "x2", name: "White center", title: "Build the white center", goalPic: { start: "x2", show: "white-center" },
        goal: "Four white centers together on one side.",
        hold: "The side you’re building on top.",
        text: ["Collect the white centers on top, a few at a time. The trick is always the same: bring white up with the two right layers, turn the top out of the way, and bring the layers back down.",
          "First make a bar of two, then a second bar, then join them. Turn the front or the top until your cube looks like a picture."],
        check: "One side has four white centers. Edges and corners don’t matter yet.",
        cases: [
          { id: "bar", title: "A bar in front", see: "Two white centers stand on the right of the front. The free half of the top is on the left.", moves: "r U2 r'", show: "white-center" },
          { id: "single-a", title: "One center in front, top right", see: "Three are already on top.", moves: "r U r'", show: "white-center" },
          { id: "single-b", title: "One center in front, bottom right", see: "Three are already on top.", moves: "r U' r'", show: "white-center" },
          { id: "under", title: "White on the bottom side", see: "Half turns reach the side underneath.", moves: "r2 U2 r2", show: "white-center", view: "right" }
        ]
      },
      {
        id: "other-centers", name: "Other centers", title: "Build the other five centers", goalPic: { show: "centers" },
        goal: "Every side has four matching centers.",
        hold: "First yellow on top, with white underneath. Then turn the cube so white and yellow are on the left and right.",
        text: ["Yellow goes opposite white. Build it with the same turns, now with white underneath.",
          "Next, hold white on the left and yellow on the right. The other four sides form a ring. Build them one after another, always with the side you’re building on top. The trick only changes the top and the front, so white and yellow stay safe."],
        tip: "The order in the ring matters. With yellow on top, going to the right around the cube, it runs green, orange, blue, red. If you’re not sure, look at a corner piece: it shows how three sides meet.",
        check: "All six sides have four matching centers, with white opposite yellow, green opposite blue and orange opposite red.",
        cases: [
          { id: "last-bar", title: "Two sides left, one bar each", see: "Swap the bars between the top and the front.", moves: "r U2 r'", show: "centers" },
          { id: "last-single", title: "Two sides left, one center each", see: "Swap a single center between the top and the front.", moves: "r U r' U' r U' r'", show: "centers" }
        ]
      },
      {
        id: "pairs", name: "Pair the edges", title: "Join the edges into pairs", goalPic: { show: "centers-edges" },
        goal: "All twelve edges are pairs with matching colors.",
        hold: "Any side on top.",
        text: ["Find two edge pieces with the same colors. Using turns of the outer sides only, bring one to the front left and the other to the front right, at different heights.",
          "The two small-letter turns join them, and the turns between carry the finished pair away and put an unfinished edge in its place. That’s why the edge above, between the top and the side with the finished pair, should not be finished yet."],
        tip: "The small-letter turn at the end repairs the centers. If they look broken, you forgot it.",
        check: "Twelve long edges, each in two colors only. All centers are still complete.",
        cases: [
          { id: "join-right", title: "Ready to join", see: "The match is high on the left and low on the right, and the two front colors are different.", moves: "u' R U R' u", show: "names:LU" },
          { id: "join-other", title: "Ready to join, heights swapped", see: "The match is low on the left and high on the right, and the two front colors are different.", moves: "u L' U' L u'", show: "names:RU" },
          { id: "flip", title: "The colors face the wrong way", see: "If the front color is the same on both, flip the right-hand edge first, then join.", moves: FLIP, show: "names:RF" },
          { id: "last", title: "Only two edges left", see: "Bring them to the front left and front right. Flip between the two small-letter turns.", moves: "u' R U R' F R' F' R u", show: "names:LF,RF" }
        ]
      },
      {
        id: "like-3x3", name: "Solve like 3×3", title: "Solve it like a 3×3", goalPic: {},
        goal: "The cube is solved, or it stops at one of two positions from the next step.",
        hold: "Yellow on top.",
        text: ["Treat each block of four centers as one center and each pair as one edge. From now on, turn only the outer sides, and follow the 3×3 beginner guide from the daisy to the end.",
          "Two positions can turn up that a 3×3 never has. They aren’t mistakes. The next step fixes them."],
        link: "3x3",
        check: "Solved. If the yellow cross or the last corners don’t work out, go to the next step.",
        cases: [
          { id: "corner", title: "Example: a white corner", see: "The same three turns as on a 3×3.", moves: "R U R'", show: "layer1" },
          { id: "edge", title: "Example: a middle edge", see: "The pair moves as one edge.", moves: "U R U' R' U' F' U F", show: "layer2" }
        ]
      },
      {
        id: "special", name: "Two special cases", title: "Fix the two special cases", goalPic: {},
        goal: "The cube behaves like a 3×3 again.",
        hold: "Yellow on top.",
        text: ["The first can appear at the yellow cross: one or three yellow edges face up. Hold a pair that doesn’t face up at the front, do the first sequence, and make the yellow cross as usual.",
          "The second can appear when you place the last corners: exactly two are home and the other two would have to swap. Do the second sequence, match the yellow edges again, and carry on."],
        check: "Go back to the 3×3 step you were at and finish the cube.",
        cases: [
          { id: "flip", title: "One pair is upside down", see: "Hold it at the front. In the third turn the whole cube tips back, so the front becomes the top.", moves: ODD_FLIP, show: "ycross" },
          { id: "swap", title: "Two pairs need to swap", see: "This swaps the top pairs at the front and back.", moves: ODD_SWAP, show: "all" }
        ]
      }
    ],
    help: [
      ["Two centers have the wrong neighbors", "The centers can be built in the wrong order. Compare them with a corner piece, and swap two whole centers by building both again."],
      ["My centers fell apart while pairing", "Every small-letter turn needs its opposite at the end. Undo your last turns, or repair the centers before you go on. The pairs you have already made stay together if you only use the center turns with care."],
      ["Should I learn the 3×3 first?", "Yes. More than half of this solve is a 3×3 solve, so the 4×4 is much easier once you know it."]
    ]
  };
  // A case starts from the reverse of its own turns, after the step's own way of holding the puzzle.
  const undo = m => m.split(" ").reverse().map(t => t.endsWith("2") ? t : t.endsWith("'") ? t.slice(0, -1) : t + "'").join(" ");
  guide.startOf = (step, c) => c.from || ((step.base ? step.base + " " : "") + undo(c.moves));
  root.CubeGuides = root.CubeGuides || {};
  root.CubeGuides[guide.id] = guide;
  if (typeof module !== "undefined") module.exports = guide;
})(typeof window !== "undefined" ? window : globalThis);
