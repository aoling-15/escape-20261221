window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "scoring-rewards-clever",
  title: "Scoring That Rewards Clever, Not Just Fast",
  data: {
    summary: "Speed is one virtue among five. The score breakdown shows exactly what you did well, so a slow, thorough escape still shines.",
    components: [
      { name: "Escape", points: 1000, rule: "flat, for opening the way out of the room" },
      { name: "Clean Hands", points: 300, rule: "no failed lock attempts in the room" },
      { name: "Full Journal", points: 25, rule: "per clue found in the room, lore included" },
      { name: "Tide Rider", points: 200, rule: "used a high-tide route, object, or salt-writing clue" },
      { name: "Dry Boots", points: 200, rule: "escaped within the first 150-second cycle" },
      { name: "Keeper's Way", points: 150, rule: "solved at least one lock exactly as its keeper intended" }
    ],
    grades: [
      { grade: "S — Warden", threshold: "1700+", meaning: "fast, clean, thorough: the street salutes" },
      { grade: "A — Keeper", threshold: "1400+", meaning: "one virtue missing, the rest gleaming" },
      { grade: "B — Ferryman", threshold: "1150+", meaning: "a solid crossing" },
      { grade: "C — Drifter", threshold: "1000+", meaning: "out is out; the tide respects it" }
    ],
    philosophy: "No score is ever subtracted. Hints cost nothing but the Clean Hands bonus, and the breakdown says so plainly."
  }
});
