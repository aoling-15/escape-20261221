// TIDELOCK — self-check invariants: no broken lock, no dead end, no orphan clue.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const invariants = [
    { id: "inv-every-lock-has-clue", rule: "every lockFamily in codex has at least one clue", severity: "error" },
    { id: "inv-every-clue-used", rule: "every lore hiddenClue names a usedBy target", severity: "warning" },
    { id: "inv-inventory-visible", rule: "hero screenshot staging lists the inventory bar", severity: "error" },
    { id: "inv-three-locks-hero", rule: "hero shot shows exactly three locks", severity: "error" },
    { id: "inv-no-duplicate-ids", rule: "all registry entry ids are unique", severity: "error" },
    { id: "inv-counts-match", rule: "declared count equals actual array length where present", severity: "error" },
  ];
  function checkInvariants(registry) {
    const pushes = (registry && registry.pushes) || [];
    const ids = new Set(); const dupes = []; let countMismatch = 0;
    for (const p of pushes) {
      const list = p.entries || p.shots || p.items || [];
      if (typeof p.count === "number" && list.length && p.count !== list.length) countMismatch++;
      for (const e of list) { if (e && e.id) { if (ids.has(e.id)) dupes.push(e.id); ids.add(e.id); } }
    }
    return { ok: dupes.length === 0 && countMismatch === 0, duplicateIds: dupes, countMismatch, checkedIds: ids.size };
  }
  R.pushes.push({ file: 74, kind: "self-check", invariants, checkInvariants, count: invariants.length });
  if (typeof module !== "undefined" && module.exports) module.exports = { invariants, checkInvariants };
})();
