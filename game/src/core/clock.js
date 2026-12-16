// Frame clock: clamped delta so a backgrounded tab cannot eat the eclipse.
export function frameDelta(now, last) {
  return Math.min(0.1, (now - last) / 1000);
}
