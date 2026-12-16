// The brass dome with its slit and round window; both can be tampered with.
import { disc, ring, strokeLine } from '../brush.js';
import { mixHex } from '../../core/palette.js';
export function paintDome(ctx, wing, mutSlit, mutWindow) {
  const cx = 218, base = 292, r = 74;
  const g = ctx.createLinearGradient(cx - r, base - r, cx + r, base);
  g.addColorStop(0, mixHex(wing.roof, '#ffffff', 0.28));
  g.addColorStop(0.5, wing.roof);
  g.addColorStop(1, mixHex(wing.roof, '#000000', 0.35));
  ctx.beginPath(); ctx.arc(cx, base, r, Math.PI, 0); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(215,186,114,0.5)'; ctx.lineWidth = 2;
  for (const t of [0.25, 0.5, 0.75]) {
    ctx.beginPath(); ctx.ellipse(cx, base, r * t, r, 0, Math.PI, 0); ctx.stroke();
  }
  // the slit the telescope looks through
  ctx.save();
  ctx.translate(cx - 26, base - 52); ctx.rotate(0.42);
  ctx.fillStyle = mutSlit === 'blank' ? wing.roof : '#0c0f1e';
  ctx.fillRect(-6, -26, 12, 48);
  ctx.strokeStyle = wing.accent; ctx.lineWidth = 2; ctx.strokeRect(-6, -26, 12, 48);
  if (mutSlit === 'wrapped') { ctx.strokeStyle = '#b9a8d9'; for (let y = -28; y < 24; y += 9) strokeLine(ctx, -8, y, 8, y + 5, '#b9a8d9', 3); }
  if (mutSlit === 'sealed') disc(ctx, 0, 0, 8, '#a33b2e');
  ctx.restore();
  disc(ctx, cx, base - r - 4, 5, wing.accent);
  strokeLine(ctx, cx, base - r - 4, cx, base - r - 18, wing.accent, 2);
  // dome window: arched in the original
  const wx = 222, wy = 268;
  ctx.fillStyle = '#241d33';
  if (mutWindow === 'shape') { ctx.beginPath(); ctx.arc(wx, wy, 15, 0, Math.PI * 2); ctx.fill(); }
  else { ctx.beginPath(); ctx.moveTo(wx - 13, wy + 16); ctx.lineTo(wx - 13, wy - 4);
    ctx.quadraticCurveTo(wx, wy - 20, wx + 13, wy - 4); ctx.lineTo(wx + 13, wy + 16); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = mutWindow === 'darkened' ? '#1a1626' : '#f0c96a';
  if (mutWindow === 'shape') { ctx.beginPath(); ctx.arc(wx, wy, 12, 0, Math.PI * 2); ctx.fill(); }
  else { ctx.beginPath(); ctx.moveTo(wx - 10, wy + 14); ctx.lineTo(wx - 10, wy - 3);
    ctx.quadraticCurveTo(wx, wy - 16, wx + 10, wy - 3); ctx.lineTo(wx + 10, wy + 14); ctx.closePath(); ctx.fill(); }
  strokeLine(ctx, wx, wy - 14, wx, wy + 14, 'rgba(36,29,51,0.85)', 2);
  if (mutWindow === 'cracked') {
    strokeLine(ctx, wx - 8, wy - 10, wx - 1, wy, '#f6f1e2', 1.4);
    strokeLine(ctx, wx - 1, wy, wx + 7, wy + 9, '#f6f1e2', 1.4);
    strokeLine(ctx, wx - 1, wy, wx + 8, wy - 4, '#f6f1e2', 1.2);
  }
  ring(ctx, wx, wy, 17, 'rgba(215,186,114,0.35)', 1.5);
}
