/**
 * Scalable level definitions for 5 playable levels with progressively increasing difficulty.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const LEVELS = [
    {
      level: 1,
      name: "Sunny Flower Garden",
      targetFlowers: 2,
      timeLimit: 50,
      beeCount: 2,
      beeSpeed: 90,
      chaserRatio: 0.0,
      obstacleCount: 3,
      maxActiveFlowers: 2,
      flowerSpawnInterval: 2.0,
      grassColor: "#4f8f33",
      accentColor: "#63ab42",
      hasGardenPath: true,
      presetObstacles: [
        { x: 255, y: 185, width: 48, height: 42, type: "bush" },
        { x: 455, y: 390, width: 52, height: 40, type: "rock" },
        { x: 510, y: 195, width: 76, height: 32, type: "log" },
        { x: 710, y: 405, width: 50, height: 42, type: "bush" }
      ],
      presetFlowers: [
        { x: 360, y: 295, isGolden: false },
        { x: 650, y: 315, isGolden: true }
      ]
    },
    {
      level: 2,
      name: "Busy Meadow",
      targetFlowers: 2,
      timeLimit: 55,
      beeCount: 4,
      beeSpeed: 125,
      chaserRatio: 0.25,
      obstacleCount: 6,
      maxActiveFlowers: 2,
      flowerSpawnInterval: 1.5,
      grassColor: "#45832c",
      accentColor: "#579b3a",
      presetObstacles: [
        { x: 220, y: 175, width: 52, height: 44, type: "bush" },
        { x: 260, y: 365, width: 78, height: 32, type: "log" },
        { x: 420, y: 245, width: 54, height: 44, type: "rock" },
        { x: 540, y: 385, width: 54, height: 44, type: "bush" },
        { x: 610, y: 170, width: 76, height: 32, type: "log" },
        { x: 745, y: 300, width: 52, height: 44, type: "rock" }
      ],
      presetFlowers: [
        { x: 350, y: 185, isGolden: false },
        { x: 675, y: 420, isGolden: true }
      ],
      presetHazards: [
        { type: "butterfly", startX: 310, startY: 230, endX: 520, endY: 230, speed: 85, radius: 14 },
        { type: "insect", startX: 490, startY: 310, endX: 490, endY: 460, speed: 95, radius: 14 },
        { type: "branch", startX: 620, startY: 255, endX: 770, endY: 255, speed: 75, radius: 16 }
      ]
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
