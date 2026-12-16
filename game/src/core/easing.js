// Small easings for ring pops, banner slides and the lamp's breathing glow.
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const easeOutBack = (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
export const pulse = (now, period = 1600) => 0.5 + 0.5 * Math.sin((now / period) * Math.PI * 2);
