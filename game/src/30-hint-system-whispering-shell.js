/* TIDELOCK - the Whispering Shell hint system */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var TIERS = [
    { tier: 1, name: "Nudge", cost: "free",
      example: "Something in this room is crooked on purpose." },
    { tier: 2, name: "Point", cost: "1 medal point",
      example: "The tide chart. Read the high-water marks top to bottom." },
    { tier: 3, name: "Spell", cost: "5 medal points",
      example: "The marks are 4, 1, 9, 2. That is the dial, left to right." }
  ];

  function hintFor(room, tier, readClueIds) {
    var unread = (room.clues || []).filter(function (c) {
      return readClueIds.indexOf(c.id) === -1;
    });
    if (!unread.length) return { tier: tier, text: "You have read every clue here. Trust the locks - they remember." };
    var c = unread[0];
    if (tier === 1) return { tier: 1, text: "Look again at the " + c.kind + ". It is in plain sight." };
    if (tier === 2) return { tier: 2, text: c.verb + " the " + c.kind + ": " + c.tell };
    return { tier: 3, text: "The " + c.kind + " reveals " + c.reveals + " = " + c.value + "." };
  }

  window.TIDELOCK_MODULES.push({
    id: "whispering-shell-hints",
    title: "The Whispering Shell: 3-Tier Hints That Never Shame You",
    data: { tiers: TIERS, hintFor: hintFor,
            philosophy: "Hints point at plain-sight clues first. The answer is always already in the room." }
  });
})();
