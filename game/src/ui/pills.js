// Pills: the COUNT slip label in-scene, and the two tool pills in the footer.
import { INK } from '../core/palette.js';
import { letter, measure } from '../core/text.js';
import { rr, ring, strokeLine } from '../scene/brush.js';
export function drawCountPill(ctx, pill) {
  const labelW = measure(ctx, pill.label, 11, false, true) + 18;
  const textW = measure(ctx, pill.text, 13.5, true) + 20;
  const w = labelW + textW, h = 26;
  const x = Math.min(Math.max(pill.x - w / 2, 536), 980 - w), y = pill.y;
  ctx.save();
  ctx.fillStyle = 'rgba(8,10,16,0.88)'; rr(ctx, x, y, w, h, 13); ctx.fill();
  ctx.strokeStyle = 'rgba(215,186,114,0.8)'; ctx.lineWidth = 1.4; rr(ctx, x, y, w, h, 13); ctx.stroke();
  ctx.fillStyle = INK.gold; rr(ctx, x + 3, y + 3, labelW - 6, h - 6, 10); ctx.fill();
  letter(ctx, pill.label, x + labelW / 2, y + 17.5, { size: 11, color: '#241d33', align: 'center', bold: true });
  letter(ctx, pill.text, x + labelW + 8, y + 18, { size: 13.5, color: INK.cream, italic: true });
  ctx.restore();
}
export function drawToolPill(ctx, x, y, w, title, sub, active, icon) {
  ctx.save();
  ctx.fillStyle = active ? '#3d2f5e' : 'rgba(20,28,28,0.9)';
  rr(ctx, x, y, w, 53, 26); ctx.fill();
  ctx.strokeStyle = active ? INK.lavender : 'rgba(215,186,114,0.65)';
  ctx.lineWidth = 1.6; rr(ctx, x, y, w, 53, 26); ctx.stroke();
  letter(ctx, title, x + 16, y + 24, { size: 12.5, color: INK.cream, bold: true, spacing: 0.3 });
  letter(ctx, sub, x + 17, y + 42, { size: 11.5, color: INK.muted });
  if (icon === 'lamp') {
    ctx.fillStyle = active ? INK.lavender : '#4a4260';
    ctx.beginPath(); ctx.arc(x + w - 14, y + 26, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#141c1c';
    ctx.beginPath(); ctx.arc(x + w - 17, y + 23.5, 5.2, 0, Math.PI * 2); ctx.fill();
  } else {
    ring(ctx, x + w - 26, y + 23, 10, INK.gold, 2.6);
    strokeLine(ctx, x + w - 19, y + 31, x + w - 12, y + 39, INK.gold, 3.4);
  }
  ctx.restore();
}
