// The archive scale block in the footer: charts, differences, proven.
import { INK } from '../core/palette.js';
import { letter } from '../core/text.js';
import { commas } from '../core/format.js';
import { TOTAL_CHARTS, TOTAL_DIFFS, PROVEN_BASE, ARCHIVE_FLOOR } from '../data/wings/index.js';
export function drawScaleLine(ctx, proven) {
  letter(ctx, `ARCHIVE · ${TOTAL_CHARTS} CHARTS`, 632, 592, { size: 10.5, color: INK.muted, spacing: 0.8, bold: true });
  letter(ctx, `${commas(TOTAL_DIFFS)} differences`, 632, 612, { size: 15, color: INK.cream, bold: true });
  letter(ctx, `${Math.max(PROVEN_BASE, proven)} proven · floor ${ARCHIVE_FLOOR}`,
    632, 630, { size: 11.5, color: INK.muted });
}
