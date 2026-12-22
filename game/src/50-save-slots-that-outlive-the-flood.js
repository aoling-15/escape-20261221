// Save schema: progress is memory, so memory is saved.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.saveSlots = R.saveSlots || [];
  for (var i = 0; i < 4; i++) {
    R.saveSlots.push({ slot: i + 1, fields: ["room", "wing", "depth", "locksRemembered", "cluesFound", "toolsCarried", "endingFlags"], version: 1 });
  }
})();
