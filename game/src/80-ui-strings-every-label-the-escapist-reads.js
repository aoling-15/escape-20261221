// TIDELOCK — UI strings: every label the escapist reads, in one registry.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const strings = {
    title: "TIDELOCK",
    tagline: "One flooded room. Three locks. The tide is the timer.",
    start: "Step into the lock room",
    inventory: "Found items",
    codex: "Keeper's Codex",
    hint: "Ask the walls",
    waterLabel: "Water",
    locksLabel: "Locks open",
    escaped: "The gate opens. Dawn, gulls, dry land.",
    flooded: "The water wins this tide. The room resets; your notes remain.",
    retry: "Wait for the next tide",
  };
  R.pushes.push({ file: 80, kind: "ui-strings", strings, count: Object.keys(strings).length });
})();
