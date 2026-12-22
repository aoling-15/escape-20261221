(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const bands = [
    ["shallows", "The Shallows", 1, 24, 2, 3, 300],
    ["harbour", "The Harbour", 25, 48, 2, 3, 270],
    ["channels", "The Channels", 49, 72, 3, 3, 240],
    ["undertow", "The Undertow", 73, 96, 3, 2, 225],
    ["deep-water", "Deep Water", 97, 120, 3, 2, 210],
    ["the-vault", "The Vault and Causeway", 121, 144, 3, 2, 195]
  ].map(([id, name, fromRoom, toRoom, locksPerRoom, rewinds, secondsPerPhase]) => ({
    id, name, fromRoom, toRoom, locksPerRoom, rewinds, secondsPerPhase,
    rooms: toRoom - fromRoom + 1,
    newIdeaIntroduced: {
      shallows: "dials and plain-sight clues",
      harbour: "symbol wheels and mirror reading",
      channels: "ebb-only clues and float-and-fetch",
      undertow: "bell order and weight pans",
      "deep-water": "chart lies and early clocks",
      "the-vault": "every family combined, locks at their most remembering"
    }[id]
  }));
  registry.push({
    id: "difficulty-6-bands-144-rooms",
    kind: "difficulty",
    title: "A difficulty curve that rises like the sea — 6 bands, 144 rooms",
    count: bands.length,
    bands,
    principles: [
      "One new idea per band, taught in a safe room before it is tested.",
      "Difficulty comes from combining known ideas, never from hiding the clue.",
      "Lock memory makes late rooms fairer, not easier: your rejects stay struck through."
    ]
  });
})();
