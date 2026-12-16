// The loupe (Z): a 2.2× glass that follows the cursor over either chart.
import { ring, strokeLine } from '../scene/brush.js';
import { INK } from '../core/palette.js';
import { panelSceneOrigin, pointInPanel, SCENE } from '../core/geometry.js';
export function drawLoupe(ctx, hunt, mouse, renderPanel) {
  if (!hunt.loupe) return;
  const at = hunt.loupeAt || mouse;
  if (!at) return;
  const side = pointInPanel(at.x, at.y, 'right') ? 'right' : 'left';
  const o = panelSceneOrigin(side);
  const R = 74, zoom = 2.2;
  ctx.save();
  ctx.beginPath(); ctx.arc(at.x, at.y, R, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = INK.wall; ctx.fillRect(at.x - R, at.y - R, R * 2, R * 2);
  ctx.translate(at.x, at.y); ctx.scale(zoom, zoom);
  ctx.translate(-at.x, -at.y);
  renderPanel(ctx, side);
  ctx.restore();
  ring(ctx, at.x, at.y, R + 3, 'rgba(10,17,17,0.6)', 8);
  ring(ctx, at.x, at.y, R, INK.gold, 3.4);
  strokeLine(ctx, at.x + R * 0.72, at.y + R * 0.72, at.x + R * 0.72 + 26, at.y + R * 0.72 + 26, '#8a683a', 9);
  void SCENE;
}
