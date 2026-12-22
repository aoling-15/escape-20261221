(() => {
  "use strict";
  const registry = (globalThis.TIDELOCK_REGISTRY ||= []);
  const beats = [
    ["room-enter", "room-stage", "Frame the whole room first; locks, clue, and satchel in one view."],
    ["clue-read", "clue-card", "Bring the opened clue into view without losing the lock it feeds."],
    ["item-taken", "satchel", "Glide to the satchel so the new tool visibly lands in inventory."],
    ["lock-focused", "lock-panel", "Centre the dials and the lock's memory of rejected tries."],
    ["code-rejected", "lock-memory", "Show the rejected code struck through in the lock's memory strip."],
    ["tide-rewound", "tide-gauge", "Follow the gauge falling, then settle back on the room."],
    ["hint-opened", "hint-card", "Scroll only far enough that hint and target share the screen."],
    ["door-opened", "exit-door", "Move to the open door; the next click is leaving."],
    ["room-complete", "room-summary", "Rest on the summary and the single continue button."],
    ["campaign-map", "next-room-pin", "Centre the next unlocked room pin, not the map's top."]
  ].map(([event, target, intent], i) => ({
    id: `scroll-${event}`,
    event, target, intent,
    order: i + 1,
    behavior: "smooth",
    block: "center",
    neverJumpToTop: true,
    respectReducedMotion: true,
    cancelOnUserScroll: true,
    settleMs: 450
  }));
  registry.push({
    id: "scroll-follow-10-beats",
    kind: "scroll",
    title: "Scroll follows the next click — never snaps back to the top",
    count: beats.length,
    beats,
    policy: {
      principle: "After any action, bring the thing the player will click next into view.",
      doNotForceOneScreen: true,
      stickyHud: ["tide-gauge", "satchel-count", "hint-button"],
      userScrollWins: true,
      reducedMotion: "instant jump to the same target, no animation"
    }
  });
})();
