/* Written by tools/follow-others.js */
(function (r) {
  r.CubeSolves = r.CubeSolves || {};
  r.CubeSolves["2x2"] = {
  "scramble": "F' U R' F R' U F' R F",
  "stages": [
    {
      "step": "first-layer",
      "moves": "U2 R U' R' y' U R U' R' y2 U' R U2 R' U' R U R'"
    },
    {
      "step": "place-top",
      "moves": "U y2 U R U' L' U R' U' L"
    },
    {
      "step": "twist-top",
      "moves": "R' D' R D R' D' R D U R' D' R D R' D' R D U R' D' R D R' D' R D U2"
    }
  ]
};
  if (typeof module !== "undefined") module.exports = r.CubeSolves["2x2"];
})(typeof window !== "undefined" ? window : globalThis);
