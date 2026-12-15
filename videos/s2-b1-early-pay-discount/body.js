// Series 2, video 02. Book 1, chapter 12: the yearly cost of 2/10, net 30.
// 2 / 98 x 365 / 20 = 37.2% a year (section 12.2, "Early-Payment Discounts").

const DAY = (d) => L + (W * d) / 30;
const KICK = 'Book 1 · Getting paid';

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Borrow at *37%* a year?', { y: TOP + 80, size: 112, at: -1 });
    statBlock(s, { y: 640, h: 300, color: MUSTARD, textColor: INK, label: 'Early-payment discount', value: '2% off', valueSize: 140, at: '#offer' });
    s.text('Small on the invoice.\nLarge over a year.', { x: L, y: 1050, align: 'left', valign: 'top', size: 52, font: 'body', weight: 600, color: INK, at: 'cost', sfx: false, lineHeight: 1.3 });
  },

  terms(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, '*2/10*, net 30', { y: TOP + 80, size: 120, mark: GREEN, at: 0 });
    small(s, 'Day 0', { x: L, y: 640, size: 40, color: GREY, at: 0.3 });
    rect(s, { x: L, y: 680, w: W, h: 16, color: SAND, at: 0.3, grow: true });
    rect(s, { x: L, y: 720, w: DAY(10) - L - 8, h: 200, color: GREEN, at: '#ten', grow: true, sfx: 'pop' });
    small(s, 'Day 10', { x: DAY(10), y: 640, size: 40, color: INK, align: 'center', at: '#ten' });
    s.text('2% off', { x: L + 24, y: 820, align: 'left', size: 56, font: 'display', color: CREAM, at: s.time('#ten') + 0.2, sfx: false });
    rect(s, { x: DAY(10), y: 720, w: R - DAY(10), h: 200, color: INK, at: '#thirty', grow: true, sfx: 'pop' });
    small(s, 'Day 30', { x: R, y: 640, size: 40, color: INK, align: 'right', at: '#thirty' });
    s.text('Full price', { x: DAY(10) + 28, y: 820, align: 'left', size: 56, font: 'display', color: CREAM, at: s.time('#thirty') + 0.2, sfx: false });
    serif(s, 'Pay within 10 days and take 2% off.\nOtherwise pay it all by day 30.', { x: L, y: 1010, size: 46, valign: 'top', color: INK, at: s.time('#thirty') + 0.6 });
  },

  math(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, '2% for *20 days*', { y: TOP + 80, size: 112, at: 0 });
    rect(s, { x: L, y: 600, w: DAY(10) - L - 8, h: 90, color: GREEN, at: -1 });
    rect(s, { x: DAY(10), y: 600, w: R - DAY(10), h: 90, color: SAND, at: -1 });
    rect(s, { x: DAY(10), y: 592, w: R - DAY(10), h: 106, stroke: RED, sw: 8, at: '#gap', overlap: true });
    small(s, '20 days sooner', { x: DAY(10) + 24, y: 645, size: 42, color: RED, at: '#gap' });
    // About 18 twenty-day stretches in a year (365 / 20 = 18.25).
    const n = 18, gap = 8, bw = (W - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      rect(s, { x: L + i * (bw + gap), y: 760, w: bw, h: 70, color: RED, at: s.time('#year') + i * 0.06, sfx: i === 0 ? 'pop' : null });
    }
    small(s, 'About 18 of those stretches a year', { y: 870, size: 42, color: INK, at: s.time('#year') + 0.6 });
    bigCount(s, 37.2, { from: 2, decimals: 1, suffix: '%', y: 930, size: 220, color: RED, at: '#rate', dur: 1.1 });
    small(s, '2 ÷ 98 × 365 ÷ 20 = 37.2% a year', { y: 1230, size: 42, color: GREY, at: s.time('#rate') + 1.0 });
  },

  compare(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Check your *line of credit* first.', { y: TOP + 80, size: 96, mark: GREEN, at: 0 });
    pctBar(s, { y: 680, pct: 37.2, pt: 22, color: RED, text: '37.2%', label: 'Offering 2/10, net 30', at: 0.3 });
    small(s, 'Your line of credit', { y: 930, size: 38, color: INK, at: 'credit' });
    rect(s, { x: L, y: 966, w: 260, h: 140, color: SAND, at: 'credit', grow: true, overlap: true });
    small(s, 'Your rate', { x: L + 28, y: 1036, size: 46, color: INK, at: 'credit' });
    s.icon('scale', { x: R - 90, y: 1036, size: 130, color: INK, at: '#think' });
    serif(s, 'If it costs less, think twice.', { x: L, y: 1200, size: 50, weight: 600, color: INK, at: '#think' });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 1, 'Chapter 12: Managing Cash Day to Day', 'Section 12.3 runs the same formula from the buyer’s side.', { at: 0, extraAt: '#buyer' });
  },

  end(s) {
    endBook2(s, 1);
  },
};
