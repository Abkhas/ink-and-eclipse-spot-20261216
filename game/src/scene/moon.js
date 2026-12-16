// The moon: crescent in the original; the tampered copy may show another phase.
import { disc, glow } from './brush.js';
export function paintMoon(ctx, mut, skyTop) {
  glow(ctx, 72, 66, 58, 'rgba(240,217,154,0.28)');
  disc(ctx, 72, 66, 24, '#f2e7cd');
  ctx.fillStyle = 'rgba(180,160,120,0.35)';
  for (const [x, y, r] of [[62, 58, 4], [80, 74, 3], [70, 80, 2.4]]) disc(ctx, x, y, r, 'rgba(180,160,120,0.35)');
  const bite = mut === 'phase' ? 6 : mut === 'mirrored' ? -13 : 13;
  disc(ctx, 72 + bite, 60, 21, skyTop);
  if (mut === 'faded') { ctx.fillStyle = 'rgba(23,31,48,0.45)'; ctx.beginPath(); ctx.arc(72, 66, 25, 0, Math.PI * 2); ctx.fill(); }
}
