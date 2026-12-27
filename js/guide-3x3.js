/* Everything the 3x3 guide says. To change the text or a sequence, edit this file.
   The guide is always held with yellow on top. Faces are named by home position:
   U yellow, D white, F green, B blue, R orange, L red.
   Each case starts from the reverse of its own moves, so the picture always matches.
   show: which stickers keep their color (see MASKS in cube-view.js). */
(function (root) {
  const CROSS = "F R U R' U' F'", EDGE = "R U R' U R U2 R' U", PLACE = "U R U' L' U R' U' L", TWIST = "R' D' R D";
  const rep = (s, n) => Array(n).fill(s).join(" ");
  const undo = m => m.split(" ").reverse().map(t => t.endsWith("2") ? t : t.endsWith("'") ? t[0] : t + "'").join(" ");
  const guide = {
    id: "3x3", name: "3×3", size: 3,
    colors: { U: "#ffd31a", D: "#fbf7f0", F: "#16a04a", B: "#1657c9", R: "#ff7a14", L: "#d3202f" },
    page: {
      h1: "Solve the 3×3 cube in eight steps",
      intro: "You don’t need math or a good memory. Learn a handful of turns, then build the cube up one layer at a time. Every step has a moving cube you can pause and follow.",
      turns: "Each letter is a quarter turn of one side. The arrow shows which way that layer moves when you look at the front. A small mark, as in R′, means the opposite direction. You say it “R prime”.",
      begin: "Start with a solved cube, yellow on top and green in front. Mix it with the turns below, then solve it along with this cube.",
      facts: "You move pieces, not stickers. A piece always keeps its colors together, so you solve the cube layer by layer rather than one face at a time."
    },
    facts: [
      ["6 centers", "One color each. They never change places, so the center tells you what color its side will be.", "centers"],
      ["12 edges", "Two colors each. An edge belongs between the two centers that share its colors.", "edges"],
      ["8 corners", "Three colors each. A corner belongs where its three centers meet.", "corners"]
    ],
    moves: [
      ["R", "Right side up", "The right side turns away from you over the top."],
      ["R'", "Right side down", "The right side turns toward you."],
      ["L", "Left side down", "The left side turns toward you."],
      ["L'", "Left side up", "The left side turns away from you over the top."],
      ["U", "Top to the left", "The front edge of the top layer slides left."],
      ["U'", "Top to the right", "The front edge of the top layer slides right."],
      ["D", "Bottom to the right", "The front edge of the bottom layer slides right."],
      ["D'", "Bottom to the left", "The front edge of the bottom layer slides left."],
      ["F", "Front clockwise", "The front turns the way a clock runs."],
      ["F'", "Front counterclockwise", "The front turns against the clock."],
      ["F2", "Front half turn", "A 2 means turn twice. The direction doesn’t matter."],
      ["y", "Whole cube to the left", "Nothing twists. The right side becomes the front."]
    ],
    steps: [
      {
        id: "daisy", base: "F2 R2 B2 L2", name: "White daisy", title: "Make a white daisy", show: "daisy",
        goal: "Four white edges sit around the yellow center, like petals.",
        hold: "Yellow center on top. Keep it there for the whole guide.",
        text: ["Find an edge piece with a white sticker. Match it to one of the pictures below and do the turns. Repeat until all four white stickers face up.",
          "Before you turn a side up, check the spot where the petal will land. If a petal is already there, turn the top until that spot is empty."],
        check: "Four white stickers around the yellow center. The corners don’t matter yet.",
        cases: [
          { id: "mid-right", title: "White in the middle row, on the right", see: "The white sticker faces you on the right-hand edge.", moves: "R", show: "daisy" },
          { id: "mid-left", title: "White in the middle row, on the left", see: "The white sticker faces you on the left-hand edge.", moves: "L'", show: "daisy", view: "left" },
          { id: "bottom", title: "White on the bottom face", see: "Turn the cube so the piece is at the front, underneath.", moves: "F2", show: "daisy", view: "low" },
          { id: "side-low", title: "White facing you, bottom row", see: "Empty the front spot on top first.", moves: "F' U' R", show: "daisy" },
          { id: "side-top", title: "White facing you, top row", see: "The piece is on top, but its white sticker faces you.", moves: "F U' R", show: "daisy" }
        ]
      },
      {
        id: "cross", name: "White cross", title: "Turn the daisy into a white cross", show: "cross",
        goal: "A white cross on the bottom, with each arm matching the center beside it.",
        hold: "Yellow center on top, daisy facing up.",
        text: ["Look at the sticker on the outer side of one petal. Turn the top until that sticker meets the center of the same color. Turn the cube so this side faces you, then give the front a half turn.",
          "The petal swings to the bottom. Do the same for the other three."],
        check: "Look underneath: a white cross. On all four sides, the bottom middle sticker matches its center.",
        cases: [
          { id: "one", title: "One petal", see: "The side sticker already matches the front center.", moves: "F2", show: "cross" },
          { id: "turn", title: "Match it first", see: "The green petal is on the right, so bring it to the front.", moves: "U F2", show: "cross" },
          { id: "all", title: "All four petals in a row", see: "Match, half turn, then turn the cube to the next side.", moves: "U F2 y U2 F2 y U F2 y F2", show: "cross" }
        ]
      },
      {
        id: "corners", name: "White corners", title: "Put in the white corners", show: "layer1",
        goal: "The whole bottom layer is finished.",
        hold: "Yellow on top, white cross underneath.",
        text: ["Find a corner with white on it in the top layer. Look at its other two colors. It belongs between the centers with those colors.",
          "Turn the top until the corner sits right above that gap, and hold the gap at the front right. Then see which way the white sticker points."],
        tip: "Prefer to learn only one sequence? Repeat R U R' U' until the corner drops in with white underneath. It takes at most five rounds.",
        check: "White face complete underneath, and a full row of matching color along the bottom of every side.",
        cases: [
          { id: "right", title: "White points right", see: "The white sticker is on the right side.", moves: "R U R'", show: "layer1" },
          { id: "front", title: "White points at you", see: "The white sticker is on the front.", moves: "U R U' R'", show: "layer1" },
          { id: "up", title: "White points up", see: "The white sticker is on top.", moves: "R U2 R' U' R U R'", show: "layer1" },
          { id: "trapped", title: "Corner stuck in the bottom", see: "It’s in the wrong gap or twisted. Lift it out, then use one of the other pictures.", moves: "R U R'", from: "R U R' U' R U R' U'", partial: true, show: "layer1" }
        ]
      },
      {
        id: "middle", name: "Middle layer", title: "Fill the middle layer", show: "layer2",
        goal: "The bottom two layers are finished.",
        hold: "Yellow on top, white layer underneath.",
        text: ["Find an edge in the top layer with no yellow on it. Turn the top until its side sticker meets the matching center, and hold that side in front.",
          "Now look at the sticker on top of that edge. It matches either the right or the left center. That’s the way the edge has to go."],
        tip: "Every edge in the top layer has yellow, but the middle isn’t finished? An edge is stuck in the wrong gap. Hold that gap at the front right, do the “goes right” turns once, and the edge comes out on top.",
        check: "Two full rows of matching color on all four sides.",
        cases: [
          { id: "right", title: "The edge goes right", see: "The top sticker matches the right center.", moves: "U R U' R' U' F' U F", show: "layer2" },
          { id: "left", title: "The edge goes left", see: "The top sticker matches the left center.", moves: "U' L' U L U F U' F'", show: "layer2", view: "left" }
        ]
      },
      {
        id: "yellow-cross", name: "Yellow cross", title: "Make the yellow cross", show: "ycross",
        goal: "A yellow cross on top. The side colors may not match yet.",
        hold: "Yellow on top.",
        text: ["Look only at the yellow stickers on the top edges and ignore the corners. You’ll see a cross already, a line, an L shape, or just the center.",
          "All three pictures use the same six turns. Only the number of rounds changes."],
        check: "Yellow cross on top. If you see one or three yellow edges, a piece was put into the cube the wrong way. See the help section.",
        cases: [
          { id: "line", title: "A line", see: "Hold the line from left to right. One round.", moves: CROSS, show: "ycross" },
          { id: "corner", title: "An L shape", see: "Hold the L at the back and left. Two rounds.", moves: rep(CROSS, 2), show: "ycross" },
          { id: "dot", title: "Only the center", see: "One round makes an L at the front right. Turn the top twice to move it to the back left, then do two more rounds.", moves: CROSS + " U2 " + rep(CROSS, 2), show: "ycross" }
        ]
      },
      {
        id: "yellow-edges", name: "Yellow edges", title: "Match the yellow edges", show: "yedges",
        goal: "Each arm of the yellow cross matches the center below it.",
        hold: "Yellow cross on top.",
        text: ["Turn the top slowly and look at the side stickers of the cross. Stop when at least two of them match their centers. If all four match, go to the next step."],
        check: "All four side centers match the edge above them.",
        cases: [
          { id: "neighbors", title: "Two matches next to each other", see: "Hold the matching sides at the back and right.", moves: EDGE, show: "yedges" },
          { id: "opposite", title: "Two matches across from each other", see: "Hold them at the front and back and do the turns once. Then turn the top again: you’ll find two neighbors.", moves: EDGE, from: "R U R' U R U2 R' U' R U R' U R U2 R' U2", partial: true, show: "yedges" }
        ]
      },
      {
        id: "yellow-corners", name: "Place corners", title: "Move the yellow corners home", show: "ycorners",
        goal: "Every corner is in its own spot. It may still be twisted.",
        hold: "Yellow cross on top.",
        text: ["A corner is home when its three colors are the same as the three centers around it, even if it’s twisted the wrong way.",
          "Find a corner that’s home and hold it at the front right. The turns below move the other three around it. Not right after one round? Do a second."],
        tip: "No corner is home? Do the turns once from any side. Then one will be.",
        check: "All four corners have the same colors as the centers around them.",
        cases: [
          { id: "one", title: "One corner is home", see: "Keep it at the front right.", moves: PLACE, show: "ycorners" },
          { id: "two", title: "The corners need to go the other way", see: "The same turns, two rounds.", moves: rep(PLACE, 2), show: "ycorners" }
        ]
      },
      {
        id: "twist", name: "Twist corners", title: "Twist the last corners", show: "all",
        goal: "The cube is solved.",
        hold: "Yellow on top. Choose one side as the front and don’t turn the whole cube again.",
        text: ["Bring a corner that isn’t yellow on top to the front right by turning only the top. Do the turns below until its yellow sticker faces up.",
          "Then turn only the top to bring the next twisted corner to the front right, and repeat."],
        tip: "The lower layers will look scrambled halfway through. That’s normal. Always finish the last D, and everything comes back when the final corner is done.",
        check: "Turn the top until the sides line up. Solved.",
        cases: [
          { id: "right", title: "Yellow points right", see: "Two rounds of the four turns. The lower layers stay mixed until the last corner is done.", moves: rep(TWIST, 2), from: undo(`${rep(TWIST, 2)} U ${rep(TWIST, 4)} U'`), partial: true, show: "all" },
          { id: "front", title: "Yellow points at you", see: "Four rounds of the four turns. Again, ignore the lower layers for now.", moves: rep(TWIST, 4), from: undo(`${rep(TWIST, 4)} U ${rep(TWIST, 2)} U'`), partial: true, show: "all" },
          { id: "pair", title: "Two corners, start to finish", see: "Fix the first, turn the top, fix the second, turn the top back.", moves: rep(TWIST, 2) + " U " + rep(TWIST, 4) + " U'", show: "all" }
        ]
      }
    ],
    help: [
      ["The colors on my cube are different", "Most cubes have yellow opposite white, green opposite blue and orange opposite red, but some brands differ. Follow the centers on your own cube. The turns are the same."],
      ["I lost my place halfway through a sequence", "Go back to the last step where the check was right and start again from there. You rarely have to go back to the beginning."],
      ["One or three yellow edges show in step 5", "That can’t happen on a cube that was put together correctly. An edge has been flipped, usually after the cube was taken apart. Take one edge out, flip it and put it back."],
      ["Only one corner is twisted at the very end", "The same kind of problem: a single corner can’t twist through normal turns. Twist it by hand until it fits."],
      ["Everything matches except two pieces", "Two swapped pieces mean the cube was put back together in the wrong order. Take it apart and rebuild it solved."]
    ]
  };
  // The scrambled position a case starts from, as turns applied to a solved cube.
  guide.startOf = (step, c) => c.from || ((step.base ? step.base + " " : "") + undo(c.moves));
  root.CubeGuides = root.CubeGuides || {};
  root.CubeGuides[guide.id] = guide;
  if (typeof module !== "undefined") module.exports = guide;
})(typeof window !== "undefined" ? window : globalThis);
