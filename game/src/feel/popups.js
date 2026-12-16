// Score popups and the wrong-click cross: brief, legible, gone.
import { INK } from '../core/palette.js';
import { letter } from '../core/text.js';
import { strokeLine, disc } from '../scene/brush.js';
export function drawPopup(ctx, hunt, now) {
  const p = hunt.popup;
  if (!p) return;
  const age = p.born ? now - p.born : 0;
  if (age > 2600) return;
  const rise = Math.min(14, age / 60);
  letter(ctx, p.text, p.x, p.y - rise,
    { size: 17, color: INK.ember, align: 'center', bold: true, spacing: 0.6 });
}
export function drawWrongMark(ctx, hunt, now) {
  const w = hunt.wrongMark;
  if (!w || now - w.born > 900) return;
  disc(ctx, w.x, w.y, 13, 'rgba(216,74,58,0.92)');
  strokeLine(ctx, w.x - 5.5, w.y - 5.5, w.x + 5.5, w.y + 5.5, '#fff', 3);
  strokeLine(ctx, w.x + 5.5, w.y - 5.5, w.x - 5.5, w.y + 5.5, '#fff', 3);
  letter(ctx, '−5s', w.x + 20, w.y + 5, { size: 13, color: INK.red, bold: true });
}
