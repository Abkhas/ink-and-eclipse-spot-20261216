// The nine slip medallions: caught kinds named, hiding ones still '?'.
import { INK } from '../core/palette.js';
import { letter } from '../core/text.js';
import { disc, ring, strokeLine } from '../scene/brush.js';
import { kindById } from '../data/kinds/index.js';
export function drawMedallions(ctx, hunt) {
  letter(ctx, "THE TAMPERER'S SLIPS · DIFFERENCES", 20, 574,
    { size: 10, color: INK.muted, spacing: 1.4, bold: true });
  hunt.chart.diffs.forEach((d, i) => {
    const x = 42 + i * 42, y = 601;
    if (d.state === 'found') {
      disc(ctx, x, y, 19, '#2c2440');
      ring(ctx, x, y, 19, INK.gold, 2);
      letter(ctx, kindById(d.kind).glyph, x, y + 2, { size: 14, color: INK.goldBright, align: 'center', bold: true });
      letter(ctx, kindById(d.kind).label, x, y + 31, { size: 7.8, color: INK.cream, align: 'center', spacing: 0.2 });
    } else if (d.state === 'scraped') {
      disc(ctx, x, y, 19, '#33191d');
      ring(ctx, x, y, 19, INK.red, 2);
      strokeLine(ctx, x - 6, y - 8, x + 6, y + 4, INK.red, 3);
      strokeLine(ctx, x + 6, y - 8, x - 6, y + 4, INK.red, 3);
      letter(ctx, 'SCRAPED', x, y + 31, { size: 8.5, color: '#c47a6e', align: 'center', spacing: 0.4 });
    } else {
      disc(ctx, x, y, 19, 'rgba(44,36,64,0.55)');
      ring(ctx, x, y, 19, 'rgba(215,186,114,0.4)', 1.6);
      letter(ctx, '?', x, y + 6, { size: 17, color: INK.muted, align: 'center', bold: true });
    }
  });
}
