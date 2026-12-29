/**
 * Player (Cute Animated Honeybee) movement, smooth flying transitions,
 * directional orientation, invulnerability frames, and Canvas rendering.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const { Collision } = ns;

  class Player {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.radius = 18;
      this.maxSpeed = 250;
      this.vx = 0;
      this.vy = 0;
      this.acceleration = 1600;
      this.friction = 10;
      this.invulnerableTimer = 0;
      this.facingAngle = 0;
      this.wingPhase = 0;
      this.hoverPhase = 0;
    }

    reset(x, y) {
      this.x = x;
      this.y = y;
      this.vx = 0;
      this.vy = 0;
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

      // Flying animations
      this.wingPhase += dt * 36;
      this.hoverPhase += dt * 6;

      let ix = 0;
      let iy = 0;
      if (input.isDown("ArrowUp") || input.isDown("KeyW")) iy -= 1;
      if (input.isDown("ArrowDown") || input.isDown("KeyS")) iy += 1;
      if (input.isDown("ArrowLeft") || input.isDown("KeyA")) ix -= 1;
      if (input.isDown("ArrowRight") || input.isDown("KeyD")) ix += 1;

      if (ix !== 0 || iy !== 0) {
        const len = Math.hypot(ix, iy);
        ix /= len;
        iy /= len;

        // Smooth acceleration toward target velocity
        const targetVx = ix * this.maxSpeed;
        const targetVy = iy * this.maxSpeed;
        const blend = Math.min(1, dt * 12);
        this.vx += (targetVx - this.vx) * blend;
        this.vy += (targetVy - this.vy) * blend;

        // Smoothly orient toward movement direction
        const targetAngle = Math.atan2(iy, ix);
        let diff = targetAngle - this.facingAngle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.facingAngle += diff * Math.min(1, dt * 14);
      } else {
        // Smooth deceleration
        const damping = Math.exp(-this.friction * dt);
        this.vx *= damping;
        this.vy *= damping;
        if (Math.hypot(this.vx, this.vy) < 4) {
          this.vx = 0;
          this.vy = 0;
        }
      }

      // Move X and resolve obstacle collisions
      const prevX = this.x;
      this.x += this.vx * dt;
      Collision.clampCircleToBounds(this, bounds.width, bounds.height);
      for (const obs of obstacles) {
        if (Collision.circleRect(this, obs)) {
          this.x = prevX;
          this.vx = 0;
          break;
        }
      }

      // Move Y and resolve obstacle collisions
      const prevY = this.y;
      this.y += this.vy * dt;
      Collision.clampCircleToBounds(this, bounds.width, bounds.height);
      for (const obs of obstacles) {
        if (Collision.circleRect(this, obs)) {
          this.y = prevY;
          this.vy = 0;
          break;
        }
      }
    }

    draw(ctx, carryingNectar = false) {
      // Blink while invulnerable
      if (this.isInvulnerable && Math.floor(this.invulnerableTimer * 12) % 2 === 0) {
        return;
      }

      const hoverY = Math.sin(this.hoverPhase) * 2.5;
      const wingFlap = Math.sin(this.wingPhase) * 4;

      ctx.save();
      ctx.translate(this.x, this.y + hoverY);

      // Soft ground shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
      ctx.beginPath();
      ctx.ellipse(0, 18 - hoverY, 13, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Golden nectar aura when carrying nectar
      if (carryingNectar) {
        ctx.fillStyle = "rgba(250, 204, 21, 0.35)";
        ctx.beginPath();
        ctx.arc(0, 0, 23, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.rotate(this.facingAngle);

      // Translucent fluttering wings
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.strokeStyle = "rgba(148, 163, 184, 0.8)";
      ctx.lineWidth = 1.2;

      ctx.beginPath();
      ctx.ellipse(-2, -12 + wingFlap * 0.6, 8, 5.5, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(-2, 12 - wingFlap * 0.6, 8, 5.5, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cute stinger
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(-20, -3);
      ctx.lineTo(-20, 3);
      ctx.closePath();
      ctx.fill();

      // Yellow and black striped body
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Black stripes
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(-7, -9.5, 4, 19);
      ctx.fillRect(0, -10.5, 4, 21);

      // Cute rosy cheek
      ctx.fillStyle = "rgba(244, 114, 182, 0.7)";
      ctx.beginPath();
      ctx.arc(8, 5, 2.5, 0, Math.PI * 2);
      ctx.arc(8, -5, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(9, -4, 3.2, 0, Math.PI * 2);
      ctx.arc(9, 4, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(10, -4, 1.8, 0, Math.PI * 2);
      ctx.arc(10, 4, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Antennae
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(12, -4);
      ctx.quadraticCurveTo(18, -10, 21, -8);
      ctx.moveTo(12, 4);
      ctx.quadraticCurveTo(18, 10, 21, 8);
      ctx.stroke();

      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(21, -8, 2, 0, Math.PI * 2);
      ctx.arc(21, 8, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  ns.Player = Player;
})(window.BeeKeeper);
