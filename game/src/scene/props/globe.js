// A celestial globe on the chart-room sill.
import { disc, ring, strokeLine } from '../brush.js';
export function paintGlobe(ctx) {
  const x = 392, y = 356;
  disc(ctx, x, y, 15, '#2c4a68');
  ring(ctx, x, y, 15, '#b08a4a', 2);
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.4);
  ctx.beginPath(); ctx.ellipse(0, 0, 15, 5.5, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(240,217,154,0.7)'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
  for (const [dx, dy] of [[-6, -4], [4, 2], [-2, 7]]) disc(ctx, x + dx, y + dy, 1.7, '#f6f1e2');
  strokeLine(ctx, x, y + 15, x, y + 22, '#8a683a', 3);
  ctx.fillStyle = '#4a3626'; ctx.fillRect(x - 11, y + 22, 22, 4);
}
