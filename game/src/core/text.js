// Serif type helpers: the archive is lettered by hand, so every label goes through here.
export const SERIF = 'Georgia, "Times New Roman", serif';
export function letter(ctx, text, x, y, { size = 13, color = '#f2e7cd', align = 'left', italic = false, bold = false, spacing = 0 } = {}) {
  ctx.save();
  ctx.font = `${italic ? 'italic ' : ''}${bold ? '700 ' : ''}${size}px ${SERIF}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  if (spacing && 'letterSpacing' in ctx) ctx.letterSpacing = `${spacing}px`;
  ctx.fillText(text, x, y);
  ctx.restore();
}
export function measure(ctx, text, size, italic = false, bold = false) {
  ctx.save();
  ctx.font = `${italic ? 'italic ' : ''}${bold ? '700 ' : ''}${size}px ${SERIF}`;
  const w = ctx.measureText(text).width;
  ctx.restore();
  return w;
}
export function smallCaps(ctx, text, x, y, opts = {}) {
  letter(ctx, text.toUpperCase(), x, y, { spacing: 1.2, ...opts });
}
