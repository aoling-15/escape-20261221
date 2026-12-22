// TIDELOCK — difficulty tiers: calm current to spring tide.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const items = [
    { id: "diff-calm", name: "Calm Current", waterMinutes: 20, hints: "unlimited", codex: "open from the start" },
    { id: "diff-ebb", name: "Ebb Tide", waterMinutes: 14, hints: "three free, then time cost", codex: "open from the start" },
    { id: "diff-flood", name: "Flood Tide", waterMinutes: 10, hints: "time cost only", codex: "entries unlock as found" },
    { id: "diff-spring", name: "Spring Tide", waterMinutes: 7, hints: "none", codex: "entries unlock as found", extra: "decoy tide table row active" },
  ];
  R.pushes.push({ file: 77, kind: "difficulty", items, count: items.length });
})();
