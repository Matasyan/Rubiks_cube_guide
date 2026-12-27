/* The Pyraminx guide. Same shape as guide-3x3.js, which explains the fields. */
(function (root) {
  const guide = {
    id: "pyraminx", poly: "pyraminx",
    colors: { F: "#16a04a", RF: "#1657c9", LF: "#d3202f", D: "#ffd31a" },
    page: {
      h1: "Solve the Pyraminx in four steps",
      intro: "The pyramid looks strange, but it’s the easiest puzzle here. Only six pieces really move. Most people learn it in one afternoon.",
      turns: "Each letter names a corner. A capital letter turns the two layers at that corner by one third, and a small letter turns only the tip. A small mark, as in R′, means the opposite direction.",
      begin: "Start with a solved Pyraminx, green in front and yellow underneath. Mix it with the turns below, then solve it along with this one.",
      facts: "Know the three kinds of pieces and you know what to look for."
    },
    facts: [
      ["4 tips", "The small points. They turn on their own and never leave their place.", "tips"],
      ["4 centers", "The pieces right behind the tips, with three colors. They only turn on the spot.", "mids"],
      ["6 edges", "Two colors each. These are the only pieces that really move.", "edges"]
    ],
    moves: [
      ["R", "Right corner up", "The two layers at the right corner turn, front to top."],
      ["R'", "Right corner down", "The two layers at the right corner turn the other way."],
      ["L", "Left corner down", "The two layers at the left corner turn, top to front."],
      ["L'", "Left corner up", "The two layers at the left corner turn the other way."],
      ["U", "Top to the left", "The front of the two top layers slides left."],
      ["U'", "Top to the right", "The front of the two top layers slides right."],
      ["B", "Back corner clockwise", "The corner behind, seen from behind."],
      ["B'", "Back corner counterclockwise", "The corner behind, turned the other way."],
      ["u", "Top tip to the left", "A small letter turns only the tip."],
      ["y", "Whole puzzle to the left", "Nothing twists. The right side becomes the front."]
    ],
    steps: [
      {
        id: "tips", name: "Tips", title: "Turn the four tips", goalPic: { start: "R L' U B' L U'", show: "tips-mids" },
        goal: "Every tip matches the piece behind it.",
        hold: "Any way you like.",
        text: ["Turn each tip until its three colors line up with the piece right behind it. That’s all, and the tips are finished for good."],
        check: "All four tips match on all sides.",
        cases: [
          { id: "one", title: "One tip", see: "The top tip needs one turn.", moves: "u", show: "tips-mids" },
          { id: "all", title: "All four tips", see: "One turn each, in either direction.", moves: "u l' r b'", show: "tips-mids" }
        ]
      },
      {
        id: "centers", name: "Bottom centers", title: "Match the bottom centers", goalPic: { show: "tips-mids", view: "low" },
        goal: "The bottom shows yellow at all three corners.",
        hold: "Find the one corner with no yellow on it, and point it up.",
        text: ["The other three corners all have yellow. Turn each of them until its yellow side faces down.",
          "Then turn the top corner until its colors match the sides below."],
        check: "Yellow at the three corners underneath, and matching colors around every corner. The edges don’t matter yet.",
        cases: [
          { id: "right", title: "Right corner", see: "Turn it until yellow faces down.", moves: "R", show: "tips-mids", view: "low" },
          { id: "all", title: "All of them", see: "The three bottom corners first, then the top.", moves: "L' R B U'", show: "tips-mids" }
        ]
      },
      {
        id: "bottom-edges", name: "Bottom edges", title: "Put in the three bottom edges", goalPic: { show: "p-bottom" },
        goal: "The whole bottom layer is finished.",
        hold: "Yellow underneath. The gap you’re filling is at the bottom of the front side.",
        text: ["The edge you need has yellow and the color of the front. Turn the top until it sits on the left or right border of the front side, and find the matching picture.",
          "Afterward, turn the whole puzzle to the next side and do the same."],
        tip: "The edge is in the bottom already, but in the wrong gap or upside down? Hold that gap in front, do R U' R' to lift it out, and look again.",
        check: "The bottom is all yellow, and the lower row of every side has one color.",
        cases: [
          { id: "left", title: "On the left, front color in front", see: "Yellow is on the left side.", moves: "R U' R'", show: "p-bottom", view: "left" },
          { id: "right", title: "On the right, front color in front", see: "Yellow is on the right side.", moves: "L' U L", show: "p-bottom" },
          { id: "left-turned", title: "On the left, yellow in front", see: "The front color is on the left side.", moves: "U' L' U L", show: "p-bottom", view: "left" },
          { id: "right-turned", title: "On the right, yellow in front", see: "The front color is on the right side.", moves: "U R U' R'", show: "p-bottom" }
        ]
      },
      {
        id: "top-edges", name: "Last three edges", title: "Finish the last three edges", goalPic: {},
        goal: "The Pyraminx is solved.",
        hold: "Yellow underneath, top corner matching the sides.",
        text: ["Only the three edges around the top are left. Either they need to move around in a circle, or two of them are flipped in place, or both.",
          "If two are in the right place but flipped, do the flip first. If all three are in the wrong place, move them around first and then look again."],
        check: "All four sides have one color.",
        cases: [
          { id: "circle-a", title: "Move around, one way", see: "The front left edge belongs at the front right.", moves: "R' U' R U' R' U' R", show: "all" },
          { id: "circle-b", title: "Move around, the other way", see: "The front right edge belongs at the front left.", moves: "R U R' U R U R'", show: "all" },
          { id: "flip", title: "Two edges flipped", see: "Hold the two flipped edges on the left and right of the front side.", moves: "R' L R L' U L' U' L", show: "all", view: "front" }
        ]
      }
    ],
    help: [
      ["My colors are in different places", "Brands differ. Use the color that appears on three corners as your bottom color. The turns are the same."],
      ["A single edge is flipped at the end", "That can’t happen on a Pyraminx that was put together correctly. Take one edge out, flip it and put it back."],
      ["A tip doesn’t match any more", "Turn it back at any time. The tips never affect the rest."]
    ]
  };
  // A case starts from the reverse of its own turns, after the step's own way of holding the puzzle.
  const undo = m => m.split(" ").reverse().map(t => t.endsWith("'") ? t.slice(0, -1) : t + "'").join(" ");
  guide.startOf = (step, c) => c.from || ((step.base ? step.base + " " : "") + undo(c.moves));
  root.CubeGuides = root.CubeGuides || {};
  root.CubeGuides[guide.id] = guide;
  if (typeof module !== "undefined") module.exports = guide;
})(typeof window !== "undefined" ? window : globalThis);
