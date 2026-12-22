(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const features = [
    ["visual-cues", "Every sound has a visible twin: bells flash, clunks shake the dial once."],
    ["captions", "Bracketed captions for all 16 audio cues, on by default."],
    ["reduced-motion", "Rewind and scroll become instant cuts; water level still reads clearly."],
    ["large-text", "Journal and dial labels scale to 200% without hiding the lock."],
    ["high-contrast", "Foam-white on harbour-black; symbols differ by shape, never colour alone."],
    ["colour-blind-safe", "Tide phases use level, icon, and name — not red versus green."],
    ["keyboard-play", "Tab to every hotspot, arrows turn dials, Enter tries the code."],
    ["screen-reader", "Room described as locks, clues, and satchel in that order; lock memory read aloud."],
    ["no-timer-modes", "Drift and Cozy Cabin remove the clock entirely."],
    ["hint-generosity", "Hints cost score, never progress; tier one is always free."],
    ["one-hand", "Every action reachable by single taps; no drags, no holds, no chords."],
    ["pause-anywhere", "Pause freezes the tide mid-phase; resume never punishes."]
  ].map(([id, description], i) => ({ id, description, order: i + 1, defaultOn: i < 2 }));
  registry.push({
    id: "accessibility-12",
    kind: "accessibility",
    title: "Accessibility: every cue in two senses, 12 features",
    count: features.length,
    features,
    promise: "No clue exists in only one sense, and no timer is the price of the story."
  });
})();
