// Windows across all three buildings: some lit amber, some dark, one tamperable.
import { mulberry32 } from '../core/rng.js';
import { rr } from './brush.js';
export function paintWindows(ctx, seed, mutLit) {
  const rng = mulberry32(seed ^ 0xbeef);
  const spots = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) spots.push([48 + c * 36, 300 + r * 44]);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) spots.push([146 + c * 42, 316 + r * 52]);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) spots.push([338 + c * 44, 300 + r * 46]);
  spots.forEach(([x, y], i) => {
    const hero = x === 146 && y === 316; // the tamperable lit window, anchor ~(150,330)
    const lit = hero ? mutLit !== 'darkened' : rng() < 0.78;
    ctx.fillStyle = '#241d33'; rr(ctx, x - 2, y - 2, 20, 28, 8); ctx.fill();
    ctx.fillStyle = lit ? (hero && mutLit === 'colour' ? '#9fd8e8' : '#f0c96a') : '#1a1626';
    if (hero && mutLit === 'shape') { ctx.beginPath(); ctx.arc(x + 8, y + 12, 10, 0, Math.PI * 2); ctx.fill(); }
    else { rr(ctx, x, y, 16, 24, 7); ctx.fill(); }
    ctx.strokeStyle = 'rgba(36,29,51,0.8)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x + 8, y); ctx.lineTo(x + 8, y + 24);
    ctx.moveTo(x, y + 12); ctx.lineTo(x + 16, y + 12); ctx.stroke();
  });
}
