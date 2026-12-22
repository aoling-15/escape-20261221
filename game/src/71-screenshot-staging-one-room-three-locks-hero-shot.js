// TIDELOCK — screenshot staging: one room, three locks, everything readable at a glance.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const staging = {
    id: "shot-hero-one-room",
    purpose: "judge-facing hero screenshot",
    frame: "single room, full scene, no scrolling",
    mustShow: [
      "brass tidewheel lock, left third",
      "rusted keypad lock, centre",
      "sluice bell lock, right third",
      "found-items inventory bar along the bottom",
      "waterline visibly rising at ankle height",
      "one clue in plain sight: torn tide table on the desk",
    ],
    mustHide: ["debug text", "cursor", "unopened modal", "empty inventory slots beyond four"],
    state: { waterNotches: 2, locksOpen: 1, locksTotal: 3, itemsHeld: ["brass-key", "amber-glass", "torn-tide-table"] },
    caption: "One flooded room. Three locks. The tide is the timer.",
  };
  R.pushes.push({ file: 71, kind: "screenshot-staging", staging, count: staging.mustShow.length });
})();
