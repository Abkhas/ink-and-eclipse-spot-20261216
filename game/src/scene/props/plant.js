// Potted terrace plants flanking the chart table.
import { disc, poly } from '../brush.js';
function onePlant(ctx, x, y, s, wrapped) {
  poly(ctx, [[x - 11 * s, y], [x + 11 * s, y], [x + 8 * s, y + 18 * s], [x - 8 * s, y + 18 * s]], '#8a5a4a');
  ctx.fillStyle = '#6e4538'; ctx.fillRect(x - 12 * s, y - 4 * s, 24 * s, 5 * s);
  for (const [dx, dy, r] of [[-9, -14, 9], [0, -22, 11], [9, -13, 9], [-4, -8, 8], [5, -7, 8]]) {
    disc(ctx, x + dx * s, y + dy * s, r * s, '#3f6e4a');
  }
  for (const [dx, dy] of [[-6, -18], [4, -24], [9, -10]]) disc(ctx, x + dx * s, y + dy * s, 2.6 * s, '#e8a0b4');
  if (wrapped) { ctx.fillStyle = 'rgba(185,168,217,0.75)'; ctx.fillRect(x - 13 * s, y - 16 * s, 26 * s, 12 * s); }
}
export function paintPlant(ctx, mut) {
  onePlant(ctx, 30, 416, mut === 'shrunk' ? 0.62 : 1, mut === 'wrapped');
  if (mut === 'extra') onePlant(ctx, 66, 424, 0.8, false);
}
