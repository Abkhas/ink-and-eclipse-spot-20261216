// Chart titles: every one of the 192 charts is named, never numbered alone.
import { mulberry32, rngPick } from '../core/rng.js';
import { WING_TITLES } from './titles/index.js';
const TAILS = ['in Winter', 'at Low Tide', 'before the Bell', 'in the Small Hours', 'after Rain',
  'on the Longest Night', 'at the Turning', 'in Still Air'];
export function chartTitle(index) {
  if (index === 80) return 'Comet over the Brass Dome'; // chart 81, the cover chart
  if (index === 136) return 'Eclipse over the Star Jars'; // chart 137, second hunt
  const rng = mulberry32(0x9e3779b9 ^ (index * 2654435761));
  const hoard = WING_TITLES[Math.floor(index / 16)];
  const base = `${rngPick(rng, hoard.openers)} ${rngPick(rng, hoard.places)}`;
  return rng() < 0.45 ? `${base} ${rngPick(rng, TAILS)}` : base;
}
export function chartPlace(index) {
  const rng = mulberry32(0x85ebca6b ^ (index * 40503));
  return rngPick(rng, ['Observatory Terrace', 'Chart Room Roof', 'The Upper Gallery', 'Dome Walk', 'The Meridian Terrace']);
}
