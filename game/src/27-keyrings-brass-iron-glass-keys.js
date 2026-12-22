/* TIDELOCK - keyrings: brass, iron and glass keys */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var KEY_KINDS = [
    { kind: "brass", opens: "interior doors and desk drawers", floats: false,
      tell: "Warm to the touch, smells faintly of polish." },
    { kind: "iron", opens: "cellars, grates and harbour gates", floats: false,
      tell: "Heavy, rust-freckled, rings low when dropped." },
    { kind: "glass", opens: "display cases and the Admiral's vault", floats: true,
      tell: "Floats in floodwater - chase it before the rewind, or fish it after." },
    { kind: "wax copy", opens: "whatever the original opened, once", floats: true,
      tell: "Softens in warm hands. One turn only, then it melts into evidence." },
    { kind: "skeleton", opens: "any keyed lock in its house, slowly", floats: false,
      tell: "Turning it takes 20 seconds of tide time. Plan around the water." }
  ];

  function keyring() {
    var keys = [];
    return {
      add: function (key) { keys.push(key); return keys.length; },
      has: function (kind) { return keys.some(function (k) { return k.kind === kind; }); },
      use: function (kind) {
        var i = keys.findIndex(function (k) { return k.kind === kind; });
        if (i === -1) return null;
        var k = keys[i];
        if (kind === "wax copy") keys.splice(i, 1);
        return k;
      },
      onRewind: function () {
        var returned = keys.filter(function (k) { return k.kind !== "wax copy"; });
        keys = [];
        return { returnedToHooks: returned.map(function (k) { return k.id; }),
                 note: "Keys go home; doors they opened stay open. Locks remember." };
      },
      list: function () { return keys.slice(); }
    };
  }

  var PLACEMENTS = [];
  for (var h = 1; h <= 12; h++) {
    PLACEMENTS.push({ house: h, brass: "hook by the entry door, in plain sight",
      iron: "under the cellar stair tread", glass: "inside the display case it opens a twin of" });
  }

  window.TIDELOCK_MODULES.push({
    id: "keyrings",
    title: "Keyrings: Brass, Iron, Glass, Wax and Skeleton Keys",
    data: { keyKinds: KEY_KINDS, createKeyring: keyring, placements: PLACEMENTS }
  });
})();
