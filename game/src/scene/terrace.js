// The terrace floor: stone flags, a worn rug of light, the railing shadow.
import { mixHex } from '../core/palette.js';
export function paintTerrace(ctx, wing) {
  ctx.fillStyle = mixHex(wing.hill, '#000000', 0.15); ctx.fillRect(0, 392, 444, 51);
  ctx.strokeStyle = 'rgba(215,186,114,0.16)'; ctx.lineWidth = 1;
  for (let x = 0; x <= 444; x += 37) { ctx.beginPath(); ctx.moveTo(x, 392); ctx.lineTo(x - 10, 443); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, 392); ctx.lineTo(444, 392);
  ctx.strokeStyle = 'rgba(215,186,114,0.4)'; ctx.lineWidth = 2; ctx.stroke();
  const g = ctx.createRadialGradient(222, 420, 10, 222, 420, 260);
  g.addColorStop(0, 'rgba(240,201,106,0.13)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 380, 444, 63);
}
