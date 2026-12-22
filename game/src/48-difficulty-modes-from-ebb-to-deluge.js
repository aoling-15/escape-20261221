// Difficulty changes hint cost, never the 150s promise.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.difficulty = R.difficulty || [];
  [["Ebb", 0], ["Slack Water", 5], ["Spring Tide", 15], ["Deluge", 30]].forEach(function (d) {
    R.difficulty.push({ name: d[0], hintCostSeconds: d[1], rewindSeconds: 150, locksRemember: true });
  });
})();
