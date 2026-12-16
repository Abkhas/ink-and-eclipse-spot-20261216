// Clicking either panel claims a slip: nearest hidden difference within
// its hit radius wins; anything else is a wrong click.
import { panelSceneOrigin, pointInPanel } from '../core/geometry.js';
export function claimAt(hunt, px, py) {
  for (const side of ['left', 'right']) {
    if (!pointInPanel(px, py, side)) continue;
    const o = panelSceneOrigin(side);
    const sx = px - o.x, sy = py - o.y;
    let best = null, bestD = Infinity;
    for (const d of hunt.chart.diffs) {
      if (d.state !== 'hidden') continue;
      const dd = Math.hypot(d.x - sx, d.y - sy);
      if (dd < d.r + 14 && dd < bestD) { best = d; bestD = dd; }
    }
    return { side, scene: { x: sx, y: sy }, diff: best };
  }
  return null;
}
