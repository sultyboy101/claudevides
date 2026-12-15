// Remake, video 12. Book 2, section 15.2 (Table 15.1): Northgate Supply's price
// waterfall per $100 of list price. Invoice discounts -$6 -> invoice $94. Free delivery
// -$3, year-end rebates -$2, returns and credits -$1 -> pocket price $88.
// Goods cost $65.80: 30% margin on the invoice ($28.20), 25.2% on the pocket price ($22.20).

const KICK = 'Price waterfall';
const PX = W / 100;
const Y0 = 640, RH = 56, GAP = 12;
// [label, from, to, kind] kind: 'total' bar from 0, 'cut' floating red step
const ROWS = [
  ['List price $100', 0, 100, 'total', INK],
  ['Invoice discounts −$6', 94, 100, 'cut'],
  ['Invoice price $94', 0, 94, 'total', BODY],
  ['Free delivery −$3', 91, 94, 'cut'],
  ['Year-end rebates −$2', 89, 91, 'cut'],
  ['Returns and credits −$1', 88, 89, 'cut'],
  ['Pocket price $88', 0, 88, 'total', MUSTARD],
];

function row(s, i, at) {
  const [lab, a, b, kind, color] = ROWS[i];
  const y = Y0 + i * (RH + GAP);
  const still = at === -1;
  if (kind === 'total') {
    rect(s, { x: L + a * PX, y, w: (b - a) * PX, h: RH, color, at, grow: !still, sfx: still ? null : 'pop' });
    small(s, lab, { x: L + 24, y: y + RH / 2, size: 40, color: color === MUSTARD ? INK : CREAM, at: still ? -1 : s.time(at) + 0.25 });
  } else {
    rect(s, { x: L + a * PX, y, w: (b - a) * PX, h: RH, color: RED, at, sfx: still ? null : 'pop' });
    small(s, lab, { x: L + a * PX - 18, y: y + RH / 2, size: 40, color: RED, align: 'right', at });
  }
}

function rows(s, n, cues = []) {
  for (let i = 0; i < n; i++) row(s, i, cues[i] ?? -1);
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Where your *list price* goes', { y: TOP + 80, size: 100, at: -1 });
    row(s, 0, 0.5);
    s.icon('hand-coins', { x: CX, y: 930, size: 240, color: INK, at: '#where' });
  },

  invoice(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'From list price to *what’s kept*', { y: TOP + 80, size: 88, at: 0 });
    rows(s, 6, [0.2, '#inv', s.time('#inv') + 0.6, '#delivery', '#rebates', '#returns']);
  },

  pocket(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Pocket price: *$88*', { y: TOP + 80, size: 100, at: 0 });
    rows(s, 7, [-1, -1, -1, -1, -1, -1, 0.3]);
    calcRow(s, 'Margin on the sales report', '30%', { y: 1170, at: '#real', size: 56, color: GREY, valueColor: GREY });
    rule(s, { y: 1212, color: SAND, at: '#real' });
    calcRow(s, 'Margin on what it keeps', '25.2%', { y: 1252, at: s.time('#real') + 0.5, size: 56, valueColor: RED });
  },

  cta(s) {
    ctaBook(s, 2);
  },
};
