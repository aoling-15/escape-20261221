// TIDELOCK — achievements for dry feet and bold escapes.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const items = [
    { id: "ach-dry-feet", name: "Dry Feet", earn: "escape before water reaches notch two" },
    { id: "ach-no-hints", name: "Keeper's Pride", earn: "escape with zero hints" },
    { id: "ach-codex-complete", name: "Read the Walls", earn: "open every codex entry in one run" },
    { id: "ach-first-bell", name: "First Bell", earn: "ring the sluice sequence correctly first try" },
    { id: "ach-spring-tide", name: "Spring Tide Survivor", earn: "escape on Spring Tide difficulty" },
    { id: "ach-close-call", name: "Ankle Deep", earn: "escape with under thirty seconds of water left" },
  ];
  R.pushes.push({ file: 79, kind: "achievements", items, count: items.length });
})();
