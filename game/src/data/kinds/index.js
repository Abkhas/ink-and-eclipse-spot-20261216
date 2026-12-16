// The Tamperer's Codex: 24 kinds of tampering, each with its own module.
import { kindMissing } from './missing.js';
import { kindExtra } from './extra.js';
import { kindCount } from './count.js';
import { kindShape } from './shape.js';
import { kindColour } from './colour.js';
import { kindTurned } from './turned.js';
import { kindMirrored } from './mirrored.js';
import { kindTilted } from './tilted.js';
import { kindStretched } from './stretched.js';
import { kindShrunk } from './shrunk.js';
import { kindDoubled } from './doubled.js';
import { kindBlank } from './blank.js';
import { kindPhase } from './phase.js';
import { kindDarkened } from './darkened.js';
import { kindSwapped } from './swapped.js';
import { kindMoved } from './moved.js';
import { kindCracked } from './cracked.js';
import { kindGilded } from './gilded.js';
import { kindWrapped } from './wrapped.js';
import { kindPattern } from './pattern.js';
import { kindNumeral } from './numeral.js';
import { kindShadow } from './shadow.js';
import { kindFaded } from './faded.js';
import { kindSealed } from './sealed.js';
export const KINDS = [kindMissing, kindExtra, kindCount, kindShape, kindColour, kindTurned,
  kindMirrored, kindTilted, kindStretched, kindShrunk, kindDoubled, kindBlank, kindPhase,
  kindDarkened, kindSwapped, kindMoved, kindCracked, kindGilded, kindWrapped, kindPattern,
  kindNumeral, kindShadow, kindFaded, kindSealed];
export const kindById = (id) => KINDS.find((k) => k.id === id);
