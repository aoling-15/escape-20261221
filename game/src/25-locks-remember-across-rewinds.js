/* TIDELOCK - locks remember: persistent lock memory */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  function createLockMemory() {
    var store = {}; // lockId -> {correct: [], solved: bool, attempts: n}
    return {
      record: function (lockId, slot, value, isCorrect) {
        var e = store[lockId] || (store[lockId] = { correct: {}, solved: false, attempts: 0 });
        e.attempts += 1;
        if (isCorrect) e.correct[slot] = value;
        return e;
      },
      markSolved: function (lockId) {
        var e = store[lockId] || (store[lockId] = { correct: {}, solved: false, attempts: 0 });
        e.solved = true; return e;
      },
      remembered: function (lockId) {
        var e = store[lockId];
        return e ? { correct: Object.assign({}, e.correct), solved: e.solved, attempts: e.attempts }
                 : { correct: {}, solved: false, attempts: 0 };
      },
      onRewind: function () {
        /* The whole point of TIDELOCK: this function deliberately does nothing
           to correct inputs. Water takes the room; it never takes progress. */
        return { kept: Object.keys(store).length, forgotten: 0 };
      },
      progress: function () {
        var ids = Object.keys(store);
        var solved = ids.filter(function (id) { return store[id].solved; }).length;
        return { touched: ids.length, solved: solved };
      },
      serialize: function () { return JSON.stringify(store); },
      restore: function (json) { store = JSON.parse(json || "{}"); }
    };
  }

  var EXAMPLES = [
    "Dial wheel 2 was 7 and correct: after the rewind it glows gold at 7.",
    "Two of five chime notes were right: they echo softly when the room resets.",
    "A mirror angled true stays angled true, even underwater.",
    "A ledger entry accepted in ink cannot be washed out."
  ];

  window.TIDELOCK_MODULES.push({
    id: "locks-remember",
    title: "Locks Remember: Progress the Tide Cannot Take",
    data: { createLockMemory: createLockMemory, examples: EXAMPLES,
            hardcoreException: "Hardcore Undertow mode disables lock memory - that is its whole threat." }
  });
})();
