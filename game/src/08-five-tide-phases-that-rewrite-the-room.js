window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "five-tide-phases",
  title: "5 Tide Phases That Rewrite the Room",
  data: {
    summary: "Water is not a timer bar; it is a second layout of the same room, arriving on a schedule you can plan around.",
    phases: [
      { name: "Low Water", waterline: "floorboards dry", reachable: ["floor drawers", "under-furniture spaces", "cellar steps"], hidden: ["high shelves", "salt-writing"] },
      { name: "First Seep", waterline: "ankle-deep threads", reachable: ["floating paper clues", "objects under doors"], hidden: ["nothing yet — the warning phase"] },
      { name: "The Rise", waterline: "waist-deep, furniture afloat", reachable: ["high shelves via floating furniture", "ceiling hooks", "buoyancy switches"], hidden: ["floor drawers jam", "paper clues dissolve if unread"] },
      { name: "High Tide", waterline: "room submerged", reachable: ["wall fixtures", "buoyant tools", "salt-writing fully revealed"], hidden: ["anything heavy on the floor"] },
      { name: "The Rewind", waterline: "the sucking rush, then dry", reachable: ["the room as it began, minus opened locks"], hidden: ["your previous arrangement — by design"] }
    ],
    tells: [
      "Gulls go quiet ten seconds before The Rise.",
      "The tide gauge needle trembles during First Seep.",
      "A deep bell tolls once at High Tide, twice before the Rewind.",
      "Salt-writing darkens as it becomes readable, so the change is visible, not guessed."
    ]
  }
});
