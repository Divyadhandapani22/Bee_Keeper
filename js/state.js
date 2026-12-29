/**
 * Game state management for Bee Keeper.
 * Tracks current screen state, score, high score, lives, timer, and level progress.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const GAME_STATES = {
    MENU: "MENU",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    LEVEL_COMPLETE: "LEVEL_COMPLETE",
    GAME_OVER: "GAME_OVER",
    VICTORY: "VICTORY"
  };

  const HIGH_SCORE_KEY = "bee_keeper_high_score";

  class GameState {
    constructor(totalLevels) {
      this.totalLevels = totalLevels;
      this.highScore = this.loadHighScore();
      this.resetGame();
    }

    loadHighScore() {
      try {
        const saved = localStorage.getItem(HIGH_SCORE_KEY);
        return saved ? Math.max(0, parseInt(saved, 10) || 0) : 0;
      } catch {
        return 0;
      }
    }

    saveHighScore() {
      if (this.score > this.highScore) {
        this.highScore = this.score;
        try {
          localStorage.setItem(HIGH_SCORE_KEY, String(this.highScore));
        } catch {
          // Ignore storage errors in restricted environments
        }
      }
    }

    resetGame() {
      this.status = GAME_STATES.MENU;
      this.score = 0;
      this.lives = 3;
      this.currentLevelIndex = 0;
      this.flowersCollected = 0;
      this.targetFlowers = 0;
      this.timeRemaining = 0;
    }

    startLevel(levelConfig) {
      this.status = GAME_STATES.PLAYING;
      this.flowersCollected = 0;
      this.targetFlowers = levelConfig.targetFlowers;
      this.timeRemaining = levelConfig.timeLimit;
    }

    addScore(points) {
      this.score += points;
      this.saveHighScore();
    }

    collectFlower(points) {
      this.flowersCollected += 1;
      this.addScore(points);
    }

    loseLife() {
      this.lives = Math.max(0, this.lives - 1);
      if (this.lives === 0) {
        this.status = GAME_STATES.GAME_OVER;
        this.saveHighScore();
      }
    }

    completeLevel() {
      // Time bonus for remaining seconds
      const timeBonus = Math.ceil(this.timeRemaining) * 5;
      this.addScore(timeBonus);

      if (this.currentLevelIndex + 1 >= this.totalLevels) {
        this.status = GAME_STATES.VICTORY;
      } else {
        this.status = GAME_STATES.LEVEL_COMPLETE;
      }
      return timeBonus;
    }

    advanceLevel() {
      this.currentLevelIndex += 1;
    }
  }

  ns.GAME_STATES = GAME_STATES;
  ns.GameState = GameState;
})(window.BeeKeeper);
