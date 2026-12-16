// Star jars on their shelf: bottled constellations, four in the original.
import { disc, glow, rr } from '../brush.js';
const TINTS = ['#9fd8e8', '#f0d99a', '#b9a8d9', '#f2a65a', '#a8d9a0'];
function jar(ctx, x, y, tint, seed) {
  glow(ctx, x, y, 20, 'rgba(240,217,154,0.22)');
  ctx.fillStyle = 'rgba(220,230,240,0.16)'; rr(ctx, x - 10, y - 16, 20, 30, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(215,186,114,0.75)'; ctx.lineWidth = 1.8; rr(ctx, x - 10, y - 16, 20, 30, 6); ctx.stroke();
  ctx.fillStyle = '#8a683a'; ctx.fillRect(x - 7, y - 21, 14, 6);
  for (let i = 0; i < 5; i++) {
    const a = seed * 1.7 + i * 2.4;
    disc(ctx, x + Math.sin(a) * 5.5, y - 6 + (i % 3) * 7, 1.9, tint);
  }
  disc(ctx, x, y + 2, 3, tint);
}
export function paintStarJars(ctx, mut) {
  ctx.fillStyle = '#4a3626'; ctx.fillRect(196, 420, 92, 7);
  ctx.fillRect(202, 427, 6, 15); ctx.fillRect(276, 427, 6, 15);
  let tints = TINTS.slice(0, 4);
  if (mut === 'extra') tints = TINTS.slice();
  if (mut === 'count') tints = TINTS.slice(0, 3);
  if (mut === 'swapped') tints = [TINTS[1], TINTS[0], TINTS[2], TINTS[3]];
  const startX = 238 - (tints.length - 1) * 11;
  tints.forEach((tint, i) => jar(ctx, startX + i * 22, 404, tint, i + 1));
}
