// The terrace buildings: clock tower left, domed chart room centre, house right.
import { poly, rr } from './brush.js';
import { mixHex } from '../core/palette.js';
export function paintBuildings(ctx, wing) {
  // left clock tower
  ctx.fillStyle = wing.wall; ctx.fillRect(28, 238, 84, 205);
  ctx.fillStyle = mixHex(wing.wall, '#000000', 0.25); ctx.fillRect(28, 238, 14, 205);
  poly(ctx, [[20, 242], [70, 198], [120, 242]], wing.roof);
  ctx.fillStyle = wing.accent; ctx.fillRect(24, 240, 92, 4);
  // centre domed chart room
  ctx.fillStyle = mixHex(wing.wall, '#ffffff', 0.06); ctx.fillRect(128, 292, 180, 151);
  ctx.fillStyle = mixHex(wing.wall, '#000000', 0.2); ctx.fillRect(128, 292, 16, 151);
  ctx.fillStyle = wing.roof; ctx.fillRect(120, 284, 196, 10);
  // right house
  ctx.fillStyle = mixHex(wing.wall, '#000000', 0.08); ctx.fillRect(318, 268, 112, 175);
  poly(ctx, [[310, 272], [374, 228], [438, 272]], wing.roof);
  ctx.fillStyle = wing.accent; ctx.fillRect(314, 270, 120, 4);
  // stone courses
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1;
  for (let y = 312; y < 443; y += 22) {
    ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(430, y); ctx.stroke();
  }
  rr(ctx, 128, 292, 180, 151, 2); ctx.strokeStyle = 'rgba(215,186,114,0.25)'; ctx.stroke();
}
