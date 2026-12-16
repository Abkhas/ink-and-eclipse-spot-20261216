// The terrace railing with its five brass finials.
import { disc, strokeLine } from '../brush.js';
export function paintRailing(ctx, wing, mut) {
  strokeLine(ctx, 0, 386, 444, 386, '#2c2440', 5);
  strokeLine(ctx, 0, 386, 444, 386, 'rgba(215,186,114,0.35)', 1.6);
  for (let x = 8; x < 444; x += 24) strokeLine(ctx, x, 386, x, 408, '#2c2440', 3.5);
  const finials = [36, 132, 228, 324, 414];
  finials.forEach((x, i) => {
    if (mut === 'count' && i === 4) return;
    if (mut === 'missing' && i === 2) return;
    const gold = mut === 'gilded' && i === 4;
    disc(ctx, x, 378, gold ? 7 : 5.5, gold ? '#f0d99a' : wing.accent);
    strokeLine(ctx, x, 384, x, 390, '#2c2440', 4);
  });
}
