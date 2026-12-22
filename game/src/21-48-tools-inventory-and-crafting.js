/* TIDELOCK - 48 tools, inventory and crafting */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var BASE = ["brass key", "iron key", "glass key", "wax blank", "crowbar",
    "oil can", "lens cloth", "tuning fork", "rope coil", "candle stub",
    "matchbox", "magnet on string", "screwdriver", "wrench", "bucket",
    "fishing hook", "cork float", "chalk stick", "ink pot", "quill",
    "hand mirror", "prism", "bell clapper", "valve wheel", "padlock shim",
    "lockpick set", "stethoscope", "measuring tape", "compass", "spyglass",
    "sandbag", "wooden wedge", "hammer", "pliers", "file", "awl",
    "sewing needle", "twine ball", "shell horn", "tide table", "lantern",
    "flint striker", "glass cutter", "suction cup", "drain snake",
    "counterweight", "gear cog", "spring coil"];

  var TOOLS = BASE.map(function (name, i) {
    return {
      id: "tool-" + (i + 1), name: name,
      slot: i + 1, stackable: name.indexOf("key") === -1,
      foundInHouse: (i % 12) + 1,
      survivesRewind: name.indexOf("key") === -1,
      note: name.indexOf("key") !== -1
        ? "Keys return to their hooks on rewind - but locks they opened stay open."
        : "Tools stay in your pockets across the tide."
    };
  });

  var RECIPES = [
    { makes: "copied brass key", needs: ["wax blank", "brass key", "file"] },
    { makes: "weighted float", needs: ["cork float", "fishing hook", "twine ball"] },
    { makes: "beam splitter", needs: ["prism", "hand mirror", "lens cloth"] },
    { makes: "silent shim", needs: ["padlock shim", "oil can", "candle stub"] },
    { makes: "signal lantern", needs: ["lantern", "matchbox", "glass cutter"] },
    { makes: "counterweight rig", needs: ["counterweight", "rope coil", "gear cog"] }
  ];

  window.TIDELOCK_MODULES.push({
    id: "tools-inventory-crafting",
    title: "48 Tools: Inventory, Crafting and What the Tide Takes",
    data: { totalTools: 48, tools: TOOLS, recipes: RECIPES,
            inventorySlots: 8, overflow: "Overflow tools wait on the entry table, safe from water." }
  });
})();
