(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const lines = [
    ["room-escaped", "Room escaped", 1000],
    ["lock-opened", "Lock opened", 250],
    ["first-try-lock", "Lock opened first try", 150],
    ["clue-recorded", "Clue recorded", 25],
    ["margin-note", "Margin note found", 75],
    ["no-rewind-bonus", "Escaped without rewinding", 300],
    ["time-bonus-per-second", "Time to spare, per second", 2],
    ["rejected-code", "Rejected code (the lock remembers)", -20],
    ["repeated-code", "Repeating a code the lock already rejected", -100],
    ["hint-tier-2", "Focus hint", -15],
    ["hint-tier-3", "Near-answer hint", -40],
    ["flooded-retry", "Room flooded, retried", -150]
  ].map(([id, label, points], i) => ({ id, label, points, order: i + 1 }));
  registry.push({
    id: "scoring-12-lines",
    kind: "scoring",
    title: "Scoring that rewards never trying the same code twice",
    count: lines.length,
    lines,
    grades: [
      { grade: "S", label: "Keeper", minRatio: 0.95 },
      { grade: "A", label: "Lock-Reader", minRatio: 0.85 },
      { grade: "B", label: "Harbour Hand", minRatio: 0.7 },
      { grade: "C", label: "Tide-Watcher", minRatio: 0.5 },
      { grade: "D", label: "Still Dry", minRatio: 0 }
    ],
    leaderboard: "Local bests per mode and district; no account, no upload."
  });
})();
