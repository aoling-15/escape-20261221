/* TIDELOCK - the 150-second tide rewind engine */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var PHASES = [
    { at: 150, name: "Slack Water", cue: "Room is dry. Gulls outside. Begin." },
    { at: 120, name: "First Seep", cue: "Water threads under the door. Nothing lost yet." },
    { at: 90,  name: "Ankle Tide", cue: "Floor clues shimmer; paper clues float to eye level." },
    { at: 60,  name: "Knee Tide", cue: "Loose tools drift toward the drain - grab what matters." },
    { at: 30,  name: "Waist Tide", cue: "The chime lock tolls once. Finish the input you are on." },
    { at: 10,  name: "The Pull", cue: "Everything loose slides seaward. Locks hold their breath." },
    { at: 0,   name: "Rewind", cue: "White water, then stillness. The room is as it was - except the locks remember." }
  ];

  function createTide(opts) {
    opts = opts || {};
    var total = opts.seconds || 150;
    var left = total, cycles = 0, running = false, timer = null;
    var listeners = { phase: [], rewind: [], tick: [] };
    function emit(kind, payload) {
      listeners[kind].forEach(function (fn) { fn(payload); });
    }
    function phaseFor(s) {
      var current = PHASES[PHASES.length - 1];
      PHASES.forEach(function (p) { if (s <= p.at) current = p; });
      return current;
    }
    return {
      start: function () {
        if (running) return; running = true;
        timer = setInterval(function () {
          left -= 1; emit("tick", { left: left, total: total, cycles: cycles });
          var p = phaseFor(left);
          if (p.at === left) emit("phase", p);
          if (left <= 0) {
            cycles += 1; left = total;
            emit("rewind", { cycles: cycles, locksRemember: true });
          }
        }, 1000);
      },
      stop: function () { running = false; clearInterval(timer); },
      addTime: function (s) { left = Math.min(total, left + s); },
      on: function (kind, fn) { listeners[kind].push(fn); },
      state: function () { return { left: left, total: total, cycles: cycles, phase: phaseFor(left) }; }
    };
  }

  window.TIDELOCK_MODULES.push({
    id: "tide-rewind-engine",
    title: "The Tide Rewinds Every 150 Seconds",
    data: {
      cycleSeconds: 150, phases: PHASES, createTide: createTide,
      resets: ["water level", "loose object positions", "key locations", "player position"],
      neverResets: ["correct lock inputs", "read clues", "opened doors", "medals", "crafted knowledge"]
    }
  });
})();
