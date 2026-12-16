// The Tamperer's Log strip: every found slip named in words, the scraped
// one struck through in red. This line is the hunt's written evidence.
import { INK } from '../core/palette.js';
import { letter, measure } from '../core/text.js';
import { disc, strokeLine } from '../scene/brush.js';
export function drawTamperersLog(ctx, hunt) {
  const y = 544;
  letter(ctx, "TAMPERER'S LOG", 18, y, { size: 10.5, color: INK.muted, spacing: 1.2, bold: true });
  let x = 142;
  const entries = hunt.chart.diffs.filter((d) => d.state !== 'hidden')
    .sort((a, b) => a.n - b.n).slice(-4);
  if (!entries.length) {
    letter(ctx, 'no slips caught yet — click what differs, in either chart', x, y,
      { size: 13, color: INK.muted, italic: true });
    return;
  }
  for (const d of entries) {
    const scraped = d.state === 'scraped';
    if (scraped) {
      disc(ctx, x + 8, y - 4.5, 8, INK.red);
      strokeLine(ctx, x + 4.6, y - 7.9, x + 11.4, y - 1.1, '#fff', 2.2);
      strokeLine(ctx, x + 11.4, y - 7.9, x + 4.6, y - 1.1, '#fff', 2.2);
    } else {
      disc(ctx, x + 8, y - 4.5, 8.5, INK.gold);
      letter(ctx, String(d.n), x + 8, y, { size: 11, color: '#241d33', align: 'center', bold: true });
    }
    const tx = x + 22;
    letter(ctx, d.log, tx, y, { size: 13.5, color: scraped ? '#c47a6e' : INK.cream, italic: true });
    const w = measure(ctx, d.log, 13.5, true);
    if (scraped) strokeLine(ctx, tx - 2, y - 4.5, tx + w + 2, y - 4.5, INK.red, 1.8);
    x = tx + w + 26;
    if (x > 960) break;
  }
}
