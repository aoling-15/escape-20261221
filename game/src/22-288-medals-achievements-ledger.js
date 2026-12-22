/* TIDELOCK - 288 medals */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var TIERS = ["Bronze", "Silver", "Gold", "Tideglass"];
  var FEATS = [
    "Escape without a hint", "Escape in one tide cycle", "Read every clue",
    "Open every lock first try", "Never trigger a rewind mid-lock",
    "Craft a tool", "Find the hidden medal nook", "Finish under par time",
    "Escape with a full inventory", "Solve the signature lock last",
    "Solve the signature lock first", "Leave no drawer unopened"
  ];

  function buildMedals() {
    var medals = [];
    for (var house = 1; house <= 12; house++) {
      for (var f = 0; f < FEATS.length; f++) {
        for (var t = 0; t < 2; t++) {
          var tier = TIERS[Math.min(3, Math.floor((house - 1) / 4) + t)];
          medals.push({
            id: "medal-" + (medals.length + 1),
            house: house, feat: FEATS[f], tier: tier,
            name: tier + " - House " + house + ": " + FEATS[f],
            points: [10, 25, 50, 100][TIERS.indexOf(tier)]
          });
        }
      }
    }
    return medals; // 12 houses x 12 feats x 2 = 288
  }

  window.TIDELOCK_MODULES.push({
    id: "medals-ledger",
    title: "288 Medals: Bronze to Tideglass",
    data: {
      totalMedals: 288, tiers: TIERS, feats: FEATS, medals: buildMedals(),
      display: "Medals hang in the Admiral's Gallery; Tideglass medals refract the room you won them in."
    }
  });
})();
