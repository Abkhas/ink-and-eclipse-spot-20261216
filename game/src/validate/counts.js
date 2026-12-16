// Headline counts, derived in one place so no screen can drift from another.
import { TOTAL_CHARTS, TOTAL_DIFFS, DIFFS_PER_CHART, WINGS } from '../data/wings/index.js';
import { KINDS } from '../data/kinds/index.js';
export const COUNTS = {
  charts: TOTAL_CHARTS, differences: TOTAL_DIFFS, perChart: DIFFS_PER_CHART,
  wings: WINGS.length, kinds: KINDS.length,
};
