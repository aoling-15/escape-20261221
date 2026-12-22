// TIDELOCK — accessibility registry: readable, tappable, never colour-only.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const items = [
    { id: "a11y-no-colour-only", rule: "amber/teal lantern clues also differ by shape and label" },
    { id: "a11y-big-targets", rule: "every lock hotspot is at least 44px in both dimensions" },
    { id: "a11y-text-clues", rule: "every visual clue has a text equivalent in the codex" },
    { id: "a11y-reduced-motion", rule: "rising water animates as steps when reduced motion is on" },
    { id: "a11y-no-audio-only", rule: "bell pitch clues also show a visual ripple size" },
    { id: "a11y-contrast", rule: "clue text meets 4.5:1 contrast on its panel" },
  ];
  R.pushes.push({ file: 75, kind: "accessibility", items, count: items.length });
})();
