// Found slips get a gold ring and a numbered badge on BOTH panels; a
// scraped slip keeps a dashed white ring and a red cross where it was lost.
import { panelSceneOrigin } from '../core/geometry.js';
import { ring, disc, strokeLine } from '../scene/brush.js';
import { letter } from '../core/text.js';
import { INK } from '../core/palette.js';
import { easeOutBack } from '../core/easing.js';
export function drawMarkRings(ctx, hunt, now) {
  for (const side of ['left', 'right']) {
    const o = panelSceneOrigin(side);
    for (const d of hunt.chart.diffs) {
      if (d.state === 'hidden') continue;
      const x = o.x + d.x, y = o.y + d.y;
      const pop = d.foundAt ? Math.min(1, (now - d.foundAt) / 320) : 1;
      const r = 25 * (0.6 + 0.4 * easeOutBack(pop));
      if (d.state === 'found') {
        ring(ctx, x, y, r + 3, 'rgba(10,17,17,0.55)', 7);
        ring(ctx, x, y, r, INK.gold, 4);
        disc(ctx, x + r * 0.78, y - r * 0.78, 9.5, INK.gold);
        ring(ctx, x + r * 0.78, y - r * 0.78, 9.5, '#241d33', 1.6);
        letter(ctx, String(d.n), x + r * 0.78, y - r * 0.78 + 4.5,
          { size: 12, color: '#241d33', align: 'center', bold: true });
      } else { // scraped
        ring(ctx, x, y, r, 'rgba(246,241,226,0.9)', 2.6, [6, 5]);
        disc(ctx, x + r * 0.78, y - r * 0.78, 8.5, INK.red);
        strokeLine(ctx, x + r * 0.78 - 3.6, y - r * 0.78 - 3.6, x + r * 0.78 + 3.6, y - r * 0.78 + 3.6, '#fff', 2.4);
        strokeLine(ctx, x + r * 0.78 + 3.6, y - r * 0.78 - 3.6, x + r * 0.78 - 3.6, y - r * 0.78 + 3.6, '#fff', 2.4);
      }
    }
  }
}
