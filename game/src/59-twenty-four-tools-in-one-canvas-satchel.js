(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const tools = [
    ["brass-key", "Brass Key", "Opens key-and-dial locks; survives every rewind."],
    ["iron-key", "Iron Key", "Heavy, rust-flecked, honest."],
    ["oil-can", "Oil Can", "Frees seized dials so they can be read."],
    ["lantern", "Storm Lantern", "Moves shadows; reveals chalk marks."],
    ["magnifier", "Magnifier", "Reads the keeper's smallest handwriting."],
    ["tide-chart", "Tide Chart", "Shows which phase a clue belongs to."],
    ["rope", "Tarred Rope", "Ties floating things to dry things."],
    ["hook", "Boat Hook", "Retrieves what the flood carried off."],
    ["wrench", "Pipe Wrench", "Opens pump-room panels."],
    ["screwdriver", "Screwdriver", "Four screws, one secret."],
    ["crowbar", "Crowbar", "For crates that were nailed in a hurry."],
    ["weights", "Brass Weights", "Set of five, for weight-pan locks."],
    ["mirror", "Hand Mirror", "Reads reversed writing on glass."],
    ["chalk", "Chalk Stub", "Mark a dial you have already ruled out."],
    ["pencil", "Journal Pencil", "Margin notes write themselves once found."],
    ["bell-hammer", "Bell Hammer", "Strikes chimes cleanly, in order."],
    ["seal-stamp", "Customs Seal", "Stamps ledgers the way the clerk expected."],
    ["lens-cloth", "Lens Cloth", "Clears salt from the lighthouse glass."],
    ["compass", "Pocket Compass", "Points at the last door you opened."],
    ["flask", "Enamel Flask", "Carries water to places water should not be."],
    ["gloves", "Canvas Gloves", "For barnacled handles and hot pipes."],
    ["twine", "Ball of Twine", "Measure a room the chart lies about."],
    ["padlock-shim", "Padlock Shim", "One use, one lock, no memory erased."],
    ["keeper-token", "Keeper's Token", "The vault recognises its own."]
  ].map(([id, name, use], i) => ({
    id, name, use,
    order: i + 1,
    survivesRewind: true,
    stackable: false,
    examineText: `${name}. ${use}`,
    foundInPlainSight: i % 3 === 0
  }));
  registry.push({
    id: "inventory-24-tools",
    kind: "inventory",
    title: "24 tools in one canvas satchel — nothing drowns, nothing resets",
    count: tools.length,
    tools,
    satchel: {
      capacity: 24,
      alwaysVisibleCount: true,
      sortOrder: "order found",
      combineRules: "Tools never combine destructively; wrong pairings answer with a clue, not a buzz."
    }
  });
})();
