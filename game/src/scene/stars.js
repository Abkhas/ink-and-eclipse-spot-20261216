// Seeded starfield: same stars on both charts, so only tamperings differ.
import { mulberry32 } from '../core/rng.js';
export function paintStars(ctx, seed) {
  const rng = mulberry32(seed ^ 0x57a25);
  for (let i = 0; i < 170; i++) {
    const x = rng() * 444, y = rng() * 255, r = 0.6 + rng() * 1.5, a = 0.25 + rng() * 0.75;
    ctx.fillStyle = `rgba(246,241,226,${a.toFixed(2)})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    if (r > 1.7) { // a few bright stars carry a cross sparkle
      ctx.strokeStyle = `rgba(246,241,226,${(a * 0.5).toFixed(2)})`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x - 5, y); ctx.lineTo(x + 5, y);
      ctx.moveTo(x, y - 5); ctx.lineTo(x, y + 5); ctx.stroke();
    }
  }
}
