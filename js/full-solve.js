/* Written by tools/follow-guide.js */
(function (r) {
  r.FullSolve3x3 = {
  "scramble": "L2 U' F R' F' U' R' D2 U2 F L' F D' U L U'",
  "stages": [
    {
      "step": "daisy",
      "moves": "y R F2 U2 F U' R"
    },
    {
      "step": "cross",
      "moves": "U2 F2 y2 F2 y U2 F2 y2 F2"
    },
    {
      "step": "corners",
      "moves": "U R U R' y U2 R U' R' y2 U' R U2 R' U' R U R' y' R U' R'"
    },
    {
      "step": "middle",
      "moves": "y' R U' R' U' F' U F U L' U L U F U' F'"
    },
    {
      "step": "yellow-cross",
      "moves": "F R U R' U' F' F R U R' U' F'"
    },
    {
      "step": "yellow-edges",
      "moves": "U2 R U R' U R U2 R' y' R U R' U R U2 R' U"
    },
    {
      "step": "yellow-corners",
      "moves": "y' U R U' L' U R' U' L"
    },
    {
      "step": "twist",
      "moves": "U R' D' R D R' D' R D U R' D' R D R' D' R D U R' D' R D R' D' R D U"
    }
  ]
};
  if (typeof module !== "undefined") module.exports = r.FullSolve3x3;
})(typeof window !== "undefined" ? window : globalThis);
