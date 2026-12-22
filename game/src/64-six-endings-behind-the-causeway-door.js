(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const endings = [
    ["open-water", "Open Water", "Escape all 144 rooms and walk the causeway dry.", "finish-causeway"],
    ["new-keeper", "The New Keeper", "Stay, wind the tide clocks, and keep the locks remembering.", "all-margin-notes"],
    ["ferryman", "The Ferryman's Price", "Trade the Keeper's Token for the last ferry out.", "keeper-token-traded"],
    ["vault-truth", "What the Vault Remembered", "Read every rejected code ever struck through, in order.", "all-rejected-codes-read"],
    ["low-tide-home", "Low Tide Home", "Leave at ebb, carrying nothing but the journal.", "empty-satchel-finish"],
    ["iron-escape", "Iron Escape", "Finish the Causeway on Iron Tide without a repeated code.", "iron-tide-causeway"]
  ].map(([id, name, blurb, condition], i) => ({
    id, name, blurb, condition,
    order: i + 1,
    epilogueCards: 4,
    unlocksMode: id === "iron-escape" ? "night-watch" : null,
    journalSection: "endings"
  }));
  registry.push({
    id: "endings-6",
    kind: "endings",
    title: "6 endings behind the Causeway door",
    count: endings.length,
    endings,
    note: "Endings are witnessed, not lost: reaching one never locks away the others."
  });
})();
