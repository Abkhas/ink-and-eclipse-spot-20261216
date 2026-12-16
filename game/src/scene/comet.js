// The comet: bright head, twin tails; tampering stretches or erases it.
import { disc, glow } from './brush.js';
export function paintComet(ctx, mut) {
  if (mut === 'missing') return;
  const tail = mut === 'stretched' ? 150 : 96;
  const tint = mut === 'colour' ? '140,230,170' : '240,217,154';
  for (const [dy, w, a] of [[0, 7, 0.5], [9, 4, 0.32]]) {
    const g = ctx.createLinearGradient(318, 58 + dy, 318 - tail, 58 + dy - tail * 0.36);
    g.addColorStop(0, `rgba(${tint},${a})`); g.addColorStop(1, `rgba(${tint},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(318, 58 + dy - w / 2);
    ctx.lineTo(318 - tail, 58 + dy - tail * 0.36);
    ctx.lineTo(318, 58 + dy + w / 2);
    ctx.closePath(); ctx.fill();
  }
  glow(ctx, 318, 58, 26, `rgba(${tint},0.5)`);
  disc(ctx, 318, 58, 6, '#fff8e6');
}
