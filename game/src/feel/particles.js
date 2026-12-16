// Gold dust burst on a find: twelve sparks, gone in half a second.
const bursts = [];
export function burst(x, y) {
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    bursts.push({ x, y, vx: Math.cos(a) * 55, vy: Math.sin(a) * 55 - 18, born: performance.now() });
  }
}
export function drawParticles(ctx, now) {
  for (let i = bursts.length - 1; i >= 0; i--) {
    const p = bursts[i], age = (now - p.born) / 1000;
    if (age > 0.55) { bursts.splice(i, 1); continue; }
    ctx.fillStyle = `rgba(240,217,154,${(1 - age / 0.55).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(p.x + p.vx * age, p.y + p.vy * age + 60 * age * age, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}
