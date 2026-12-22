// 4 endings, chosen by what you carry out.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.endings = R.endings || [];
  var endings = [
    ["Dry Escape", "Leave with the tide chart"], ["Floodgate Keeper", "Stay and hold the gate"],
    ["Sunken Crown", "Take the crown below depth 8"], ["Second Tide", "Rewind once more, on purpose"]
  ];
  endings.forEach(function (e, i) { R.endings.push({ id: i + 1, name: e[0], condition: e[1], requiresLocksRemembered: 96 }); });
})();
