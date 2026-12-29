/**
 * Obstacles module: rocks and thorny bushes placed safely away from player spawn.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const { Collision } = ns;

  class Obstacle {
    constructor(x, y, width, height, type) {
      this.x = x;
      this.y = y;
      this.width = width;
      this.height = height;
      this.type = type; // "rock" | "bush" | "log"
    }

    draw(ctx) {
      ctx.save();
      if (this.type === "rock") {
        ctx.fillStyle = "#64748b";
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(this.x, this.y, this.width, this.height, 10);
        ctx.fill();
        ctx.stroke();

        // Highlight
        ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
        ctx.beginPath();
        ctx.roundRect(this.x + 5, this.y + 4, this.width * 0.45, this.height * 0.28, 6);
        ctx.fill();
      } else if (this.type === "log") {
        // Wooden log
        ctx.fillStyle = "#78350f";
        ctx.strokeStyle = "#451a03";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(this.x, this.y, this.width, this.height, 8);
        ctx.fill();
        ctx.stroke();

        // Wood grain lines
        ctx.strokeStyle = "rgba(251, 191, 36, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(this.x + 8, this.y + this.height * 0.35);
        ctx.lineTo(this.x + this.width - 12, this.y + this.height * 0.35);
        ctx.moveTo(this.x + 12, this.y + this.height * 0.68);
        ctx.lineTo(this.x + this.width - 10, this.y + this.height * 0.68);
        ctx.stroke();

        // Log end ring
        ctx.fillStyle = "#d97706";
        ctx.beginPath();
        ctx.ellipse(
          this.x + this.width - 6,
          this.y + this.height / 2,
          5,
          this.height * 0.38,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
      } else {
        // Thick bush
        ctx.fillStyle = "#166534";
        ctx.strokeStyle = "#14532d";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(this.x, this.y, this.width, this.height, 14);
        ctx.fill();
        ctx.stroke();

        // Foliage highlight
        ctx.fillStyle = "#22c55e";
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.arc(this.x + this.width * 0.35, this.y + this.height * 0.35, 8, 0, Math.PI * 2);
        ctx.arc(this.x + this.width * 0.65, this.y + this.height * 0.4, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Berries / thorns
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(this.x + this.width * 0.3, this.y + this.height * 0.35, 3, 0, Math.PI * 2);
        ctx.arc(this.x + this.width * 0.7, this.y + this.height * 0.65, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  class ObstacleManager {
    constructor() {
      this.obstacles = [];
    }

    spawnForLevel(levelConfig, bounds, player) {
      this.obstacles = [];
      if (Array.isArray(levelConfig.presetObstacles)) {
        for (const p of levelConfig.presetObstacles) {
          this.obstacles.push(new Obstacle(p.x, p.y, p.width, p.height, p.type));
        }
        return;
      }
      for (let i = 0; i < levelConfig.obstacleCount; i++) {
        const width = 44 + Math.floor(Math.random() * 28);
        const height = 40 + Math.floor(Math.random() * 24);
        const type = i % 2 === 0 ? "bush" : "rock";

        for (let attempt = 0; attempt < 30; attempt++) {
          const x = 40 + Math.random() * (bounds.width - width - 80);
          const y = 40 + Math.random() * (bounds.height - height - 80);
          const candidate = new Obstacle(x, y, width, height, type);

          // Keep clear of player spawn
          if (Collision.distance(x + width / 2, y + height / 2, player.x, player.y) < 110) {
            continue;
          }

          // Avoid overlapping existing obstacles
          const overlaps = this.obstacles.some(
            (o) =>
              x < o.x + o.width + 12 &&
              x + width + 12 > o.x &&
              y < o.y + o.height + 12 &&
              y + height + 12 > o.y
          );
          if (!overlaps) {
            this.obstacles.push(candidate);
            break;
          }
        }
      }
    }

    draw(ctx) {
      for (const obs of this.obstacles) {
        obs.draw(ctx);
      }
    }
  }

  ns.Obstacle = Obstacle;
  ns.ObstacleManager = ObstacleManager;
})(window.BeeKeeper);
