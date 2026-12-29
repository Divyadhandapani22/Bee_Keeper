/**
 * Scalable level definitions for 5 playable levels with progressively increasing difficulty.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const LEVELS = [
    {
      level: 1,
      name: "Sunny Flower Garden",
      targetFlowers: 5,
      timeLimit: 50,
      beeCount: 2,
      beeSpeed: 90,
      chaserRatio: 0.0,
      obstacleCount: 3,
      maxActiveFlowers: 5,
      flowerSpawnInterval: 2.0,
      grassColor: "#4f8f33",
      accentColor: "#63ab42",
      hasGardenPath: true,
      presetObstacles: [
        { x: 280, y: 195, width: 46, height: 42, type: "bush" },
        { x: 470, y: 390, width: 50, height: 42, type: "rock" },
        { x: 640, y: 205, width: 48, height: 42, type: "bush" }
      ],
      presetFlowers: [
        { x: 340, y: 295, isGolden: false },
        { x: 490, y: 235, isGolden: false },
        { x: 560, y: 345, isGolden: false },
        { x: 700, y: 275, isGolden: true },
        { x: 770, y: 400, isGolden: false }
      ]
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
