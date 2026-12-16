// THE ARCHIVE: all 192 charts as a thumbnail grid, twelve wings of sixteen.
// The grid is the proof of scale; proven charts carry a gold star.
import { INK } from '../core/palette.js';
import { letter } from '../core/text.js';
import { rr, disc } from '../scene/brush.js';
import { WINGS, CHARTS_PER_WING, TOTAL_CHARTS, TOTAL_DIFFS, PROVEN_BASE } from '../data/wings/index.js';
import { commas, roman } from '../core/format.js';
import { mulberry32 } from '../core/rng.js';
function thumb(ctx, x, y, w, h, wing, index, state) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, wing.sky[0]); g.addColorStop(1, wing.sky[1]);
  ctx.fillStyle = g; rr(ctx, x, y, w, h, 3); ctx.fill();
  ctx.save(); rr(ctx, x, y, w, h, 3); ctx.clip();
  const rng = mulberry32(index * 7919 + 13);
  ctx.fillStyle = 'rgba(246,241,226,0.85)';
  for (let i = 0; i < 7; i++) ctx.fillRect(x + rng() * w, y + rng() * h * 0.55, 1.4, 1.4);
  disc(ctx, x + 9, y + 9, 4.2, '#f2e7cd');
  disc(ctx, x + 11, y + 7.6, 3.6, wing.sky[0]);
  ctx.fillStyle = wing.wall; ctx.fillRect(x + 4, y + h - 13, w - 8, 13);
  ctx.beginPath(); ctx.arc(x + w / 2, y + h - 13, 9, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = wing.roof; ctx.fill();
  ctx.fillStyle = '#f0c96a';
  ctx.fillRect(x + 9, y + h - 9, 3.4, 4.6); ctx.fillRect(x + w - 13, y + h - 9, 3.4, 4.6);
  if (state === 'locked') { ctx.fillStyle = 'rgba(5,9,9,0.62)'; ctx.fillRect(x, y, w, h); }
  ctx.restore();
  ctx.strokeStyle = state === 'current' ? INK.goldBright : 'rgba(215,186,114,0.4)';
  ctx.lineWidth = state === 'current' ? 2.4 : 1;
  rr(ctx, x, y, w, h, 3); ctx.stroke();
  if (state === 'proven') letter(ctx, '★', x + w - 8, y + 13, { size: 11, color: INK.goldBright, align: 'center' });
  if (state === 'locked') letter(ctx, '🔒'.slice(0, 0) || '✕', x + w / 2, y + h / 2 + 4,
    { size: 11, color: INK.muted, align: 'center' });
}
export function drawArchive(ctx, hunt, provenSet) {
  letter(ctx, 'THE ARCHIVE', 512, 40, { size: 30, color: INK.gold, align: 'center', bold: true, spacing: 2 });
  letter(ctx, `${TOTAL_CHARTS} charts · ${commas(TOTAL_DIFFS)} differences · ${Math.max(PROVEN_BASE, provenSet.size)} proven · twelve wings of sixteen`,
    512, 64, { size: 14, color: INK.muted, align: 'center', italic: true });
  const gx = 172, gy = 84, tw = 47, th = 37, gap = 5;
  WINGS.forEach((wing, row) => {
    const y = gy + row * (th + gap);
    letter(ctx, `WING ${roman(wing.n)}`, 158, y + 16, { size: 11, color: INK.lavender, align: 'right', bold: true, spacing: 0.8 });
    letter(ctx, wing.name, 158, y + 31, { size: 10.5, color: INK.muted, align: 'right', italic: true });
    for (let c = 0; c < CHARTS_PER_WING; c++) {
      const index = row * CHARTS_PER_WING + c;
      const state = index === hunt.chart.index ? 'current'
        : wing.n === 12 && provenSet.size < PROVEN_BASE ? 'locked'
        : (provenSet.has(index) || index < PROVEN_BASE) ? 'proven' : 'open';
      thumb(ctx, gx + c * (tw + gap), y, tw, th, wing, index, state);
    }
  });
  letter(ctx, '★ proven   ·   gold frame: the chart under your eye   ·   Wing XII opens when the floor is proven   ·   G back to the hunt',
    512, 622, { size: 12.5, color: INK.muted, align: 'center' });
}
