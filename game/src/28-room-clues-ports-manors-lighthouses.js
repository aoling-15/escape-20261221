/* TIDELOCK - signature room set-pieces */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var SET_PIECES = [
    { room: "Harbourmaster's Study", locks: ["dial", "ledger"],
      scene: "One room, one desk, a tide chart pinned crooked, a ledger open to today's page.",
      plainSight: "Chart high-water marks are the dial code; the ledger's last line is the name." },
    { room: "Lighthouse Lamp Room", locks: ["mirror", "tide-valve"],
      scene: "A great lens, two mirrors, and a sluice that floods the gallery floor.",
      plainSight: "Dust in the lamp beam draws the exact mirror angles." },
    { room: "Smuggler's Boathouse", locks: ["pressure", "key"],
      scene: "Barrels, a false wall, floorboards that creak in rhythm.",
      plainSight: "The creak pattern long-short-long is the plate order; the iron key hangs on a nail." },
    { room: "Tidepriest's Chapel", locks: ["chime", "rotor"],
      scene: "Five bells, a shell mosaic, hymnals swollen with salt.",
      plainSight: "The mosaic shells, read left to right, are the rotor symbols." },
    { room: "Admiral's Vault", locks: ["dial", "key", "mirror"],
      scene: "Medals on velvet, a glass key in a case, three locks on one door.",
      plainSight: "Medal ribbons are coloured in dial order; the case lock is already open." },
    { room: "Glassblower's Studio", locks: ["tide-valve", "pressure"],
      scene: "Furnace glow, cullet bins, a cooling trough fed by the tide.",
      plainSight: "Steam arrows over the trough point at the correct valve first." }
  ];

  window.TIDELOCK_MODULES.push({
    id: "room-set-pieces",
    title: "Signature Rooms: Ports, Manors and Lighthouses",
    data: {
      setPieces: SET_PIECES,
      designLaw: "Every room is one readable screen: 2-3 locks, clues in plain sight, inventory visible. No pixel-hunting, ever.",
      screenshotRule: "If a screenshot of the room does not show the locks, the clues and the tide timer, the room is not finished."
    }
  });
})();
