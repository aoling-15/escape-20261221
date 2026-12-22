/* TIDELOCK - save progress with tide markers */
(function () {
  "use strict";
  window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];

  var KEY = "tidelock-save-v1";

  function blankSave() {
    return {
      version: 1, mode: "campaign",
      housesFinished: [], roomsFinished: [],
      lockMemory: "{}", readClues: [], medals: [],
      tools: [], cyclesTotal: 0, hintsUsed: 0,
      dailyBest: {}, updatedAt: null
    };
  }

  function save(state, storage) {
    var s = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!s) return false;
    var copy = Object.assign({}, state, { updatedAt: new Date().toISOString() });
    s.setItem(KEY, JSON.stringify(copy));
    return true;
  }

  function load(storage) {
    var s = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!s) return blankSave();
    try {
      var raw = s.getItem(KEY);
      return raw ? Object.assign(blankSave(), JSON.parse(raw)) : blankSave();
    } catch (e) { return blankSave(); }
  }

  function completion(state) {
    return {
      rooms: state.roomsFinished.length + " / 144",
      houses: state.housesFinished.length + " / 12",
      clues: state.readClues.length + " / 96",
      medals: state.medals.length + " / 288",
      percent: Math.round((state.roomsFinished.length / 144) * 100)
    };
  }

  window.TIDELOCK_MODULES.push({
    id: "save-tide-markers",
    title: "Tide Markers: Saving 144 Rooms of Progress",
    data: { storageKey: KEY, blankSave: blankSave, save: save, load: load,
            completion: completion,
            note: "Saves write on every lock click, so a rewind - or a closed tab - never costs progress." }
  });
})();
