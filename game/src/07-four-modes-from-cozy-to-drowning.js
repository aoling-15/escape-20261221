window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "four-modes",
  title: "4 Modes — From Cozy to Drowning",
  data: {
    summary: "One street, four ways to play it. The puzzles never change; the tide's temper does.",
    modes: [
      { id: "harbour", name: "Harbour (Cozy)", tideSeconds: 0, rule: "No rewind at all. The water waits. For players who want the story and the locks without a clock.", hints: "unlimited, free" },
      { id: "tidelock", name: "Tidelock (Classic)", tideSeconds: 150, rule: "The intended game: room rewinds every 150 seconds, locks remember, journal keeps everything.", hints: "three per room, then a short wait" },
      { id: "spring-tide", name: "Spring Tide (Hard)", tideSeconds: 90, rule: "Faster tide, and half-entered codes are forgotten. Medals earned here are stamped with a wave.", hints: "one per room" },
      { id: "the-drowning", name: "The Drowning (Expert)", tideSeconds: 60, rule: "Sixty seconds a cycle, no hints, and the journal only records clues you explicitly pin. For medal hunters.", hints: "none" }
    ],
    switching: "Mode can be changed between rooms, never mid-room, and medals record the hardest mode they were earned in.",
    recommendation: "First run: Tidelock. The rewind is the game; Harbour exists so nobody is locked out of the story."
  }
});
