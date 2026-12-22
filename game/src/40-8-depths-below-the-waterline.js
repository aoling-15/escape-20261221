// 8 depths; deeper means faster water, same 150s rewind.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.depths = R.depths || [];
  for (var d = 1; d <= 8; d++) {
    R.depths.push({ depth: d, metresBelowSea: d * 3, fillSeconds: 150 - d * 8, rewindSeconds: 150, locksRemember: true });
  }
})();
