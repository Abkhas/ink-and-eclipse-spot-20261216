// Chimney and its three pots; the count slip removes one.
import { rr } from '../brush.js';
export function paintChimney(ctx, wing, mut) {
  ctx.fillStyle = '#5a4250'; ctx.fillRect(378, 240, 30, 34);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(378, 240, 8, 34);
  const pots = mut === 'count' ? 2 : 3;
  for (let i = 0; i < pots; i++) {
    const x = 380 + i * 10, h = mut === 'shrunk' && i === 1 ? 9 : 15;
    ctx.fillStyle = '#8a5a4a'; rr(ctx, x, 240 - h, 7, h, 2); ctx.fill();
    ctx.fillStyle = mut === 'pattern' ? '#d7ba72' : '#6e4538';
    ctx.fillRect(x, 240 - h, 7, 3);
  }
  ctx.fillStyle = wing.accent; ctx.fillRect(376, 238, 34, 3);
}
