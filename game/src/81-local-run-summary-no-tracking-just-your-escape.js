// TIDELOCK — local run summary: no tracking, just your escape, kept on-device.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  function summariseRun(run) {
    const r = run || {};
    return {
      escaped: Boolean(r.escaped),
      locksOpened: r.locksOpened | 0,
      locksTotal: 3,
      hintsUsed: r.hintsUsed | 0,
      waterNotchesAtEnd: r.waterNotches | 0,
      difficulty: r.difficulty || "diff-ebb",
      stored: "local only, never sent anywhere",
    };
  }
  R.pushes.push({ file: 81, kind: "run-summary", summariseRun, count: 1 });
  if (typeof module !== "undefined" && module.exports) module.exports = { summariseRun };
})();
