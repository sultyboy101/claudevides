// Series 2, video 12. Book 2, section 15.2 (Table 15.1): Northgate Supply's price
// waterfall per $100 of list price. Invoice discounts -$6 -> invoice $94. Free delivery
// -$3, year-end rebates -$2, returns and credits -$1 -> pocket price $88.
// Goods cost $65.80: 30% margin on the invoice ($28.20), 25.2% on the pocket price ($22.20).

const KICK = 'Book 2 · Price waterfall';
const PX = W / 100;
const Y0 = 600, RH = 76, GAP = 20;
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
    small(s, lab, { x: L + 24, y: y + RH / 2, size: 44, color: color === MUSTARD ? INK : CREAM, at: still ? -1 : s.time(at) + 0.25 });
  } else {
    rect(s, { x: L + a * PX, y, w: (b - a) * PX, h: RH, color: RED, at, sfx: still ? null : 'pop' });
    small(s, lab, { x: L + a * PX - 18, y: y + RH / 2, size: 44, color: RED, align: 'right', at });
  }
}

function rows(s, n, cues = []) {
  for (let i = 0; i < n; i++) row(s, i, cues[i] ?? -1);
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'List price: *$100*', { y: TOP + 80, size: 100, at: -1 });
    row(s, 0, 0.5);
    s.icon('hand-coins', { x: CX, y: 900, size: 220, color: INK, at: '#keep' });
    head(s, 'How much is *kept*?', { y: 1060, size: 76, align: 'center', x: CX, at: 'keep' });
  },

  invoice(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'The invoice says *$94*.', { y: TOP + 80, size: 96, at: '#inv' });
    rows(s, 3, [-1, 'take', '#inv']);
  },

  leaks(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Costs the invoice *never shows*', { y: TOP + 80, size: 84, at: 0 });
    rows(s, 6, [-1, -1, -1, '#delivery', '#rebates', '#returns']);
  },

  pocket(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Pocket price: *$88*', { y: TOP + 80, size: 100, at: 'pocket' });
    rows(s, 7, [-1, -1, -1, -1, -1, -1, 'pocket']);
  },

  margin(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'The margin on the report is *too high*.', { y: TOP + 80, size: 84, at: 0 });
    statBlock(s, { y: 600, h: 260, color: SAND, textColor: INK, label: 'Gross margin on the invoice price', value: '30%', at: 0.3, valueSize: 120 });
    statBlock(s, { y: 900, h: 260, color: MUSTARD, textColor: INK, label: 'Margin on the pocket price', value: '25.2%', at: '#real', valueSize: 120 });
    small(s, 'Goods cost $65.80 per $100 listed', { y: 1220, size: 40, color: GREY, at: s.time('#real') + 0.6 });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 2, 'Chapter 15: Building and Reviewing a Pricing Plan', 'Section 15.2: Tracking the Price You Really Get', { at: 0, extraAt: '#act' });
  },

  end(s) {
    endBook2(s, 2);
  },
};
