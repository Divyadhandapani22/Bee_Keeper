/**
 * Flowers module: colorful nectar destinations with visible states
 * ("available", "collected", "empty") and clear visual indicators.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const { Collision } = ns;

  const FLOWER_STATES = {
    AVAILABLE: "available",
    COLLECTED: "collected",
    EMPTY: "empty"
  };

  const PALETTES = [
    { petal: "#f472b6", center: "#facc15" }, // Pink
    { petal: "#a78bfa", center: "#fde047" }, // Lavender
    { petal: "#fb7185", center: "#fef08a" }, // Coral
    { petal: "#38bdf8", center: "#facc15" }  // Sky blue
  ];

  class Flower {
    constructor(x, y, isGolden, initialState = FLOWER_STATES.AVAILABLE) {
      this.x = x;
      this.y = y;
      this.radius = isGolden ? 16 : 14;
      this.isGolden = isGolden;
      this.points = isGolden ? 25 : 10;
      this.state = initialState;
      this.bobPhase = Math.random() * Math.PI * 2;
      this.palette = isGolden
        ? { petal: "#fde047", center: "#d97706" }
        : PALETTES[Math.floor(Math.random() * PALETTES.length)];
    }

    update(dt) {
      if (this.state === FLOWER_STATES.AVAILABLE) {
        this.bobPhase += dt * 3.5;
      }
    }

    draw(ctx) {
      const scale =
        this.state === FLOWER_STATES.AVAILABLE ? 1 + Math.sin(this.bobPhase) * 0.08 : 0.92;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(scale, scale);

      // Ground shadow for foreground separation
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
      ctx.beginPath();
      ctx.ellipse(0, 12, 12, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Available nectar glow ring
      if (this.state === FLOWER_STATES.AVAILABLE) {
        ctx.strokeStyle = this.isGolden
          ? "rgba(253, 224, 71, 0.85)"
          : "rgba(255, 255, 255, 0.65)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius + 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Petals
      ctx.globalAlpha = this.state === FLOWER_STATES.AVAILABLE ? 1.0 : 0.55;
      ctx.fillStyle =
        this.state === FLOWER_STATES.EMPTY ? "#94a3b8" : this.palette.petal;
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1.4;

      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * 9, Math.sin(angle) * 9, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Center
      ctx.fillStyle =
        this.state === FLOWER_STATES.EMPTY ? "#64748b" : this.palette.center;
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.globalAlpha = 1.0;

      // State indicator badge
      if (this.state === FLOWER_STATES.COLLECTED) {
        // Green checkmark badge
        ctx.fillStyle = "#22c55e";
        ctx.beginPath();
        ctx.arc(10, -10, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(6.5, -10);
        ctx.lineTo(9, -7.5);
        ctx.lineTo(13.5, -12.5);
        ctx.stroke();
      } else if (this.state === FLOWER_STATES.EMPTY) {
        // Empty dash indicator
        ctx.fillStyle = "#475569";
        ctx.beginPath();
        ctx.arc(10, -10, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(7, -10);
        ctx.lineTo(13, -10);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  class FlowerManager {
    constructor() {
      this.flowers = [];
      this.spawnTimer = 0;
    }

    reset(levelConfig, bounds, obstacles, player) {
      this.flowers = [];
      this.spawnTimer = 0;
      if (Array.isArray(levelConfig.presetFlowers)) {
        for (const p of levelConfig.presetFlowers) {
          this.flowers.push(new Flower(p.x, p.y, p.isGolden, FLOWER_STATES.AVAILABLE));
        }
        return;
      }
      const initialCount = Math.min(4, levelConfig.maxActiveFlowers);
      for (let i = 0; i < initialCount; i++) {
        this.spawnOne(bounds, obstacles, player);
      }
    }

    spawnOne(bounds, obstacles, player) {
      for (let attempt = 0; attempt < 30; attempt++) {
        const x = 40 + Math.random() * (bounds.width - 80);
        const y = Math.round(bounds.height * 0.28) + Math.random() * (bounds.height * 0.65);
        const candidate = { x, y, radius: 20 };

        if (Collision.distance(x, y, player.x, player.y) < 80) continue;
        if (obstacles.some((obs) => Collision.circleRect(candidate, obs))) continue;

        const isGolden = Math.random() < 0.22;
        const isEmpty = Math.random() < 0.15;
        const state = isEmpty ? FLOWER_STATES.EMPTY : FLOWER_STATES.AVAILABLE;
        this.flowers.push(new Flower(x, y, isGolden, state));
        return;
      }
    }

    update(dt, levelConfig, bounds, obstacles, player) {
      for (const flower of this.flowers) {
        flower.update(dt);
      }

      const availableCount = this.flowers.filter(
        (f) => f.state === FLOWER_STATES.AVAILABLE
      ).length;

      this.spawnTimer += dt;
      if (
        availableCount < levelConfig.maxActiveFlowers &&
        this.spawnTimer >= levelConfig.flowerSpawnInterval
      ) {
        this.spawnTimer = 0;
        this.spawnOne(bounds, obstacles, player);
      }
    }

    draw(ctx) {
      for (const flower of this.flowers) {
        flower.draw(ctx);
      }
    }
  }

  ns.FLOWER_STATES = FLOWER_STATES;
  ns.Flower = Flower;
  ns.FlowerManager = FlowerManager;
})(window.BeeKeeper);
