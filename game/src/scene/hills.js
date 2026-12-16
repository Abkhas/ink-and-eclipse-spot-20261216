// Distant hills and a far shore of tiny lit windows behind the terrace.
import { mulberry32 } from '../core/rng.js';
export function paintHills(ctx, wing, seed) {
  ctx.fillStyle = wing.hill;
  ctx.beginPath(); ctx.moveTo(0, 272);
  ctx.quadraticCurveTo(90, 238, 180, 262);
  ctx.quadraticCurveTo(280, 286, 360, 258);
  ctx.quadraticCurveTo(410, 244, 444, 260);
  ctx.lineTo(444, 443); ctx.lineTo(0, 443); ctx.closePath(); ctx.fill();
  const rng = mulberry32(seed ^ 0x1111);
  ctx.fillStyle = 'rgba(240,217,154,0.8)';
  for (let i = 0; i < 26; i++) ctx.fillRect(rng() * 444, 262 + rng() * 26, 2.4, 3.2);
}
