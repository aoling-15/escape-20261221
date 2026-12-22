(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const sections = [
    ["clues", "Clues in Plain Sight", 432, "Three per room, copied exactly as seen."],
    ["margin-notes", "Keeper's Margin Notes", 432, "Three per room; the story hides here."],
    ["rejected-codes", "Codes the Locks Rejected", 0, "Written by the locks themselves; never erased."],
    ["tide-table", "Tide Table", 60, "Five phases across twelve districts."],
    ["people", "People of the Harbour", 24, "Keepers, clerks, ferrymen, and one liar."],
    ["endings", "Endings Witnessed", 6, "Every way out of the drowned districts."]
  ].map(([id, name, total, note]) => ({
    id, name, total, note,
    searchable: true,
    survivesRewind: true,
    survivesRoomRetry: true
  }));
  registry.push({
    id: "journal-432-plus-432",
    kind: "journal",
    title: "A journal of 432 clues and 432 margin notes",
    count: sections.length,
    sections,
    behaviour: {
      autoRecord: true,
      pinClueToLock: "Pin any clue beside a lock's dials while you work.",
      handwriting: "Margin notes render in the keeper's hand; clues in clean print.",
      spoilerGuard: "Unfound entries show as ruled blank lines, never as greyed answers."
    }
  });
})();
