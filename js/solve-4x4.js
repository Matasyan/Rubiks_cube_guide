/* Written by tools/follow-others.js */
(function (r) {
  r.CubeSolves = r.CubeSolves || {};
  r.CubeSolves["4x4"] = {
  "scramble": "R2 F2 u l u l2 u2 F U' R' l2 F L2 U' R D u' r2 L' F2 D u r' U2 D2 U' l' U l2 r",
  "stages": [
    {
      "step": "first-center",
      "moves": "x2 y2 r U r' F2 r U r' y U r U r' y"
    },
    {
      "step": "other-centers",
      "moves": "x2 U r U' r' y' r U r' y F2 U r U' r' z' D2 r2 U' r2 x' r U r' r U r' F2 U r U' r' U r2 U' r2 x' U' r U' r' x' r U r' F2 U r U' r' x z y2"
    },
    {
      "step": "pairs",
      "moves": "u L' U' L u' R F2 R U R' F R' F' R u L' U' L u' U2 F u' R U R' u D' R2 u' R U R' u U' F' u L' U' L u' R' u L' U' L u' D2 F2 R U R' F R' F' R u L' U' L u' U F L2 u' R U R' F R' F' R u"
    },
    {
      "step": "like-3x3",
      "moves": "F2 y R U L' y' U2 F2 U2 F2 y' F2 y2 U F2 y U2 F2 y' U' R U R' y' U2 R U' R' y' U R U R' y' U R U' R' y2 U2 L' U L U F U' F' U2 R U' R' U' F' U F y2 L' U L U F U' F' U R U' R' U' F' U F U' R U' R' U' F' U F U' y2 R U R' U R U2 R' U"
    }
  ]
};
  if (typeof module !== "undefined") module.exports = r.CubeSolves["4x4"];
})(typeof window !== "undefined" ? window : globalThis);
