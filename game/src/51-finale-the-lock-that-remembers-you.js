// Finale checklist across all counts: 144/12/8/96/48/288/4.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.finale = R.finale || [];
  var steps = [
    "Cross 144 rooms", "Clear 12 wings", "Descend 8 depths", "Open 96 locks",
    "Carry 48 tools", "Read 288 clues", "Choose 1 of 4 endings", "Beat the 150s rewind"
  ];
  steps.forEach(function (s, i) { R.finale.push({ step: i + 1, goal: s, locksRemember: true }); });
  R.finaleCounts = { rooms: 144, wings: 12, depths: 8, locks: 96, tools: 48, clues: 288, endings: 4, rewindSeconds: 150 };
})();
