// The gilt frame: double gold border, corner ornaments, name plaque below.
import { PANEL } from '../core/geometry.js';
import { INK } from '../core/palette.js';
import { letter } from '../core/text.js';
import { disc } from '../scene/brush.js';
export function drawPanelFrame(ctx, side, plaque) {
  const x = side === 'left' ? PANEL.leftX : PANEL.rightX;
  const y = PANEL.y, w = PANEL.w, h = PANEL.h;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  ctx.strokeStyle = INK.goldDim; ctx.lineWidth = 7; ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = INK.gold; ctx.lineWidth = 2.4; ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  ctx.strokeStyle = 'rgba(240,217,154,0.85)'; ctx.lineWidth = 1.4; ctx.strokeRect(x + 7, y + 7, w - 14, h - 14);
  for (const [cx, cy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) {
    disc(ctx, cx, cy, 7, INK.wall);
    disc(ctx, cx, cy, 5, INK.gold);
    disc(ctx, cx, cy, 2.2, '#241d33');
  }
  // plaque straddling the bottom border
  const pw = 118, px = x + w / 2 - pw / 2, py = y + h - 10;
  ctx.fillStyle = '#141c1c'; ctx.fillRect(px, py, pw, 19);
  ctx.strokeStyle = INK.goldDim; ctx.lineWidth = 1.4; ctx.strokeRect(px, py, pw, 19);
  letter(ctx, plaque, x + w / 2, py + 14, { size: 11.5, color: INK.gold, align: 'center', bold: true, spacing: 1.6 });
  ctx.restore();
}
