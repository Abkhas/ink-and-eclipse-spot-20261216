// The weathervane cockerel on the tower roof.
import { strokeLine, poly, disc } from '../brush.js';
export function paintWeathervane(ctx, wing, mut) {
  const dir = (mut === 'turned' || mut === 'mirrored') ? -1 : 1;
  ctx.save(); ctx.translate(70, 196);
  if (mut === 'tilted') ctx.rotate(0.22);
  strokeLine(ctx, 0, 14, 0, -16, wing.accent, 2.5);
  strokeLine(ctx, -18, 8, 18, 8, wing.accent, 2);
  disc(ctx, -18, 8, 3, wing.accent); disc(ctx, 18, 8, 3, wing.accent);
  ctx.scale(dir, 1);
  poly(ctx, [[-4, -16], [10, -22], [16, -14], [8, -8], [-8, -8]], wing.accent); // body
  poly(ctx, [[-6, -14], [-20, -26], [-16, -10]], wing.accent); // tail feathers
  disc(ctx, 14, -20, 4.5, wing.accent);
  poly(ctx, [[17, -21], [24, -19], [17, -16]], '#d84a3a'); // beak
  ctx.restore();
}
