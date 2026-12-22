window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "eight-lock-families",
  title: "8 Lock Families — Every Key Feels Different",
  data: {
    summary: "Eight mechanically distinct lock families, so no two doors in 144 rooms ask the same question twice.",
    families: [
      { id: "dial-code", name: "Dial & Code Locks", input: "3-5 digit or letter dials", clueSource: "dates, tide tables, room numbers, sums on slates", feel: "classic escape-room satisfaction, readable at a glance" },
      { id: "key-and-tool", name: "Key & Tool Locks", input: "find the right key, crank, or wrench", clueSource: "tools hidden in other rooms or floating in at high tide", feel: "the ah-ha of the right object in the right slot" },
      { id: "sequence", name: "Sequence Locks", input: "press, pull, or ring things in the right order", clueSource: "hymns, bell patterns, keeper routines in notes", feel: "performing the keeper's ritual correctly" },
      { id: "weight-balance", name: "Weight & Balance Locks", input: "load pans, barrels, or dumbwaiters to a target weight", clueSource: "scales, recipes, cargo manifests", feel: "physical, tactile, forgiving to experiment with" },
      { id: "light-beam", name: "Light & Lens Locks", input: "aim lamps and prisms so a beam hits a sensor", clueSource: "lighthouse charts, mirror angles, shadow marks", feel: "quiet and precise; beautiful when it clicks" },
      { id: "tone-pipe", name: "Tone & Bell Locks", input: "play notes on organ pipes, bells, or bottles", clueSource: "sheet music, tuning forks, bird calls in notes", feel: "musical memory with visual note labels for accessibility" },
      { id: "buoyancy", name: "Buoyancy Locks", input: "float objects to switches only reachable at a certain water level", clueSource: "tide gauge, cork and barrel experiments", feel: "using the rewind itself as the key" },
      { id: "pattern-tile", name: "Pattern & Tile Locks", input: "rotate or slide tiles into a pictured pattern", clueSource: "samplers, mosaics, map fragments", feel: "spatial and calm; no timer pressure while thinking" }
    ],
    distribution: "Each house leans on its signature family but mixes in two others, so skills compound across the street.",
    fairnessRules: ["Every lock shows how many inputs it expects.", "Wrong attempts never jam a lock permanently.", "A lock remembers partial progress across a rewind once any part is confirmed correct."]
  }
});
