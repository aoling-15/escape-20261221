// Achievements persist even when the room resets.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.achievements = R.achievements || [];
  for (var i = 0; i < 32; i++) {
    R.achievements.push({
      id: "achievement-" + (i + 1),
      trigger: ["locksOpened", "cluesFound", "rewindsSurvived", "roomsVisited"][i % 4],
      threshold: (i + 1) * 3, permanent: true
    });
  }
})();
