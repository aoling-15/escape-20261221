// TIDELOCK — self-check: count everything the registry actually holds.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  function countRegistry(registry) {
    const pushes = (registry && registry.pushes) || [];
    const byKind = {};
    let declared = 0;
    for (const p of pushes) {
      byKind[p.kind] = (byKind[p.kind] || 0) + 1;
      if (typeof p.count === "number") declared += p.count;
    }
    const files = pushes.map((p) => p.file).filter((n) => typeof n === "number");
    return {
      pushes: pushes.length,
      declaredItems: declared,
      byKind,
      fileRange: files.length ? [Math.min(...files), Math.max(...files)] : null,
      duplicateFiles: files.filter((n, i) => files.indexOf(n) !== i),
    };
  }
  R.pushes.push({ file: 73, kind: "self-check", countRegistry, count: 1 });
  if (typeof module !== "undefined" && module.exports) module.exports = { countRegistry };
})();
