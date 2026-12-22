// Map nodes for all 144 rooms, flood order by depth then wing.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.map = R.map || [];
  for (var i = 0; i < 144; i++) {
    R.map.push({ room: i + 1, wing: Math.floor(i / 12) + 1, depth: (i % 8) + 1, x: i % 12, y: Math.floor(i / 12), floodRank: i + 1 });
  }
})();
