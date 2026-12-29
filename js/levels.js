/**
 * Scalable level definitions for 5 playable levels with progressively increasing difficulty.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const LEVELS = [
    {
      level: 1,
      name: "Sunny Meadow",
      targetFlowers: 6,
      timeLimit: 45,
      beeCount: 3,
      beeSpeed: 105,
      chaserRatio: 0.0,
      obstacleCount: 4,
      maxActiveFlowers: 4,
      flowerSpawnInterval: 1.8,
      grassColor: "#4f8f33",
      accentColor: "#63ab42"
    },
    {
      level: 2,
      name: "Clover Patch",
      targetFlowers: 9,
      timeLimit: 50,
      beeCount: 5,
      beeSpeed: 130,
      chaserRatio: 0.25,
      obstacleCount: 6,
      maxActiveFlowers: 5,
      flowerSpawnInterval: 1.6,
      grassColor: "#45832c",
      accentColor: "#579b3a"
    },
    {
      level: 3,
      name: "Bramble Ridge",
      targetFlowers: 12,
      timeLimit: 55,
      beeCount: 7,
      beeSpeed: 155,
      chaserRatio: 0.4,
      obstacleCount: 8,
      maxActiveFlowers: 5,
      flowerSpawnInterval: 1.4,
      grassColor: "#3c7527",
      accentColor: "#4e8d35"
    },
    {
      level: 4,
      name: "Golden Orchard",
      targetFlowers: 15,
      timeLimit: 60,
      beeCount: 9,
      beeSpeed: 180,
      chaserRatio: 0.55,
      obstacleCount: 10,
      maxActiveFlowers: 6,
      flowerSpawnInterval: 1.25,
      grassColor: "#366824",
      accentColor: "#478031"
    },
    {
      level: 5,
      name: "Queen's Hive",
      targetFlowers: 18,
      timeLimit: 65,
      beeCount: 12,
      beeSpeed: 205,
      chaserRatio: 0.65,
      obstacleCount: 12,
      maxActiveFlowers: 6,
      flowerSpawnInterval: 1.1,
      grassColor: "#2d5a1f",
      accentColor: "#3d722b"
    }
  ];

  ns.LEVELS = LEVELS;
})(window.BeeKeeper);
