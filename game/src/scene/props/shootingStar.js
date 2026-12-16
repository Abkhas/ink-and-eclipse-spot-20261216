// A faint shooting star, seeded per chart, in the upper sky.
import { mulberry32 } from '../../core/rng.js';
import { disc } from '../brush.js';
export function paintShootingStar(ctx, seed) {
  const rng = mulberry32(seed ^ 0x5eed);
  const x = 120 + rng() * 240, y = 30 + rng() * 60;
  const g = ctx.createLinearGradient(x, y, x - 52, y + 20);
  g.addColorStop(0, 'rgba(246,241,226,0.85)'); g.addColorStop(1, 'rgba(246,241,226,0)');
  ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 52, y + 20); ctx.stroke();
  disc(ctx, x, y, 2.2, '#fff8e6');
}
