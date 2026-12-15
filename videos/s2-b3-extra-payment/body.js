// Remake, video 15. Book 3, section 4.5 (Table 4.5): Sam's cart loan, $20,000 at 6.5%,
// $4,500 a year. After year 1 the balance is $16,800; interest still to pay $3,096.07.
// An extra $5,000 at the start of year 2: interest $1,557.30, saving $1,538.77,
// loan ends in year 4 instead of year 6 (final payment $4,357.30).

const KICK = 'Paying a loan early';
const NO = [16800, 13392, 9762.48, 5897.04, 1780.35, 0];
const YES = [16800, 8067, 4091.36, 0];
const BASE = 1110, KH = 430 / 16800, GW = W / 6, BW = 56;

function bars(s, list, { color, off, at }) {
  list.forEach((v, i) => {
    const h = Math.max(v * KH, 0);
    const x = L + i * GW + off;
    const t = at === -1 ? -1 : s.time(at) + i * 0.2;
    if (h > 0) rect(s, { x, y: BASE - h, w: BW, h, color, at: t, grow: at === -1 ? false : 'up' });
  });
}

function axis(s) {
  small(s, 'Balance after each year', { y: 600, size: 40, color: GREY, at: -1 });
  rect(s, { x: L, y: BASE, w: W, h: 4, color: INK, at: -1, overlap: true });
  for (let i = 0; i < 6; i++) small(s, `${i + 1}`, { x: L + i * GW + 60, y: 1150, size: 40, color: GREY, align: 'center', at: -1 });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'What one *extra payment* saves', { y: TOP + 80, size: 96, at: -1 });
    s.icon('hand-coins', { x: CX, y: 860, size: 260, color: INK, at: 0.4 });
    small(s, 'Spare cash + a business loan', { x: CX, y: 1080, size: 48, color: RED, align: 'center', at: '#save' });
  },

  extra(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, '*$16,800* left at 6.5%', { y: TOP + 80, size: 84, at: 0, out: '#less' });
    head(s, 'Saves *$1,538.77*', { y: TOP + 80, size: 96, at: s.time('#less') + 0.35 });
    axis(s);
    bars(s, NO, { color: GREY, off: 4, at: 0.2 });
    rect(s, { x: L + 4 + BW + 8, y: BASE - 16800 * KH, w: BW, h: 16800 * KH, color: RED, at: '#extra' });
    bars(s, YES.slice(1), { color: RED, off: 4 + BW + 8 + GW, at: s.time('#extra') + 0.3 });
    rect(s, { x: L, y: 1200, w: 30, h: 30, color: GREY, at: 0.2 });
    small(s, 'No extra payment: ends in year 6', { x: L + 44, y: 1215, size: 40, color: INK, at: 0.2 });
    rect(s, { x: L, y: 1250, w: 30, h: 30, color: RED, at: '#early' });
    small(s, 'Extra $5,000 in year 2: ends in year 4', { x: L + 44, y: 1265, size: 40, color: INK, at: '#early' });
  },

  check(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Before you pay early', { y: TOP + 80, size: 96, at: 0 });
    rect(s, { x: L, y: 640, w: W, h: 200, color: INK, at: 'penalty', grow: true, sfx: 'pop' });
    s.icon('file-warning', { x: L + 100, y: 740, size: 110, color: CREAM, at: s.time('penalty') + 0.2 });
    s.text('Any prepayment\npenalty?', { x: L + 200, y: 740, align: 'left', size: 56, font: 'display', color: CREAM, at: s.time('penalty') + 0.2, sfx: false, lineHeight: 1.1 });
    rect(s, { x: L, y: 880, w: W, h: 200, color: RED, at: '#cash', grow: true, sfx: 'pop' });
    s.icon('wallet', { x: L + 100, y: 980, size: 110, color: CREAM, at: s.time('#cash') + 0.2 });
    s.text('Cash kept back\nfor a bad month', { x: L + 200, y: 980, align: 'left', size: 56, font: 'display', color: CREAM, at: s.time('#cash') + 0.2, sfx: false, lineHeight: 1.1 });
  },

  cta(s) {
    ctaBook(s, 3);
  },
};
