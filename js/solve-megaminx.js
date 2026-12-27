/* Written by tools/follow-others.js */
(function (r) {
  r.CubeSolves = r.CubeSolves || {};
  r.CubeSolves["megaminx"] = {
  "scramble": "DL L2' DL F2' L2 U DR L' DR2 F DR2' U2 R2 L R2' F' DL2 U2 DR U L' U DR' DL2 L U F2' DL2' DR2 DL",
  "stages": [
    {
      "step": "star",
      "moves": "y2 w y' U' F2 w L2' F2'"
    },
    {
      "step": "white-corners",
      "moves": "w' R U' R' w L2 U' R U R' w R U R'"
    },
    {
      "step": "second-edges",
      "moves": "w2' L U2 F' U F U R U' R' w F' U F U R U' R' w2' U R U' R' U' F' U2 F U R U' R' w' U R U' R' U' F' U2 F U R U' R' w' U' R U' R' U' F' U F"
    },
    {
      "step": "blocks",
      "moves": "y w' U L F2' U' R U R' U' F' U F U R U' R' F y R' F R U R U' R' F R2 F' U2 R U' R' U' F' U F2 y U2 R' F U2 F' U F2 y U2' R' F2 U2' F' U R' U' R U' R' U' F' U F2 y F2 U' R U R' U2' R U' R' U' F' U F2"
    },
    {
      "step": "sides",
      "moves": "y U2 R U2 R' U' R U R' y' U2' R U' R' y2 R U R' y U2' R U2 R' U' R U R' y U' R U' R' y2 U2' F' U F U R U' R' y2' U R U' R' U' F' U F y U' F' U F U R U' R' y' U R U' R' U' F' U F y2' U2 F' U F U R U' R' y U2' F' U F U R U' R' y U2 R U' R' U' F' U F"
    },
    {
      "step": "gray-star",
      "moves": "y' F R U R' U' F'"
    },
    {
      "step": "gray-edges",
      "moves": "U' y2' R U R' U R U2' R'"
    },
    {
      "step": "gray-corners",
      "moves": "U L U' R' U L' U' R y2 U L U' R' U L' U' R y2 U L U' R' U L' U' R"
    },
    {
      "step": "gray-twist",
      "moves": "R' DR' R DR R' DR' R DR U R' DR' R DR R' DR' R DR R' DR' R DR R' DR' R DR U R' DR' R DR R' DR' R DR U2 R' DR' R DR R' DR' R DR R' DR' R DR R' DR' R DR U"
    }
  ]
};
  if (typeof module !== "undefined") module.exports = r.CubeSolves["megaminx"];
})(typeof window !== "undefined" ? window : globalThis);
