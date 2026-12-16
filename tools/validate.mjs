// Archive validator: regenerates all 192 charts and proves the counts.
// Run: node tools/validate.mjs  (exit 1 if any chart fails the audit)
import { auditArchive } from '../game/src/validate/proof.js';
import { COUNTS } from '../game/src/validate/counts.js';

const report = auditArchive();
console.log(`charts ${report.charts} · differences ${report.diffs} · wings ${report.wings} · kinds ${report.kinds} (${report.kindsUsed} used) · objects ${report.objects}`);
console.log(`headline: ${COUNTS.charts} charts, ${COUNTS.differences} differences, ${COUNTS.perChart} per chart`);
if (!report.ok) {
  console.error('AUDIT FAILED');
  for (const p of report.problems.slice(0, 20)) console.error(' -', p);
  process.exit(1);
}
console.log('AUDIT OK: every chart has 9 named, spaced, on-panel tamperings');
