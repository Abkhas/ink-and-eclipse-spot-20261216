// The chart table: a star chart spread under the candle, dividers beside it.
import { disc, strokeLine } from '../brush.js';
export function paintChartTable(ctx, mut) {
  const dx = mut === 'moved' ? 14 : 0;
  ctx.fillStyle = '#4a3626'; ctx.fillRect(64, 408, 92, 8);
  ctx.fillRect(70, 416, 7, 26); ctx.fillRect(143, 416, 7, 26);
  ctx.save(); ctx.translate(dx, 0); ctx.rotate(-0.03);
  ctx.fillStyle = '#e9dcbc'; ctx.fillRect(72, 384, 64, 26);
  ctx.strokeStyle = '#b09a6a'; ctx.lineWidth = 1.5; ctx.strokeRect(72, 384, 64, 26);
  if (mut !== 'blank') {
    ctx.strokeStyle = mut === 'pattern' ? '#a33b2e' : 'rgba(74,66,96,0.65)'; ctx.lineWidth = 1;
    if (mut === 'pattern') {
      for (let x = 78; x < 134; x += 8) { ctx.beginPath(); ctx.moveTo(x, 386); ctx.lineTo(x, 408); ctx.stroke(); }
    } else {
      ctx.beginPath(); ctx.arc(104, 397, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(104, 397, 6, 0, Math.PI * 2); ctx.stroke();
      for (const [x, y] of [[84, 390], [122, 388], [128, 404], [88, 405]]) disc(ctx, x, y, 1.8, '#4a4260');
      strokeLine(ctx, 84, 390, 104, 397, 'rgba(74,66,96,0.6)', 1);
      strokeLine(ctx, 104, 397, 122, 388, 'rgba(74,66,96,0.6)', 1);
    }
  }
  ctx.restore();
  strokeLine(ctx, 142, 384, 152, 406, '#b08a4a', 2.5); // dividers
  strokeLine(ctx, 142, 384, 134, 406, '#b08a4a', 2.5);
  disc(ctx, 142, 384, 3, '#d7ba72');
}
