window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "daily-tide-seeded-runs",
  title: "Daily Tide — Seeded Runs and Streaks",
  data: {
    summary: "After the street is escaped, it keeps washing up new arrangements: one seeded room a day, same for every player, fair for every streak.",
    dailyTide: {
      rule: "One room per day, drawn from the 144, with lock codes, clue placement, and tool spots re-seeded from the date.",
      fairness: "The seed is the date itself, so everyone plays the identical room and times compare cleanly.",
      scoring: "Daily score uses the standard breakdown; Dry Boots and Tide Rider both apply.",
      streaks: "Consecutive days build a harbour streak, shown as lit windows along the street — missing a day dims one window, never all of them."
    },
    seededRuns: [
      { name: "One House, Shuffled", rule: "A full 12-room house with re-seeded codes and chains, for a 30-minute sitting." },
      { name: "The Whole Street, Seeded", rule: "All 144 rooms re-seeded: a fresh game that still respects every chain rule." },
      { name: "Custom Seed", rule: "Type any word; it becomes the seed. Share it and friends play your exact street." }
    ],
    generatorGuarantees: [
      "Chains are generated before codes, so a clue always exists for every lock.",
      "No chain crosses into a later house; no tool spawns behind its own lock.",
      "Every generated room is solver-checked before it is served."
    ]
  }
});
