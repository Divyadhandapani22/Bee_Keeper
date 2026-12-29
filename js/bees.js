/**
 * Bees module: patrol and chaser bees with wing animations and level-scaled speed.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const { Collision } = ns;

  class Bee {
    constructor(x, y, speed, isChaser) {
      this.x = x;
      this.y = y;
      this.radius = 12;
      this.speed = speed;
      this.isChaser = isChaser;
      this.wingPhase = Math.random() * Math.PI * 2;

      const angle = Math.random() * Math.PI * 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
    }

    update(dt, player, bounds) {
      this.wingPhase += dt * 28;

      if (this.isChaser) {
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const dist = Math.hypot(dx, dy) || 1;
        // Smoothly steer toward the player
        const targetVx = (dx / dist) * this.speed * 0.92;
        const targetVy = (dy / dist) * this.speed * 0.92;
        this.vx += (targetVx - this.vx) * Math.min(1, dt * 2.5);
        this.vy += (targetVy - this.vy) * Math.min(1, dt * 2.5);
      }

      this.x += this.vx * dt;
      this.y += this.vy * dt;

      // Bounce off meadow boundaries
      if (this.x - this.radius < 0) {
        this.x = this.radius;
        this.vx = Math.abs(this.vx);
      } else if (this.x + this.radius > bounds.width) {
        this.x = bounds.width - this.radius;
        this.vx = -Math.abs(this.vx);
      }

      if (this.y - this.radius < 0) {
        this.y = this.radius;
        this.vy = Math.abs(this.vy);
      } else if (this.y + this.radius > bounds.height) {
        this.y = bounds.height - this.radius;
        this.vy = -Math.abs(this.vy);
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      const angle = Math.atan2(this.vy, this.vx);
      ctx.rotate(angle);

      // Wings
      const wingOffset = Math.sin(this.wingPhase) * 3;
      ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
      ctx.beginPath();
      ctx.ellipse(-2, -9 + wingOffset, 6, 4, -0.3, 0, Math.PI * 2);
      ctx.ellipse(-2, 9 - wingOffset, 6, 4, 0.3, 0, Math.PI * 2);
      ctx.fill();

      // Body
      ctx.fillStyle = this.isChaser ? "#fb923c" : "#facc15";
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Stripes
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(-4, -7, 3, 14);
      ctx.fillRect(2, -6, 3, 12);

      // Stinger
      ctx.beginPath();
      ctx.moveTo(-11, 0);
      ctx.lineTo(-16, -2);
      ctx.lineTo(-16, 2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }
  }

  class BeeManager {
    constructor() {
      this.bees = [];
    }

    spawnForLevel(levelConfig, bounds, player) {
      this.bees = [];
      for (let i = 0; i < levelConfig.beeCount; i++) {
        const isChaser = Math.random() < levelConfig.chaserRatio;
        let x = 0;
        let y = 0;
        // Keep bees away from player spawn
        for (let attempt = 0; attempt < 25; attempt++) {
          x = 40 + Math.random() * (bounds.width - 80);
          y = 40 + Math.random() * (bounds.height - 80);
          if (Collision.distance(x, y, player.x, player.y) > 150) {
            break;
          }
        }
        this.bees.push(new Bee(x, y, levelConfig.beeSpeed, isChaser));
      }
    }

    update(dt, player, bounds) {
      for (const bee of this.bees) {
        bee.update(dt, player, bounds);
      }
    }

    draw(ctx) {
      for (const bee of this.bees) {
        bee.draw(ctx);
      }
    }
  }

  ns.Bee = Bee;
  ns.BeeManager = BeeManager;
})(window.BeeKeeper);
