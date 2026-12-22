// Three hint tiers per lock family; hints never reset memory.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.hints = R.hints || [];
  var tiers = ["Look where the salt line breaks.", "The lock remembers your last try — change one thing.", "Follow the clue medium that matches this room."];
  for (var i = 0; i < 96; i++) {
    R.hints.push({ lockId: "lock-" + (i + 1), tiers: tiers.slice(), costSeconds: [0, 5, 15] });
  }
})();
