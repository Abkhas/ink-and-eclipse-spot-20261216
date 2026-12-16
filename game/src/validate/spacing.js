// Spacing audit: no two slips on a chart may crowd each other.
export function spacingProblems(chart) {
  const out = [];
  for (let i = 0; i < chart.diffs.length; i++) {
    for (let j = i + 1; j < chart.diffs.length; j++) {
      const a = chart.diffs[i], b = chart.diffs[j];
      if (Math.hypot(a.x - b.x, a.y - b.y) < 44) {
        out.push(`chart ${chart.number}: ${a.objectId} crowds ${b.objectId}`);
      }
    }
  }
  return out;
}
