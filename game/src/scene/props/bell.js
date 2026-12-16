// The small archive bell in its arch on the right house.
import { disc, strokeLine } from '../brush.js';
export function paintBell(ctx, wing, mut) {
  ctx.fillStyle = '#241d33';
  ctx.beginPath(); ctx.moveTo(314, 292); ctx.lineTo(314, 262);
  ctx.quadraticCurveTo(330, 246, 346, 262); ctx.lineTo(346, 292); ctx.closePath(); ctx.fill();
  if (mut === 'missing') return;
  ctx.save(); ctx.translate(330, 256);
  if (mut === 'tilted') ctx.rotate(0.28);
  strokeLine(ctx, 0, 0, 0, 6, wing.accent, 2.5);
  ctx.fillStyle = '#c9a45c';
  ctx.beginPath(); ctx.moveTo(-9, 24); ctx.quadraticCurveTo(-9, 8, 0, 6);
  ctx.quadraticCurveTo(9, 8, 9, 24); ctx.closePath(); ctx.fill();
  ctx.fillRect(-11, 24, 22, 4);
  disc(ctx, 0, 31, 3.4, '#8a683a');
  if (mut === 'sealed') disc(ctx, 0, 18, 5.5, '#a33b2e');
  ctx.restore();
}
