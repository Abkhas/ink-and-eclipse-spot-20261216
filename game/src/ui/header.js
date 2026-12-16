// Header: game title and wing left, chart title centre, streak/score/eclipse right.
import { INK } from '../core/palette.js';
import { letter } from '../core/text.js';
import { clockText, roman, commas } from '../core/format.js';
import { TOTAL_CHARTS } from '../data/wings/index.js';
export function drawHeader(ctx, hunt) {
  const { chart } = hunt;
  letter(ctx, 'INK & ECLIPSE', 19, 30, { size: 27, color: INK.gold, bold: true, spacing: 1 });
  letter(ctx, `WING ${roman(chart.wing.n)} · ${chart.wing.name.toUpperCase()}`, 20, 49,
    { size: 11, color: INK.lavender, spacing: 1.4 });
  letter(ctx, `“${chart.title}”`, 498, 28, { size: 23, color: INK.cream, align: 'center', italic: true });
  letter(ctx, `Chart ${chart.number} of ${TOTAL_CHARTS} · ${chart.place}`, 512, 48,
    { size: 12, color: INK.muted, align: 'center' });
  if (hunt.streak > 1) {
    letter(ctx, `×${hunt.streak} STREAK`, 760, 48, { size: 14, color: INK.ember, align: 'right', bold: true });
  }
  letter(ctx, 'SCORE', 838, 20, { size: 9.5, color: INK.muted, align: 'right', spacing: 1.6 });
  letter(ctx, commas(hunt.score), 838, 44, { size: 25, color: INK.cream, align: 'right', bold: true });
  letter(ctx, 'ECLIPSE IN', 1005, 20, { size: 9.5, color: INK.muted, align: 'right', spacing: 1.6 });
  letter(ctx, clockText(hunt.eclipseLeft), 1005, 48,
    { size: 34, color: hunt.eclipseLeft < 20 ? INK.red : INK.cream, align: 'right', bold: true });
}
