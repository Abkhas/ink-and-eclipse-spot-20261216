// THE TAMPERER'S CODEX: 24 kinds of tampering, each shown original-vs-copy.
import { INK } from '../core/palette.js';
import { letter } from '../core/text.js';
import { rr, disc, ring, strokeLine } from '../scene/brush.js';
import { KINDS } from '../data/kinds/index.js';
import { commas } from '../core/format.js';
import { TOTAL_DIFFS } from '../data/wings/index.js';
function miniScene(ctx, x, y, w, h, kind, tampered) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#1d2745'); g.addColorStop(1, '#3a3350');
  ctx.fillStyle = g; rr(ctx, x, y, w, h, 4); ctx.fill();
  ctx.save(); rr(ctx, x, y, w, h, 4); ctx.clip();
  disc(ctx, x + 14, y + 13, 7, '#f2e7cd');
  if (tampered && (kind === 'phase' || kind === 'mirrored')) disc(ctx, x + 17, y + 11, 6, '#1d2745');
  else disc(ctx, x + 17.5, y + 11, 6, '#1d2745');
  if (!(tampered && kind === 'missing')) disc(ctx, x + w - 12, y + 11, 2.4, '#f6f1e2');
  if (tampered && kind === 'extra') disc(ctx, x + w - 22, y + 18, 2.4, '#f6f1e2');
  ctx.fillStyle = '#524459'; ctx.fillRect(x + 6, y + h - 16, w - 12, 16);
  ctx.beginPath(); ctx.arc(x + w / 2, y + h - 16, 13, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = tampered && kind === 'gilded' ? '#f0d99a' : '#38304a'; ctx.fill();
  const lit = !(tampered && kind === 'darkened');
  ctx.fillStyle = lit ? '#f0c96a' : '#1a1626';
  if (tampered && kind === 'shape') { ctx.beginPath(); ctx.arc(x + w / 2, y + h - 8, 5, 0, Math.PI * 2); ctx.fill(); }
  else ctx.fillRect(x + w / 2 - 4, y + h - 13, 8, 10);
  if (tampered && kind === 'count') { ring(ctx, x + 12, y + h - 8, 3.4, INK.gold, 1.6); }
  else { ring(ctx, x + 10, y + h - 8, 3.4, INK.gold, 1.6); ring(ctx, x + 18, y + h - 8, 3.4, INK.gold, 1.6); }
  if (tampered && kind === 'cracked') strokeLine(ctx, x + w / 2 - 6, y + h - 26, x + w / 2 + 4, y + h - 12, '#f6f1e2', 1.2);
  if (tampered && kind === 'sealed') disc(ctx, x + w - 12, y + h - 9, 4.5, '#a33b2e');
  ctx.restore();
  ctx.strokeStyle = 'rgba(215,186,114,0.5)'; ctx.lineWidth = 1; rr(ctx, x, y, w, h, 4); ctx.stroke();
}
export function drawCodex(ctx) {
  letter(ctx, "THE TAMPERER'S CODEX", 512, 42, { size: 30, color: INK.gold, align: 'center', bold: true, spacing: 2 });
  letter(ctx, `24 kinds of tampering · ${commas(TOTAL_DIFFS)} differences across 192 charts · every slip in the log is named for one of these`,
    512, 66, { size: 13.5, color: INK.muted, align: 'center', italic: true });
  KINDS.forEach((kind, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const x = 26 + col * 164, y = 82 + row * 136, w = 154, h = 126;
    ctx.fillStyle = 'rgba(20,28,28,0.92)'; rr(ctx, x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(215,186,114,0.45)'; ctx.lineWidth = 1.2; rr(ctx, x, y, w, h, 8); ctx.stroke();
    disc(ctx, x + 20, y + 20, 13, '#2c2440'); ring(ctx, x + 20, y + 20, 13, INK.gold, 1.8);
    letter(ctx, kind.glyph, x + 20, y + 25, { size: 13, color: INK.goldBright, align: 'center', bold: true });
    letter(ctx, kind.label, x + 40, y + 26, { size: 14.5, color: INK.cream, bold: true, spacing: 0.6 });
    miniScene(ctx, x + 10, y + 38, 62, 44, kind.id, false);
    miniScene(ctx, x + 82, y + 38, 62, 44, kind.id, true);
    letter(ctx, 'original', x + 41, y + 94, { size: 9.5, color: INK.muted, align: 'center' });
    letter(ctx, 'tampered', x + 113, y + 94, { size: 9.5, color: INK.lavender, align: 'center' });
    const words = kind.blurb.split(' ');
    const mid = Math.ceil(words.length / 2);
    letter(ctx, words.slice(0, mid).join(' '), x + w / 2, y + 108, { size: 10.5, color: INK.muted, align: 'center', italic: true });
    letter(ctx, words.slice(mid).join(' '), x + w / 2, y + 121, { size: 10.5, color: INK.muted, align: 'center', italic: true });
  });
}
