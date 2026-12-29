/**
 * Flowers module: spawns normal and golden bonus flowers for nectar collection.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const { Collision } = ns;

  class Flower {
    constructor(x, y, isGolden) {
      this.x = x;
      this.y = y;
      this.radius = isGolden ? 14 : 12;
      this.isGolden = isGolden;
      this.points = isGolden ? 25 : 10;
      this.bobPhase = Math.random() * Math.PI * 2;
    }

    update(dt) {
      this.bobPhase += dt * 3.5;
    }

    draw(ctx) {
      const scale = 1 + Math.sin(this.bobPhase) * 0.07;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(scale, scale);

      const petalColor = this.isGolden ? "#fde047" : "#f472b6";
      const centerColor = this.isGolden ? "#d97706" : "#facc15";

      // Petals
      ctx.fillStyle = petalColor;
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * 8, Math.sin(angle) * 8, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Center
      ctx.fillStyle = centerColor;
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();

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
      // Spawn initial batch
      const initialCount = Math.min(3, levelConfig.maxActiveFlowers);
      for (let i = 0; i < initialCount; i++) {
        this.spawnOne(bounds, obstacles, player);
      }
    }

    spawnOne(bounds, obstacles, player) {
      for (let attempt = 0; attempt < 30; attempt++) {
        const x = 36 + Math.random() * (bounds.width - 72);
        const y = 36 + Math.random() * (bounds.height - 72);
        const candidate = { x, y, radius: 18 };

        if (Collision.distance(x, y, player.x, player.y) < 70) continue;
        if (obstacles.some((obs) => Collision.circleRect(candidate, obs))) continue;

        const isGolden = Math.random() < 0.22;
        this.flowers.push(new Flower(x, y, isGolden));
        return;
      }
    }

    update(dt, levelConfig, bounds, obstacles, player) {
      for (const flower of this.flowers) {
        flower.update(dt);
      }

      this.spawnTimer += dt;
      if (
        this.flowers.length < levelConfig.maxActiveFlowers &&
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

  ns.Flower = Flower;
  ns.FlowerManager = FlowerManager;
})(window.BeeKeeper);
