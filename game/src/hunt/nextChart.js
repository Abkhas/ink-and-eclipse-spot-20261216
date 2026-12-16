// Moving through the archive: next chart wraps from 192 back to 1.
import { TOTAL_CHARTS } from '../data/wings/index.js';
export const nextChartIndex = (i) => (i + 1) % TOTAL_CHARTS;
export const prevChartIndex = (i) => (i + TOTAL_CHARTS - 1) % TOTAL_CHARTS;
