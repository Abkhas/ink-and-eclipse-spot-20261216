// Hunt-end overlay: proven, eclipsed, or scraped bare — with the tally.
import { INK } from '../core/palette.js';
import { letter } from '../core/text.js';
import { rr } from '../scene/brush.js';
import { foundCount, scrapedCount } from '../hunt/huntState.js';
import { commas } from '../core/format.js';
export function drawOverlay(ctx, hunt) {
  if (!hunt.over && !hunt.paused) return;
  ctx.fillStyle = 'rgba(5,9,9,0.72)'; ctx.fillRect(0, 0, 1024, 640);
  const x = 312, y = 208, w = 400, h = 224;
  ctx.fillStyle = '#10181a'; rr(ctx, x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = INK.gold; ctx.lineWidth = 2; rr(ctx, x, y, w, h, 14); ctx.stroke();
  const title = hunt.paused ? 'The archive holds its breath'
    : hunt.over === 'proven' ? 'Chart proven' : 'The eclipse took the chart';
  letter(ctx, title, 512, y + 56, { size: 27, color: INK.goldBright, align: 'center', italic: true });
  letter(ctx, `“${hunt.chart.title}” · Chart ${hunt.chart.number} of 192`,
    512, y + 86, { size: 14, color: INK.muted, align: 'center' });
  letter(ctx, `${foundCount(hunt)} of 9 slips caught · ${scrapedCount(hunt)} scraped away · best streak ×${hunt.bestStreak}`,
    512, y + 122, { size: 15, color: INK.cream, align: 'center' });
  letter(ctx, `Score ${commas(hunt.score)}`, 512, y + 152,
    { size: 20, color: INK.cream, align: 'center', bold: true });
  letter(ctx, hunt.paused ? 'P resume · C codex · G archive' : 'N next chart · G archive · C codex',
    512, y + 192, { size: 13, color: INK.lavender, align: 'center' });
}
