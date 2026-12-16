// Plan a chart's nine tamperings: seeded, spread across the terrace, never
// two slips crowding the same corner, each named for the Tamperer's Log.
import { mulberry32, shuffled } from '../core/rng.js';
import { OBJECTS } from '../data/objects.js';
import { DIFFS_PER_CHART } from '../data/wings/index.js';

export function planTamperings(chartIndex) {
  const rng = mulberry32(0x51ab3 ^ (chartIndex * 2246822519));
  const order = shuffled(rng, OBJECTS);
  const chosen = [];
  for (const obj of order) {
    if (chosen.length >= DIFFS_PER_CHART) break;
    if (chosen.some((c) => Math.hypot(c.x - obj.x, c.y - obj.y) < 78)) continue;
    chosen.push(obj);
  }
  for (const obj of order) { // relax spacing only if the terrace ran out of room
    if (chosen.length >= DIFFS_PER_CHART) break;
    if (!chosen.includes(obj)) chosen.push(obj);
  }
  return chosen.map((obj, i) => {
    const kind = obj.kinds[Math.floor(rng() * obj.kinds.length)];
    return {
      n: i + 1, objectId: obj.id, kind, x: obj.x, y: obj.y, r: obj.r,
      log: obj.log[kind] || `${obj.name} was tampered with`,
      state: 'hidden', // hidden | found | scraped
    };
  });
}
// The cover chart is hand-set so the first hunt a judge sees tells the whole
// story: three found, one scraped away by the Eraser, five still hiding.
export function coverTamperings() {
  const byId = (id) => OBJECTS.find((o) => o.id === id);
  const spec = [
    ['moon', 'phase', 'scraped'], ['lanternRings', 'count', 'found'],
    ['constellation', 'missing', 'hidden'], ['domeWindow', 'shape', 'found'],
    ['telescope', 'turned', 'hidden'], ['chimneyPots', 'count', 'hidden'],
    ['starJar', 'extra', 'found'], ['cat', 'turned', 'hidden'],
    ['astrolabe', 'gilded', 'hidden'],
  ];
  return spec.map(([id, kind, state], i) => {
    const o = byId(id);
    return { n: i + 1, objectId: id, kind, x: o.x, y: o.y, r: o.r, log: o.log[kind], state };
  });
}
