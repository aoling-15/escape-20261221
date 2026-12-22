/* TIDELOCK - 96 clues, every one hiding in plain sight */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var CLUE_TYPES = [
    { kind: "painting", tell: "The frame is crooked by exactly the dial offset.", verb: "Straighten" },
    { kind: "rug", tell: "One corner curls toward the true drawer.", verb: "Lift" },
    { kind: "clock", tell: "Hands stop on the two numbers that matter.", verb: "Read" },
    { kind: "bookshelf", tell: "Spines spell a word when read by height.", verb: "Sort" },
    { kind: "window", tell: "Condensation finger-writes the last digit.", verb: "Wipe" },
    { kind: "mirror", tell: "Reflected room shows a key that is not there.", verb: "Compare" },
    { kind: "teapot", tell: "Steam curls into an arrow over the spout.", verb: "Pour" },
    { kind: "floorboard", tell: "It creaks in a rhythm: long, short, long.", verb: "Tap" },
    { kind: "portrait", tell: "Eyes follow the loose brick, never you.", verb: "Follow" },
    { kind: "calendar", tell: "One date is circled in salt, not ink.", verb: "Check" },
    { kind: "lamp", tell: "Its shadow is a keyhole on the far wall.", verb: "Shade" },
    { kind: "tide-chart", tell: "High-water marks form a 4-digit code.", verb: "Measure" }
  ];

  function buildClues() {
    var clues = [];
    var houses = ["Harbourmaster", "Saltwife", "Cartographer", "Bellfounder",
      "Netmender", "Lighthouse", "Customs", "Chandler", "Smuggler",
      "Tidepriest", "Glassblower", "Admiral"];
    for (var i = 0; i < 96; i++) {
      var t = CLUE_TYPES[i % CLUE_TYPES.length];
      clues.push({
        id: "clue-" + (i + 1),
        house: houses[Math.floor(i / 8)],
        room: (i % 12) + 1,
        kind: t.kind,
        verb: t.verb,
        tell: t.tell,
        reveals: ["dial-digit", "key-location", "tool-location", "lock-order"][i % 4],
        value: ((i * 7 + 3) % 9) + 1,
        plainSight: true,
        survivesRewind: true,
        hintCost: i % 3 === 0 ? 0 : 1
      });
    }
    return clues;
  }

  window.TIDELOCK_MODULES.push({
    id: "clues-in-plain-sight",
    title: "96 Clues Hiding in Plain Sight",
    data: {
      totalClues: 96,
      clueTypes: CLUE_TYPES,
      clues: buildClues(),
      rule: "No clue is ever inside a container. If you can see the room, you can see the clue - the puzzle is noticing.",
      rewindNote: "Clues you have read stay read after the tide rewinds. Knowledge is the one thing water cannot take."
    }
  });
})();
