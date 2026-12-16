// Proven standing: 120 charts already proven by earlier keepers; the
// archive floor is twelve, and Wing XII opens once the floor is held.
import { PROVEN_BASE, ARCHIVE_FLOOR } from './wings/index.js';
export function provenStanding(provenSet) {
  return { proven: Math.max(PROVEN_BASE, provenSet.size), floor: ARCHIVE_FLOOR };
}
