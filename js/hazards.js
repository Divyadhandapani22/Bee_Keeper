/**
 * Moving environmental hazards module: flying butterflies, moving insects,
 * and small moving branches traveling smoothly along predefined patrol paths.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  class MovingHazard {
    constructor(config) {
      this.type = config.type; // "butterfly" | "insect" | "branch"
      this.startX = config.startX;
      this.startY = config.startY;
      this.endX = config.endX;
      this.endY = config.endY;
      this.speed = config.speed || 80;
      this.radius = config.radius || 15;
      this.x = this.startX;
      this.y = this.startY;
      this.progress = Math.random(); // 0..1 along path
      this.direction = 1;
      this.animPhase = Math.random() * Math.PI * 2;
    }

    update(dt) {
      this.animPhase += dt * 10;
      const dist = Math.hypot(this.endX - this.startX, this.endY - this.startY) || 1;
      const step = (this.speed * dt) / dist;

      this.progress += step * this.direction;
      if (this.progress >= 1) {
        this.progress = 1;
        this.direction = -1;
      } else if (this.progress <= 0) {
        this.progress = 0;
        this.direction = 1;
      }

      this.x = this.startX + (this.endX - this.startX) * this.progress;
      this.y = this.startY + (this.endY - this.startY) * this.progress;
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);

      if (this.type === "butterfly") {
        const wing = Math.sin(this.animPhase * 1.4) * 4;
        // Wings
        ctx.fillStyle = "#f472b6";
        ctx.strokeStyle = "#831843";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(-6, -4 + wing * 0.4, 8, 6, -0.4, 0, Math.PI * 2);
        ctx.ellipse(6, -4 + wing * 0.4, 8, 6, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Body
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.ellipse(0, 0, 3, 9, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.type === "insect") {
        // Moving beetle/insect
        const angle = Math.atan2(this.endY - this.startY, this.endX - this.startX) + (this.direction < 0 ? Math.PI : 0);
        ctx.rotate(angle);
        ctx.fillStyle = "#ef4444";
        ctx.strokeStyle = "#7f1d1d";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Spots
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.arc(-3, -3, 2, 0, Math.PI * 2);
        ctx.arc(3, 3, 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Small moving branch
        ctx.rotate(Math.sin(this.animPhase * 0.3) * 0.12);
        ctx.fillStyle = "#78350f";
        ctx.strokeStyle = "#451a03";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-18, -6, 36, 12, 5);
        ctx.fill();
        ctx.stroke();

        // Small leaf
        ctx.fillStyle = "#22c55e";
        ctx.beginPath();
        ctx.ellipse(10, -8, 6, 3.5, -0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  class HazardManager {
    constructor() {
      this.hazards = [];
    }

    spawnForLevel(levelConfig) {
      this.hazards = [];
      if (Array.isArray(levelConfig.presetHazards)) {
        for (const h of levelConfig.presetHazards) {
          this.hazards.push(new MovingHazard(h));
        }
      }
    }

    update(dt) {
      for (const h of this.hazards) {
        h.update(dt);
      }
    }

    draw(ctx) {
      for (const h of this.hazards) {
        h.draw(ctx);
      }
    }
  }

  ns.MovingHazard = MovingHazard;
  ns.HazardManager = HazardManager;
})(window.BeeKeeper);
