/* TIDELOCK - 4 modes */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var MODES = [
    { id: "campaign", name: "Campaign", tideSeconds: 150, hints: "unlimited, cost medals",
      locksRemember: true, blurb: "12 houses, 144 rooms, one rising story. The intended first voyage." },
    { id: "daily", name: "Daily Tide", tideSeconds: 150, hints: 3,
      locksRemember: true, blurb: "One seeded room per day, same for every player. Share your cycle count." },
    { id: "zen", name: "Zen Water", tideSeconds: 0, hints: "unlimited, free",
      locksRemember: true, blurb: "No rewind timer. The tide waits while you think, sketch, and sip tea." },
    { id: "hardcore", name: "Hardcore Undertow", tideSeconds: 90, hints: 0,
      locksRemember: false, blurb: "90-second tides and locks forget. For players who memorise rooms for fun." }
  ];

  window.TIDELOCK_MODULES.push({
    id: "four-modes",
    title: "4 Modes: Campaign, Daily Tide, Zen Water, Hardcore Undertow",
    data: {
      totalModes: 4, modes: MODES,
      unlocks: { campaign: "open", daily: "open", zen: "open",
                 hardcore: "finish any 3 houses" },
      dailySeed: "Seeded by calendar date so friends race the identical room."
    }
  });
})();
