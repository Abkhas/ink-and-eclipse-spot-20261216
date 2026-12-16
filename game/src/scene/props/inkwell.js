// Inkwell and quill on the chart table.
import { disc, strokeLine } from '../brush.js';
export function paintInkwell(ctx) {
  ctx.fillStyle = '#241d33'; ctx.fillRect(58, 398, 13, 11);
  disc(ctx, 64.5, 398, 5, '#141c2c');
  strokeLine(ctx, 66, 396, 80, 376, '#f2e7cd', 2.6);
  ctx.fillStyle = 'rgba(242,231,205,0.85)';
  ctx.beginPath(); ctx.moveTo(80, 376); ctx.quadraticCurveTo(88, 384, 74, 392);
  ctx.quadraticCurveTo(76, 382, 80, 376); ctx.fill();
}
