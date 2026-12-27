/* The faster method for the 3x3 (CFOP, with the last layer split into four short looks).
   Same shape as guide-3x3.js, which explains the fields. Yellow stays on top here too. */
(function (root) {
  const base = root.CubeGuides && root.CubeGuides["3x3"] || require("./guide-3x3.js");
  const guide = {
    id: "cfop", size: 3, colors: base.colors, startOf: base.startOf,
    page: {
      h1: "Solve the 3×3 faster",
      intro: "Once you can solve the cube without looking at the beginner steps, this is the next stage. It’s called CFOP, and most people who solve for speed use it. You build the cross directly, fill two layers at once, and finish the top with one short sequence at a time.",
      turns: "Small letters move two layers together. M moves only the slice in the middle. M2 means turn that slice twice.",
      begin: "This is the same mix as in the beginner solve, so you can compare. Start from a solved cube with yellow on top and green in front, mix it, and follow along.",
      plan: "Learn it in this order: the direct cross, then pairs, then the last four steps. There are 16 sequences for the top layer. The full method has 78, so this is the short version, and you can swap in more later. Until a step feels easy, use the beginner step in its place."
    },
    moves: [
      ["r", "Right two layers up", "Like R, but the middle layer goes along."],
      ["r'", "Right two layers down", "Like R′, but the middle layer goes along."],
      ["f", "Front two layers clockwise", "Like F, but the layer behind goes along."],
      ["f'", "Front two layers counterclockwise", "Like F′, but the layer behind goes along."],
      ["M", "Middle layer down", "Only the slice between left and right turns, toward you."],
      ["M'", "Middle layer up", "The same slice turns away from you."]
    ],
    steps: [
      {
        id: "fast-cross", name: "Direct cross", title: "Build the white cross without the daisy",
        goal: "The same white cross as before, in fewer turns.",
        hold: "Yellow center on top, so the cross grows on the bottom.",
        text: ["Put each white edge straight into the bottom layer. Any cross can be done in eight turns or fewer, so look for all four edges before you start and plan at least the first two.",
          "The edges only have to be right compared with each other. Place them in the correct order around the white center, then turn the bottom once at the end to line them all up."],
        tip: "On this cube, with yellow on top, the order seen from above runs green, red, blue, orange as you go clockwise. Red goes to the left of green, orange to the right.",
        check: "White cross underneath, and every arm matches its center.",
        cases: [
          { id: "right", title: "White edge in the middle, on the right", see: "The white sticker is on the right side. One turn takes it down.", moves: "F", show: "cross" },
          { id: "left", title: "White edge in the middle, on the left", see: "The white sticker is on the left side.", moves: "F'", show: "cross", view: "left" },
          { id: "top", title: "On top, white facing you", see: "Move it aside first, so it lands the right way round.", moves: "U' R' F R", show: "cross" },
          { id: "bottom", title: "In place, but flipped", see: "The white sticker faces you in the bottom row.", moves: "F' D R' D'", show: "cross" }
        ]
      },
      {
        id: "fast-pairs", name: "Pairs", title: "Put in a corner and an edge together",
        goal: "The bottom two layers are finished in one step.",
        hold: "Yellow on top, white cross underneath, the gap you’re filling at the front right.",
        text: ["This step saves the most time. Each gap needs one white corner and the edge with the same two other colors. Bring both to the top layer, join them there, and drop them in as a pair.",
          "Start with the first four pictures, which are the finishing moves. In the others, the first turns join the pair and the last ones drop it in. Try to understand what the pieces do instead of memorizing the letters."],
        tip: "No picture fits, or a piece is stuck in another gap? Hold the gap with the stuck piece at the front right, do R U R' to lift it out, and look again. Once is almost always enough.",
        check: "Two full rows of matching color on all four sides.",
        cases: [
          { id: "joined-right", title: "Joined pair on the right", see: "White faces you and the pair sits together, with matching colors on top.", moves: "U R U' R'", show: "layer2" },
          { id: "joined-front", title: "Joined pair at the front", see: "White faces right and the pair sits together, with matching colors on top.", moves: "U' F' U F", show: "layer2" },
          { id: "apart-right", title: "Apart, white faces right", see: "The edge is at the back, with a different color on top than the corner.", moves: "R U R'", show: "layer2" },
          { id: "apart-front", title: "Apart, white faces you", see: "The edge is on the left, with a different color on top than the corner.", moves: "F' U' F", show: "layer2", view: "left" },
          { id: "up-right", title: "White on top, edge on the right", see: "The edge has the front color on top.", moves: "R U2 R' U' R U R'", show: "layer2" },
          { id: "up-front", title: "White on top, edge at the front", see: "The edge has the right-hand color on top.", moves: "F' U2 F U F' U' F", show: "layer2" },
          { id: "wrong-right", title: "Touching but not matching, on the right", see: "White faces right. Split the two, then join them properly.", moves: "U' R U' R' U R U R'", show: "layer2" },
          { id: "wrong-front", title: "Touching but not matching, at the front", see: "White faces you. The mirror image of the one before.", moves: "U F' U F U' F' U' F", show: "layer2" },
          { id: "corner-in-front", title: "Corner in, edge at the front", see: "The corner is already right. The edge has the right-hand color on top.", moves: "U R U' R' U' F' U F", show: "layer2" },
          { id: "corner-in-right", title: "Corner in, edge on the right", see: "The corner is already right. The edge has the front color on top.", moves: "U' F' U F U R U' R'", show: "layer2" }
        ]
      },
      {
        id: "fast-top-cross", name: "Yellow cross", title: "Make the yellow cross in one go",
        goal: "A yellow cross on top.",
        hold: "Yellow on top.",
        text: ["You know the line already. The L now gets its own short sequence, so you never repeat a round. With only the center showing, do one after the other."],
        check: "Yellow cross on top. The corners can look any way.",
        cases: [
          { id: "line", title: "A line", see: "Hold the line from left to right.", moves: "F R U R' U' F'", show: "ycross" },
          { id: "corner", title: "An L shape", see: "Hold the L at the front and right. The first and last turns move two layers.", moves: "f R U R' U' f'", show: "ycross" },
          { id: "dot", title: "Only the center", see: "The line sequence, followed directly by the L sequence.", moves: "F R U R' U' F' f R U R' U' f'", show: "ycross" }
        ]
      },
      {
        id: "fast-top", name: "Yellow face", title: "Turn the whole top yellow",
        goal: "All nine stickers on top are yellow.",
        hold: "Yellow cross on top.",
        text: ["Count the yellow corners on top: none, one or two. Then look at where the other yellow stickers point. Turn the top until your cube matches a picture and do the sequence once.",
          "There are seven pictures. Learn the first two first, because you can solve every other one by repeating them."],
        check: "The whole top is yellow. The sides may still be mixed.",
        cases: [
          { id: "one-a", title: "One corner, yellow faces you on the right", see: "Hold the yellow corner at the front left.", moves: "R U R' U R U2 R'", show: "ytop" },
          { id: "one-b", title: "One corner, yellow faces you on the left", see: "Hold the yellow corner at the back right.", moves: "R U2 R' U' R U' R'", show: "ytop" },
          { id: "none-pairs", title: "No corners, two facing pairs", see: "Hold the yellow pairs on the left and right sides.", moves: "R U R' U R U' R' U R U2 R'", show: "ytop" },
          { id: "none-side", title: "No corners, one pair", see: "Hold the side with two yellow stickers on the left.", moves: "R U2 R2 U' R2 U' R2 U2 R", show: "ytop", view: "left" },
          { id: "two-front", title: "Two corners, the others face you", see: "Hold the two yellow corners at the back.", moves: "R2 D R' U2 R D' R' U2 R'", show: "ytop" },
          { id: "two-side", title: "Two corners, the others point front and back", see: "Hold the two yellow corners on the right.", moves: "r U R' U' r' F R F'", show: "ytop", view: "left" },
          { id: "two-cross", title: "Two corners across from each other", see: "Hold it so that yellow faces you at the front right.", moves: "F' r U R' U' r' F R", show: "ytop" }
        ]
      },
      {
        id: "fast-corners", name: "Last corners", title: "Place the last corners",
        goal: "All corners are home. Only edges are left.",
        hold: "Yellow face on top.",
        text: ["Look at the top row of each side. Search for a side where the two corners show the same color. The edge between them doesn’t matter.",
          "Do all four sides have matching corners? Then this step is already done."],
        check: "On every side, the two top corners show the same color. Turn the top until they match the centers.",
        cases: [
          { id: "one-side", title: "One side has matching corners", see: "Hold that side on the left.", moves: "R U R' U' R' F R2 U' R' U' R U R' F'", show: "all", view: "left" },
          { id: "no-side", title: "No side has matching corners", see: "Hold it any way you like.", moves: "F R U' R' U' R U R' F' R U R' U' R' F R F'", show: "all" }
        ]
      },
      {
        id: "fast-edges", name: "Last edges", title: "Place the last edges",
        goal: "The cube is solved.",
        hold: "Yellow on top, corners matching their centers.",
        text: ["Either one edge is already right, or none is. With one right, hold it at the back and see where the front edge wants to go.",
          "With none right, compare the front edge with the other sides. It belongs either opposite or next door."],
        check: "Turn the top if needed. Solved.",
        cases: [
          { id: "right", title: "One is right, front edge goes right", see: "The front edge has the color of the right side.", moves: "R U' R U R U R U' R' U' R2", show: "all" },
          { id: "left", title: "One is right, front edge goes left", see: "The front edge has the color of the left side.", moves: "R2 U R U R' U' R' U' R' U R'", show: "all" },
          { id: "opposite", title: "None is right, edges go across", see: "The front edge has the color of the back.", moves: "M2 U M2 U2 M2 U M2", show: "all" },
          { id: "next", title: "None is right, edges go next door", see: "Hold it so that the front edge has the color of the left side.", moves: "M' U M2 U M2 U M' U2 M2 U'", show: "all", view: "left" }
        ]
      }
    ]
  };
  root.CubeGuides = root.CubeGuides || {};
  root.CubeGuides[guide.id] = guide;
  if (typeof module !== "undefined") module.exports = guide;
})(typeof window !== "undefined" ? window : globalThis);
