/* TIDELOCK - visual themes: one palette per house */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var PALETTES = [
    { house: "Harbourmaster", wall: "#2e3a42", trim: "#c9a227", water: "#1d4e5f", accent: "#e8dcc0" },
    { house: "Saltwife", wall: "#e6ded0", trim: "#7a8b6f", water: "#3d7a8c", accent: "#b4552d" },
    { house: "Cartographer", wall: "#efe6cf", trim: "#5b4636", water: "#2f6690", accent: "#a31621" },
    { house: "Bellfounder", wall: "#3a3128", trim: "#b08d57", water: "#274156", accent: "#f2c14e" },
    { house: "Netmender", wall: "#d9c7a7", trim: "#4f772d", water: "#38686a", accent: "#bc4749" },
    { house: "Lighthouse", wall: "#f4f1de", trim: "#c1121f", water: "#003049", accent: "#fcbf49" },
    { house: "Customs", wall: "#22333b", trim: "#eae0d5", water: "#1b4965", accent: "#c9a227" },
    { house: "Chandler", wall: "#4a3728", trim: "#e0b458", water: "#2c5f5d", accent: "#f7ede2" },
    { house: "Smuggler", wall: "#1f2421", trim: "#6b705c", water: "#144552", accent: "#dda15e" },
    { house: "Tidepriest", wall: "#e9e4d8", trim: "#7f5539", water: "#40916c", accent: "#9d4edd" },
    { house: "Glassblower", wall: "#2b2d42", trim: "#ef8354", water: "#2a9d8f", accent: "#edf2f4" },
    { house: "Admiral", wall: "#14213d", trim: "#fca311", water: "#0b3954", accent: "#e5e5e5" }
  ];

  function cssVars(p) {
    return {
      "--tl-wall": p.wall, "--tl-trim": p.trim,
      "--tl-water": p.water, "--tl-accent": p.accent,
      "--tl-gold": "#ffd75e"
    };
  }

  window.TIDELOCK_MODULES.push({
    id: "house-palettes",
    title: "12 House Palettes: Brass, Salt, Bronze and Tideglass",
    data: { palettes: PALETTES, cssVars: cssVars,
            goldRule: "Gold always means remembered: a correct input the tide cannot take.",
            waterRule: "Water is always the deepest colour in the room, so the timer reads at a glance." }
  });
})();
