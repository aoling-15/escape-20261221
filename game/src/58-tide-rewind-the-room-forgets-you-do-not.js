(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const phases = [
    ["ebb", "Ebb", 0, "Mud, footprints, and clues the water was hiding."],
    ["low", "Low Water", 25, "Crates settle; low drawers can be opened."],
    ["half", "Half Tide", 50, "The room as the keeper left it. Most clues read true."],
    ["high", "High Water", 75, "Things float to new places. Some labels submerge."],
    ["flood", "Flood", 100, "The room is lost — unless you rewind before the bell."]
  ].map(([id, name, level, note]) => ({ id, name, level, note }));
  registry.push({
    id: "tide-rewind-5-phases",
    kind: "tide",
    title: "Tide rewind: the room forgets, you do not",
    count: phases.length,
    phases,
    rewind: {
      defaultRewindsPerRoom: 3,
      resets: ["water level", "floating objects", "opened drawers", "candle and lantern state", "room timer segment"],
      neverResets: ["lock memory of rejected codes", "journal clues", "satchel contents", "margin notes found", "hint tiers already opened"],
      cost: "One rewind charge; charges refill on room entry, not mid-room.",
      animation: "Water runs backwards for under a second; no screen shake.",
      teachingLine: "Rewind the tide, keep the knowledge."
    },
    rise: {
      secondsPerPhaseStandard: 300,
      warningAtPhase: "high",
      warningCue: "one distant bell, plus a gauge flash for silent play"
    }
  });
})();
