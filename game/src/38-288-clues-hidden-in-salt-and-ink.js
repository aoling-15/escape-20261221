// 288 clues: two per room across 144 rooms.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.clues = R.clues || [];
  var media = ["salt etching", "ink margin", "scratched brass", "wet footprint", "knotted cord", "chalk arrow"];
  for (var i = 0; i < 288; i++) {
    R.clues.push({
      id: "clue-" + (i + 1), room: Math.floor(i / 2) + 1,
      medium: media[i % media.length], visibleOnlyAtLowTide: i % 5 === 0,
      survivesRewind: true
    });
  }
})();
