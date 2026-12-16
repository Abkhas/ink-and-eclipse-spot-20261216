// The night sky: wing-tinted gradient, a low horizon glow, thin cloud bands.
import { hexA } from '../core/palette.js';
export function paintSky(ctx, wing) {
  const g = ctx.createLinearGradient(0, 0, 0, 443);
  g.addColorStop(0, wing.sky[0]); g.addColorStop(0.55, wing.sky[1]); g.addColorStop(1, wing.hill);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 444, 443);
  const horizon = ctx.createRadialGradient(222, 300, 20, 222, 300, 340);
  horizon.addColorStop(0, hexA(wing.accent, 0.16)); horizon.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = horizon; ctx.fillRect(0, 0, 444, 443);
  ctx.fillStyle = 'rgba(240,235,255,0.035)';
  for (const [x, y, w] of [[80, 140, 130], [320, 128, 140], [190, 182, 170]]) {
    ctx.beginPath(); ctx.ellipse(x, y, w / 2, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 24, y - 5, w / 3.4, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
}
