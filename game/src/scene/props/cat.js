// The archive cat, sitting on the railing, tail curled round its paws.
import { disc, poly } from '../brush.js';
export function paintCat(ctx, mut) {
  if (mut === 'missing') return;
  const dir = mut === 'turned' ? -1 : 1;
  ctx.save(); ctx.translate(196, 372); ctx.scale(dir, 1);
  ctx.fillStyle = '#2e2a3d';
  ctx.beginPath(); ctx.ellipse(0, 2, 13, 15, 0, 0, Math.PI * 2); ctx.fill(); // body
  disc(ctx, 3, -15, 9.5, '#2e2a3d'); // head
  poly(ctx, [[-4, -22], [-1, -30], [3, -22]], '#2e2a3d');
  poly(ctx, [[6, -23], [11, -30], [12, -21]], '#2e2a3d');
  ctx.strokeStyle = '#2e2a3d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-11, 12); ctx.quadraticCurveTo(-24, 8, -20, -6); ctx.stroke(); // tail
  ctx.strokeStyle = mut === 'colour' ? '#d84a3a' : '#d7ba72'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(3, -10, 8, 0.3, Math.PI - 0.3); ctx.stroke(); // collar
  disc(ctx, 6, -16, 1.7, '#f0d99a'); disc(ctx, 11, -16, 1.7, '#f0d99a'); // eyes
  ctx.restore();
}
