// Rolled charts leaning by the archive door.
import { disc } from '../brush.js';
export function paintScrolls(ctx) {
  for (const [x, tilt, c] of [[322, 0.16, '#e9dcbc'], [330, 0.3, '#dcc9a0'], [314, 0.02, '#f2e7cd']]) {
    ctx.save(); ctx.translate(x, 392); ctx.rotate(tilt);
    ctx.fillStyle = c; ctx.fillRect(-4, -42, 8, 42);
    disc(ctx, 0, -42, 4, '#cbb98c');
    ctx.fillStyle = '#a33b2e'; ctx.fillRect(-4, -26, 8, 4);
    ctx.restore();
  }
}
