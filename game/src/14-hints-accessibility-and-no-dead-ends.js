window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "hints-accessibility-no-dead-ends",
  title: "Hints, Accessibility, and No Dead Ends",
  data: {
    summary: "A stuck player is a design bug. Three-tier hints, full visual twins for audio, and a guarantee: no state in TIDELOCK is unwinnable.",
    hintTiers: [
      { tier: 1, name: "Nudge", example: "Something in this room changes when it gets wet." },
      { tier: 2, name: "Pointer", example: "The wall above the fireplace — read it during The Rise." },
      { tier: 3, name: "Answer", example: "The salt-writing says COUNT THE BELLS BACKWARD: ring 5, 4, 3, 2, 1." }
    ],
    accessibility: [
      "Colour is never the only signal: phials are labelled by shape and text, not hue alone.",
      "Tone locks show note names and positions; no pitch recognition required.",
      "Harbour mode removes the tide entirely; Spring Tide and The Drowning are opt-in.",
      "All text is resizable, high-contrast, and transcribed into the journal.",
      "Every timed element is a schedule, not a reflex test: the gauge always shows what is coming.",
      "Full keyboard and single-pointer play; no drag-only interactions."
    ],
    noDeadEnds: [
      "Tools cannot be destroyed, dropped in unreachable places, or consumed wrongly.",
      "A rewind restores any object a puzzle needs, in its starting place.",
      "Locks never jam, codes never lock out, and partial progress is kept.",
      "If a required tool is somehow missed, its house variant exists in a later room of the same house."
    ]
  }
});
