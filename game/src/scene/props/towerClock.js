// The tower clock: gold ring, cream face, hands at ten past nine.
import { disc, ring, strokeLine } from '../brush.js';
export function paintTowerClock(ctx, wing, mut) {
  disc(ctx, 70, 262, 21, '#241d33');
  disc(ctx, 70, 262, 18, mut === 'blank' ? '#3a3350' : mut === 'darkened' ? '#8d8266' : '#f2e7cd');
  ring(ctx, 70, 262, 20, wing.accent, 3);
  if (mut !== 'blank') {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      disc(ctx, 70 + Math.sin(a) * 14.5, 262 - Math.cos(a) * 14.5, i % 3 === 0 ? 1.8 : 1, '#4a3d28');
    }
    const hour = mut === 'numeral' ? 8 : 9;
    const ha = ((hour % 12) / 12) * Math.PI * 2, ma = (10 / 60) * Math.PI * 2;
    strokeLine(ctx, 70, 262, 70 + Math.sin(ha) * 9, 262 - Math.cos(ha) * 9, '#33291a', 3);
    strokeLine(ctx, 70, 262, 70 + Math.sin(ma) * 14, 262 - Math.cos(ma) * 14, '#33291a', 2);
    disc(ctx, 70, 262, 2.4, '#a33b2e');
  }
}
