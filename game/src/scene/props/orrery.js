// The orrery in the chart-room window: planets on brass arms.
import { disc, ring, strokeLine, glow } from '../brush.js';
export function paintOrrery(ctx, mut) {
  const cx = 262, cy = 330;
  glow(ctx, cx, cy, 40, 'rgba(185,168,217,0.25)');
  ring(ctx, cx, cy, 24, 'rgba(215,186,114,0.6)', 1.6, [4, 4]);
  ring(ctx, cx, cy, 15, 'rgba(215,186,114,0.45)', 1.4, [3, 4]);
  disc(ctx, cx, cy, 6, '#f0c96a');
  const drift = mut === 'moved' ? 0.8 : 0;
  const planets = [
    [cx + 15, cy - 4, 3.4, '#9fd8e8'],
    [cx - 20, cy + 13, mut === 'shrunk' ? 2.2 : 4.4, '#f2a65a'],
    [cx + Math.cos(2.4 + drift) * 24, cy + Math.sin(2.4 + drift) * 24, 3.8, '#b9a8d9'],
  ];
  if (mut === 'doubled') planets.push([cx - 8, cy - 22, 3.2, '#a8d9a0']);
  for (const [x, y, r, c] of planets) { strokeLine(ctx, cx, cy, x, y, 'rgba(176,138,74,0.7)', 1.6); disc(ctx, x, y, r, c); }
}
