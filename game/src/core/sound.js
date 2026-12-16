// Tiny WebAudio chimes: a brass tick on a find, a dull scrape when the Eraser passes.
let ctx = null;
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, gain, type = 'sine') {
  const ac = ensure(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
}
export const soundFind = (streak = 1) => { tone(880 + streak * 60, 0.22, 0.06); tone(1320 + streak * 60, 0.3, 0.04); };
export const soundWrong = () => tone(160, 0.18, 0.05, 'triangle');
export const soundScrape = () => tone(240, 0.4, 0.045, 'sawtooth');
export const soundLamp = () => tone(520, 0.25, 0.04);
export const soundWin = () => [660, 880, 1100, 1320].forEach((f, i) => setTimeout(() => tone(f, 0.4, 0.05), i * 110));
