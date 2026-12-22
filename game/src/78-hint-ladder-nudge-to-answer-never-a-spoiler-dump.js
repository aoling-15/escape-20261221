// TIDELOCK — hint ladder: nudge first, answer last, never a spoiler dump.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const items = [
    { id: "hint-wheel", lock: "brass-tidewheel", ladder: ["Salt leaves rings where water rested.", "Count the rings, not the spokes.", "Turn until the painted link reaches the top."] },
    { id: "hint-keypad", lock: "rusted-keypad", ladder: ["Some digits shine more than others.", "Shine means fingers, fingers mean code.", "Use the worn digits with the stopped clock's minute."] },
    { id: "hint-bells", lock: "sluice-bells", ladder: ["Mara had a signal for fog.", "Pitch drops as water climbs.", "Lowest bell first while the room floods."] },
    { id: "hint-lantern", lock: "fog-lantern", ladder: ["Coloured glass changes what ink shows.", "Warning comes before safe water.", "Amber, then teal, then clear."] },
  ];
  R.pushes.push({ file: 78, kind: "hints", items, count: items.length });
})();
