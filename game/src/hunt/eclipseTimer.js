// The eclipse clock: when the shadow covers the chart, the hunt ends.
export function tickEclipse(hunt, dt) {
  if (hunt.over || hunt.paused) return;
  hunt.eclipseLeft -= dt;
  if (hunt.eclipseLeft <= 0) { hunt.eclipseLeft = 0; hunt.over = 'eclipse'; }
}
export function spendTime(hunt, seconds) {
  hunt.eclipseLeft = Math.max(0, hunt.eclipseLeft - seconds);
  if (hunt.eclipseLeft <= 0) hunt.over = 'eclipse';
}
