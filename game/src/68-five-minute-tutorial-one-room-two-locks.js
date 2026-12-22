(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const steps = [
    ["look", "Look at the room", "Two locks, one door, three clues in plain sight. Nothing is hidden from you."],
    ["read-clue", "Read the tide board", "The number the room repeats is the number the first dial wants."],
    ["turn-dial", "Turn the dial", "Click a wheel to advance it. The lock clicks once per notch — and flashes, if sound is off."],
    ["try-code", "Try the code", "Wrong codes are struck through in the lock's memory strip. You will never waste one twice."],
    ["take-tool", "Take the brass key", "Tools land in your satchel and stay there, whatever the tide does."],
    ["rewind", "Rewind the tide", "The room resets to ebb. Your journal, satchel, and the lock's memory do not."],
    ["ebb-clue", "Read what ebb reveals", "Foam outlines the clue the water was hiding. That is the second lock's answer."],
    ["open-door", "Open the door", "The view glides to the open door — the next click is always brought to you."],
    ["choose-mode", "Choose your tide", "Drift has no clock. Standard is the intended sea. Iron Tide is for the stubborn."]
  ].map(([id, title, text], i) => ({
    id, title, text,
    order: i + 1,
    skippable: i > 0,
    highlightTarget: ["room-stage", "clue-card", "lock-panel", "lock-memory",
      "satchel", "tide-gauge", "clue-card", "exit-door", "mode-picker"][i]
  }));
  registry.push({
    id: "tutorial-9-steps",
    kind: "tutorial",
    title: "Five-minute tutorial: one room, two locks, one rewind",
    count: steps.length,
    steps,
    guarantees: [
      "The tutorial room cannot flood.",
      "Every tutorial code is readable before its lock is touched.",
      "Skipping the tutorial still unlocks Drift and Standard."
    ]
  });
})();
