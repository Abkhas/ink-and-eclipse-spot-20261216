// The charted constellation: seven stars joined by hairlines, one tamperable.
import { disc, strokeLine, glow } from './brush.js';
const PTS = [[150, 58], [178, 44], [204, 66], [196, 96], [226, 104], [248, 82], [238, 52]];
export function paintConstellation(ctx, mut) {
  let pts = PTS.map((p) => p.slice());
  if (mut === 'missing') pts = pts.filter((_, i) => i !== 3);
  if (mut === 'extra') pts = [...pts, [214, 126]];
  if (mut === 'moved') pts[4] = [pts[4][0] + 16, pts[4][1] + 10];
  ctx.save();
  ctx.strokeStyle = 'rgba(185,168,217,0.55)'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke(); ctx.restore();
  for (const [x, y] of pts) { glow(ctx, x, y, 11, 'rgba(220,210,255,0.35)'); disc(ctx, x, y, 2.6, '#f6f1e2'); }
  strokeLine(ctx, 196, 96, 196, 96, '#fff', 1);
}
