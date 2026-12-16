// The gallery palette: near-black green wall, gold ink, lavender notes, ember accents.
export const INK = {
  wall: '#0a1111', wallDeep: '#060c0c', gold: '#d7ba72', goldBright: '#f0d99a',
  goldDim: '#9a7f45', cream: '#f2e7cd', lavender: '#b9a8d9', ember: '#e08a3c',
  red: '#d84a3a', white: '#f6f1e2', muted: '#8d8266', panelLine: '#3d3423',
};
export function hexA(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}
export function mixHex(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}
