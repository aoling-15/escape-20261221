/* TIDELOCK - the final vault: The Ninth Tide */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var FINALE = {
    house: 12, room: 12, name: "The Ninth Tide",
    premise: "The Admiral's vault door carries one lock from every family - all 8, in one room, on one 150-second tide.",
    lockOrder: ["dial", "key", "rotor", "pressure", "tide-valve", "chime", "mirror", "ledger"],
    whyItWorks: "No single cycle is enough for all 8. That is the game: locks remember, so each tide you bank two or three, and the vault opens across rewinds - proof you understood TIDELOCK.",
    parCycles: 4,
    rewards: ["Tideglass medal: The Ninth Tide", "Hardcore Undertow golden keyring",
              "The Admiral's Gallery opens", "New Game+ : 120-second tides, houses reshuffled"]
  };

  var ENDINGS = [
    { id: "escape", condition: "Open the vault", text: "The tide goes out and, for the first time, does not come back for you." },
    { id: "keeper", condition: "Open the vault with all 288 medals", text: "You hang your own medal in the gallery. The harbour has a new keeper." },
    { id: "undertow", condition: "Open the vault in Hardcore", text: "Locks forgot. You did not. The Ninth Tide bows." }
  ];

  var CREDITS = {
    game: "TIDELOCK",
    tagline: "The tide rewinds the room every 150 seconds. The locks remember.",
    numbers: { rooms: 144, houses: 12, lockFamilies: 8, clues: 96,
               tools: 48, medals: 288, modes: 4, tideSeconds: 150 }
  };

  window.TIDELOCK_MODULES.push({
    id: "final-vault-ninth-tide",
    title: "The Final Vault: The Ninth Tide, All 8 Locks at Once",
    data: { finale: FINALE, endings: ENDINGS, credits: CREDITS }
  });
})();
