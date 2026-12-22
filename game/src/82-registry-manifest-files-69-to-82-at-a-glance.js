// TIDELOCK — registry manifest: files 69–82 at a glance, counts computed live.
(function () {
  "use strict";
  const R = (globalThis.TIDELOCK_REGISTRY ||= { pushes: [] });
  const manifest = [
    { file: 69, kind: "codex" }, { file: 70, kind: "codex-lore" },
    { file: 71, kind: "screenshot-staging" }, { file: 72, kind: "screenshot-staging" },
    { file: 73, kind: "self-check" }, { file: 74, kind: "self-check" },
    { file: 75, kind: "accessibility" }, { file: 76, kind: "audio-cues" },
    { file: 77, kind: "difficulty" }, { file: 78, kind: "hints" },
    { file: 79, kind: "achievements" }, { file: 80, kind: "ui-strings" },
    { file: 81, kind: "run-summary" }, { file: 82, kind: "manifest" },
  ];
  function verifyManifest(registry) {
    const present = new Set(((registry && registry.pushes) || []).map((p) => p.file));
    const missing = manifest.map((m) => m.file).filter((n) => !present.has(n) && n !== 82);
    return { expected: manifest.length, present: manifest.length - missing.length, missing, complete: missing.length === 0 };
  }
  R.pushes.push({ file: 82, kind: "manifest", manifest, verifyManifest, count: manifest.length });
  if (typeof module !== "undefined" && module.exports) module.exports = { manifest, verifyManifest };
})();
