// Medals reward memory, not speed alone.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.medals = R.medals || [];
  var medals = [
    ["First Rewind", "Survive one 150s tide rewind"], ["Lock Whisperer", "Open 24 locks"],
    ["Halfway Dry", "Reach wing 6"], ["Clue Keeper", "Find 144 clues"],
    ["No Splash", "Finish a wing without flooding"], ["Tide Reader", "Predict 10 rewinds"],
    ["Deep Diver", "Reach depth 8"], ["All Four Doors", "See all 4 endings"]
  ];
  medals.forEach(function (m, i) { R.medals.push({ id: "medal-" + (i + 1), name: m[0], requirement: m[1], tier: i < 3 ? "bronze" : i < 6 ? "silver" : "gold" }); });
})();
