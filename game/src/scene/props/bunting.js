// Festival bunting strung between tower and dome.
import { poly } from '../brush.js';
export function paintBunting(ctx) {
  const cols = ['#a33b2e', '#d7ba72', '#2e6e6a', '#b9a8d9'];
  ctx.strokeStyle = 'rgba(240,217,154,0.5)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(112, 252); ctx.quadraticCurveTo(160, 276, 206, 258); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const x = 112 + (206 - 112) * t, y = 252 + Math.sin(t * Math.PI) * 15 + t * 6;
    poly(ctx, [[x - 6, y], [x + 6, y], [x, y + 12]], cols[i % 4]);
  }
}
