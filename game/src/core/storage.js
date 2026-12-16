// Proven charts persist between visits: 120 proven is the archive's standing record.
const KEY = 'ink-and-eclipse-proven-v1';
export function loadProven() {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { return new Set(); }
}
export function saveProven(set) {
  try { localStorage.setItem(KEY, JSON.stringify([...set])); } catch { /* private mode */ }
}
