(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const families = [
    ["dial", "Look for a number the room repeats in plain sight.", "The repeated number belongs on the dial, in the order the tide touches it.", "Read the room top-to-bottom as water falls; that order is the code order."],
    ["key", "Something in this room is shaped like a handle, not a decoration.", "Try the object the light keeps returning to after each rewind.", "The key survives rewinds in your pocket; the lock remembers you tried the wrong door."],
    ["symbol", "Three marks agree with each other. One is lying.", "Compare the marks after a rewind — the liar moves, the truth stays.", "Set the dials to the marks that never moved."],
    ["weight", "The floor complains in one corner.", "Heavy things belong where the boards already sag.", "Balance both pans before the tide gauge reaches the brass line."],
    ["sequence", "The room performs its clue once, slowly, at ebb.", "Watch the order things drip, ring, or blink.", "Repeat that order exactly; a lock that remembers will forgive one slip, not two."],
    ["mirror", "You are reading the clue from the wrong side of the glass.", "Reverse left and right before you touch the dials.", "The mirrored reading is the true code."],
    ["tide", "The answer is only visible at one water level.", "Rewind once and look at what the foam outlines.", "Take the clue at ebb, spend it at flood."],
    ["sound", "One chime in the set is flat.", "Strike them in pitch order, lowest first.", "The flat chime is the start, not the mistake."],
    ["light", "Shadows here are drawn with a ruler.", "Move the lantern until two shadows touch.", "Where the shadows cross is where to search."],
    ["word", "The keeper loved anagrams and hated waste.", "Every letter on the plaque is used exactly once.", "The unscrambled word names the next object to open."],
    ["map", "The chart disagrees with the room in exactly one place.", "That disagreement is a door the chartmaker hid.", "Search the wall the chart insists is blank."],
    ["clock", "The clock is not broken; it is early on purpose.", "Its error is the same every rewind. Measure it.", "Add the error to the time painted on the tide board."]
  ];
  const hints = families.map(([family, nudge, focus, nearAnswer], i) => ({
    id: `hint-${family}`,
    family,
    order: i + 1,
    tiers: [
      { tier: 1, label: "Nudge", cost: 0, text: nudge },
      { tier: 2, label: "Focus", cost: 15, text: focus },
      { tier: 3, label: "Near-answer", cost: 40, text: nearAnswer }
    ],
    cooldownSeconds: 20,
    neverRevealsCode: true
  }));
  registry.push({
    id: "hints-12-families-36-tiers",
    kind: "hints",
    title: "36 hints in 12 families — three steps, never stealing the aha",
    count: hints.length * 3,
    hints,
    policy: {
      firstHintFree: true,
      escalateOnlyOnRequest: true,
      resetOnRoomChange: true,
      lockMemoryNote: "A hint can remind you which codes a lock already rejected."
    }
  });
})();
