// The 150s tide timer: warnings at fixed marks.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.tideTimer = R.tideTimer || [];
  [150, 120, 90, 60, 30, 10, 0].forEach(function (s) {
    R.tideTimer.push({ secondsLeft: s, warning: s === 0 ? "rewind" : s <= 30 ? "urgent" : s <= 90 ? "rising" : "calm", locksKeepMemory: true });
  });
  R.rewindSeconds = 150;
})();
