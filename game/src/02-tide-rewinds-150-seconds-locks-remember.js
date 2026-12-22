window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "tide-rewinds-150-seconds-locks-remember",
  title: "The Tide Rewinds Every 150 Seconds — Locks Remember",
  data: {
    summary: "The hook: every 150 seconds the tide surges in and rewinds the room to how you found it — furniture, water, loose objects all reset. But locks you have opened stay open. Progress is permanent; the room is not.",
    cycleSeconds: 150,
    phases: [
      { name: "Low Water", from: 0, to: 60, effect: "Room is dry and fully searchable. Everything is where the keeper left it." },
      { name: "First Seep", from: 60, to: 100, effect: "Water threads under doors. Paper clues float; heavy tools stay put." },
      { name: "The Rise", from: 100, to: 135, effect: "Furniture floats and drifts. High shelves become reachable; floor drawers jam shut." },
      { name: "High Tide", from: 135, to: 148, effect: "Room is submerged. Only buoyant objects and wall fixtures can be used." },
      { name: "The Rewind", from: 148, to: 150, effect: "A sucking rush: the room snaps back to its starting state. Opened locks stay open." }
    ],
    remembers: ["opened locks", "collected clues in your journal", "medals earned", "keeper notes you have read", "tools already in your satchel"],
    resets: ["furniture positions", "water level", "loose objects you moved but did not take", "half-entered codes", "candles and lamps you lit"],
    designNotes: [
      "A rewind is never a punishment: it is a second look at the same room with new knowledge.",
      "Some clues only exist at high tide, written in salt on a wall that is dry at low water.",
      "Some tools only float within reach during The Rise — timing is a puzzle, not a reflex test.",
      "The tide gauge is always visible, so the rewind never ambushes the player."
    ]
  }
});
