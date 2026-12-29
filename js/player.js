/**
 * Player (Bee Keeper) movement, invulnerability frames, and Canvas rendering.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const { Collision } = ns;

  class Player {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.radius = 18;
      this.speed = 240;
      this.invulnerableTimer = 0;
      this.facingAngle = 0;
      this.walkCycle = 0;
    }

    reset(x, y) {
      this.x = x;
      this.y = y;
      this.invulnerableTimer = 1.0;
      this.facingAngle = 0;
    }

    triggerInvulnerability(duration = 1.5) {
      this.invulnerableTimer = duration;
    }

    get isInvulnerable() {
      return this.invulnerableTimer > 0;
    }

    update(dt, input, bounds, obstacles) {
      if (this.invulnerableTimer > 0) {
        this.invulnerableTimer = Math.max(0, this.invulnerableTimer - dt);
      }

      let dx = 0;
      let dy = 0;

      if (input.isDown("ArrowUp") || input.isDown("KeyW")) dy -= 1;
      if (input.isDown("ArrowDown") || input.isDown("KeyS")) dy += 1;
      if (input.isDown("ArrowLeft") || input.isDown("KeyA")) dx -= 1;
      if (input.isDown("ArrowRight") || input.isDown("KeyD")) dx += 1;

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;
        this.facingAngle = Math.atan2(dy, dx);
        this.walkCycle += dt * 12;

        // Move X and resolve obstacle collisions
        const prevX = this.x;
        this.x += dx * this.speed * dt;
        Collision.clampCircleToBounds(this, bounds.width, bounds.height);
        for (const obs of obstacles) {
          if (Collision.circleRect(this, obs)) {
            this.x = prevX;
            break;
          }
        }

        // Move Y and resolve obstacle collisions
        const prevY = this.y;
        this.y += dy * this.speed * dt;
        Collision.clampCircleToBounds(this, bounds.width, bounds.height);
        for (const obs of obstacles) {
          if (Collision.circleRect(this, obs)) {
            this.y = prevY;
            break;
          }
        }
      }
    }

    draw(ctx) {
      // Blink while invulnerable
      if (this.isInvulnerable && Math.floor(this.invulnerableTimer * 12) % 2 === 0) {
        return;
      }

      ctx.save();
      ctx.translate(this.x, this.y);

      // Shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
      ctx.beginPath();
      ctx.ellipse(0, 14, 15, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Beekeeper suit body
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 2, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Beekeeper hat brim
      ctx.fillStyle = "#fde047";
      ctx.strokeStyle = "#ca8a04";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -4, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Veil / face visor
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.arc(Math.cos(this.facingAngle) * 4, -4 + Math.sin(this.facingAngle) * 4, 7, 0, Math.PI * 2);
      ctx.fill();

      // Net / bucket indicator
      const netX = Math.cos(this.facingAngle) * 18;
      const netY = Math.sin(this.facingAngle) * 18;
      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(this.facingAngle) * 10, Math.sin(this.facingAngle) * 10);
      ctx.lineTo(netX, netY);
      ctx.stroke();

      ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(netX, netY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }
  }

  ns.Player = Player;
})(window.BeeKeeper);
