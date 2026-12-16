// Chimney smoke: three soft rings drifting up and away.
import { disc } from '../brush.js';
export function paintSmoke(ctx, mut) {
  if (mut === 'missing') return;
  const rings = mut === 'count' ? 2 : 3;
  const alpha = mut === 'faded' ? 0.12 : 0.4;
  for (let i = 0; i < rings; i++) {
    const x = 392 + i * 13, y = 214 - i * 17, r = 7 + i * 3.5;
    disc(ctx, x, y, r, `rgba(220,216,235,${alpha})`);
    disc(ctx, x + r * 0.55, y + 2, r * 0.7, `rgba(220,216,235,${alpha * 0.8})`);
  }
}
