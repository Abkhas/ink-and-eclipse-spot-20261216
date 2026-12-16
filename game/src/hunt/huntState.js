// One hunt: a chart, its nine slips, the eclipse clock and the Eraser.
import { chartAt } from '../data/charts.js';
export function newHunt(chartIndex, { shot = null } = {}) {
  const chart = chartAt(chartIndex);
  const hunt = {
    chart, score: 0, streak: 0, bestStreak: 0,
    eclipseLeft: 120, eraserIn: 20, eraserEvery: 20,
    lamp: null, loupe: false, paused: false, over: null,
    popup: null, wrongMark: null, startedAt: performance.now(),
  };
  if (shot === 'cover') {
    hunt.score = 960; hunt.streak = 2; hunt.bestStreak = 2;
    hunt.eclipseLeft = 113; hunt.eraserIn = 16;
    hunt.lamp = { x: 158, y: 158, until: Infinity };
    hunt.popup = { text: '+320  ×2 STREAK', x: 770, y: 196, born: 0 };
    hunt.countPill = { label: 'COUNT', text: 'lantern rings: 3 → 2', x: 768, y: 218 };
  }
  if (shot === 'second') {
    // chart 137 mid-hunt: two found, one scraped, six still hiding
    const byDepth = [...chart.diffs].sort((a, b) => b.y - a.y);
    byDepth.forEach((d, i) => { d.state = i < 2 ? 'found' : i === 2 ? 'scraped' : 'hidden'; });
    hunt.score = 640; hunt.streak = 3; hunt.bestStreak = 3;
    hunt.eclipseLeft = 87; hunt.eraserIn = 9; hunt.loupe = true;
    hunt.loupeAt = { x: 716, y: 296 };
    const f = byDepth[0];
    hunt.popup = { text: '+480  ×3 STREAK', x: 660, y: 448, born: 0 };
    hunt.countPill = { label: f.kind.toUpperCase(), text: f.log, x: 660, y: 462 };
  }
  return hunt;
}
export const foundCount = (h) => h.chart.diffs.filter((d) => d.state === 'found').length;
export const scrapedCount = (h) => h.chart.diffs.filter((d) => d.state === 'scraped').length;
export const leftCount = (h) => h.chart.diffs.filter((d) => d.state === 'hidden').length;
