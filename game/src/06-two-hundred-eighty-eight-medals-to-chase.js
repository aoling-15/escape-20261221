window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "two-hundred-eighty-eight-medals",
  title: "288 Medals to Chase",
  data: {
    summary: "Two medals per room across 144 rooms: one for escaping cleanly, one for escaping cleverly. A reason to revisit every house.",
    totalMedals: 288,
    perRoom: 2,
    medalKinds: [
      { kind: "Dry Boots", rule: "Escape the room before the first rewind (under 150 seconds).", tier: "bronze" },
      { kind: "Tide Rider", rule: "Escape using a high-tide-only route or object.", tier: "silver" },
      { kind: "No Wrong Turns", rule: "Open every lock in the room with zero failed attempts.", tier: "silver" },
      { kind: "Full Journal", rule: "Find every clue in the house before opening its inner room.", tier: "gold" },
      { kind: "Keeper's Way", rule: "Solve a lock the way the keeper's note describes, not the shortcut.", tier: "gold" },
      { kind: "Against the Tide", rule: "Escape during The Rise phase, while the room is flooding.", tier: "gold" }
    ],
    tiers: [
      { tier: "bronze", count: 144, meaning: "one clean escape per room" },
      { tier: "silver", count: 96, meaning: "one clever escape in two of every three rooms" },
      { tier: "gold", count: 48, meaning: "one masterful escape in every third room" }
    ],
    display: "Medals hang on a harbour wall in the menu, grouped by house, with the rule shown for any medal not yet earned — no secret achievements."
  }
});
