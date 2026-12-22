// 96 locks remember every attempt across tide rewinds.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.locks = R.locks || [];
  var kinds = ["dial", "keyhole", "pressure plate", "tide valve", "rune ring", "chain winch", "mirror latch", "bell lock"];
  for (var i = 0; i < 96; i++) {
    R.locks.push({
      id: "lock-" + (i + 1), kind: kinds[i % kinds.length],
      room: (i % 144) + 1, wing: (i % 12) + 1, depth: (i % 8) + 1,
      remembersAttempts: true, resetsOnRewind: false
    });
  }
})();
