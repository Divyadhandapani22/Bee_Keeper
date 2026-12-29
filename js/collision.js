/**
 * Collision detection helpers for circles, rectangles, and canvas bounds.
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  const Collision = {
    circleCircle(a, b) {
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const radiusSum = a.radius + b.radius;
      return dx * dx + dy * dy <= radiusSum * radiusSum;
    },

    circleRect(circle, rect) {
      const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width));
      const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height));
      const dx = circle.x - closestX;
      const dy = circle.y - closestY;
      return dx * dx + dy * dy <= circle.radius * circle.radius;
    },

    clampCircleToBounds(entity, width, height) {
      entity.x = Math.max(entity.radius, Math.min(width - entity.radius, entity.x));
      entity.y = Math.max(entity.radius, Math.min(height - entity.radius, entity.y));
    },

    distance(x1, y1, x2, y2) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      return Math.hypot(dx, dy);
    }
  };

  ns.Collision = Collision;
})(window.BeeKeeper);
