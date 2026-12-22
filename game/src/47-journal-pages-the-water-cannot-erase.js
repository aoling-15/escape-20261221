// Journal entries unlock as locks remember you.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.journal = R.journal || [];
  for (var i = 0; i < 48; i++) {
    R.journal.push({ page: i + 1, unlockAfterLocks: i * 2, title: "Entry " + (i + 1) + ": what the tide left", permanent: true });
  }
})();
