/**
 * Main game controller: input handling, requestAnimationFrame loop,
 * collision orchestration, HUD updates, and overlay transitions.
 */
(function (ns) {
  const {
    GAME_STATES,
    GameState,
    LEVELS,
    Collision,
    Player,
    BeeManager,
    FLOWER_STATES,
    FlowerManager,
    ObstacleManager,
    HazardManager,
    Environment,
    Beehive,
    SoundFX
  } = ns;

  const MOTIVATIONAL_MESSAGES = [
    "Great Work!",
    "Superb!",
    "Awesome!",
    "Sweet Nectar!",
    "Keep Buzzing!",
    "Fantastic!",
    "Amazing Flight!"
  ];

  class InputHandler {
    constructor() {
      this.keys = new Set();
      window.addEventListener("keydown", (e) => {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
          e.preventDefault();
        }
        this.keys.add(e.code);
      });
      window.addEventListener("keyup", (e) => {
        this.keys.delete(e.code);
      });
    }

    isDown(code) {
      return this.keys.has(code);
    }
  }

  class BeeKeeperGame {
    constructor() {
      this.canvas = document.getElementById("game-canvas");
      this.ctx = this.canvas.getContext("2d");
      this.bounds = { width: this.canvas.width, height: this.canvas.height };

      this.input = new InputHandler();
      this.state = new GameState(LEVELS.length);
      this.sound = new SoundFX();
      this.player = new Player(this.bounds.width / 2, this.bounds.height / 2);
      this.beeManager = new BeeManager();
      this.flowerManager = new FlowerManager();
      this.obstacleManager = new ObstacleManager();
      this.hazardManager = new HazardManager();
      this.environment = new Environment(this.bounds.width, this.bounds.height);
      this.beehive = new Beehive(76, Math.round(this.bounds.height * 0.52));
      this.carriedNectarPoints = 0;
      this.floatingTexts = [];
      this.impactEffects = [];
      this.shakeTimer = 0;

      this.lastTime = 0;
      this.bindUI();
      this.syncOverlays();
      // Update floating score popups & impact effects
      if (this.shakeTimer > 0) {
        this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      }
      for (let i = this.impactEffects.length - 1; i >= 0; i--) {
        const ef = this.impactEffects[i];
        ef.life -= dt;
        ef.radius += 70 * dt;
        if (ef.life <= 0) this.impactEffects.splice(i, 1);
      }
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y -= 28 * dt;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }

      this.updateHUD();

      requestAnimationFrame((ts) => this.loop(ts));
    }

    bindUI() {
      this.hudLevel = document.getElementById("hud-level");
      this.hudScore = document.getElementById("hud-score");
      this.hudFlowers = document.getElementById("hud-flowers");
      this.hudTime = document.getElementById("hud-time");
      this.hudLives = document.getElementById("hud-lives");
      this.menuHighScore = document.getElementById("menu-highscore");

      this.overlays = {
        menu: document.getElementById("overlay-menu"),
        pause: document.getElementById("overlay-pause"),
        levelComplete: document.getElementById("overlay-level-complete"),
        gameOver: document.getElementById("overlay-gameover")
      };

      document.getElementById("btn-start").addEventListener("click", () => this.startNewGame());
      document.getElementById("btn-pause").addEventListener("click", () => this.togglePause());
      document.getElementById("btn-resume").addEventListener("click", () => this.togglePause());
      document.getElementById("btn-restart-pause").addEventListener("click", () => this.startNewGame());
      document.getElementById("btn-next-level").addEventListener("click", () => this.nextLevel());
      document.getElementById("btn-play-again").addEventListener("click", () => this.startNewGame());

      window.addEventListener("keydown", (e) => {
        if (e.code === "KeyP" || e.code === "Escape") {
          if (this.state.status === GAME_STATES.PLAYING || this.state.status === GAME_STATES.PAUSED) {
            this.togglePause();
          }
        }
      });
    }

    get currentLevel() {
      return LEVELS[this.state.currentLevelIndex];
    }

    startNewGame() {
      this.state.resetGame();
      this.loadCurrentLevel();
    }

    loadCurrentLevel() {
      const level = this.currentLevel;
      this.state.startLevel(level);
      this.carriedNectarPoints = 0;
      this.livesAtLevelStart = this.state.lives;
      this.beehive.resetHealth();
      if (level.hivePosition) {
        this.beehive.x = level.hivePosition.x;
        this.beehive.y = level.hivePosition.y;
      } else {
        this.beehive.x = 76;
        this.beehive.y = Math.round(this.bounds.height * 0.52);
      }
      this.player.reset(this.beehive.x, this.beehive.y);
      this.obstacleManager.spawnForLevel(level, this.bounds, this.player);
      this.hazardManager.spawnForLevel(level);
      this.beeManager.spawnForLevel(level, this.bounds, this.player);
      this.flowerManager.reset(level, this.bounds, this.obstacleManager.obstacles, this.player);
      this.syncOverlays();
      // Update floating score popups & impact effects
      if (this.shakeTimer > 0) {
        this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      }
      for (let i = this.impactEffects.length - 1; i >= 0; i--) {
        const ef = this.impactEffects[i];
        ef.life -= dt;
        ef.radius += 70 * dt;
        if (ef.life <= 0) this.impactEffects.splice(i, 1);
      }
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y -= 28 * dt;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }

      this.updateHUD();
    }

    nextLevel() {
      this.state.advanceLevel();
      this.loadCurrentLevel();
    }

    togglePause() {
      if (this.state.status === GAME_STATES.PLAYING) {
        this.state.status = GAME_STATES.PAUSED;
      } else if (this.state.status === GAME_STATES.PAUSED) {
        this.state.status = GAME_STATES.PLAYING;
        this.lastTime = performance.now();
      }
      this.syncOverlays();
    }

    syncOverlays() {
      Object.values(this.overlays).forEach((el) => el.classList.remove("active"));
      this.menuHighScore.textContent = String(this.state.highScore);

      if (this.state.status === GAME_STATES.MENU) {
        this.overlays.menu.classList.add("active");
      } else if (this.state.status === GAME_STATES.PAUSED) {
        this.overlays.pause.classList.add("active");
      } else if (this.state.status === GAME_STATES.LEVEL_COMPLETE) {
        this.overlays.levelComplete.classList.add("active");
      } else if (
        this.state.status === GAME_STATES.GAME_OVER ||
        this.state.status === GAME_STATES.VICTORY
      ) {
        const badge = document.getElementById("gameover-badge");
        const title = document.getElementById("gameover-title");
        const summary = document.getElementById("gameover-summary");

        if (this.state.status === GAME_STATES.VICTORY) {
          badge.textContent = "Victory!";
          title.textContent = "Master Bee Keeper!";
          summary.textContent = `You cleared all ${LEVELS.length} levels with a final score of ${this.state.score}!`;
        } else {
          badge.textContent = "Game Over";
          title.textContent = this.state.lives === 0 ? "Out of Lives!" : "Time's Up!";
          summary.textContent = `Reached Level ${this.currentLevel.level} (${this.currentLevel.name}) with a score of ${this.state.score}.`;
        }
        this.overlays.gameOver.classList.add("active");
      }
    }

    updateHUD() {
      const level = this.currentLevel;
      this.hudLevel.textContent = `${level.level} / ${LEVELS.length}`;
      this.hudScore.textContent = String(this.state.score);
      this.hudFlowers.textContent = `${this.state.flowersCollected} / ${this.state.targetFlowers}`;
      this.hudTime.textContent = `${Math.ceil(this.state.timeRemaining)}s`;
      this.hudLives.textContent = "❤️".repeat(this.state.lives) || "0";
    }

    update(dt) {
      if (this.state.status !== GAME_STATES.PLAYING) return;

      const level = this.currentLevel;

      // Timer countdown
      this.state.timeRemaining = Math.max(0, this.state.timeRemaining - dt);
      if (this.state.timeRemaining <= 0) {
        this.state.status = GAME_STATES.GAME_OVER;
        this.state.saveHighScore();
        this.syncOverlays();
        // Update floating score popups & impact effects
      if (this.shakeTimer > 0) {
        this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      }
      for (let i = this.impactEffects.length - 1; i >= 0; i--) {
        const ef = this.impactEffects[i];
        ef.life -= dt;
        ef.radius += 70 * dt;
        if (ef.life <= 0) this.impactEffects.splice(i, 1);
      }
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y -= 28 * dt;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }

      this.updateHUD();
        return;
      }

      // Update entities
      this.environment.update(dt);
      this.beehive.update(dt);
      const hitObstacle = this.player.update(
        dt,
        this.input,
        this.bounds,
        this.obstacleManager.obstacles,
        level.wind || null
      );
      this.beeManager.update(dt, this.player, this.bounds);
      this.hazardManager.update(dt);
      this.flowerManager.update(dt, level, this.bounds, this.obstacleManager.obstacles, this.player);

      // Obstacle or moving hazard collision: lose 1 life, show feedback, and return safely to hive
      const hitHazard = this.hazardManager.hazards.some((h) =>
        Collision.circleCircle(this.player, h)
      );
      if ((hitObstacle || hitHazard) && !this.player.isInvulnerable) {
        this.handlePlayerHit(this.player.x, this.player.y);
        if (this.state.status === GAME_STATES.GAME_OVER) return;
      }

      // Flower collection (pick up nectar from available flowers)
      if (this.carriedNectarPoints === 0) {
        for (const flower of this.flowerManager.flowers) {
          if (
            flower.state === FLOWER_STATES.AVAILABLE &&
            Collision.circleCircle(this.player, flower)
          ) {
            flower.state = FLOWER_STATES.COLLECTED;
            this.carriedNectarPoints = flower.points;
            this.sound.playCollect();
            const cheer = MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
            this.floatingTexts.push({
              x: flower.x,
              y: flower.y - 20,
              text: cheer,
              life: 0.95
            });
            break;
          }
        }
      }

      // Deposit nectar at the beehive (also repairs hive health)
      if (this.carriedNectarPoints > 0 && Collision.circleCircle(this.player, this.beehive)) {
        const deposited = this.carriedNectarPoints;
        this.state.collectFlower(deposited);
        this.beehive.repair(15);
        this.sound.playDeposit();
        this.carriedNectarPoints = 0;
        const cheer = MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
        this.floatingTexts.push({
          x: this.beehive.x,
          y: this.beehive.y - 34,
          text: `${cheer} +${deposited}`,
          life: 1.1
        });

        if (this.state.flowersCollected >= this.state.targetFlowers) {
          const timeBonus = this.state.completeLevel();
          this.sound.playLevelComplete();
          document.getElementById("level-complete-summary").textContent =
            `Cleared ${level.name}! Time bonus: +${timeBonus} pts. Total score: ${this.state.score}.`;
          this.syncOverlays();
          // Update floating score popups & impact effects
      if (this.shakeTimer > 0) {
        this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      }
      for (let i = this.impactEffects.length - 1; i >= 0; i--) {
        const ef = this.impactEffects[i];
        ef.life -= dt;
        ef.radius += 70 * dt;
        if (ef.life <= 0) this.impactEffects.splice(i, 1);
      }
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y -= 28 * dt;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }

      this.updateHUD();
          return;
        }
      }

      // Enemy bees attacking the beehive
      for (const bee of this.beeManager.bees) {
        if (Collision.circleCircle(bee, this.beehive)) {
          // Bounce bee away from hive
          const dx = bee.x - this.beehive.x;
          const dy = bee.y - this.beehive.y;
          const dist = Math.hypot(dx, dy) || 1;
          bee.vx = (dx / dist) * bee.speed;
          bee.vy = (dy / dist) * bee.speed;
          bee.x = this.beehive.x + (dx / dist) * (this.beehive.radius + bee.radius + 4);
          bee.y = this.beehive.y + (dy / dist) * (this.beehive.radius + bee.radius + 4);

          const destroyed = this.beehive.damage(15);
          this.floatingTexts.push({
            x: this.beehive.x,
            y: this.beehive.y - 48,
            text: "-15 Hive",
            life: 0.8
          });
          if (destroyed) {
            this.state.status = GAME_STATES.GAME_OVER;
            this.state.saveHighScore();
            this.syncOverlays();
            this.updateHUD();
            return;
          }
        }
      }

      // Bee collisions with player
      if (!this.player.isInvulnerable) {
        for (const bee of this.beeManager.bees) {
          if (Collision.circleCircle(this.player, bee)) {
            this.state.loseLife();
            this.player.triggerInvulnerability(1.5);
            if (this.state.status === GAME_STATES.GAME_OVER) {
              this.syncOverlays();
            }
            break;
          }
        }
      }

      // Update floating score popups & impact effects
      if (this.shakeTimer > 0) {
        this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      }
      for (let i = this.impactEffects.length - 1; i >= 0; i--) {
        const ef = this.impactEffects[i];
        ef.life -= dt;
        ef.radius += 70 * dt;
        if (ef.life <= 0) this.impactEffects.splice(i, 1);
      }
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y -= 28 * dt;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }

      this.updateHUD();
    }

    handlePlayerHit(x, y) {
      this.state.loseLife();
      this.sound.playHit();
      this.shakeTimer = 0.25;
      this.impactEffects.push({ x, y, radius: 10, life: 0.4 });
      this.floatingTexts.push({ x, y: y - 16, text: "-1 ❤️", life: 0.9 });

      if (this.state.status === GAME_STATES.GAME_OVER) {
        this.syncOverlays();
        this.updateHUD();
        return;
      }

      // Return safely to the beehive with invulnerability frames
      this.player.reset(this.beehive.x, this.beehive.y);
      this.player.triggerInvulnerability(1.6);
    }

    render() {
      this.ctx.save();
      if (this.shakeTimer > 0) {
        const mag = 5 * (this.shakeTimer / 0.25);
        this.ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
      }

      this.environment.draw(this.ctx, this.currentLevel);
      this.beehive.draw(this.ctx, this.carriedNectarPoints > 0);
      this.obstacleManager.draw(this.ctx);
      this.hazardManager.draw(this.ctx);
      this.flowerManager.draw(this.ctx);
      this.beeManager.draw(this.ctx);
      this.player.draw(this.ctx, this.carriedNectarPoints > 0);

      // Impact ring animations
      for (const ef of this.impactEffects) {
        this.ctx.save();
        this.ctx.globalAlpha = Math.max(0, ef.life * 2);
        this.ctx.strokeStyle = "#ef4444";
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.arc(ef.x, ef.y, ef.radius, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.restore();
      }

      this.ctx.restore();

      // Floating score popups
      for (const ft of this.floatingTexts) {
        this.ctx.save();
        this.ctx.globalAlpha = Math.max(0, ft.life);
        this.ctx.font = "bold 18px Segoe UI, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillStyle = "#fde047";
        this.ctx.strokeStyle = "#451a03";
        this.ctx.lineWidth = 3;
        this.ctx.strokeText(ft.text, ft.x, ft.y);
        this.ctx.fillText(ft.text, ft.x, ft.y);
        this.ctx.restore();
      }

      // Objective prompt & Level 1 two-step progress indicator
      if (this.state.status === GAME_STATES.PLAYING) {
        let msg =
          this.carriedNectarPoints > 0
            ? "Return to the beehive to deposit nectar!"
            : "Fly to a glowing flower to collect nectar!";

        if (this.currentLevel.level === 1) {
          const step = this.state.flowersCollected === 0 ? 1 : 2;
          if (step === 1) {
            msg =
              this.carriedNectarPoints > 0
                ? "Step 1: Great! Return to the Beehive to deposit nectar!"
                : "Step 1: Fly to Flower 1 (glowing) to collect nectar!";
          } else {
            msg =
              this.carriedNectarPoints > 0
                ? "Step 2: Return to the Beehive to complete Level 1!"
                : "Step 2: Now fly to Flower 2 to collect nectar!";
          }

          // Visual two-step progress pills
          this.drawLevel1Progress(this.ctx);
        } else if (this.currentLevel.level === 2) {
          msg =
            this.carriedNectarPoints > 0
              ? "Return to the Beehive to deposit nectar!"
              : this.state.flowersCollected === 0
              ? "Dual Target: Collect nectar from both glowing flowers!"
              : "1/2 Complete! Collect nectar from the remaining flower!";
          this.drawLevel2Progress(this.ctx);
        }

        this.ctx.save();
        this.ctx.font = "600 14px Segoe UI, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
        this.ctx.beginPath();
        this.ctx.roundRect(this.bounds.width / 2 - 205, 12, 410, 28, 14);
        this.ctx.fill();
        this.ctx.fillStyle = this.carriedNectarPoints > 0 ? "#fde047" : "#f8fafc";
        this.ctx.fillText(msg, this.bounds.width / 2, 31);
        this.ctx.restore();

        if (this.currentLevel.wind) {
          this.drawWindIndicator(this.ctx, this.currentLevel.wind);
        }
      }
    }

    drawWindIndicator(ctx, wind) {
      const x = this.bounds.width - 155;
      const y = 12;
      const angle = Math.atan2(wind.y, wind.x);

      ctx.save();
      ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
      ctx.beginPath();
      ctx.roundRect(x, y, 142, 28, 14);
      ctx.fill();

      // Wind arrow
      ctx.save();
      ctx.translate(x + 22, y + 14);
      ctx.rotate(angle);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(8, 0);
      ctx.lineTo(3, -4);
      ctx.moveTo(8, 0);
      ctx.lineTo(3, 4);
      ctx.stroke();
      ctx.restore();

      ctx.font = "700 12px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = "#bae6fd";
      ctx.fillText(wind.label, x + 38, y + 18);
      ctx.restore();
    }

    drawLevel1Progress(ctx) {
      const done1 = this.state.flowersCollected >= 1;
      const done2 = this.state.flowersCollected >= 2;
      const items = [
        { label: "1. Flower 1 → Hive", done: done1, active: !done1 },
        { label: "2. Flower 2 → Hive", done: done2, active: done1 && !done2 }
      ];

      ctx.save();
      items.forEach((item, idx) => {
        const x = 16 + idx * 162;
        const y = 12;
        ctx.fillStyle = item.done
          ? "rgba(34, 197, 94, 0.88)"
          : item.active
          ? "rgba(250, 204, 21, 0.9)"
          : "rgba(15, 23, 42, 0.65)";
        ctx.beginPath();
        ctx.roundRect(x, y, 152, 26, 13);
        ctx.fill();

        ctx.font = "700 12px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = item.done || item.active ? "#0f172a" : "#cbd5e1";
        const prefix = item.done ? "✓ " : "";
        ctx.fillText(prefix + item.label, x + 76, y + 17);
      });
      ctx.restore();
    }

    drawLevel2Progress(ctx) {
      const done1 = this.state.flowersCollected >= 1;
      const done2 = this.state.flowersCollected >= 2;
      const items = [
        { label: "Target 1: Upper Flower", done: done1, active: !done1 },
        { label: "Target 2: Lower Flower", done: done2, active: done1 && !done2 }
      ];

      ctx.save();
      items.forEach((item, idx) => {
        const x = 16 + idx * 172;
        const y = 12;
        ctx.fillStyle = item.done
          ? "rgba(34, 197, 94, 0.88)"
          : item.active
          ? "rgba(250, 204, 21, 0.92)"
          : "rgba(15, 23, 42, 0.65)";
        ctx.beginPath();
        ctx.roundRect(x, y, 162, 26, 13);
        ctx.fill();

        ctx.font = "700 12px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = item.done || item.active ? "#0f172a" : "#cbd5e1";
        const prefix = item.done ? "✓ " : item.active ? "★ " : "";
        ctx.fillText(prefix + item.label, x + 81, y + 17);
      });
      ctx.restore();
    }

    loop(timestamp) {
      const dt = this.lastTime ? Math.min(0.05, (timestamp - this.lastTime) / 1000) : 0;
      this.lastTime = timestamp;

      this.update(dt);
      this.render();

      requestAnimationFrame((ts) => this.loop(ts));
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    new BeeKeeperGame();
  });
})(window.BeeKeeper);
