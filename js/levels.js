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
      timeLimit: 45,
      beeCount: 4,
      beeSpeed: 135,
      chaserRatio: 0.25,
      obstacleCount: 8,
      maxActiveFlowers: 2,
      flowerSpawnInterval: 1.5,
      grassColor: "#45832c",
      accentColor: "#579b3a",
      presetObstacles: [
        { x: 210, y: 170, width: 52, height: 44, type: "bush" },
        { x: 250, y: 375, width: 78, height: 32, type: "log" },
        { x: 380, y: 270, width: 54, height: 44, type: "rock" },
        { x: 470, y: 175, width: 50, height: 42, type: "bush" },
        { x: 540, y: 395, width: 54, height: 44, type: "bush" },
        { x: 610, y: 170, width: 76, height: 32, type: "log" },
        { x: 745, y: 300, width: 52, height: 44, type: "rock" },
        { x: 790, y: 420, width: 50, height: 42, type: "rock" }
      ],
      presetFlowers: [
        { x: 345, y: 185, isGolden: false },
        { x: 675, y: 425, isGolden: true }
      ],
      presetHazards: [
        { type: "butterfly", startX: 295, startY: 225, endX: 545, endY: 225, speed: 115, radius: 14 },
        { type: "insect", startX: 495, startY: 295, endX: 495, endY: 470, speed: 130, radius: 14 },
        { type: "branch", startX: 600, startY: 255, endX: 785, endY: 255, speed: 105, radius: 16 }
      ]
    },
    {
      level: 3,
      name: "Windy Wildflower Valley",
      targetFlowers: 3,
      timeLimit: 48,
      beeCount: 6,
      beeSpeed: 165,
      chaserRatio: 0.45,
      obstacleCount: 10,
      maxActiveFlowers: 3,
      flowerSpawnInterval: 1.4,
      grassColor: "#3c7527",
      accentColor: "#4e8d35",
      hasMountains: true,
      wind: { x: -58, y: 20, label: "Gusty Valley" },
      hivePosition: { x: 84, y: 175 },
      presetObstacles: [
        { x: 195, y: 160, width: 52, height: 48, type: "bush" },
        { x: 205, y: 300, width: 82, height: 32, type: "log" },
        { x: 335, y: 215, width: 56, height: 50, type: "bush" },
        { x: 375, y: 410, width: 54, height: 44, type: "rock" },
        { x: 495, y: 165, width: 76, height: 32, type: "log" },
        { x: 515, y: 305, width: 56, height: 48, type: "bush" },
        { x: 645, y: 215, width: 52, height: 44, type: "rock" },
        { x: 680, y: 390, width: 78, height: 32, type: "log" },
        { x: 780, y: 280, width: 56, height: 48, type: "bush" },
        { x: 760, y: 430, width: 52, height: 44, type: "bush" }
      ],
      presetFlowers: [
        { x: 290, y: 430, isGolden: false },
        { x: 595, y: 215, isGolden: true },
        { x: 815, y: 365, isGolden: true }
      ],
      presetHazards: [
        { type: "branch", startX: 265, startY: 205, endX: 465, endY: 205, speed: 135, radius: 16 },
        { type: "insect", startX: 460, startY: 320, endX: 460, endY: 485, speed: 145, radius: 14 },
        { type: "branch", startX: 595, startY: 295, endX: 765, endY: 295, speed: 130, radius: 16 }
      ]
    },
    {
      level: 4,
      name: "Thorny Forest Garden",
      targetFlowers: 4,
      timeLimit: 55,
      beeCount: 8,
      beeSpeed: 180,
      chaserRatio: 0.55,
      obstacleCount: 11,
      maxActiveFlowers: 4,
      flowerSpawnInterval: 1.25,
      grassColor: "#264d19",
      accentColor: "#346624",
      isForest: true,
      wind: { x: 55, y: -20, label: "Forest Gust" },
      hivePosition: { x: 76, y: 465 },
      presetObstacles: [
        { x: 180, y: 380, width: 54, height: 48, type: "bush" },
        { x: 190, y: 215, width: 80, height: 32, type: "log" },
        { x: 320, y: 295, width: 56, height: 48, type: "bush" },
        { x: 350, y: 155, width: 52, height: 44, type: "rock" },
        { x: 460, y: 410, width: 80, height: 32, type: "log" },
        { x: 485, y: 235, width: 56, height: 48, type: "bush" },
        { x: 615, y: 335, width: 54, height: 44, type: "rock" },
        { x: 635, y: 170, width: 56, height: 48, type: "bush" },
        { x: 745, y: 260, width: 80, height: 32, type: "log" },
        { x: 775, y: 415, width: 56, height: 48, type: "bush" },
        { x: 795, y: 155, width: 50, height: 42, type: "rock" }
      ],
      presetFlowers: [
        { x: 260, y: 165, isGolden: false },
        { x: 420, y: 345, isGolden: true },
        { x: 565, y: 180, isGolden: false },
        { x: 830, y: 355, isGolden: true }
      ],
      presetHazards: [
        { type: "vine", startX: 255, startY: 255, endX: 435, endY: 255, speed: 135, radius: 16 },
        { type: "insect", startX: 415, startY: 185, endX: 415, endY: 315, speed: 145, radius: 14 },
        { type: "leaf", startX: 550, startY: 130, endX: 550, endY: 510, speed: 95, radius: 12 },
        { type: "branch", startX: 685, startY: 375, endX: 835, endY: 375, speed: 130, radius: 16 },
        { type: "leaf", startX: 730, startY: 130, endX: 730, endY: 510, speed: 110, radius: 12 }
      ]
    },
    {
      level: 5,
      name: "Garden Honey Sanctuary",
      targetFlowers: 5,
      timeLimit: 65,
      beeCount: 10,
      beeSpeed: 200,
      chaserRatio: 0.6,
      obstacleCount: 10,
      maxActiveFlowers: 5,
      flowerSpawnInterval: 1.1,
      grassColor: "#2d5a1f",
      accentColor: "#3d722b",
      hasMountains: true,
      isSanctuary: true,
      wind: { x: -60, y: 22, label: "Sanctuary Gale" },
      hivePosition: { x: 86, y: 295 },
      presetObstacles: [
        { x: 200, y: 175, width: 52, height: 44, type: "bush" },
        { x: 210, y: 390, width: 78, height: 32, type: "log" },
        { x: 345, y: 270, width: 54, height: 44, type: "rock" },
        { x: 465, y: 170, width: 76, height: 32, type: "log" },
        { x: 485, y: 385, width: 56, height: 48, type: "bush" },
        { x: 615, y: 255, width: 54, height: 44, type: "rock" },
        { x: 645, y: 420, width: 52, height: 44, type: "bush" },
        { x: 750, y: 175, width: 54, height: 44, type: "rock" },
        { x: 760, y: 345, width: 78, height: 32, type: "log" }
      ],
      presetFlowers: [
        { x: 290, y: 195, isGolden: true },
        { x: 395, y: 445, isGolden: false },
        { x: 555, y: 205, isGolden: true },
        { x: 695, y: 325, isGolden: true },
        { x: 830, y: 440, isGolden: true }
      ],
      presetHazards: [
        { type: "vine", startX: 255, startY: 230, endX: 430, endY: 230, speed: 140, radius: 16 },
        { type: "insect", startX: 430, startY: 315, endX: 430, endY: 475, speed: 150, radius: 14 },
        { type: "leaf", startX: 540, startY: 130, endX: 540, endY: 510, speed: 115, radius: 12 },
        { type: "branch", startX: 605, startY: 365, endX: 775, endY: 365, speed: 135, radius: 16 },
        { type: "butterfly", startX: 685, startY: 185, endX: 835, endY: 185, speed: 145, radius: 14 }
      ]
    }
  ];

  ns.LEVELS = LEVELS;
})(window.BeeKeeper);
