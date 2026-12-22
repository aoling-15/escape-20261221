// TIDELOCK — keeper lore; every story hides one usable clue.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const entries = [
    { id: "lore-keeper-mara", title: "Keeper Mara", story: "Mara rang the harbour bell twice for fog, thrice for a wreck.", hiddenClue: "fog=2, wreck=3", usedBy: "sluice-bells" },
    { id: "lore-drowned-clock", title: "The Drowned Clock", story: "It stopped at the minute the gate first sealed.", hiddenClue: "stopped time is a code fragment", usedBy: "rusted-keypad" },
    { id: "lore-gull-nest", title: "The Gull's Nest", story: "Gulls stole only the brightest keys.", hiddenClue: "search high, shiny places", usedBy: "chain-hoist" },
    { id: "lore-salt-ledger", title: "Salt Ledger", story: "Every cargo was weighed wet, then dry.", hiddenClue: "subtract water weight", usedBy: "pearl-counterweight" },
    { id: "lore-mirror-keeper", title: "The Mirror Keeper", story: "He signalled ships he could not see.", hiddenClue: "trust the reflection, reversed", usedBy: "mirror-periscope" },
    { id: "lore-last-lantern", title: "Last Lantern", story: "Amber for warning, teal for safe water.", hiddenClue: "amber before teal", usedBy: "fog-lantern" },
  ];
  R.pushes.push({ file: 70, kind: "codex-lore", entries, count: entries.length });
})();
