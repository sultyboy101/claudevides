// Remake, video 13. Book 3, chapter 1 (Tables 1.1 and 1.4): Sam's offer,
// $10,000 today or $11,500 in three years. At 4%: $11,249, so wait. At 6.5%
// (paying down the cart loan): $12,079, so take it now. Break-even rate 4.77%.

const KICK = 'Time value of money';
const C1 = L + 560, C2 = R;
const YEARS = [['Today', '$10,000', '$10,000'], ['After 1 year', '$10,400', '$10,650'], ['After 2 years', '$10,816', '$11,342'], ['After 3 years', '$11,249', '$12,079']];

function table(s, { a4 = -1, a65 = null, verdict4 = -1 }) {
  small(s, '$10,000 grows to', { y: 640, size: 40, color: GREY, at: -1 });
  s.text('4%', { x: C1, y: 640, align: 'right', size: 46, font: 'display', color: INK, at: a4, sfx: false });
  if (a65 !== null) s.text('6.5%', { x: C2, y: 640, align: 'right', size: 46, font: 'display', color: RED, at: a65, sfx: false });
  YEARS.forEach(([lab, v4, v65], i) => {
    const y = 730 + i * 80;
    const t4 = a4 === -1 ? -1 : s.time(a4) + i * 0.3;
    small(s, lab, { y, size: 40, color: INK, at: a4 === -1 ? -1 : s.time(a4) });
    s.text(v4, { x: C1, y, align: 'right', size: 46, font: 'display', color: INK, at: t4, sfx: false });
    if (a65 !== null) s.text(v65, { x: C2, y, align: 'right', size: 46, font: 'display', color: RED, at: s.time(a65) + i * 0.3, sfx: false });
  });
  rule(s, { y: 1040, color: SAND, at: -1 });
  small(s, 'The offer', { y: 1100, size: 40, color: INK, at: -1 });
  s.text('$11,500', { x: C1, y: 1100, align: 'right', size: 46, font: 'display', color: GREY, at: -1, sfx: false });
  if (a65 !== null) s.text('$11,500', { x: C2, y: 1100, align: 'right', size: 46, font: 'display', color: GREY, at: -1, sfx: false });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Money now, or *more later*?', { y: TOP + 80, size: 100, at: -1 });
    statBlock(s, { y: 640, w: 420, h: 280, color: RED, label: 'Today', value: '$10,000', valueSize: 74, at: 0.3 });
    statBlock(s, { x: R - 420, y: 640, w: 420, h: 280, color: INK, label: 'In 3 years', value: '$11,500', valueSize: 74, at: '#later' });
    s.icon('hourglass', { x: CX, y: 1080, size: 160, color: INK, at: '#how' });
  },

  savings(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Waiting pays *4.77%* a year', { y: TOP + 80, size: 88, at: 0 });
    table(s, { a4: '#grow' });
    rect(s, { x: L, y: 1170, w: 340, h: 100, color: INK, at: '#wait', sfx: 'pop' });
    small(s, 'Wait', { x: L + 170, y: 1220, size: 56, color: CREAM, align: 'center', at: '#wait' });
  },

  loan(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Pay down a *6.5%* loan', { y: TOP + 80, size: 92, at: 0 });
    table(s, { a65: '#pay' });
    drawCircle(s, { x: C2 - 110, y: 970, rx: 150, ry: 56, at: s.time('#pay') + 1.4, color: RED });
    rect(s, { x: R - 400, y: 1170, w: 400, h: 100, color: RED, at: '#now', sfx: 'pop' });
    small(s, 'Take it now', { x: R - 200, y: 1220, size: 52, color: CREAM, align: 'center', at: '#now' });
  },

  cta(s) {
    ctaBook(s, 3);
  },
};
