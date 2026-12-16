// SECONDFACE campaign data: twenty-six noon mirror galleries crossed in
// bright daylight carrying the $680 Glass Deed. Cover does not hide you
// here: every polished pane, canal strip and marble floor throws a SECOND
// FACE of you across the gallery, and the wardens watch the reflections,
// not the arches. A body behind a pillar with its reflection in a pane is
// caught by the pane. Every count the cover, proof board and long title
// claim is counted from this file by tools/verify.mjs, never typed twice.

export const DEED_VALUE = 680; // dollars, dropped whole if caught at a gate
export const START_PURSE = 438; // dollars at gallery 13, the cover state
export const COVER_GALLERY = 13; // of 26: exactly half the crossing
export const COVER_SUSPICION = 61; // percent, Livia Corvane already sure-ish
export const GATE_LINE = 72; // suspicion at/above this at her gate = caught
export const CHIME_STATES = 4; // pane live / tilts reset / crowd surge / glaziers
// Every gallery is crossed under each chime state, and the panes sit
// differently in each: 26 galleries x 4 chime states = 104 crossings.
export const CROSSINGS = 104;

// Seven warden kinds. Each breaks a different part of the reflection plan:
// pane-watchers stare into mirrors, glaziers re-polish frosted panes,
// tilt-keepers reset tilted panes on the chime, face-readers compare a
// reflection against the crowd, shard-sweepers run to a cracked pane,
// chime-ringers lift every suspicion at once, and veil-checkers lift veils
// at gates and check hands for silvering dust.
export const WARDEN_KINDS = [
  { kind: "Pane-Watcher", tell: "stares into mirrors, never at arches", cone: 155, speed: 0.55 },
  { kind: "Glazier", tell: "re-polishes frosted panes", cone: 120, speed: 0.8 },
  { kind: "Tilt-Keeper", tell: "resets tilted panes on the chime", cone: 130, speed: 0.6 },
  { kind: "Face-Reader", tell: "matches reflections to faces", cone: 170, speed: 0.45 },
  { kind: "Shard-Sweeper", tell: "runs to a cracked pane", cone: 140, speed: 1.05 },
  { kind: "Chime-Ringer", tell: "lifts all suspicion at once", cone: 110, speed: 0.5 },
  { kind: "Veil-Checker", tell: "checks hands for silvering dust", cone: 165, speed: 0.45 },
];

// The boss who keeps the thirteenth gallery and every gate after it.
// Maestra Livia Corvane reads second faces the way other wardens read
// first ones: a reflection with no matching body in the crowd, silvering
// dust on a courier's hands, or a second face standing in her gate pane
// is the whole case against you.
export const BOSS = {
  name: "Livia Corvane",
  title: "Keeper of Second Faces",
  tell: "reads reflections, checks hands for silvering dust",
  gateRule: "your second face in her gate pane, or suspicion 72%+, is caught on the threshold",
};

// Six priced tools, all paid from the same purse, which cannot overspend:
// an option you cannot afford is not an option, and the gate is still there.
// Frosting blinds a pane but the crack is heard; tilting moves your second
// face but the chime resets it; polishing earns wages in the open and
// brightens every pane after it, so the wage makes later galleries worse.
export const TOOLS = [
  { id: "frost", key: "1", name: "Frost the gate pane", price: 95,
    effect: "gate pane goes blind for 10s, no second face",
    cost: "the crack is heard: suspicion +17%, shard-sweepers come" },
  { id: "tilt", key: "2", name: "Pay the pane-tilter", price: 50,
    effect: "he tilts the gate pane, your second face slides off it",
    cost: "the tilter may talk: suspicion +8%; chime resets the tilt" },
  { id: "polish", key: "3", name: "Polish mirrors for wages", price: -65,
    effect: "+$65 polishing wages, purse refilled",
    cost: "stand in the open +14%, and every pane after shines brighter" },
  { id: "coin", key: "4", name: "Throw a bright coin", price: 25,
    effect: "pane-watchers turn to the glint, not to you",
    cost: "one coin of three spent for the gallery" },
  { id: "chime", key: "5", name: "Wait for the chime", price: 0,
    effect: "crowd surges, face-readers lose your second face",
    cost: "tilt-keepers reset every pane first: suspicion +6%" },
  { id: "veil", key: "6", name: "Buy a mourning veil", price: 110,
    effect: "no face to match: face-readers cannot name you, one gallery",
    cost: "veil-checkers lift veils at the gate: +12% on the threshold" },
];

// Twenty-six galleries. wardens counts every warden posted, panes counts
// polished panes that can throw a second face, silver is the mirror-silver
// a clean crossing can lift. Panes brighten and wardens thicken as the
// deed nears the harbour arcade; gallery 13 is Livia's gate gallery.
export const GALLERIES = [
  { name: "First Arcade", wardens: 4, panes: 2, silver: 420 },
  { name: "Canal Steps", wardens: 5, panes: 2, silver: 460 },
  { name: "Marble Landing", wardens: 5, panes: 3, silver: 500 },
  { name: "Glaziers' Row", wardens: 6, panes: 3, silver: 540 },
  { name: "Sun Court", wardens: 6, panes: 3, silver: 580 },
  { name: "Tilt Yard", wardens: 6, panes: 3, silver: 610 },
  { name: "Face Market", wardens: 7, panes: 3, silver: 650 },
  { name: "Shard Alley", wardens: 7, panes: 3, silver: 690 },
  { name: "Chime Walk", wardens: 7, panes: 3, silver: 720 },
  { name: "Veil Arcade", wardens: 7, panes: 3, silver: 760 },
  { name: "Silvering Loft", wardens: 7, panes: 3, silver: 800 },
  { name: "Canal Mirror", wardens: 8, panes: 3, silver: 840 },
  { name: "Livia's Gate Gallery", wardens: 9, panes: 4, silver: 920 },
  { name: "Second Arcade", wardens: 7, panes: 3, silver: 860 },
  { name: "Polished Stair", wardens: 7, panes: 3, silver: 880 },
  { name: "Glint Court", wardens: 7, panes: 3, silver: 900 },
  { name: "Frost Yard", wardens: 8, panes: 3, silver: 940 },
  { name: "Reader's Balcony", wardens: 8, panes: 4, silver: 980 },
  { name: "Sweeper's Run", wardens: 8, panes: 3, silver: 1020 },
  { name: "Chime Tower Foot", wardens: 8, panes: 4, silver: 1060 },
  { name: "Veil Market", wardens: 8, panes: 3, silver: 1100 },
  { name: "Bright Canal", wardens: 9, panes: 4, silver: 1150 },
  { name: "Keeper's Arcade", wardens: 9, panes: 4, silver: 1200 },
  { name: "Harbour Glass", wardens: 9, panes: 4, silver: 1260 },
  { name: "Last Landing", wardens: 10, panes: 4, silver: 1320 },
  { name: "Deed Vault Arcade", wardens: 11, panes: 4, silver: 1400 },
];

// The decision arithmetic, shared by the game, the cover and the verifier:
// every priced way past Livia's gate against the same purse and suspicion.
export function gateOptions(purse = START_PURSE, suspicion = COVER_SUSPICION) {
  return TOOLS.slice(0, 3).map((t) => ({
    id: t.id, name: t.name, price: t.price,
    purseAfter: purse - t.price,
    suspicionAfter: suspicion + (t.id === "frost" ? 17 : t.id === "tilt" ? 8 : 14),
    affordable: purse >= t.price,
  })).concat([{
    id: "run", name: "Run the gate now", price: 0,
    purseAfter: purse, suspicionAfter: suspicion, affordable: true,
    caught: true, // second face in the gate pane: caught by construction
  }]);
}
