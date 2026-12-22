window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "twelve-room-archetypes",
  title: "12 Room Archetypes, 12 Ways Out",
  data: {
    summary: "Every house reuses twelve room archetypes, each reskinned by its keeper — familiar bones, new locks, so skill transfers and surprise survives.",
    archetypes: [
      { slot: "entry hall", locks: 1, teaches: "the house's signature lock family, gently", exit: "front door or parlour door" },
      { slot: "parlour", locks: 2, teaches: "reading object arrangements as clues", exit: "study or kitchen" },
      { slot: "kitchen", locks: 2, teaches: "weight and measure puzzles", exit: "pantry" },
      { slot: "study", locks: 2, teaches: "paper clues: notes, ledgers, charts", exit: "bedroom" },
      { slot: "bedroom", locks: 2, teaches: "personal clues: photographs, keepsakes, dates", exit: "bathroom" },
      { slot: "bathroom", locks: 1, teaches: "water as a tool: taps, tanks, buoyancy in miniature", exit: "back to hall, shortcut unlocked" },
      { slot: "cellar", locks: 2, teaches: "dark rooms and light locks", exit: "workshop" },
      { slot: "workshop", locks: 3, teaches: "tool locks and repair: fix the thing that opens the thing", exit: "conservatory" },
      { slot: "conservatory", locks: 2, teaches: "pattern and tile locks among plants and glass", exit: "attic stairs" },
      { slot: "pantry", locks: 1, teaches: "a breather room: one lock, one lore clue, one medal chance", exit: "kitchen shortcut" },
      { slot: "attic", locks: 3, teaches: "everything at once, under the roof, above the tide", exit: "inner room door" },
      { slot: "locked inner room", locks: 3, teaches: "the house exam: signature family plus two guests", exit: "the next house on the street" }
    ],
    totalLocksNote: "25 locks per house, 300 across the street, before the Warden's final door."
  }
});
