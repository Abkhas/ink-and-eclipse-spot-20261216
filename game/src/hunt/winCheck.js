// A chart is proven when no slip is left hiding; scraped slips are the
// Eraser's tally, not a failure — the eclipse is the only hard end.
import { leftCount } from './huntState.js';
export function checkProven(hunt) {
  return !hunt.over && leftCount(hunt) === 0;
}
