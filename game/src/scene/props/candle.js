// The table candle in its brass holder; tampering doubles or snuffs it.
import { disc, glow } from '../brush.js';
function oneCandle(ctx, x, y, lit) {
  if (lit) glow(ctx, x, y - 16, 30, 'rgba(240,180,90,0.45)');
  ctx.fillStyle = '#f2e7cd'; ctx.fillRect(x - 4, y - 14, 8, 16);
  ctx.fillStyle = '#b08a4a'; ctx.fillRect(x - 8, y + 2, 16, 4);
  if (lit) {
    ctx.fillStyle = '#f6a83c';
    ctx.beginPath(); ctx.ellipse(x, y - 19, 3.4, 6, 0, 0, Math.PI * 2); ctx.fill();
    disc(ctx, x, y - 17, 1.8, '#fff3cf');
  }
}
export function paintCandle(ctx, mut) {
  if (mut === 'missing') return;
  oneCandle(ctx, 152, 392, mut !== 'darkened');
  if (mut === 'doubled') oneCandle(ctx, 168, 396, true);
}
