// Series 2, video 15. Book 3, section 4.5 (Table 4.5): Sam's cart loan, $20,000 at 6.5%,
// $4,500 a year. After year 1 the balance is $16,800; interest still to pay $3,096.07.
// An extra $5,000 at the start of year 2: interest $1,557.30, saving $1,538.77,
// loan ends in year 4 instead of year 6 (final payment $4,357.30).

const KICK = 'Book 3 · Paying early';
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
    head(s, 'An extra *$5,000* on a loan?', { y: TOP + 80, size: 92, at: '#spare' });
    statBlock(s, { y: 580, h: 250, color: INK, label: 'Sam’s cart loan, still owed', value: '$16,800', at: -1, grow: false });
    calcRow(s, 'Interest rate', '6.5%', { y: 900, at: '6.5%', size: 56 });
    rule(s, { y: 960, color: SAND, at: '6.5%' });
    calcRow(s, 'Payment', '$4,500 a year', { y: 1020, at: s.time('6.5%') + 0.4, size: 56 });
    s.icon('hand-coins', { x: CX, y: 1170, size: 110, color: RED, at: '#spare' });
  },

  plan(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Interest still to pay: *$3,096*', { y: TOP + 80, size: 84, at: '#interest' });
    axis(s);
    bars(s, NO, { color: GREY, off: 4, at: 0.2 });
    rect(s, { x: L, y: 1220, w: 30, h: 30, color: GREY, at: 0.2 });
    small(s, 'No extra payment: ends in year 6', { x: L + 44, y: 1235, size: 40, color: INK, at: 0.2 });
  },

  extra(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'With $5,000 extra: *$1,557*', { y: TOP + 80, size: 84, at: '#less' });
    axis(s);
    bars(s, NO, { color: GREY, off: 4, at: -1 });
    bars(s, YES.slice(1), { color: RED, off: 4 + BW + 8 + GW, at: 'extra' });
    rect(s, { x: L + 4 + BW + 8, y: BASE - 16800 * KH, w: BW, h: 16800 * KH, color: RED, at: -1 });
    rect(s, { x: L, y: 1220, w: 30, h: 30, color: RED, at: 'extra' });
    small(s, 'Extra $5,000 in year 2: ends in year 4', { x: L + 44, y: 1235, size: 40, color: INK, at: 'extra' });
  },

  result(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'One payment, *two years* sooner', { y: TOP + 80, size: 88, at: '#early' });
    statBlock(s, { y: 580, h: 260, color: RED, label: 'Interest saved', value: '$1,538.77', at: '$1,539', valueSize: 110 });
    calcRow(s, 'Loan ends in', 'Year 4, not 6', { y: 920, at: '#early', size: 52 });
    rule(s, { y: 980, color: SAND, at: '#early' });
    serif(s, 'Sam stops paying $4,500 a year two years sooner, so that cash stays in the business.', { x: L, y: 1030, size: 46, color: BODY, valign: 'top', at: s.time('#early') + 0.6 });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 3, 'Chapter 4: Business Loans and How They Are Repaid', 'Before paying early: check for a prepayment penalty, and keep a cash buffer', { at: 0, extraAt: '#penalty' });
  },

  end(s) {
    endBook2(s, 3);
  },
};
