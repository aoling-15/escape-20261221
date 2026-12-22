window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "ninety-six-clues",
  title: "96 Clues Hidden in Plain Sight",
  data: {
    summary: "Ninety-six authored clues — eight per house — each visible in the room, never pixel-hunting, always readable in the journal once found.",
    totalClues: 96,
    perHouse: 8,
    clueKinds: [
      { kind: "keeper-note", count: 24, example: "Mara's note: 'Third knot from the cork is the one that holds the shed.'" },
      { kind: "tide-table", count: 12, example: "A printed table where one high-tide time is circled in pencil: 04:17." },
      { kind: "photograph", count: 12, example: "A sepia photo of the parlour — the clock shows a time the room's clock no longer does." },
      { kind: "salt-writing", count: 12, example: "Words that only appear on the wall when the tide has wet it: 'COUNT THE BELLS BACKWARD'." },
      { kind: "object-arrangement", count: 12, example: "Five teacups, two chipped, arranged by size — a sequence hiding in tableware." },
      { kind: "ledger-entry", count: 12, example: "Cargo weights in a ledger that add up to the dumbwaiter's target load." },
      { kind: "sheet-music", count: 6, example: "A hymn with four notes underlined in a different ink." },
      { kind: "map-fragment", count: 6, example: "Half a chart; the other half is in the next house, and the bearing crosses both." }
    ],
    journalRules: [
      "Found clues are transcribed into the journal verbatim, so a rewind can never steal information.",
      "Clues are tagged by house and room, and the journal flags which lock each clue probably serves.",
      "Optional lore clues (12 of the 96) tell the street's story and are never required to escape."
    ]
  }
});
