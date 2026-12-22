// Audio cues mapped to tide phases; no continuous drone.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.soundCues = R.soundCues || [];
  [["calm", "distant gulls"], ["rising", "lapping stone"], ["urgent", "bell, twice"], ["rewind", "reverse splash"], ["lock-open", "brass click"], ["lock-remembers", "soft chime"]].forEach(function (c) {
    R.soundCues.push({ phase: c[0], cue: c[1], loop: false, volume: 0.6 });
  });
})();
