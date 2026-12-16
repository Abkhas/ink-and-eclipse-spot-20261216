// Pointer input: canvas coordinates regardless of CSS scaling.
import { VIEW } from './geometry.js';
export function canvasPoint(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * (VIEW.w / r.width), y: (ev.clientY - r.top) * (VIEW.h / r.height) };
}
export function inRect(p, x, y, w, h) { return p.x > x && p.x < x + w && p.y > y && p.y < y + h; }
