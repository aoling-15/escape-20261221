/* TIDELOCK - dial combinations and rotor puzzles */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  function seededCode(seed, wheels) {
    var x = seed * 9301 + 49297, code = [];
    for (var i = 0; i < (wheels || 4); i++) {
      x = (x * 9301 + 49297) % 233280;
      code.push(Math.floor((x / 233280) * 10));
    }
    return code;
  }

  function checkDial(code, guess) {
    return guess.map(function (g, i) {
      return { wheel: i + 1, value: g, correct: g === code[i],
               remembered: g === code[i] };
    });
  }

  var ROTOR_SYMBOLS = ["anchor", "gull", "wave", "lantern", "shell", "knot",
    "star", "tide-moon", "bell", "key", "rope", "fish"];

  function rotorPuzzle(seed) {
    var rings = [0, 1, 2].map(function (r) {
      return {
        ring: r + 1,
        symbols: ROTOR_SYMBOLS.slice(),
        target: ROTOR_SYMBOLS[(seed + r * 4) % ROTOR_SYMBOLS.length],
        startOffset: (seed * (r + 3)) % ROTOR_SYMBOLS.length
      };
    });
    return { rings: rings,
             solution: rings.map(function (r) { return r.target; }),
             clue: "The harbour chart in plain sight shows the three symbols top to bottom." };
  }

  var SAMPLE_LOCKS = [];
  for (var i = 1; i <= 24; i++) {
    SAMPLE_LOCKS.push({
      id: "dial-" + i, house: ((i - 1) % 12) + 1,
      wheels: i > 18 ? 5 : 4, code: seededCode(i * 17, i > 18 ? 5 : 4),
      clueSources: ["clock hands", "tide chart marks", "calendar date", "painting frame angle"]
    });
  }

  window.TIDELOCK_MODULES.push({
    id: "dials-and-rotors",
    title: "Dial Combinations and Rotor Ring Puzzles",
    data: { seededCode: seededCode, checkDial: checkDial,
            rotorSymbols: ROTOR_SYMBOLS, rotorPuzzle: rotorPuzzle,
            sampleLocks: SAMPLE_LOCKS,
            feedback: "A correct wheel clicks and turns gold - and stays gold after every rewind." }
  });
})();
