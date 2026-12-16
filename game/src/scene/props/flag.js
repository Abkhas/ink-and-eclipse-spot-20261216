// The terrace flag: gold star on deep red, striped in the original.
import { strokeLine, poly, disc } from '../brush.js';
export function paintFlag(ctx, mut) {
  ctx.save(); ctx.translate(336, 250);
  if (mut === 'tilted') ctx.rotate(0.16);
  strokeLine(ctx, 0, 34, 0, -30, '#8a683a', 3.5);
  disc(ctx, 0, -32, 3.5, '#d7ba72');
  const cloth = mut === 'colour' ? '#2e6e6a' : '#a33b2e';
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.quadraticCurveTo(18, -34, 34, -27);
  ctx.quadraticCurveTo(18, -20, 0, -15);
  ctx.closePath(); ctx.fillStyle = cloth; ctx.fill();
  if (mut !== 'pattern') {
    ctx.beginPath();
    ctx.moveTo(0, -24); ctx.quadraticCurveTo(18, -27, 34, -23);
    ctx.lineTo(34, -20); ctx.quadraticCurveTo(18, -23, 0, -20);
    ctx.closePath(); ctx.fillStyle = '#f2e7cd'; ctx.fill();
  }
  disc(ctx, 10, -23, 3, '#f0d99a');
  ctx.restore();
  poly(ctx, [[330, 284], [342, 284], [336, 272]], '#3a2f22');
}
