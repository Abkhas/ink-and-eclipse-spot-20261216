// THE ERASER: every twenty seconds his cloth passes over the copy and one
// unfound slip is scraped away for good. Found slips are safe; hiding ones
// are not. This is the pressure the whole hunt is played against.
import { soundScrape } from '../core/sound.js';
export function tickEraser(hunt, dt) {
  if (hunt.over || hunt.paused) return null;
  hunt.eraserIn -= dt;
  if (hunt.eraserIn > 0) return null;
  hunt.eraserIn = hunt.eraserEvery;
  const hidden = hunt.chart.diffs.filter((d) => d.state === 'hidden');
  if (!hidden.length) return null;
  const victim = hidden[Math.floor(Math.random() * hidden.length)];
  victim.state = 'scraped';
  hunt.streak = 0;
  soundScrape();
  return victim;
}
