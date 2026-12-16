// The archive proof: counts are derived, never merely claimed. This audit
// regenerates all 192 charts and checks every one of the 1,728 tamperings.
import { allCharts } from '../data/charts.js';
import { TOTAL_CHARTS, TOTAL_DIFFS, DIFFS_PER_CHART, WINGS } from '../data/wings/index.js';
import { KINDS } from '../data/kinds/index.js';
import { OBJECTS } from '../data/objects.js';
import { spacingProblems } from './spacing.js';
import { namingProblems } from './naming.js';

export function auditArchive() {
  const charts = allCharts();
  const problems = [];
  let diffs = 0;
  const kindsUsed = new Set();
  for (const chart of charts) {
    problems.push(...spacingProblems(chart), ...namingProblems(chart));
    if (chart.diffs.length !== DIFFS_PER_CHART) problems.push(`chart ${chart.number}: ${chart.diffs.length} diffs`);
    const seen = new Set();
    for (const d of chart.diffs) {
      diffs++; kindsUsed.add(d.kind);
      if (seen.has(d.objectId)) problems.push(`chart ${chart.number}: duplicate ${d.objectId}`);
      seen.add(d.objectId);
      if (!d.log || d.log.length < 8) problems.push(`chart ${chart.number}: unnamed slip ${d.objectId}`);
      if (d.x < 0 || d.x > 444 || d.y < 0 || d.y > 443) problems.push(`chart ${chart.number}: slip off panel ${d.objectId}`);
      if (!OBJECTS.some((o) => o.id === d.objectId)) problems.push(`chart ${chart.number}: unknown object ${d.objectId}`);
    }
  }
  return {
    charts: charts.length, diffs, wings: WINGS.length, kinds: KINDS.length,
    kindsUsed: kindsUsed.size, objects: OBJECTS.length, problems,
    ok: problems.length === 0 && charts.length === TOTAL_CHARTS && diffs === TOTAL_DIFFS,
  };
}
