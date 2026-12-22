/* TIDELOCK - escape animations: flooding, rewind, doors */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var ANIMATIONS = [
    { id: "flood-rise", durationMs: 150000, easing: "linear",
      description: "Waterline climbs the wall over the full 150-second cycle, 1px per second of tide." },
    { id: "rewind-flash", durationMs: 900, easing: "ease-out",
      description: "White water sweep, objects slide home, gold lock inputs stay lit through the flash." },
    { id: "lock-click", durationMs: 240, easing: "cubic-bezier(.2,1.6,.4,1)",
      description: "Dial wheel snaps, turns gold, tiny brass spark. Remembered forever." },
    { id: "door-open", durationMs: 1400, easing: "ease-in-out",
      description: "The locked door swings wide; harbour light and gull cries flood in instead of water." },
    { id: "key-drift", durationMs: 6000, easing: "ease-in-out",
      description: "A glass key floats in slow circles during Knee Tide - catchable, never lost." },
    { id: "medal-drop", durationMs: 800, easing: "cubic-bezier(.2,1.4,.4,1)",
      description: "Medal drops into the tray with a soft chime; Tideglass medals refract the room." }
  ];

  function waterHeightPercent(secondsLeft, total) {
    total = total || 150;
    var p = 1 - Math.max(0, Math.min(total, secondsLeft)) / total;
    return Math.round(p * 1000) / 10;
  }

  function keyframes(name) {
    var map = {
      "rewind-flash": "@keyframes tl-rewind{0%{opacity:0}35%{opacity:1}100%{opacity:0}}",
      "lock-click": "@keyframes tl-click{0%{transform:scale(1)}40%{transform:scale(1.18)}100%{transform:scale(1)}}",
      "door-open": "@keyframes tl-door{from{transform:rotateY(0)}to{transform:rotateY(-78deg)}}"
    };
    return map[name] || "";
  }

  window.TIDELOCK_MODULES.push({
    id: "escape-animations",
    title: "Flooding Rooms, Rewind Flashes and Doors Swinging Wide",
    data: { animations: ANIMATIONS, waterHeightPercent: waterHeightPercent,
            keyframes: keyframes,
            reducedMotion: "prefers-reduced-motion swaps the flash for a gentle fade; timing is unchanged." }
  });
})();
