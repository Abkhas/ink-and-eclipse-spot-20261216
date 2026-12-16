// Flower boxes under the chart-room windows.
import { disc } from '../brush.js';
export function paintWindowBoxes(ctx) {
  for (const x of [146, 230, 338]) {
    ctx.fillStyle = '#4a3626'; ctx.fillRect(x - 3, 346, 24, 6);
    for (let i = 0; i < 4; i++) {
      disc(ctx, x + 2 + i * 6, 343, 3.6, '#3f6e4a');
      disc(ctx, x + 4 + i * 6, 340, 2, i % 2 ? '#e8a0b4' : '#f0d99a');
    }
  }
}
