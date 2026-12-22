(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const raw = [
    ["first-door", "First Door", "Escape your first room."],
    ["no-rewind", "Dry Boots", "Escape a room without rewinding."],
    ["one-breath-clear", "One Breath", "Clear a room in One Breath mode."],
    ["lock-reader", "Lock Reader", "Read a lock's memory strip before your second try."],
    ["never-twice", "Never Twice", "Finish a district without repeating a rejected code."],
    ["archivist-12", "Archivist", "Find all margin notes in one district."],
    ["archivist-144", "Keeper of the Whole Story", "Find all 432 margin notes."],
    ["clue-hound", "Clue Hound", "Record 100 clues in plain sight."],
    ["all-clues", "Nothing in Plain Sight Missed", "Record all 432 clues."],
    ["iron-tide-clear", "Iron Tide", "Escape any room on Iron Tide."],
    ["spring-tide-clear", "Outrunning Spring", "Escape any room on Spring Tide."],
    ["silent-clear", "Silent Bell", "Escape a room with audio off and cues read."],
    ["night-watch-clear", "Night Watch", "Escape a room by lantern light."],
    ["speedrun-room", "Harbour Sprint", "Beat par by half in Sprint mode."],
    ["district-1", "Saltmarsh Free", "Clear the Saltmarsh Cottages."],
    ["district-6", "Customs Cleared", "Clear the Customs House."],
    ["district-12", "Causeway End", "Clear the final district."],
    ["all-144", "All 144 Doors", "Escape every room in the drowned districts."],
    ["hintless-district", "No Help Needed", "Clear a district without a hint."],
    ["hint-wise", "Hint-Wise", "Use only tier-one nudges for a whole district."],
    ["ebb-reader", "Ebb Reader", "Read ten clues that only show at ebb."],
    ["flood-survivor", "Flood Survivor", "Rewind at the last moment before flood."],
    ["tool-collector", "Full Satchel", "Hold all 24 tools at once."],
    ["chime-master", "Chime Master", "Solve five bell-order locks first try."],
    ["mirror-master", "Mirror Master", "Solve five mirror readings first try."],
    ["weight-master", "Even Keel", "Balance five weight pans without a spill."],
    ["word-master", "Anagram Keeper", "Unscramble ten keeper anagrams."],
    ["map-master", "Chart Corrector", "Find five doors the chart hid."],
    ["clock-master", "Early, On Purpose", "Correct five early clocks."],
    ["cozy-clear", "Tea Still Warm", "Clear a district in Cozy Cabin."],
    ["drift-clear", "Drifter", "Clear a district in Drift."],
    ["blind-clear", "Blind Current", "Escape a room with labels hidden."],
    ["low-water-clear", "Low Water", "Escape a room in Low Water mode."],
    ["ending-one", "An Ending", "Reach any ending."],
    ["all-endings", "Every Way Out", "Witness all six endings."],
    ["keeper-token", "The Vault Knows You", "Carry the Keeper's Token through the vault."]
  ];
  const achievements = raw.map(([id, name, description], i) => ({
    id, name, description,
    order: i + 1,
    hidden: id === "all-endings" || id === "keeper-token",
    toastSeconds: 4,
    soundCue: "achievement"
  }));
  registry.push({
    id: "achievements-36",
    kind: "achievements",
    title: "36 achievements for patient escapists",
    count: achievements.length,
    achievements
  });
})();
