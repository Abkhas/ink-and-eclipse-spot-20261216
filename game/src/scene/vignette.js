// Painted vignette: darkens panel corners so the chart reads as pigment.
export function paintVignette(ctx) {
  const v = ctx.createRadialGradient(222, 210, 180, 222, 210, 360);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.34)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, 444, 443);
}
