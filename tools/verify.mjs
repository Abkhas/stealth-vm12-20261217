// SECONDFACE verifier: counts every number the cover, proof board and long
// title claim, from game/campaign.js — the same data the game loads — and
// checks the gate-decision arithmetic. Run: node tools/verify.mjs
import { GALLERIES, WARDEN_KINDS, TOOLS, BOSS, DEED_VALUE, START_PURSE,
  COVER_GALLERY, COVER_SUSPICION, GATE_LINE, CHIME_STATES, CROSSINGS, gateOptions }
  from "../game/campaign.js";

let n = 0;
const ok = (cond, msg) => { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } };

const wardens = GALLERIES.reduce((s, g) => s + g.wardens, 0);
const panes = GALLERIES.reduce((s, g) => s + g.panes, 0);
const silver = GALLERIES.reduce((s, g) => s + g.silver, 0);
console.log(`galleries=${GALLERIES.length} wardens=${wardens} kinds=${WARDEN_KINDS.length} tools=${TOOLS.length} panes=${panes} silver=$${silver.toLocaleString()}`);

ok(GALLERIES.length === 26, "26 galleries");
ok(WARDEN_KINDS.length === 7, "7 warden kinds");
ok(TOOLS.length === 6, "6 priced tools");
ok(new Set(GALLERIES.map((g) => g.name)).size === 26, "gallery names unique");
ok(new Set(WARDEN_KINDS.map((w) => w.kind)).size === 7, "kind names unique");
for (const g of GALLERIES) {
  ok(g.wardens >= 4 && g.wardens <= 11, `${g.name} wardens in range`);
  ok(g.panes >= 2 && g.panes <= 4, `${g.name} panes in range`);
  ok(g.silver > 0, `${g.name} silver positive`);
}
for (const w of WARDEN_KINDS) ok(w.cone >= 110 && w.speed > 0, `${w.kind} cone/speed`);
for (const t of TOOLS) ok(t.name && t.effect && t.cost, `${t.id} fully priced`);
ok(GALLERIES[COVER_GALLERY - 1].name === "Livia's Gate Gallery", "cover gallery is Livia's");
ok(BOSS.name === "Livia Corvane", "boss named");
ok(DEED_VALUE === 680 && START_PURSE === 438, "deed/purse");
ok(COVER_SUSPICION === 61 && GATE_LINE === 72, "suspicion/gate line");
ok(COVER_SUSPICION < GATE_LINE, "cover state not yet caught");
ok(Math.round(100 * COVER_GALLERY / GALLERIES.length) === 50, "cover at 50% progress");

const opts = gateOptions();
const by = Object.fromEntries(opts.map((o) => [o.id, o]));
ok(by.frost.price === 95 && by.frost.purseAfter === 343, "frost $95 -> purse $343");
ok(by.frost.suspicionAfter === 78, "frost +17 -> 78% (past gate line: spend the blind pane now)");
ok(by.tilt.price === 50 && by.tilt.purseAfter === 388, "tilt $50 -> purse $388");
ok(by.tilt.suspicionAfter === 69, "tilt +8 -> 69% (under the 72% line)");
ok(by.polish.price === -65 && by.polish.purseAfter === 503, "polish +$65 -> purse $503");
ok(by.polish.suspicionAfter === 75, "polish +14 -> 75% (past line, panes brighter after)");
ok(by.run.price === 0 && by.run.caught === true, "run now = caught, drop $680: blind press negative-EV");
for (const o of opts) ok(o.affordable, `${o.id} affordable at cover purse`);
ok(gateOptions(40).find((o) => o.id === "frost").affordable === false, "purse cannot overspend");
ok(wardens > 126, "scale above VATBOUND 126 wardens");
ok(CHIME_STATES === 4 && CROSSINGS === GALLERIES.length * CHIME_STATES, "26 x 4 chime states = 104 crossings");
console.log(`verify OK — ${n} asserts, boss ${BOSS.name}, deed $${DEED_VALUE}, purse $${START_PURSE}, suspicion ${COVER_SUSPICION}%/${GATE_LINE}%`);
