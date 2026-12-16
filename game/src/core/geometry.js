// Canvas geometry of the gallery wall: header 58, twin panels 458x457, footer 120.
export const VIEW = { w: 1024, h: 640 };
export const HEADER_H = 58;
export const FOOTER_Y = 520;
export const PANEL = { w: 458, h: 457, y: 62, leftX: 43, rightX: 523, gutter: 22 };
export const SCENE = { w: 444, h: 443, inset: 7 };
export function panelSceneOrigin(side) {
  const x = side === 'left' ? PANEL.leftX : PANEL.rightX;
  return { x: x + SCENE.inset, y: PANEL.y + SCENE.inset };
}
export function pointInPanel(px, py, side) {
  const o = panelSceneOrigin(side);
  return px >= o.x && px <= o.x + SCENE.w && py >= o.y && py <= o.y + SCENE.h;
}
export function toScenePoint(px, py, side) {
  const o = panelSceneOrigin(side);
  return { x: px - o.x, y: py - o.y };
}
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
