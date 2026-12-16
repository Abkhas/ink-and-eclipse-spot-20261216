// The brass telescope on its tripod, aimed through the dome slit.
import { strokeLine, disc } from '../brush.js';
export function paintTelescope(ctx, wing, mut) {
  const dir = mut === 'turned' ? -1 : 1;
  const dip = mut === 'tilted' ? 0.34 : 0;
  ctx.save(); ctx.translate(272, 252);
  strokeLine(ctx, 0, 0, -16, 40, '#3a2f22', 4);
  strokeLine(ctx, 0, 0, 16, 40, '#3a2f22', 4);
  strokeLine(ctx, 0, 0, 0, 42, '#3a2f22', 4);
  ctx.rotate(dir * (-0.62 + dip));
  const body = mut === 'gilded' ? '#f0d99a' : '#b08a4a';
  ctx.fillStyle = body; ctx.fillRect(-6, -8, 58 * dir, 15);
  ctx.fillStyle = '#8a683a'; ctx.fillRect(38 * dir, -10, 14 * dir, 19);
  ctx.fillStyle = '#2c3652'; ctx.fillRect(50 * dir, -8, 4 * dir, 15);
  ctx.fillStyle = '#6e532c'; ctx.fillRect(-16 * dir, -5, 10 * dir, 9);
  disc(ctx, 0, 0, 6, wing.accent);
  ctx.restore();
}
