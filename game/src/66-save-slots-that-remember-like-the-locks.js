(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const slots = Array.from({ length: 6 }, (_, i) => ({
    id: `slot-${i + 1}`,
    name: i === 0 ? "Autosave — Tide Line" : `Keeper's Slot ${i}`,
    autosave: i === 0,
    stores: [
      "current room and district", "mode", "tide phase and rewinds left",
      "satchel contents", "journal clues and margin notes",
      "every lock's rejected-code memory", "achievements", "endings witnessed"
    ],
    version: 1,
    exportableAsText: true
  }));
  registry.push({
    id: "saves-6-slots",
    kind: "saves",
    title: "6 save slots that remember like the locks do",
    count: slots.length,
    slots,
    policy: {
      autosaveOn: ["room entry", "lock opened", "clue recorded", "tide rewound"],
      neverOverwriteManualSlots: true,
      corruptSaveFallback: "Offer the autosave and the journal export; never silently reset lock memory.",
      storage: "local only, no account, no network"
    }
  });
})();
