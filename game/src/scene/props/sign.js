// The hanging archive sign: a painted star-chart plaque on chains.
import { rr, disc, strokeLine } from '../brush.js';
export function paintSign(ctx, wing, mut) {
  strokeLine(ctx, 338, 272, 344, 288, '#8a683a', 2);
  strokeLine(ctx, 374, 272, 368, 288, '#8a683a', 2);
  ctx.save();
  if (mut === 'swapped') { ctx.translate(712, 0); ctx.scale(-1, 1); }
  ctx.fillStyle = '#2c2440'; rr(ctx, 336, 288, 40, 30, 4); ctx.fill();
  ctx.strokeStyle = wing.accent; ctx.lineWidth = 2; rr(ctx, 336, 288, 40, 30, 4); ctx.stroke();
  if (mut !== 'blank') {
    disc(ctx, 348, 300, 4, '#f0d99a');
    disc(ctx, 364, 296, 2.4, '#f6f1e2'); disc(ctx, 358, 308, 2, '#f6f1e2');
    strokeLine(ctx, 348, 300, 364, 296, 'rgba(185,168,217,0.8)', 1.2);
    strokeLine(ctx, 348, 300, 358, 308, 'rgba(185,168,217,0.8)', 1.2);
  }
  if (mut === 'sealed') disc(ctx, 368, 312, 6, '#a33b2e');
  ctx.restore();
}
