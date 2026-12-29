/**
 * Beehive module: main starting and returning point for the player bee.
 * Visually distinct from background objects with a pulsing return indicator when carrying nectar.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  class Beehive {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.radius = 28;
      this.pulsePhase = 0;
      this.maxHealth = 100;
      this.health = this.maxHealth;
      this.hitFlash = 0;
    }

    resetHealth() {
      this.health = this.maxHealth;
      this.hitFlash = 0;
    }

    damage(amount) {
      this.health = Math.max(0, this.health - amount);
      this.hitFlash = 0.25;
      return this.health <= 0;
    }

    repair(amount) {
      this.health = Math.min(this.maxHealth, this.health + amount);
    }

    update(dt) {
      this.pulsePhase += dt * 4;
      if (this.hitFlash > 0) {
        this.hitFlash = Math.max(0, this.hitFlash - dt);
      }
    }

    draw(ctx, carryingNectar) {
      ctx.save();
      ctx.translate(this.x, this.y);

      // Pulsing landing ring when player is carrying nectar
      if (carryingNectar) {
        const pulse = 1 + Math.sin(this.pulsePhase) * 0.12;
        ctx.strokeStyle = "rgba(250, 204, 21, 0.85)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 4, (this.radius + 8) * pulse, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Ground shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
      ctx.beginPath();
      ctx.ellipse(0, 24, 26, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Wooden stand legs
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-16, 12);
      ctx.lineTo(-20, 24);
      ctx.moveTo(16, 12);
      ctx.lineTo(20, 24);
      ctx.stroke();

      // Hive body
      ctx.fillStyle = "#f59e0b";
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-24, -14, 48, 30, 8);
      ctx.fill();
      ctx.stroke();

      // Wooden slats
      ctx.strokeStyle = "rgba(120, 53, 15, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-21, -4);
      ctx.lineTo(21, -4);
      ctx.moveTo(-21, 5);
      ctx.lineTo(21, 5);
      ctx.stroke();

      // Pitched roof
      ctx.fillStyle = "#92400e";
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-29, -12);
      ctx.lineTo(0, -30);
      ctx.lineTo(29, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Hive entrance
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(0, 7, 6, 0, Math.PI * 2);
      ctx.fill();

      // Hive health bar
      const barW = 48;
      const barH = 6;
      const ratio = this.health / this.maxHealth;
      ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
      ctx.fillRect(-barW / 2, -42, barW, barH);
      ctx.fillStyle = ratio > 0.5 ? "#22c55e" : ratio > 0.25 ? "#facc15" : "#ef4444";
      ctx.fillRect(-barW / 2 + 1, -41, (barW - 2) * ratio, barH - 2);

      ctx.restore();
    }
  }

  ns.Beehive = Beehive;
})(window.BeeKeeper);
