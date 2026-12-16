// Roof tiles on the tower slope; pattern and shadow slips hide here.
import { poly } from '../brush.js';
export function paintRoofTiles(ctx, wing, mut) {
  ctx.save();
  ctx.beginPath(); ctx.moveTo(20, 242); ctx.lineTo(70, 198); ctx.lineTo(120, 242); ctx.closePath(); ctx.clip();
  ctx.strokeStyle = mut === 'pattern' ? 'rgba(240,217,154,0.55)' : 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  const step = mut === 'pattern' ? 9 : 13;
  for (let y = 200; y < 246; y += step) { ctx.beginPath(); ctx.moveTo(14, y); ctx.lineTo(126, y); ctx.stroke(); }
  for (let x = 24; x < 122; x += step) { ctx.beginPath(); ctx.moveTo(x, 196); ctx.lineTo(x - 8, 246); ctx.stroke(); }
  if (mut === 'shadow') poly(ctx, [[70, 198], [120, 242], [70, 242]], 'rgba(0,0,0,0.4)');
  if (mut === 'faded') { ctx.fillStyle = 'rgba(220,216,235,0.28)'; ctx.fillRect(14, 196, 112, 50); }
  ctx.restore();
}
