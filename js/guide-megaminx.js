/* The Megaminx guide. Steps 1 to 3 are held with white low at the front right (DR), the rest with gray on top. Same shape as guide-3x3.js, which explains the fields. */
(function (root) {
  const LOW = "y w y'", TWIST = "R' DR' R DR", rep = (s, n) => Array(n).fill(s).join(" "), PLACE = "U L U' R' U L' U' R", EDGE = "R U R' U R U2' R'";
  const guide = {
    id: "megaminx", poly: "megaminx",
    colors: { U: "#8e969d", F: "#74c4f0", R: "#ff8a1f", BR: "#9bdc3c", BL: "#f79ac0", L: "#f3e3ae", D: "#fbf9f5", DR: "#7a3fb0", DL: "#138a45", DBL: "#d3202f", DB: "#1f4fc4", DBR: "#ffd31a" },
    page: {
      h1: "Solve the Megaminx in nine steps",
      intro: "Twelve sides look like a lot, but nearly everything works as on a 3×3. You start with a white star and work your way up to the gray side. It takes patience more than new ideas.",
      turns: "The letters mean the same as on a cube, but each turn is one fifth of a circle. A small mark, as in R′, means the opposite direction. DR is the side below, between the front and the right.",
      begin: "Start with a solved Megaminx, gray on top and light blue in front. Mix it with the turns below, then solve it along with this one. It’s a long solve, so pause between steps.",
      facts: "The same three kinds as on a 3×3, only more of them."
    },
    facts: [
      ["12 centers", "One color each. They never change places, so each one tells you the color of its side.", "centers"],
      ["30 edges", "Two colors each, as on a 3×3.", "edges"],
      ["20 corners", "Three colors each, as on a 3×3.", "corners"]
    ],
    moves: [
      ["R", "Right side up", "The right side turns one fifth, away from you."],
      ["R'", "Right side down", "The right side turns one fifth, toward you."],
      ["L", "Left side down", "The left side turns one fifth, toward you."],
      ["L'", "Left side up", "The left side turns one fifth, away from you."],
      ["U", "Top to the left", "The front edge of the top slides left."],
      ["U'", "Top to the right", "The front edge of the top slides right."],
      ["F", "Front clockwise", "The front turns the way a clock runs."],
      ["F'", "Front counterclockwise", "The front turns against the clock."],
      ["DR", "Lower right clockwise", "The side below the front and right sides."],
      ["DR'", "Lower right counterclockwise", "The same side, turned the other way."],
      ["U2", "Top to the left, two steps", "On this puzzle direction matters, even with a 2."],
      ["y", "Whole puzzle to the left", "Nothing twists. The right side becomes the front."]
    ],
    steps: [
      {
        id: "star", base: LOW, name: "White star", title: "Make the white star", goalPic: { base: true, show: "m-star", view: "low" },
        goal: "Five white edges around the white center, each matching the side next to it.",
        hold: "White at the lower right, facing you. The side whose edge you need is in front.",
        text: ["This is the white cross again, with five arms. Find the edge with white and the color of the front side. Turn the sides that don’t have finished white edges to bring it to the front.",
          "Then turn the front until the edge arrives next to white. One of the pictures shows how."],
        check: "A white star, and every arm has the same color as the side it touches.",
        cases: [
          { id: "right", title: "On the right of the front, white on the right", see: "One turn takes it down.", moves: "F", show: "m-star", view: "low" },
          { id: "top", title: "On top, white facing up", see: "Two turns the same way.", moves: "F2", show: "m-star", view: "low" },
          { id: "flipped", title: "On top, white facing you", see: "Move it aside first, so it lands the right way round.", moves: "U' R' F R", show: "m-star", view: "low" }
        ]
      },
      {
        id: "white-corners", base: LOW, name: "White corners", title: "Put in the white corners", goalPic: { base: true, show: "m-corners", view: "low" },
        goal: "The white side is finished, with the first row around it.",
        hold: "White at the lower right. The gap is where the front, the right side and white meet.",
        text: ["Find the corner with white and the colors of the front and right sides. Bring it to the corner where the top, front and right sides meet, right above its gap. You may turn every side that has no finished pieces.",
          "The turns are exactly the ones you know from the 3×3."],
        tip: "Is the corner stuck in a wrong gap? Hold that gap in the same position, do R U R' once, and it comes out.",
        check: "The white side is complete, and each side next to it has a full row in its own color.",
        cases: [
          { id: "right", title: "White points right", see: "The white sticker is on the right side.", moves: "R U R'", show: "m-corners", view: "low" },
          { id: "front", title: "White points at you", see: "The white sticker is on the front.", moves: "U R U' R'", show: "m-corners", view: "low" },
          { id: "up", title: "White points up", see: "The white sticker is on top.", moves: "R U2 R' U' R U R'", show: "m-corners", view: "low" }
        ]
      },
      {
        id: "second-edges", base: LOW, name: "Lower edges", title: "Fill the five lower edges", goalPic: { base: true, show: "m-second", view: "low" },
        goal: "The five sides around white are joined by their edges.",
        hold: "White at the lower right. The gap is between the front and the right side.",
        text: ["Find the edge with the colors of the front and right sides, and bring it to the top side. Then use the same sequences as for the middle layer of the 3×3."],
        tip: "Is the edge stuck in another gap, or upside down in its own? Hold that gap in the same position and do one of the sequences. The edge comes out on top.",
        check: "Between every two sides next to white, the edge matches both.",
        cases: [
          { id: "from-front", title: "The edge is above the front", see: "Its front sticker matches the front. It goes right.", moves: "U R U' R' U' F' U F", show: "m-second", view: "low" },
          { id: "from-right", title: "The edge is above the right side", see: "Its side sticker matches the right side. It goes to the front.", moves: "U' F' U F U R U' R'", show: "m-second", view: "low" }
        ]
      },
      {
        id: "blocks", name: "Lower blocks", title: "Build the five lower blocks", goalPic: { show: "m-blocks" },
        goal: "On each of the five upper sides, the bottom corner and its two edges are in place.",
        hold: "White underneath, gray on top. The side you’re working on is in front.",
        text: ["The front side is still free, so use it like a wheel. Its block has three pieces: an edge at the lower left, a corner at the bottom and an edge at the lower right.",
          "Place the lower left edge first by turning the front. Then turn the front one step counterclockwise. The gap for the corner and the other edge is now at the right, where you know what to do. Put both in and turn the front back."],
        tip: "Bring the pieces to the top first. Pieces in other unfinished sides come up by turning those sides, and a sequence done at the right-hand gap lifts out a piece that’s stuck there.",
        check: "All five blocks are finished. Everything below the middle is done.",
        cases: [
          { id: "edge", title: "First edge, front color in front", see: "Two turns take it to the lower left.", moves: "F2'", show: "m-blocks" },
          { id: "edge-flipped", title: "First edge, front color on top", see: "Turn it over on the way down.", moves: "U' R' F R F2", show: "m-blocks" },
          { id: "corner", title: "The corner", see: "Turn the front, put the corner in, turn back.", moves: "F' R U R' F", show: "m-blocks" },
          { id: "edge-two", title: "The second edge", see: "Turn the front, put the edge in, turn back.", moves: "F' U R U' R' U' F' U F2", show: "m-blocks" }
        ]
      },
      {
        id: "sides", name: "Upper sides", title: "Finish the upper sides", goalPic: { show: "m-sides" },
        goal: "Only the gray side and the row around it are left.",
        hold: "Gray on top. The gap is between the front and the right side.",
        text: ["Now the top works just like the last layer of a 3×3 while you fill the two rows below it. Put the corner in first, then the edge above it. Turn the puzzle and fill the next gap.",
          "Do this five times."],
        tip: "A piece you need is stuck in another gap? Hold that gap at the front right. R U R' lifts out a corner, and either edge sequence lifts out an edge.",
        check: "All sides are complete except for their top row.",
        cases: [
          { id: "corner-right", title: "Corner, lower color points right", see: "Three turns drop it in.", moves: "R U R'", show: "m-sides" },
          { id: "corner-front", title: "Corner, lower color points at you", see: "The mirror position.", moves: "U R U' R'", show: "m-sides" },
          { id: "corner-up", title: "Corner, lower color points up", see: "The long way in.", moves: "R U2 R' U' R U R'", show: "m-sides" },
          { id: "edge-right", title: "Edge goes right", see: "Its front sticker matches the front.", moves: "U R U' R' U' F' U F", show: "m-sides" },
          { id: "edge-front", title: "Edge goes to the front", see: "Its side sticker matches the right side.", moves: "U' F' U F U R U' R'", show: "m-sides" }
        ]
      },
      {
        id: "gray-star", name: "Gray star", title: "Make the gray star", goalPic: { start: "EDGES", show: "m-gray-star" },
        goal: "All five top edges show gray on top.",
        hold: "Gray on top.",
        text: ["Look only at the edges of the top. Either all five show gray, or two or four don’t. Find the picture that fits and do the turns once."],
        check: "A gray star on top. The side colors may not match yet.",
        cases: [
          { id: "next", title: "Two wrong, next to each other", see: "Hold them at the front and right.", moves: "F U R U' R' F'", show: "m-gray-star" },
          { id: "apart", title: "Two wrong, with one between", see: "Hold them at the front and back right.", moves: "F R U R' U' F'", show: "m-gray-star" },
          { id: "four", title: "Four wrong", see: "Hold the good one at the back left.", moves: "F R U R' U' F' U2 F R U R' U' F'", show: "m-gray-star" }
        ]
      },
      {
        id: "gray-edges", name: "Gray edges", title: "Match the gray edges", goalPic: { show: "m-gray-edges" },
        goal: "Each arm of the gray star matches the side below it.",
        hold: "Gray star on top.",
        text: ["Turn the top slowly and look for a position where two edges next to each other match their sides. Hold those two at the front and left. The turns move the other three around in a circle."],
        tip: "No such position? Do the turns once from any side, then look again.",
        check: "All five edges match their sides.",
        cases: [
          { id: "once", title: "Two matches next to each other", see: "Hold them at the front and left.", moves: EDGE, show: "m-gray-edges" },
          { id: "twice", title: "Not right after one round?", see: "The same turns, two rounds.", moves: rep(EDGE, 2), show: "m-gray-edges" }
        ]
      },
      {
        id: "gray-corners", name: "Place corners", title: "Move the gray corners home", goalPic: { start: "TWIST" },
        goal: "Every corner is in its own spot. It may still be twisted.",
        hold: "Gray star on top.",
        text: ["A corner is home when it has the colors of the sides around it, even if it’s twisted. Look for two corners next to each other that are home, and hold them at the back and back left.",
          "The turns move the other three around in a circle."],
        tip: "Fewer than two are home next to each other? Do the turns once from any side and look again. It can take a few tries.",
        check: "All five corners have the same colors as the sides around them.",
        cases: [
          { id: "one", title: "Two are home", see: "Keep them at the back and back left.", moves: PLACE, show: "all", view: "front" },
          { id: "two", title: "Not right after one round?", see: "The same turns, two rounds.", moves: rep(PLACE, 2), show: "all", view: "front" }
        ]
      },
      {
        id: "gray-twist", name: "Twist corners", title: "Twist the last corners", goalPic: {},
        goal: "The Megaminx is solved.",
        hold: "Gray on top. Choose one side as the front and don’t turn the whole puzzle again.",
        text: ["Bring a corner that isn’t gray on top to the front right by turning only the top. Do the turns below until gray faces up.",
          "Then turn only the top to bring the next twisted corner there, and repeat."],
        tip: "The lower part will look scrambled halfway through. That’s normal. Always finish the last DR, and everything comes back when the final corner is done.",
        check: "Turn the top until the sides line up. Solved.",
        cases: [
          { id: "right", title: "Gray points right", see: "Two rounds of the four turns.", moves: rep(TWIST, 2), then: `U ${rep(TWIST, 4)} U'`, partial: true, show: "all" },
          { id: "front", title: "Gray points at you", see: "Four rounds of the four turns.", moves: rep(TWIST, 4), then: `U ${rep(TWIST, 2)} U'`, partial: true, show: "all" }
        ]
      }
    ],
    help: [
      ["My colors are in different places", "Brands differ, and some have black or beige sides. Pick any side to start with. The turns are the same."],
      ["It takes forever", "That’s normal at first. The Megaminx has 50 moving pieces, but only the steps for the lower blocks are really new. Take breaks after a finished step."],
      ["One edge is flipped at the end", "That can’t happen on a puzzle that was put together correctly. Take one edge out, flip it and put it back."]
    ]
  };
  // `then` is what would follow in a real solve; it is undone too, so the picture looks like the real thing.
  // A case starts from the reverse of its own turns, after the step's own way of holding the puzzle.
  const undo = m => m.split(" ").reverse().map(t => t.endsWith("'") ? t.slice(0, -1) : t + "'").join(" ");
  guide.startOf = (step, c) => c.from || ((step.base ? step.base + " " : "") + undo(c.then ? c.moves + " " + c.then : c.moves));
  root.CubeGuides = root.CubeGuides || {};
  root.CubeGuides[guide.id] = guide;
  if (typeof module !== "undefined") module.exports = guide;
})(typeof window !== "undefined" ? window : globalThis);
