// The hero counter: one giant number for how many slips still hide.
import { INK } from '../core/palette.js';
import { letter } from '../core/text.js';
import { foundCount, scrapedCount, leftCount } from '../hunt/huntState.js';
export function drawCounterHero(ctx, hunt) {
  letter(ctx, String(leftCount(hunt)), 442, 626, { size: 56, color: INK.goldBright, align: 'right', bold: true });
  letter(ctx, 'DIFFERENCES LEFT', 452, 600, { size: 15, color: INK.cream, bold: true, spacing: 0.6 });
  letter(ctx, `${foundCount(hunt)} of 9 found · ${scrapedCount(hunt)} scraped away`,
    452, 620, { size: 12, color: INK.muted });
}
