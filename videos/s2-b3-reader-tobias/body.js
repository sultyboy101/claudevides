// Series 2, video 14. Reader quote, word for word: Tobias W., operations manager
// (cleared for ads; "Received a free copy before launch" stays on screen).
// Book 3, chapters 10 and 11: Hearth's third oven. $48,000 now; cash $10k, $13k, $15k,
// $15k, $15k, $19k (with $4k resale). Payback 3.67 years. At 10%: $61,388.46 of future
// cash today, NPV $13,388.46.

const KICK = 'Book 3 · Reader story';
const Q1 = '“At work I have to make a case for every big purchase.”';
const Q2 = '“The payback and net present value chapters gave me a clear way to show what a new machine would earn back over its life. My last request was approved in one meeting.”';
const CUM = [-48, -38, -25, -10, 5, 20, 39];
const Z = 900, K = 5.6, CW = 96, CG = 32;

function byline(s, at = -1) {
  small(s, 'Tobias W., operations manager', { y: 1200, size: 42, color: INK, at });
  small(s, 'Received a free copy before launch', { y: 1258, size: 36, color: GREY, at });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    rect(s, { x: L, y: TOP + 90, w: 14, h: 70, color: RED, at: -1 });
    serif(s, Q1, { x: L, y: TOP + 200, size: 76, weight: 600, color: INK, valign: 'top', at: -1 });
    s.icon('briefcase', { x: CX, y: 930, size: 200, color: INK, at: '#case' });
    byline(s);
  },

  oven(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'One example: a *bakery oven*', { y: TOP + 80, size: 88, at: 0 });
    s.icon('flame', { x: CX, y: 720, size: 200, color: INK, at: 0.3 });
    calcRow(s, 'The oven', '$45,000', { y: 900, at: '#cost', size: 52 });
    calcRow(s, 'Installing it', '$3,000', { y: 980, at: s.time('#cost') + 0.3, size: 52 });
    rect(s, { x: L, y: 1050, w: W, h: 160, color: RED, at: '$48,000', sfx: 'pop' });
    small(s, 'Paid now', { x: L + 32, y: 1130, size: 44, color: CREAM, at: '$48,000' });
    s.text('$48,000', { x: R - 32, y: 1130, align: 'right', size: 80, font: 'display', color: CREAM, at: '$48,000', sfx: false });
  },

  payback(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Paid back in *3.67 years*', { y: TOP + 80, size: 88, at: 0 });
    small(s, 'Cash so far, $ thousands, by year', { y: 600, size: 40, color: GREY, at: 0 });
    rect(s, { x: L, y: Z - 2, w: W, h: 4, color: INK, at: 0, overlap: true });
    CUM.forEach((v, i) => {
      const x = L + i * (CW + CG);
      const h = Math.abs(v) * K;
      const t = s.time('#back') + i * 0.3;
      rect(s, { x, y: v < 0 ? Z + 2 : Z - h - 2, w: CW, h, color: v < 0 ? GREY : RED, at: t, grow: v < 0 ? false : 'up' });
      small(s, `${v > 0 ? '+' : ''}${v}`, { x: x + CW / 2, y: v < 0 ? Z - 32 : Z - h - 34, size: 40, color: INK, align: 'center', at: t });
      small(s, `${i}`, { x: x + CW / 2, y: 1232, size: 40, color: GREY, align: 'center', at: t });
    });
    const px = L + 3.67 * (CW + CG) + CW / 2;
    rect(s, { x: px - 3, y: 650, w: 6, h: 520, color: INK, at: '3.67', overlap: true });
    small(s, 'Paid back', { x: px + 16, y: 960, size: 42, color: INK, at: '3.67' });
  },

  npv(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Counted in *today’s* money', { y: TOP + 80, size: 88, at: 0 });
    calcRow(s, 'Future cash at 10%', '$61,388', { y: 620, at: '#npv', size: 52 });
    calcRow(s, 'Cost now', '−$48,000', { y: 700, at: s.time('#npv') + 0.4, size: 52 });
    rule(s, { y: 760, color: INK, at: s.time('#npv') + 0.8 });
    statBlock(s, { y: 820, h: 260, color: RED, label: 'Net present value', value: '+$13,388', at: 'more', valueSize: 120 });
    small(s, 'Worth more than it costs, after waiting for the cash', { y: 1150, size: 40, color: INK, at: s.time('more') + 0.4 });
  },

  approved(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    rect(s, { x: L, y: TOP + 90, w: 14, h: 70, color: RED, at: 0 });
    serif(s, Q2, { x: L, y: TOP + 200, size: 58, weight: 600, color: INK, valign: 'top', at: 0.1 });
    byline(s);
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 3, 'Chapter 10: Payback and Return on Investment', 'Chapter 11: Net Present Value', { at: 'Book' });
    small(s, 'Tobias W., operations manager', { y: 1200, size: 42, color: INK, at: 0 });
    small(s, 'Received a free copy before launch', { y: 1258, size: 40, color: INK, at: 0 });
  },

  end(s) {
    endBook2(s, 3);
  },
};
