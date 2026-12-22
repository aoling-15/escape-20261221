(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const districts = [
    ["saltmarsh", "Saltmarsh Cottages", "reed, mud, and tide clocks"],
    ["chandlery", "The Chandlery Row", "rope, oil, and brass fittings"],
    ["fishmarket", "Fishmarket Arches", "ice, scales, and chalk tallies"],
    ["lighthouse", "Lighthouse Foot", "lenses, logbooks, and storm glass"],
    ["drydock", "Drydock Number Nine", "keels, chains, and rivet counts"],
    ["customs", "Customs House", "seals, ledgers, and smuggler marks"],
    ["ferry", "Ferry Terminal", "timetables that lie politely"],
    ["cannery", "The Cannery", "tin labels and conveyor rhythms"],
    ["observatory", "Tide Observatory", "moons, gauges, and patient maths"],
    ["chapel", "Harbour Chapel", "bells, candles, and memorial plaques"],
    ["vault", "The Undertow Vault", "locks that remember everything"],
    ["causeway", "Causeway End", "the last door before open water"]
  ];
  const roomKinds = ["Store Room", "Watch Room", "Ledger Office", "Pump Room",
    "Signal Loft", "Boathouse", "Cellar", "Workshop", "Archive", "Gatehouse",
    "Lamp Room", "Escape Shaft"];
  const rooms = [];
  districts.forEach(([districtId, districtName, flavour], d) => {
    roomKinds.forEach((kind, r) => {
      const n = d * 12 + r + 1;
      rooms.push({
        id: `room-${String(n).padStart(3, "0")}`,
        number: n,
        districtId,
        districtName,
        name: `${districtName} — ${kind}`,
        flavour,
        locks: r % 4 === 3 ? 3 : 2,
        cluesInPlainSight: 3,
        marginNotes: 3,
        tideRewinds: 3,
        lockMemory: true,
        parSeconds: 240 + d * 30 + r * 10,
        unlock: n === 1 ? "always" : `room-${String(n - 1).padStart(3, "0")}`
      });
    });
  });
  registry.push({
    id: "rooms-144",
    kind: "rooms",
    title: "144 rooms across 12 drowned districts",
    count: rooms.length,
    districts: districts.map(([id, name, flavour]) => ({ id, name, flavour, rooms: 12 })),
    rooms,
    totals: {
      rooms: 144,
      districts: 12,
      cluesInPlainSight: 432,
      marginNotes: 432,
      locks: rooms.reduce((sum, room) => sum + room.locks, 0)
    }
  });
})();
