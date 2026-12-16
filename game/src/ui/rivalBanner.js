// The Eraser banner inside the tampered panel: who he is, what he costs you,
// and exactly when his cloth passes next.
import { INK, hexA } from '../core/palette.js';
import { letter } from '../core/text.js';
import { rr } from '../scene/brush.js';
import { clockText } from '../core/format.js';
import { ERASER } from '../data/eraser.js';
export function drawRivalBanner(ctx, hunt) {
  const x = 580, y = 74, w = 394, h = 56;
  ctx.save();
  ctx.fillStyle = 'rgba(8,10,16,0.82)'; rr(ctx, x, y, w, h, 28); ctx.fill();
  ctx.strokeStyle = hexA(INK.gold, 0.75); ctx.lineWidth = 1.6; rr(ctx, x, y, w, h, 28); ctx.stroke();
  letter(ctx, `◂  ${ERASER.banner}`, x + w / 2, y + 24,
    { size: 15, color: INK.cream, align: 'center', bold: true, spacing: 1 });
  letter(ctx, `${ERASER.warning} · next in ${clockText(hunt.eraserIn)}`,
    x + w / 2, y + 44, { size: 13, color: INK.lavender, align: 'center', italic: true });
  ctx.restore();
}
