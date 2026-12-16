// Ink & Eclipse — boot, screens, input and the frame loop.
// 192 star charts, 1,728 tamperings, 24 kinds, one Eraser with a cloth.
import { VIEW, panelSceneOrigin } from './core/geometry.js';
import { INK } from './core/palette.js';
import { paintScene, mutationsOf } from './scene/paintScene.js';
import { drawPanelFrame } from './ui/frame.js';
import { drawHeader } from './ui/header.js';
import { drawFooter } from './ui/footer.js';
import { drawRivalBanner } from './ui/rivalBanner.js';
import { drawCountPill } from './ui/pills.js';
import { drawCodex } from './ui/codexScreen.js';
import { drawArchive } from './ui/archiveScreen.js';
import { drawOverlay } from './ui/overlay.js';
import { newHunt, leftCount } from './hunt/huntState.js';
import { claimAt } from './hunt/hitTest.js';
import { awardFind, penaliseWrong } from './hunt/score.js';
import { tickEraser } from './hunt/rivalEraser.js';
import { tickEclipse } from './hunt/eclipseTimer.js';
import { drawMarkRings } from './hunt/markRings.js';
import { lightEmberLamp, drawEmberLamp } from './hint/emberLamp.js';
import { drawLoupe } from './hint/loupe.js';
import { drawPopup, drawWrongMark } from './feel/popups.js';
import { loadProven, saveProven } from './core/storage.js';
import { soundWin } from './core/sound.js';
import { auditArchive } from './validate/proof.js';
import { canvasPoint, inRect } from './core/input.js';
import { frameDelta } from './core/clock.js';
import { checkProven } from './hunt/winCheck.js';
import { burst, drawParticles } from './feel/particles.js';
import { HELP_TEXT } from './ui/helpLine.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const proven = loadProven();
let screen = shot === 'codex' ? 'codex' : shot === 'archive' ? 'archive' : 'hunt';
let hunt = newHunt(shot === 'second' ? 136 : 80, { shot });
let mouse = null;
const frozen = !!shot; // screenshot states hold their timers still
if (shot) { // the sheet is the canvas alone, edge to edge
  document.getElementById('help').style.display = 'none';
  document.body.style.display = 'block';
  document.getElementById('stage').style.width = '1024px';
  canvas.style.width = '1024px'; canvas.style.height = '640px';
}
console.info('archive proof', auditArchive());
document.getElementById('help').textContent = HELP_TEXT;

function renderPanel(c, side) {
  const o = panelSceneOrigin(side);
  c.save(); c.translate(o.x, o.y);
  paintScene(c, hunt.chart, side === 'right' ? mutationsOf(hunt.chart) : {});
  c.restore();
}
function drawHunt(now) {
  renderPanel(ctx, 'left');
  renderPanel(ctx, 'right');
  drawPanelFrame(ctx, 'left', 'THE ORIGINAL');
  drawPanelFrame(ctx, 'right', 'THE TAMPERED');
  drawRivalBanner(ctx, hunt);
  drawEmberLamp(ctx, hunt, now);
  drawMarkRings(ctx, hunt, now);
  if (hunt.countPill) drawCountPill(ctx, hunt.countPill);
  drawPopup(ctx, hunt, now);
  drawParticles(ctx, now);
  drawWrongMark(ctx, hunt, now);
  drawHeader(ctx, hunt);
  drawFooter(ctx, hunt, proven.size);
  drawLoupe(ctx, hunt, mouse, renderPanel);
  drawOverlay(ctx, hunt);
}
function draw(now) {
  ctx.fillStyle = INK.wall; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  const v = ctx.createRadialGradient(512, 300, 240, 512, 300, 720);
  v.addColorStop(0, 'rgba(215,186,114,0.05)'); v.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  if (screen === 'codex') drawCodex(ctx);
  else if (screen === 'archive') drawArchive(ctx, hunt, proven);
  else drawHunt(now);
}
let last = performance.now();
function frame(now) {
  const dt = frameDelta(now, last); last = now;
  if (!frozen && screen === 'hunt' && !hunt.paused && !hunt.over) {
    tickEclipse(hunt, dt);
    tickEraser(hunt, dt);
    if (checkProven(hunt)) {
      hunt.over = 'proven';
      proven.add(hunt.chart.index); saveProven(proven);
      soundWin();
    }
  }
  draw(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

canvas.addEventListener('mousemove', (ev) => { mouse = canvasPoint(canvas, ev); });
canvas.addEventListener('click', (ev) => {
  if (screen !== 'hunt' || hunt.over || hunt.paused) return;
  const p = canvasPoint(canvas, ev);
  // footer tool pills are clickable too
  if (inRect(p, 768, 578, 122, 53)) { lightEmberLamp(hunt); return; }
  if (inRect(p, 900, 578, 112, 53)) { hunt.loupe = !hunt.loupe; return; }
  const claim = claimAt(hunt, p.x, p.y);
  if (!claim) return;
  if (claim.diff) {
    claim.diff.foundAt = performance.now();
    awardFind(hunt, claim.diff, p);
    burst(p.x, p.y);
  } else penaliseWrong(hunt, p);
});
window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === 'c') screen = screen === 'codex' ? 'hunt' : 'codex';
  else if (k === 'g') screen = screen === 'archive' ? 'hunt' : 'archive';
  else if (k === 'h' && screen === 'hunt') lightEmberLamp(hunt);
  else if (k === 'z') hunt.loupe = !hunt.loupe;
  else if (k === 'p') hunt.paused = !hunt.paused;
  else if (k === 'n') { hunt = newHunt((hunt.chart.index + 1) % 192); screen = 'hunt'; }
  else if (k === 'r') { hunt = newHunt(hunt.chart.index); screen = 'hunt'; }
});
