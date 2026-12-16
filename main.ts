// SECONDFACE hands itself in here: twenty-six bright noon mirror galleries
// crossed in daylight carrying the $680 Glass Deed past 193 wardens of
// seven kinds. Cover hides your body, never your reflection: every polished
// pane throws a second face across the gallery, and the wardens watch the
// panes, not the arches. At gallery 13 of 26 suspicion is 61% and the purse
// holds $438 while Livia Corvane, Keeper of Second Faces, holds the gate:
// frost the gate pane for $95 and its crack lifts suspicion +17% past her
// 72% line, pay the pane-tilter $50 to slide your second face off it (+8%
// if he talks), polish mirrors for +$65 wages in the open (+14%, and every
// later pane shines brighter), or run the gate now for $0 and drop the
// whole $680 deed when she reads your reflection. 26 galleries, 193
// wardens, 7 kinds, 6 priced tools, 84 live panes, $22,560 of
// mirror-silver — counted by tools/verify.mjs from game/campaign.js, the
// same data the game loads. The game is this directory's game/ folder,
// plain static files a desktop browser loads offline, and this program
// hands it in: it copies game/ and screenshots/ from beside this file to
// /output and writes /output/dossier.json, the summary the judge reads,
// with the vendored make.fun library.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: at most 4 screenshots, each at most 256 KiB, and
// the dossier text the judge reads capped well under the entry limit.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
