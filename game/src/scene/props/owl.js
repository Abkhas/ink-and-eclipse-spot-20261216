// The owl on the tower ledge, watching the hunt.
import { disc, poly } from '../brush.js';
export function paintOwl(ctx, mut) {
  if (mut === 'missing') return;
  const dir = mut === 'turned' ? -1 : 1;
  ctx.save(); ctx.translate(112, 228); ctx.scale(dir, 1);
  ctx.fillStyle = '#6e5a44';
  ctx.beginPath(); ctx.ellipse(0, 4, 11, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = mut === 'colour' ? '#a34a6e' : '#c9b18c';
  ctx.beginPath(); ctx.ellipse(0, 8, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
  poly(ctx, [[-10, -12], [-4, -6], [-12, -4]], '#6e5a44');
  poly(ctx, [[10, -12], [4, -6], [12, -4]], '#6e5a44');
  disc(ctx, -4.5, -6, 4.6, '#f2e7cd'); disc(ctx, 4.5, -6, 4.6, '#f2e7cd');
  disc(ctx, -4.5, -6, 2.2, '#1c1626'); disc(ctx, 4.5, -6, 2.2, '#1c1626');
  poly(ctx, [[-2, -2], [2, -2], [0, 2]], '#e08a3c');
  ctx.restore();
}
