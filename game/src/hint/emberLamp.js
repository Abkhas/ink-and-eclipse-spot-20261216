// The ember lamp (H, −10s): a dashed lavender circle narrows the hunt to
// one neighbourhood of the tampered chart. It never points at the slip.
import { spendTime } from '../hunt/eclipseTimer.js';
import { soundLamp } from '../core/sound.js';
import { ring } from '../scene/brush.js';
import { letter } from '../core/text.js';
import { panelSceneOrigin } from '../core/geometry.js';
export function lightEmberLamp(hunt) {
  const hidden = hunt.chart.diffs.filter((d) => d.state === 'hidden');
  if (!hidden.length || hunt.over) return false;
  spendTime(hunt, 10);
  const target = hidden[Math.floor(Math.random() * hidden.length)];
  const a = Math.random() * Math.PI * 2, off = 26 + Math.random() * 30;
  hunt.lamp = {
    x: Math.max(76, Math.min(368, target.x + Math.cos(a) * off)),
    y: Math.max(76, Math.min(367, target.y + Math.sin(a) * off)),
    until: performance.now() + 6000,
  };
  soundLamp();
  return true;
}
export function drawEmberLamp(ctx, hunt, now) {
  if (!hunt.lamp || now > hunt.lamp.until) return;
  const o = panelSceneOrigin('right');
  const x = o.x + hunt.lamp.x, y = o.y + hunt.lamp.y;
  const g = ctx.createRadialGradient(x, y, 10, x, y, 78);
  g.addColorStop(0, 'rgba(185,168,217,0.20)'); g.addColorStop(1, 'rgba(185,168,217,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 78, 0, Math.PI * 2); ctx.fill();
  ring(ctx, x, y, 75, 'rgba(185,168,217,0.95)', 2.6, [9, 7]);
  letter(ctx, 'EMBER LAMP', x - 72, y - 62, { size: 10.5, color: '#cfc2ec', spacing: 1.4, bold: true });
}
