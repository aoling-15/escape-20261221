// Inventory persists across rewinds — only water resets.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.inventory = R.inventory || [];
  var slots = ["pocket", "belt", "satchel", "oilskin pouch"];
  for (var i = 0; i < 24; i++) {
    R.inventory.push({ slot: i + 1, kind: slots[i % slots.length], capacity: 2, keepsOnRewind: true, waterproof: i % 3 !== 0 });
  }
  R.inventoryRules = { rewindSeconds: 150, dropOnRewind: false, locksRememberUse: true };
})();
