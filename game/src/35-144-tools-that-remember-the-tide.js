// TIDELOCK — 144 rooms, and the tools that remember the tide.
// Tide rewinds every 150s, locks remember. Counts: 144 rooms / 12 wings /
// 8 depths / 96 locks / 48 tools / 288 clues / 4 endings.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.tools = R.tools || [];
  var families = ["brass wrench", "tide hook", "glass cutter", "salt key", "rope pulley", "mirror shard"];
  for (var i = 0; i < 48; i++) {
    R.tools.push({
      id: "tool-" + (i + 1),
      name: families[i % families.length] + " " + (Math.floor(i / families.length) + 1),
      wing: (i % 12) + 1,
      depth: (i % 8) + 1,
      survivesRewind: true,
      note: "Carried through the 150s tide rewind; locks remember it was used."
    });
  }
  R.counts = Object.assign(R.counts || {}, { rooms: 144, wings: 12, depths: 8, locks: 96, tools: 48, clues: 288, endings: 4 });
})();
