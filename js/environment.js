/**
 * 2D Nature Environment module: cheerful cartoon sky, drifting clouds,
 * distant hills, horizon trees, bushes, wooden beehive, and lush meadow grass.
 * Designed with soft background contrast so foreground gameplay remains clear.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  class Environment {
    constructor(width, height) {
      this.width = width;
      this.height = height;
      this.horizonY = Math.round(height * 0.24); // Top 24% is sky & distant hills

      this.clouds = [
        { x: 90, y: 42, scale: 0.9, speed: 10 },
        { x: 340, y: 28, scale: 1.15, speed: 7 },
        { x: 640, y: 50, scale: 0.85, speed: 12 },
        { x: 830, y: 34, scale: 1.0, speed: 8.5 }
      ];

      // Subtle non-interactive meadow details (grass tufts & tiny clovers)
      this.grassTufts = [];
      for (let i = 0; i < 48; i++) {
        this.grassTufts.push({
          x: 20 + Math.random() * (width - 40),
          y: this.horizonY + 24 + Math.random() * (height - this.horizonY - 40),
          size: 5 + Math.random() * 5,
          hasTinyBloom: Math.random() < 0.25,
          bloomColor: Math.random() < 0.5 ? "rgba(255,255,255,0.45)" : "rgba(253,224,71,0.4)"
        });
      }
    }

    update(dt) {
      for (const cloud of this.clouds) {
        cloud.x += cloud.speed * dt;
        if (cloud.x - 70 * cloud.scale > this.width) {
          cloud.x = -70 * cloud.scale;
        }
      }
    }

    draw(ctx, levelConfig) {
      this.drawSky(ctx);
      this.drawSun(ctx);
      this.drawClouds(ctx);
      if (levelConfig.hasMountains) {
        this.drawMountains(ctx);
      }
      this.drawHills(ctx);
      this.drawHorizonTreesAndBushes(ctx);
      this.drawMeadow(ctx, levelConfig);
      if (levelConfig.isForest) {
        this.drawHangingVines(ctx);
      }
      if (levelConfig.isSanctuary) {
        this.drawSanctuaryGlow(ctx);
      }
      this.drawWoodenBeehive(ctx);
    }

    drawSky(ctx) {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, this.horizonY + 30);
      skyGrad.addColorStop(0, "#56ccf2");
      skyGrad.addColorStop(1, "#bde9fb");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, this.width, this.horizonY + 30);
    }

    drawSun(ctx) {
      const sunX = 78;
      const sunY = 48;

      ctx.save();
      // Soft outer glow
      ctx.fillStyle = "rgba(254, 240, 138, 0.35)";
      ctx.beginPath();
      ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
      ctx.fill();

      // Sun body
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawClouds(ctx) {
      ctx.save();
      ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
      for (const c of this.clouds) {
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.scale(c.scale, c.scale);
        ctx.beginPath();
        ctx.arc(0, 0, 16, 0, Math.PI * 2);
        ctx.arc(16, -4, 20, 0, Math.PI * 2);
        ctx.arc(34, 0, 15, 0, Math.PI * 2);
        ctx.arc(18, 6, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    drawMountains(ctx) {
      ctx.save();
      const peaks = [
        { x: 140, w: 180, h: 78 },
        { x: 340, w: 220, h: 92 },
        { x: 580, w: 200, h: 82 },
        { x: 780, w: 190, h: 88 }
      ];
      for (const p of peaks) {
        ctx.fillStyle = "#64748b";
        ctx.beginPath();
        ctx.moveTo(p.x - p.w / 2, this.horizonY + 12);
        ctx.lineTo(p.x, this.horizonY + 12 - p.h);
        ctx.lineTo(p.x + p.w / 2, this.horizonY + 12);
        ctx.closePath();
        ctx.fill();

        // Snow cap
        ctx.fillStyle = "rgba(248, 250, 252, 0.85)";
        ctx.beginPath();
        ctx.moveTo(p.x - p.w * 0.14, this.horizonY + 12 - p.h * 0.72);
        ctx.lineTo(p.x, this.horizonY + 12 - p.h);
        ctx.lineTo(p.x + p.w * 0.14, this.horizonY + 12 - p.h * 0.72);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    drawHills(ctx) {
      // Far hill layer (soft blue-green)
      ctx.fillStyle = "#7bc96f";
      ctx.beginPath();
      ctx.moveTo(0, this.horizonY + 10);
      ctx.quadraticCurveTo(180, this.horizonY - 38, 380, this.horizonY - 6);
      ctx.quadraticCurveTo(600, this.horizonY - 42, 900, this.horizonY - 8);
      ctx.lineTo(this.width, this.horizonY + 30);
      ctx.lineTo(0, this.horizonY + 30);
      ctx.closePath();
      ctx.fill();

      // Mid hill layer (warmer green)
      ctx.fillStyle = "#62b556";
      ctx.beginPath();
      ctx.moveTo(0, this.horizonY + 18);
      ctx.quadraticCurveTo(140, this.horizonY - 12, 310, this.horizonY + 10);
      ctx.quadraticCurveTo(520, this.horizonY - 22, 740, this.horizonY + 8);
      ctx.quadraticCurveTo(830, this.horizonY - 6, 900, this.horizonY + 12);
      ctx.lineTo(this.width, this.horizonY + 35);
      ctx.lineTo(0, this.horizonY + 35);
      ctx.closePath();
      ctx.fill();
    }

    drawHorizonTreesAndBushes(ctx) {
      const treePositions = [
        { x: 55, y: this.horizonY + 8, scale: 0.9 },
        { x: 165, y: this.horizonY + 12, scale: 0.75 },
        { x: 465, y: this.horizonY + 10, scale: 0.85 },
        { x: 690, y: this.horizonY + 12, scale: 0.8 },
        { x: 845, y: this.horizonY + 6, scale: 1.05 }
      ];

      for (const t of treePositions) {
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.scale(t.scale, t.scale);

        // Trunk
        ctx.fillStyle = "#8d5524";
        ctx.fillRect(-5, -8, 10, 22);

        // Canopy (soft cartoon puffs)
        ctx.fillStyle = "#2e7d32";
        ctx.beginPath();
        ctx.arc(0, -22, 18, 0, Math.PI * 2);
        ctx.arc(-13, -14, 13, 0, Math.PI * 2);
        ctx.arc(13, -14, 13, 0, Math.PI * 2);
        ctx.fill();

        // Highlight
        ctx.fillStyle = "#43a047";
        ctx.beginPath();
        ctx.arc(-4, -25, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // Soft decorative bushes along the horizon
      const bushXs = [110, 260, 380, 560, 760];
      ctx.fillStyle = "#388e3c";
      for (const bx of bushXs) {
        ctx.beginPath();
        ctx.arc(bx, this.horizonY + 14, 11, 0, Math.PI * 2);
        ctx.arc(bx + 12, this.horizonY + 15, 9, 0, Math.PI * 2);
        ctx.arc(bx - 11, this.horizonY + 16, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawMeadow(ctx, levelConfig) {
      // Main playable meadow grass with gentle depth gradient
      const grassGrad = ctx.createLinearGradient(0, this.horizonY + 12, 0, this.height);
      grassGrad.addColorStop(0, levelConfig.accentColor);
      grassGrad.addColorStop(1, levelConfig.grassColor);

      ctx.fillStyle = grassGrad;
      ctx.fillRect(0, this.horizonY + 12, this.width, this.height - (this.horizonY + 12));

      // Subtle horizon border
      ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
      ctx.fillRect(0, this.horizonY + 12, this.width, 3);

      // Welcoming garden path for Level 1 between the hive (left) and flowers (right)
      if (levelConfig.hasGardenPath) {
        ctx.save();
        ctx.strokeStyle = "rgba(234, 179, 8, 0.28)";
        ctx.lineWidth = 34;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(95, Math.round(this.height * 0.52));
        ctx.quadraticCurveTo(320, Math.round(this.height * 0.58), 540, Math.round(this.height * 0.52));
        ctx.quadraticCurveTo(680, Math.round(this.height * 0.48), 780, Math.round(this.height * 0.62));
        ctx.stroke();
        ctx.restore();
      }

      // Subtle grass tufts & tiny background blooms (low contrast so gameplay pops)
      for (const tuft of this.grassTufts) {
        ctx.strokeStyle = "rgba(20, 83, 45, 0.25)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tuft.x, tuft.y);
        ctx.lineTo(tuft.x - 3, tuft.y - tuft.size);
        ctx.moveTo(tuft.x, tuft.y);
        ctx.lineTo(tuft.x + 3, tuft.y - tuft.size * 0.85);
        ctx.stroke();

        if (tuft.hasTinyBloom) {
          ctx.fillStyle = tuft.bloomColor;
          ctx.beginPath();
          ctx.arc(tuft.x + 4, tuft.y - 2, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    drawHangingVines(ctx) {
      ctx.save();
      ctx.strokeStyle = "#14532d";
      ctx.lineWidth = 3;
      const vineXs = [45, 130, 240, 390, 520, 660, 790, 865];
      for (let i = 0; i < vineXs.length; i++) {
        const vx = vineXs[i];
        const len = 26 + (i % 3) * 14;
        ctx.beginPath();
        ctx.moveTo(vx, 0);
        ctx.quadraticCurveTo(vx + 6, len * 0.5, vx - 4, len);
        ctx.stroke();

        // Vine leaf
        ctx.fillStyle = "#22c55e";
        ctx.beginPath();
        ctx.ellipse(vx - 4, len, 5, 3, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawSanctuaryGlow(ctx) {
      ctx.save();
      const glow = ctx.createRadialGradient(78, 48, 20, 78, 48, 420);
      glow.addColorStop(0, "rgba(253, 224, 71, 0.22)");
      glow.addColorStop(1, "rgba(253, 224, 71, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }

    drawWoodenBeehive(ctx) {
      // Wooden beehive on a stand in the upper-right meadow edge
      const hx = this.width - 68;
      const hy = this.horizonY + 26;

      ctx.save();
      ctx.translate(hx, hy);

      // Wooden stand legs
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-14, 14);
      ctx.lineTo(-18, 28);
      ctx.moveTo(14, 14);
      ctx.lineTo(18, 28);
      ctx.stroke();

      // Hive body (warm honey-wood)
      ctx.fillStyle = "#d97706";
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-20, -14, 40, 28, 6);
      ctx.fill();
      ctx.stroke();

      // Wooden slats
      ctx.strokeStyle = "rgba(120, 53, 15, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-18, -4);
      ctx.lineTo(18, -4);
      ctx.moveTo(-18, 5);
      ctx.lineTo(18, 5);
      ctx.stroke();

      // Pitched wooden roof
      ctx.fillStyle = "#92400e";
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-25, -13);
      ctx.lineTo(0, -27);
      ctx.lineTo(25, -13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Hive entrance hole
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(0, 6, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  ns.Environment = Environment;
})(window.BeeKeeper);
