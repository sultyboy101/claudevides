// Series 2, video 13. Book 3, chapter 1 (Tables 1.1 and 1.4): Sam's offer,
// $10,000 today or $11,500 in three years. At 4%: $11,249, so wait. At 6.5%
// (paying down the cart loan): $12,079, so take it now. Break-even rate 4.77%.

const KICK = 'Book 3 · Time value';
const C1 = L + 560, C2 = R;
const YEARS = [['Today', '$10,000', '$10,000'], ['After 1 year', '$10,400', '$10,650'], ['After 2 years', '$10,816', '$11,342'], ['After 3 years', '$11,249', '$12,079']];

function table(s, { a4 = -1, a65 = null, verdict4 = -1 }) {
  small(s, '$10,000 grows to', { y: 600, size: 40, color: GREY, at: -1 });
  s.text('4%', { x: C1, y: 600, align: 'right', size: 46, font: 'display', color: INK, at: a4, sfx: false });
  if (a65 !== null) s.text('6.5%', { x: C2, y: 600, align: 'right', size: 46, font: 'display', color: RED, at: a65, sfx: false });
  YEARS.forEach(([lab, v4, v65], i) => {
    const y = 690 + i * 80;
    const t4 = a4 === -1 ? -1 : s.time(a4) + i * 0.3;
    small(s, lab, { y, size: 40, color: INK, at: a4 === -1 ? -1 : s.time(a4) });
    s.text(v4, { x: C1, y, align: 'right', size: 46, font: 'display', color: INK, at: t4, sfx: false });
    if (a65 !== null) s.text(v65, { x: C2, y, align: 'right', size: 46, font: 'display', color: RED, at: s.time(a65) + i * 0.3, sfx: false });
  });
  rule(s, { y: 1000, color: SAND, at: -1 });
  small(s, 'The offer', { y: 1060, size: 40, color: INK, at: -1 });
  s.text('$11,500', { x: C1, y: 1060, align: 'right', size: 46, font: 'display', color: GREY, at: -1, sfx: false });
  if (a65 !== null) s.text('$11,500', { x: C2, y: 1060, align: 'right', size: 46, font: 'display', color: GREY, at: -1, sfx: false });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Which is worth *more*?', { y: TOP + 80, size: 100, at: -1 });
    statBlock(s, { y: 600, w: 420, h: 280, color: RED, label: 'Today', value: '$10,000', valueSize: 74, at: 0.3 });
    statBlock(s, { x: R - 420, y: 600, w: 420, h: 280, color: INK, label: 'In 3 years', value: '$11,500', valueSize: 74, at: '#later' });
    s.icon('hourglass', { x: CX, y: 1060, size: 160, color: INK, at: 'years' });
  },

  savings(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'In savings at *4%*', { y: TOP + 80, size: 100, at: 0 });
    table(s, { a4: '#grow' });
    rect(s, { x: L, y: 1140, w: 340, h: 100, color: INK, at: '#wait', sfx: 'pop' });
    small(s, 'Wait', { x: L + 170, y: 1190, size: 56, color: CREAM, align: 'center', at: '#wait' });
  },

  loan(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Pay down a *6.5%* loan', { y: TOP + 80, size: 96, at: 0 });
    table(s, { a65: '#pay' });
    drawCircle(s, { x: C2 - 110, y: 930, rx: 150, ry: 56, at: s.time('#pay') + 1.4, color: RED });
    rect(s, { x: R - 400, y: 1140, w: 400, h: 100, color: RED, at: '$12,079', sfx: 'pop' });
    small(s, 'Take it now', { x: R - 200, y: 1190, size: 52, color: CREAM, align: 'center', at: '$12,079' });
  },

  rule(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'The offer pays *4.77%* a year.', { y: TOP + 80, size: 92, at: 0 });
    calcRow(s, 'Savings account', '4%', { y: 640, at: 'waiting', size: 56 });
    small(s, 'Less than 4.77%: wait', { y: 705, size: 38, color: GREY, at: 'waiting' });
    rule(s, { y: 760, color: SAND, at: '#beat' });
    calcRow(s, 'Paying down the loan', '6.5%', { y: 820, at: '#beat', valueColor: RED, size: 56 });
    small(s, 'More than 4.77%: take it now', { y: 885, size: 38, color: RED, at: '#beat' });
    serif(s, 'If another use of the money earns more than the offer pays, take the money today.', { x: L, y: 980, size: 48, weight: 600, color: INK, valign: 'top', at: 'now' });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 3, 'Chapter 1: Why Money Has a Time Value', 'Table 1.4: the offer compared at three rates', { at: 0, extraAt: '#tvm' });
  },

  end(s) {
    endBook2(s, 3);
  },
};
