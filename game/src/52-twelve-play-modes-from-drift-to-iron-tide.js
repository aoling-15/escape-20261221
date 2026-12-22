(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const modes = [
    ["drift", "Drift", "No timer. Learn how the tide rewinds a room.", 0, 9, 1],
    ["standard", "Standard Tide", "The intended escape: three locks, one rising sea.", 1500, 5, 1],
    ["iron-tide", "Iron Tide", "Wrong codes cost a minute. Locks remember every attempt.", 1200, 3, 2],
    ["low-water", "Low Water", "Start at ebb. Extra clues surface, fewer tools float in.", 1800, 6, 1],
    ["spring-tide", "Spring Tide", "The sea rises twice as fast; rewinds are precious.", 900, 4, 2],
    ["silent-bell", "Silent Bell", "No audio cues. Every signal is written in foam and light.", 1500, 5, 1.5],
    ["blind-current", "Blind Current", "Room labels hide until touched. Memory is the map.", 1500, 5, 2],
    ["one-breath", "One Breath", "A single rewind per room. Spend it like air.", 1080, 2, 2.5],
    ["archivist", "Archivist", "Find all three margin notes in a room for bonus time.", 1680, 5, 1.5],
    ["speedrun", "Harbour Sprint", "Short rooms, loud clock, leaderboard rules.", 600, 3, 2],
    ["cozy-cabin", "Cozy Cabin", "Generous hints, soft penalties, tea on the stove.", 0, 12, 0.75],
    ["night-watch", "Night Watch", "Lantern light only; the tide moves in the dark.", 1320, 4, 2]
  ].map(([id, name, blurb, seconds, hints, scoreMultiplier], index) => ({
    id, name, blurb, seconds, hints, scoreMultiplier,
    order: index + 1,
    rewindsPerRoom: id === "one-breath" ? 1 : id === "drift" || id === "cozy-cabin" ? 99 : 3,
    locksRemember: true,
    tideRewind: true,
    failState: seconds === 0 ? "none" : "flooded-room-retry",
    unlock: index === 0 ? "always" : `finish-${modesUnlock(index)}`
  }));
  function modesUnlock(index) {
    return ["drift", "standard", "standard", "standard", "iron-tide", "standard",
      "iron-tide", "spring-tide", "standard", "standard", "always", "iron-tide"][index];
  }
  registry.push({
    id: "modes-12",
    kind: "modes",
    title: "12 play modes, from Drift to Iron Tide",
    count: modes.length,
    modes,
    defaultModeId: "standard",
    rules: [
      "Every mode keeps the same promise: the tide can rewind the room, but locks remember what you tried.",
      "Hints never solve a lock outright; they narrow the next thing worth touching.",
      "Timed modes flood a room, not the whole campaign — retry keeps journal clues."
    ]
  });
})();
