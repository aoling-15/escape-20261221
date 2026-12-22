// 12 wings, each with 12 rooms = 144 rooms.
(function () {
  var R = (globalThis.TIDELOCK_REGISTRY = globalThis.TIDELOCK_REGISTRY || {});
  R.wings = R.wings || [];
  var names = ["Gull", "Anchor", "Lantern", "Cistern", "Bell", "Chart", "Vault", "Chapel", "Engine", "Prison", "Observatory", "Throne"];
  names.forEach(function (name, i) {
    R.wings.push({ id: i + 1, name: name + " Wing", rooms: 12, firstRoom: i * 12 + 1, lastRoom: i * 12 + 12, floodsFirst: i % 4 === 0 });
  });
})();
