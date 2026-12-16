// The archive itself: 192 charts, twelve wings of sixteen, nine tamperings
// each — 1,728 differences, every one seeded and reproducible.
import { WINGS, CHARTS_PER_WING, TOTAL_CHARTS } from './wings/index.js';
import { chartTitle, chartPlace } from './chartTitles.js';
import { planTamperings, coverTamperings } from '../hunt/planTamperings.js';

export function chartAt(index) {
  const wing = WINGS[Math.floor(index / CHARTS_PER_WING)];
  return {
    index, number: index + 1, wing, title: chartTitle(index), place: chartPlace(index),
    seed: 0x51ab3 ^ (index * 2246822519),
    diffs: index === 80 ? coverTamperings() : planTamperings(index),
    layoutFlip: index % 3 === 2,
  };
}
export function allCharts() {
  return Array.from({ length: TOTAL_CHARTS }, (_, i) => chartAt(i));
}
