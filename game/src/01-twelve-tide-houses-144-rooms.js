window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "twelve-tide-houses-144-rooms",
  title: "12 Tide Houses, 144 Rooms",
  data: {
    summary: "Twelve drowned houses line one tidal street. Each house holds twelve rooms, and every room floods, drains, and resets on the same 150-second tide.",
    roomsPerHouse: 12,
    totalRooms: 144,
    houses: [
      { n: 1, name: "Brine Cottage", keeper: "Mara the Net-Mender", theme: "fishing nets, cork floats, a kettle that whistles underwater", signatureLock: "rope-knot", palette: ["seafoam", "tar-black", "cork"] },
      { n: 2, name: "The Lighthouse Keeper's Flat", keeper: "Old Fenwick", theme: "lens prisms, oil lamps, charts of vanished shoals", signatureLock: "light-beam", palette: ["lamp-amber", "slate", "brass"] },
      { n: 3, name: "Saltmarsh Schoolhouse", keeper: "Miss Ives", theme: "chalk sums that change when wet, abacuses, tide tables as homework", signatureLock: "number-slate", palette: ["chalk-white", "ink-blue", "kelp"] },
      { n: 4, name: "The Clockmaker's Terrace", keeper: "Silas Vane", theme: "pendulums slowed by water, gears that only turn at low tide", signatureLock: "gear-train", palette: ["mahogany", "brass", "verdigris"] },
      { n: 5, name: "Widow Pruitt's Tea Rooms", keeper: "Widow Pruitt", theme: "teapots, sugar cubes, place settings for guests who never arrive", signatureLock: "weight-balance", palette: ["porcelain", "rose", "tea-brown"] },
      { n: 6, name: "The Chandlery", keeper: "Tomas Rill", theme: "rope, tar, candles, and barrels that float to new shelves", signatureLock: "barrel-buoyancy", palette: ["tar", "hemp", "candle-wax"] },
      { n: 7, name: "Organist's House", keeper: "Ada Cormorant", theme: "pipe organ, hymn sheets, pedals that pump the flood out", signatureLock: "tone-pipe", palette: ["ivory", "walnut", "pewter"] },
      { n: 8, name: "The Apothecary", keeper: "Dr. Lumen", theme: "bottles that change colour in salt water, labelled poisons and cures", signatureLock: "phial-mix", palette: ["bottle-green", "amber", "bone"] },
      { n: 9, name: "Cartographer's Loft", keeper: "Ines Duarte", theme: "maps redrawn by the tide, compasses pointing at doors", signatureLock: "compass-bearing", palette: ["parchment", "indigo", "rust"] },
      { n: 10, name: "The Diving School", keeper: "Captain Hush", theme: "brass helmets, air hoses, pressure gauges, a practice tank", signatureLock: "pressure-valve", palette: ["copper", "canvas", "deep-teal"] },
      { n: 11, name: "Bellfounder's Yard House", keeper: "Gideon Toll", theme: "half-cast bells, tuning forks, moulds full of seawater", signatureLock: "bell-tone", palette: ["bronze", "ash", "iron"] },
      { n: 12, name: "The Tide Warden's House", keeper: "The Warden", theme: "the master sluice, twelve keys on one ring, the final door", signatureLock: "master-tidelock", palette: ["black-water", "silver", "signal-red"] }
    ],
    roomSlots: ["entry hall", "parlour", "kitchen", "study", "bedroom", "bathroom", "cellar", "attic", "pantry", "workshop", "conservatory", "locked inner room"],
    unlockRule: "Finish a house's inner room to open the next house; revisit earlier houses freely to hunt medals and missed clues."
  }
});
