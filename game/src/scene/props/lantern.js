// Terrace lanterns on posts: three brass rings hang below the left one.
import { disc, ring, strokeLine, glow, rr } from '../brush.js';
export function paintLantern(ctx, x, y, mut, wing) {
  strokeLine(ctx, x, y + 62, x, y - 18, '#2c2440', 5);
  strokeLine(ctx, x - 12, y + 62, x + 12, y + 62, '#2c2440', 5);
  const lit = mut !== 'darkened' && mut !== 'missing';
  if (mut === 'missing') return;
  if (lit) glow(ctx, x, y, 44, 'rgba(240,201,106,0.4)');
  ctx.fillStyle = '#241d33'; rr(ctx, x - 11, y - 18, 22, 30, 5); ctx.fill();
  ctx.fillStyle = lit ? '#f6d98a' : '#3a3350'; rr(ctx, x - 8, y - 15, 16, 24, 4); ctx.fill();
  ctx.strokeStyle = mut === 'gilded' ? '#f0d99a' : wing.accent; ctx.lineWidth = 2;
  rr(ctx, x - 11, y - 18, 22, 30, 5); ctx.stroke();
  strokeLine(ctx, x, y - 18, x, y - 26, wing.accent, 2.5);
  disc(ctx, x, y - 28, 3, wing.accent);
  if (mut === 'doubled') paintLanternTwin(ctx, x + 26, y + 6, wing);
}
function paintLanternTwin(ctx, x, y, wing) {
  glow(ctx, x, y, 36, 'rgba(240,201,106,0.35)');
  ctx.fillStyle = '#f6d98a'; rr(ctx, x - 8, y - 14, 16, 22, 4); ctx.fill();
  ctx.strokeStyle = wing.accent; ctx.lineWidth = 2; rr(ctx, x - 11, y - 17, 22, 28, 5); ctx.stroke();
}
// The hanging rings under the left lantern: three in the original, two tampered.
export function paintLanternRings(ctx, mut) {
  const rings = mut === 'count' ? 2 : 3;
  for (let i = 0; i < rings; i++) {
    ring(ctx, 44, 352 + i * 13, 6.5, '#d7ba72', 2.6);
  }
}
