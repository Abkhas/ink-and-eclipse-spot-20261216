// Scoring: a find pays 160 times the streak; a wrong click costs five
// seconds of eclipse and breaks the streak. Blind pressing is negative.
import { spendTime } from './eclipseTimer.js';
import { soundFind, soundWrong } from '../core/sound.js';
export function awardFind(hunt, diff, at) {
  hunt.streak += 1;
  hunt.bestStreak = Math.max(hunt.bestStreak, hunt.streak);
  const points = 160 * hunt.streak;
  hunt.score += points;
  diff.state = 'found';
  hunt.popup = { text: `+${points}  ×${hunt.streak} STREAK`, x: at.x, y: at.y - 40, born: performance.now() };
  hunt.countPill = { label: diff.kind.toUpperCase(), text: diff.log, x: at.x, y: at.y - 16 };
  soundFind(hunt.streak);
  return points;
}
export function penaliseWrong(hunt, at) {
  hunt.streak = 0;
  spendTime(hunt, 5);
  hunt.wrongMark = { x: at.x, y: at.y, born: performance.now() };
  soundWrong();
}
