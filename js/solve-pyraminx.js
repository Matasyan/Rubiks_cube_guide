/* Written by tools/follow-others.js */
(function (r) {
  r.CubeSolves = r.CubeSolves || {};
  r.CubeSolves["pyraminx"] = {
  "scramble": "U' R' U' B L U R L' R l' r",
  "stages": [
    {
      "step": "tips",
      "moves": "l r'"
    },
    {
      "step": "centers",
      "moves": "R' B' U"
    },
    {
      "step": "bottom-edges",
      "moves": "y' U' L' U L y U R U' R'"
    },
    {
      "step": "top-edges",
      "moves": "R U R' U R U R' y R' L R L' U L' U' L"
    }
  ]
};
  if (typeof module !== "undefined") module.exports = r.CubeSolves["pyraminx"];
})(typeof window !== "undefined" ? window : globalThis);
