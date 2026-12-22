window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "puzzle-chains-three-locks-deep",
  title: "Puzzle Chains, Three Locks Deep",
  data: {
    summary: "No lock stands alone. Each chain runs clue to tool to lock to new clue, so the room always tells you what to want next.",
    chainShapes: [
      { shape: "note -> code -> drawer -> key -> door", example: "Mara's knot note gives a dial order; the drawer holds the shed key.", houses: [1, 3, 9] },
      { shape: "photo -> time -> clock -> compartment -> tool", example: "A photograph's clock time, set on the parlour clock, pops a compartment with the crank.", houses: [2, 4, 5] },
      { shape: "recipe -> weights -> dumbwaiter -> phial -> mix -> lock", example: "Weigh the tea service to send the dumbwaiter down for the acid phial.", houses: [5, 8] },
      { shape: "hymn -> organ stops -> tone lock -> bell -> sequence", example: "Underlined hymn notes, played with the right stops, ring the yard bell in answer.", houses: [7, 11] },
      { shape: "chart bearing -> compass -> tile pattern -> inner door", example: "A bearing from Ines's chart rotates the mosaic to the harbour rose.", houses: [9, 12] },
      { shape: "float the barrel -> reach the shelf -> valve wheel -> drain the tank -> key", example: "Buoyancy first, plumbing second, treasure last.", houses: [6, 10] }
    ],
    rules: [
      "A chain never requires an object from a later house.",
      "Every chain has a visible 'next want': an empty slot, a labelled hook, a lock that names its key.",
      "Chains are at most three locks deep, so a rewind mid-chain costs seconds, not progress — opened links stay open."
    ]
  }
});
