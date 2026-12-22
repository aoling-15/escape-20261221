(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const names = [
    ["repeated-number", "The Repeated Number", "dial"],
    ["moving-liar", "The Mark That Moves", "symbol"],
    ["drip-order", "Drip Order", "sequence"],
    ["sagging-floor", "The Sagging Floor", "weight"],
    ["mirror-reading", "Mirror Reading", "mirror"],
    ["ebb-clue", "Visible Only at Ebb", "tide"],
    ["flat-chime", "The Flat Chime", "sound"],
    ["crossing-shadows", "Crossing Shadows", "light"],
    ["keeper-anagram", "The Keeper's Anagram", "word"],
    ["chart-lie", "Where the Chart Lies", "map"],
    ["early-clock", "The Early Clock", "clock"],
    ["float-and-fetch", "Float and Fetch", "tide"],
    ["seal-the-ledger", "Seal the Ledger", "symbol"],
    ["rivet-count", "Count the Rivets", "dial"],
    ["timetable-truth", "The Timetable's Truth", "word"],
    ["two-keys-one-door", "Two Keys, One Door", "key"]
  ];
  const puzzles = names.map(([id, name, hintFamily], i) => ({
    id, name, hintFamily,
    order: i + 1,
    districtsServed: 12,
    variantsPerDistrict: 1,
    totalInstances: 12,
    clueInPlainSight: true,
    needsRewindToRead: id === "ebb-clue" || id === "moving-liar" || id === "float-and-fetch",
    lockRemembersTries: true,
    solveFeedback: "Tumblers land, the memory strip keeps your rejected codes as a trophy."
  }));
  registry.push({
    id: "puzzles-16-families-192-instances",
    kind: "puzzles",
    title: "16 puzzle families, 192 instances behind 144 doors",
    count: puzzles.length,
    totalInstances: puzzles.reduce((s, p) => s + p.totalInstances, 0),
    puzzles,
    fairness: [
      "Every code is readable in the room before its lock is touched.",
      "No puzzle needs a guess the lock has not already taught you to avoid.",
      "Rewind-only clues are announced by foam outlines, never hidden silently."
    ]
  });
})();
