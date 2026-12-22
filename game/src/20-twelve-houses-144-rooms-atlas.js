/* TIDELOCK - atlas of 12 houses, 144 rooms */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var HOUSES = [
    ["Harbourmaster's House", "brass and ledgers", "dial"],
    ["Saltwife's Cottage", "salt crust and nets", "key"],
    ["Cartographer's Tower", "charts and compasses", "rotor"],
    ["Bellfounder's Yard", "bronze and rope", "chime"],
    ["Netmender's Loft", "twine and floats", "pressure"],
    ["Lighthouse Keeper's Quarters", "oil and lenses", "mirror"],
    ["Customs House", "stamps and manifests", "ledger"],
    ["Chandler's Shop", "candles and ropewalks", "key"],
    ["Smuggler's Den", "false walls and barrels", "pressure"],
    ["Tidepriest's Chapel", "shells and hymnals", "chime"],
    ["Glassblower's Studio", "furnace and cullet", "tide-valve"],
    ["Admiral's Manor", "maps and medals", "dial"]
  ];
  var ROOM_NAMES = ["Entry Hall", "Kitchen", "Study", "Cellar", "Attic", "Pantry",
    "Bedroom", "Workshop", "Gallery", "Boathouse", "Vault Antechamber", "The Locked Room"];

  function buildAtlas() {
    var rooms = [];
    HOUSES.forEach(function (h, hi) {
      ROOM_NAMES.forEach(function (rn, ri) {
        rooms.push({
          id: "room-" + (hi * 12 + ri + 1),
          house: h[0], houseIndex: hi + 1, roomIndex: ri + 1,
          name: rn, theme: h[1], signatureLock: h[2],
          locks: 2 + (ri % 3), clues: ri === 11 ? 1 : (ri % 2) + 1,
          tideSeconds: 150,
          isFinale: ri === 11
        });
      });
    });
    return rooms;
  }

  window.TIDELOCK_MODULES.push({
    id: "twelve-houses-atlas",
    title: "12 Houses, 144 Rooms: The Complete Atlas",
    data: {
      totalHouses: 12, totalRooms: 144, roomsPerHouse: 12,
      houses: HOUSES.map(function (h, i) {
        return { index: i + 1, name: h[0], theme: h[1], signatureLock: h[2],
                 unlock: i === 0 ? "open" : "finish house " + i };
      }),
      rooms: buildAtlas()
    }
  });
})();
