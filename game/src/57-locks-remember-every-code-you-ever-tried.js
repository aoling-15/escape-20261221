(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const lockTypes = [
    ["dial-3", "Three-Dial Brass Lock", 3, "digits"],
    ["dial-4", "Four-Dial Harbour Lock", 4, "digits"],
    ["symbol-wheel", "Symbol Wheel", 3, "symbols"],
    ["word-drum", "Word Drum", 4, "letters"],
    ["key-and-dial", "Key-and-Dial Lock", 2, "digits-plus-key"],
    ["tide-dial", "Tide Dial", 3, "water-levels"],
    ["bell-order", "Bell Order Lock", 4, "sequence"],
    ["weight-pan", "Weight Pan Lock", 2, "weights"]
  ].map(([id, name, wheels, alphabet]) => ({
    id, name, wheels, alphabet,
    remembersRejectedCodes: true,
    memorySurvivesTideRewind: true,
    memorySurvivesRoomRetry: true,
    showsStruckThroughTries: true,
    maxShownTries: 12,
    repeatTryWarning: "This lock remembers: you already tried that.",
    nearMissFeedback: "One wheel is right — the lock will not say which.",
    bruteForceGuard: "After 6 rejects, the lock rests for 20 seconds; memory stays."
  }));
  registry.push({
    id: "locks-remember-8-types",
    kind: "locks",
    title: "8 lock types that remember every code you ever tried",
    count: lockTypes.length,
    lockTypes,
    memoryModel: {
      storedPerLock: ["rejectedCodes", "acceptedCode", "attemptCount", "lastAttemptAt"],
      clearedBy: "never — not by rewind, retry, or hint",
      playerBenefit: "No code is ever wasted twice; the struck-through strip is a free notebook.",
      designPromise: "Rewinding time resets the room, never your knowledge."
    }
  });
})();
