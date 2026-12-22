// TIDELOCK — screenshot staging: puzzle close-ups that sell depth without spoilers.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const shots = [
    { id: "shot-wheel-closeup", subject: "brass tidewheel mid-turn", show: ["salt rings", "painted chain links"], spoiler: "none" },
    { id: "shot-keypad-closeup", subject: "rusted keypad under lantern light", show: ["shiny worn digits", "fog lantern glow"], spoiler: "digits visible, order hidden" },
    { id: "shot-bells-closeup", subject: "three sluice bells over rising water", show: ["waterline", "bell sizes"], spoiler: "none" },
    { id: "shot-inventory-closeup", subject: "inventory bar with found items", show: ["brass key", "amber glass", "pearl counterweight"], spoiler: "items only, no solutions" },
    { id: "shot-escape-moment", subject: "gate opening onto dawn harbour", show: ["open gate", "receding water"], spoiler: "ending mood, no code" },
  ];
  R.pushes.push({ file: 72, kind: "screenshot-staging", shots, count: shots.length });
})();
