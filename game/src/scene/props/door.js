// The archive door: arched, brass-knobbed, ivy at its foot.
import { disc, strokeLine } from '../brush.js';
export function paintDoor(ctx, wing, mut) {
  const x = 288, y = 318, w = 26, h = 62;
  ctx.fillStyle = '#241d33';
  ctx.beginPath(); ctx.moveTo(x - 3, y + h); ctx.lineTo(x - 3, y + 10);
  ctx.quadraticCurveTo(x + w / 2, y - 14, x + w + 3, y + 10);
  ctx.lineTo(x + w + 3, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mut === 'colour' ? '#2e6e6a' : '#6e3b2e';
  ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + 10);
  ctx.quadraticCurveTo(x + w / 2, y - 10, x + w, y + 10);
  ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  strokeLine(ctx, x + w / 2, y + 2, x + w / 2, y + h, 'rgba(0,0,0,0.35)', 2);
  disc(ctx, x + w - 6, y + 34, 3, wing.accent);
  if (mut === 'sealed') { disc(ctx, x + w / 2, y + 30, 7, '#a33b2e'); disc(ctx, x + w / 2, y + 30, 3.5, '#c4553f'); }
  if (mut === 'wrapped') {
    ctx.strokeStyle = '#4a7a52'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 2, y + h);
    ctx.quadraticCurveTo(x + w + 4, y + 30, x + 2, y + 6); ctx.stroke();
    for (const [lx, ly] of [[x + 4, y + 44], [x + w, y + 30], [x + 8, y + 16]]) disc(ctx, lx, ly, 4, '#5c9468');
  }
}
