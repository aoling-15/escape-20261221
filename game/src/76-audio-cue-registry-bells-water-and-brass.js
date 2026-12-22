// TIDELOCK — audio cue registry: bells, water and brass, no droning loop.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const items = [
    { id: "sfx-bell-low", cue: "sluice bell, lowest", role: "sequence step", loop: false },
    { id: "sfx-bell-mid", cue: "sluice bell, middle", role: "sequence step", loop: false },
    { id: "sfx-bell-high", cue: "sluice bell, highest", role: "sequence step", loop: false },
    { id: "sfx-wheel-creak", cue: "brass tidewheel turning", role: "lock feedback", loop: false },
    { id: "sfx-keypad-clack", cue: "rusted keypad press", role: "code feedback", loop: false },
    { id: "sfx-water-rise", cue: "water rising one notch", role: "timer warning", loop: false },
    { id: "sfx-gate-open", cue: "gate bolts drawing back", role: "escape payoff", loop: false },
    { id: "sfx-ambience-harbour", cue: "distant gulls and harbour wash", role: "ambience, gentle, no low drone", loop: true },
  ];
  R.pushes.push({ file: 76, kind: "audio-cues", items, count: items.length });
})();
