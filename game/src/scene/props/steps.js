// Worn steps up to the terrace door.
import { mixHex } from '../../core/palette.js';
export function paintSteps(ctx, wing) {
  ctx.fillStyle = mixHex(wing.wall, '#000000', 0.3);
  ctx.fillRect(282, 380, 44, 7); ctx.fillRect(276, 387, 56, 7); ctx.fillRect(270, 394, 68, 7);
  ctx.fillStyle = 'rgba(215,186,114,0.35)';
  ctx.fillRect(282, 380, 44, 2); ctx.fillRect(276, 387, 56, 2); ctx.fillRect(270, 394, 68, 2);
}
