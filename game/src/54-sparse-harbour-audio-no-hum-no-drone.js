(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  // Sparse, event-driven sound only. Deliberately NO continuous hum, drone,
  // oscillator bed, or looping low-frequency tone anywhere in this design.
  const cues = [
    ["ui-tap", "soft wooden tap", 0.06, 0.18],
    ["dial-click", "brass dial detent click", 0.04, 0.22],
    ["dial-settle", "dial settling into its notch", 0.09, 0.2],
    ["lock-reject", "short dull clunk, lock remembers the try", 0.14, 0.3],
    ["lock-accept", "three tumblers landing in sequence", 0.32, 0.34],
    ["key-turn", "iron key turning with grit", 0.28, 0.3],
    ["door-creak", "swollen harbour door easing open", 0.7, 0.26],
    ["item-pickup", "canvas satchel rustle and a small clink", 0.18, 0.2],
    ["clue-found", "single page turn, then silence", 0.22, 0.18],
    ["tide-rewind", "water rushing backwards, pitch falling, then quiet", 0.9, 0.3],
    ["tide-rise-warning", "one distant bell, struck once", 0.8, 0.24],
    ["room-flooded", "a wave slapping the door, no sting", 0.6, 0.3],
    ["room-escaped", "gulls, rope, and open air for two seconds", 2.0, 0.28],
    ["hint-open", "pencil scratch on journal paper", 0.16, 0.14],
    ["achievement", "two soft notes, a third apart", 0.5, 0.2],
    ["error-soft", "muted thock, never a buzzer", 0.1, 0.16]
  ].map(([id, description, seconds, gain]) => ({
    id, description, seconds, gain,
    loop: false,
    continuousTone: false,
    maxConcurrent: 2,
    respectsMute: true,
    visualEquivalentRequired: true
  }));
  registry.push({
    id: "audio-sparse-16-cues",
    kind: "audio",
    title: "16 sparse harbour cues — no hum, no drone, no loop bed",
    count: cues.length,
    cues,
    policy: {
      backgroundMusic: "none-by-default",
      continuousHum: false,
      drone: false,
      silenceIsDefault: true,
      masterGainCap: 0.35,
      duckOnSpeechOrScreenReader: true,
      startOnlyAfterUserGesture: true,
      note: "Between events the room is quiet. Atmosphere comes from single, placed sounds."
    }
  });
})();
