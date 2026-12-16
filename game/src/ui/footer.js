// Footer: log line, slip medallions, the giant differences-left counter,
// the archive scale block, and the two priced tools.
import { drawTamperersLog } from '../hunt/tamperersLog.js';
import { drawMedallions } from '../hunt/medallions.js';
import { drawToolPill } from './pills.js';
import { drawCounterHero } from './counterHero.js';
import { drawScaleLine } from './scaleLine.js';
export function drawFooter(ctx, hunt, proven) {
  ctx.strokeStyle = 'rgba(215,186,114,0.28)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(16, 556); ctx.lineTo(1008, 556); ctx.stroke();
  drawTamperersLog(ctx, hunt);
  drawMedallions(ctx, hunt);
  drawCounterHero(ctx, hunt);
  drawScaleLine(ctx, proven);
  drawToolPill(ctx, 768, 578, 122, 'EMBER LAMP', 'H · −10s', !!hunt.lamp, 'lamp');
  drawToolPill(ctx, 900, 578, 112, 'LOUPE', 'Z · 2.2×', hunt.loupe, 'loupe');
}
