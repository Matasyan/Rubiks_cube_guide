/* Written by tools/follow-fast.js */
(function (r) {
  r.FastSolve3x3 = {
  "scramble": "L2 U' F R' F' U' R' D2 U2 F L' F D' U L U'",
  "stages": [
    {
      "step": "fast-cross",
      "moves": "R F2 L D' F' R' D2"
    },
    {
      "step": "fast-pairs",
      "moves": "U F' U' F y2 F' U' F y' U R U R' y2 R U R' y U F' U' F U' R U R' y U R U' R' U F' U F"
    },
    {
      "step": "fast-top-cross",
      "moves": "U F R U R' U' F'"
    },
    {
      "step": "fast-top",
      "moves": "R U R' U R U' R' U R U2 R'"
    },
    {
      "step": "fast-corners",
      "moves": "R U R' U' R' F R2 U' R' U' R U R' F' U2"
    },
    {
      "step": "fast-edges",
      "moves": "M2 U M2 U2 M2 U M2"
    }
  ]
};
})(typeof window !== "undefined" ? window : globalThis);
