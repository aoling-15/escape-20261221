// TIDELOCK — codex entries that teach every lock before it bites.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const entries = [
    { id: "codex-brass-tidewheel", title: "The Brass Tidewheel", teaches: "turning raises water one notch", clue: "Salt rings count the notches already turned.", lockFamily: "wheel" },
    { id: "codex-sluice-bells", title: "Sluice Bells", teaches: "bell pitch falls as water rises", clue: "Lowest bell first when the room is flooding.", lockFamily: "sequence" },
    { id: "codex-pearl-counterweight", title: "Pearl Counterweights", teaches: "equal weight, not equal count", clue: "A wet pearl outweighs a dry one.", lockFamily: "balance" },
    { id: "codex-mirror-periscope", title: "Mirror Periscope", teaches: "reflections reverse left and right", clue: "Read the harbour flag backwards.", lockFamily: "optics" },
    { id: "codex-rusted-keypad", title: "The Rusted Keypad", teaches: "worn digits were pressed most", clue: "Shine, not size, marks the code.", lockFamily: "code" },
    { id: "codex-chain-hoist", title: "Chain Hoist", teaches: "every third link is painted", clue: "Count painted links, not total links.", lockFamily: "counting" },
    { id: "codex-fog-lantern", title: "Fog Lantern", teaches: "coloured glass reveals hidden ink", clue: "Amber first, then teal, then clear.", lockFamily: "light" },
    { id: "codex-tide-table", title: "Torn Tide Table", teaches: "high tide moves one hour later daily", clue: "Yesterday's answer is today's decoy.", lockFamily: "logic" },
  ];
  R.pushes.push({ file: 69, kind: "codex", entries, count: entries.length });
})();
