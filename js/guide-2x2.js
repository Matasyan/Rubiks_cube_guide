/* The 2x2 guide. Same shape as guide-3x3.js, which explains the fields. */
(function (root) {
  const PLACE = "U R U' L' U R' U' L", TWIST = "R' D' R D", rep = (s, n) => Array(n).fill(s).join(" ");
  const undo = m => m.split(" ").reverse().map(t => t.endsWith("2") ? t : t.endsWith("'") ? t.slice(0, -1) : t + "'").join(" ");
  const guide = {
    id: "2x2", size: 2,
    colors: { U: "#ffd31a", D: "#fbf7f0", F: "#16a04a", B: "#1657c9", R: "#ff7a14", L: "#d3202f" },
    page: {
      h1: "Solve the 2×2 cube in three steps",
      intro: "The small cube is all corners. If you know the beginner method for the 3×3, you already know almost everything here. If not, this is a good first puzzle.",
      turns: "The letters are the same as on every cube. The arrow shows which way that half moves when you look at the front. A small mark, as in R′, means the opposite direction.",
      begin: "Start with a solved cube, yellow on top and green in front. Mix it with the turns below, then solve it along with this cube.",
      facts: "A 2×2 is a 3×3 without the centers and edges."
    },
    facts: [["8 corners", "That’s all there is. No centers and no edges, so every piece has three colors.", "all"]],
    moves: [
      ["R", "Right side up", "The right side turns away from you over the top."],
      ["R'", "Right side down", "The right side turns toward you."],
      ["L", "Left side down", "The left side turns toward you."],
      ["L'", "Left side up", "The left side turns away from you over the top."],
      ["U", "Top to the left", "The front edge of the top slides left."],
      ["U'", "Top to the right", "The front edge of the top slides right."],
      ["D", "Bottom to the right", "The front edge of the bottom slides right."],
      ["D'", "Bottom to the left", "The front edge of the bottom slides left."]
    ],
    steps: [
      {
        id: "first-layer", name: "White layer", title: "Build the white layer", goalPic: { show: "white", view: "low" },
        goal: "The bottom half is finished.",
        hold: "Pick any corner with white on it. Turn the cube until its white sticker is underneath, and leave that corner there.",
        text: ["There are no centers to guide you, so that first corner sets the colors. The next corner must have white and share one more color with it, on the side where they touch.",
          "Find the matching corner in the top half. Turn the top until it sits right above its gap, hold the gap at the front right, and see which way white points."],
        tip: "Prefer to learn only one sequence? Repeat R U R' U' until the corner drops in with white underneath. It takes at most five rounds.",
        check: "White is complete underneath, and the two bottom stickers match on every side.",
        cases: [
          { id: "right", title: "White points right", see: "The white sticker is on the right side.", moves: "R U R'", show: "white" },
          { id: "front", title: "White points at you", see: "The white sticker is on the front.", moves: "U R U' R'", show: "white" },
          { id: "up", title: "White points up", see: "The white sticker is on top.", moves: "R U2 R' U' R U R'", show: "white" },
          { id: "trapped", title: "Corner stuck in the bottom", see: "It’s in the wrong gap or twisted. Lift it out, then use one of the other pictures.", moves: "R U R'", from: "R U R' U' R U R' U'", partial: true, show: "white" }
        ]
      },
      {
        id: "place-top", name: "Place corners", title: "Move the top corners home", goalPic: { from: "pair" },
        goal: "Every corner is in its own spot. It may still be twisted.",
        hold: "White underneath.",
        text: ["A corner is home when its colors, apart from yellow, are the same as the two sides below it. It doesn’t matter if it’s twisted.",
          "Turn the top and count how many corners are home in each position. If all four are, go to the next step. If you find a position with exactly one, hold that corner at the front right and do the turns below."],
        tip: "No position with exactly one or all four? Do the turns once from any side, then count again.",
        check: "All four top corners have the same colors as the sides below them.",
        cases: [
          { id: "one", title: "One corner is home", see: "Keep it at the front right.", moves: PLACE, show: "all" },
          { id: "two", title: "The corners need to go the other way", see: "The same turns, two rounds.", moves: rep(PLACE, 2), show: "all" }
        ]
      },
      {
        id: "twist-top", name: "Twist corners", title: "Twist the last corners", goalPic: {},
        goal: "The cube is solved.",
        hold: "White underneath. Don’t turn the whole cube again until the end.",
        text: ["Bring a corner that isn’t yellow on top to the front right by turning only the top. Do the turns below until its yellow sticker faces up.",
          "Then turn only the top to bring the next twisted corner to the front right, and repeat."],
        tip: "The bottom half will look scrambled halfway through. That’s normal. Always finish the last D, and everything comes back when the final corner is done.",
        check: "Turn the top until the sides line up. Solved.",
        cases: [
          { id: "right", title: "Yellow points right", see: "Two rounds of the four turns.", moves: rep(TWIST, 2), from: undo(`${rep(TWIST, 2)} U ${rep(TWIST, 4)} U'`), partial: true, show: "all" },
          { id: "front", title: "Yellow points at you", see: "Four rounds of the four turns.", moves: rep(TWIST, 4), from: undo(`${rep(TWIST, 4)} U ${rep(TWIST, 2)} U'`), partial: true, show: "all" },
          { id: "pair", title: "Two corners, start to finish", see: "Fix the first, turn the top, fix the second, turn the top back.", moves: rep(TWIST, 2) + " U " + rep(TWIST, 4) + " U'", show: "all" }
        ]
      }
    ],
    help: [
      ["My cube has different colors", "Follow the corners on your own cube. The turns are the same whatever the colors are."],
      ["The last corner won’t twist into place", "If only one corner is twisted, it was turned in its socket by hand or by a fall. Twist it by hand until it fits."],
      ["I lost my place halfway through a sequence", "Go back to the last step where the check was right and start again from there."]
    ]
  };
  // A case starts from the reverse of its own turns.
  guide.startOf = (step, c) => c.from || undo(c.moves);
  root.CubeGuides = root.CubeGuides || {};
  root.CubeGuides[guide.id] = guide;
  if (typeof module !== "undefined") module.exports = guide;
})(typeof window !== "undefined" ? window : globalThis);
