// Breathing glow for the ember lamp and the eclipse warning.
import { pulse } from '../core/easing.js';
export function glowAlpha(now, base = 0.2) {
  return base + pulse(now, 1800) * 0.12;
}
