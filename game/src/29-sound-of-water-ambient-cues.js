/* TIDELOCK - ambient water audio cues (WebAudio, no assets) */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var CUES = [
    { id: "seep", atSecondsLeft: 120, sound: "thin trickle under the door", gain: 0.05 },
    { id: "lap", atSecondsLeft: 90, sound: "water lapping skirting boards", gain: 0.10 },
    { id: "slosh", atSecondsLeft: 60, sound: "tools drifting, soft clinks", gain: 0.16 },
    { id: "toll", atSecondsLeft: 30, sound: "one low bell toll", gain: 0.30 },
    { id: "pull", atSecondsLeft: 10, sound: "rising undertow hiss", gain: 0.40 },
    { id: "rewind", atSecondsLeft: 0, sound: "white water, then gulls and stillness", gain: 0.50 },
    { id: "lock-click", atSecondsLeft: null, sound: "brass click, a correct input remembered", gain: 0.35 },
    { id: "door-open", atSecondsLeft: null, sound: "heavy door, harbour air rushing in", gain: 0.45 }
  ];

  function playCue(ctx, cue) {
    if (!ctx) return false;
    var osc = ctx.createOscillator(), gain = ctx.createGain();
    var freq = cue.id === "toll" ? 196 : cue.id === "lock-click" ? 880 : 320;
    osc.type = cue.id === "toll" ? "sine" : "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(cue.gain, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.9);
    return true;
  }

  window.TIDELOCK_MODULES.push({
    id: "ambient-water-cues",
    title: "The Sound of Water: Ambient Cues for Every Tide Phase",
    data: { cues: CUES, playCue: playCue,
            note: "No continuous drone. Water speaks in phases, locks click, then silence does the tension." }
  });
})();
