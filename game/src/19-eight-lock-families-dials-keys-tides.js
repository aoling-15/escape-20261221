/* TIDELOCK - the 8 lock families */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var FAMILIES = [
    { id: "dial", name: "Brass Dial", input: "4 rotating wheels, 0-9",
      remembers: "Correct digits stay lit gold after a rewind.",
      counter: "Clues in plain sight give one digit each." },
    { id: "key", name: "Keyed Deadbolt", input: "One physical key from inventory",
      remembers: "A turned key stays turned; the key itself returns to its hook.",
      counter: "Find the key, or craft a copy with wax and brass." },
    { id: "rotor", name: "Rotor Rings", input: "3 concentric rings of symbols",
      remembers: "Aligned rings lock in with a click that survives the tide.",
      counter: "Align the harbour symbols shown on the room's chart." },
    { id: "pressure", name: "Pressure Plate", input: "Stand / place weight on plates in order",
      remembers: "Plates pressed in correct order stay depressed.",
      counter: "Floorboard creaks spell the order: long, short, long." },
    { id: "tide-valve", name: "Tide Valve", input: "Open sluices to raise or drain water",
      remembers: "Valve positions persist; water level resets.",
      counter: "Float the key up, or drain to reach the grate." },
    { id: "chime", name: "Chime Lock", input: "Strike 5 bells in melody order",
      remembers: "Correct notes echo faintly next cycle as a reminder.",
      counter: "The mantel clock chimes the first three notes." },
    { id: "mirror", name: "Mirror Beam", input: "Angle 2-4 mirrors to hit a lens",
      remembers: "Mirror angles persist across rewinds.",
      counter: "Dust motes show the beam path in lamplight." },
    { id: "ledger", name: "Ledger Lock", input: "Enter a name / date / cargo from documents",
      remembers: "Accepted entries are written in ink that water cannot wash.",
      counter: "Every answer is written somewhere in the same room." }
  ];

  window.TIDELOCK_MODULES.push({
    id: "eight-lock-families",
    title: "8 Lock Families: Dials, Keys, Rotors, Valves and More",
    data: {
      totalFamilies: 8,
      families: FAMILIES,
      coreRule: "Locks remember. The room rewinds every 150 seconds, but every correct lock input is kept forever.",
      difficultyCurve: FAMILIES.map(function (f, i) {
        return { family: f.id, firstAppearsInHouse: i + 1, masteryHouse: Math.min(12, i + 5) };
      })
    }
  });
})();
