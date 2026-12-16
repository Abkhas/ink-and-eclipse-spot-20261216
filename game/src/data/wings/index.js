// Twelve wings of sixteen charts each: 192 charts in the archive.
import { wing01 } from './wing01.js';
import { wing02 } from './wing02.js';
import { wing03 } from './wing03.js';
import { wing04 } from './wing04.js';
import { wing05 } from './wing05.js';
import { wing06 } from './wing06.js';
import { wing07 } from './wing07.js';
import { wing08 } from './wing08.js';
import { wing09 } from './wing09.js';
import { wing10 } from './wing10.js';
import { wing11 } from './wing11.js';
import { wing12 } from './wing12.js';
export const WINGS = [wing01, wing02, wing03, wing04, wing05, wing06, wing07, wing08, wing09, wing10, wing11, wing12];
export const CHARTS_PER_WING = 16;
export const TOTAL_CHARTS = WINGS.length * CHARTS_PER_WING; // 192
export const DIFFS_PER_CHART = 9;
export const TOTAL_DIFFS = TOTAL_CHARTS * DIFFS_PER_CHART; // 1,728
export const PROVEN_BASE = 120;
export const ARCHIVE_FLOOR = 12;
