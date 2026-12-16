// A shelf of bound chart-books set into the chart-room wall.
import { rr } from '../brush.js';
const SPINES = ['#a33b2e', '#2e6e6a', '#b08a4a', '#4a4260', '#6e3b2e', '#37525c'];
export function paintShelfBooks(ctx, mut) {
  ctx.fillStyle = '#241d33'; rr(ctx, 140, 306, 58, 44, 3); ctx.fill();
  let spines = SPINES.slice();
  if (mut === 'swapped') spines = [SPINES[1], SPINES[0], ...SPINES.slice(2)];
  if (mut === 'count') spines = SPINES.slice(0, 5);
  if (mut === 'colour') spines = SPINES.map((c, i) => (i === 2 ? '#a34a6e' : c));
  spines.forEach((c, i) => {
    const x = 144 + i * 9, h = 34 - (i % 3) * 3;
    ctx.fillStyle = c; ctx.fillRect(x, 346 - h, 7.5, h);
    ctx.fillStyle = 'rgba(240,217,154,0.85)'; ctx.fillRect(x, 346 - h + 4, 7.5, 2);
  });
  ctx.fillStyle = '#4a3626'; ctx.fillRect(138, 346, 62, 5);
}
