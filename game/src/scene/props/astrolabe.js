// The great astrolabe: nested brass rings on a stone plinth.
import { disc, ring, strokeLine } from '../brush.js';
export function paintAstrolabe(ctx, wing, mut) {
  const cx = 348, cy = 392;
  ctx.fillStyle = '#3a3350'; ctx.fillRect(cx - 26, cy + 26, 52, 16);
  ctx.fillStyle = wing.accent; ctx.fillRect(cx - 26, cy + 26, 52, 3);
  const brass = mut === 'gilded' ? '#f0d99a' : '#b08a4a';
  ring(ctx, cx, cy, 27, brass, 4);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(mut === 'turned' ? 0.9 : 0.35);
  ctx.beginPath(); ctx.ellipse(0, 0, 27, 10, 0, 0, Math.PI * 2);
  ctx.strokeStyle = brass; ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(mut === 'turned' ? -0.4 : -0.8);
  ctx.beginPath(); ctx.ellipse(0, 0, 20, 7, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a683a'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.restore();
  strokeLine(ctx, cx - 27, cy, cx + 27, cy, brass, 2);
  disc(ctx, cx, cy, 6, '#2c3652'); disc(ctx, cx, cy, 3.4, '#f0d99a');
  disc(ctx, cx + 19, cy - 19, 4, '#9fd8e8');
  if (mut === 'cracked') {
    strokeLine(ctx, cx - 20, cy - 18, cx - 8, cy - 4, '#f6f1e2', 1.6);
    strokeLine(ctx, cx - 8, cy - 4, cx - 14, cy + 10, '#f6f1e2', 1.6);
  }
}
