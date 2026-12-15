// Markup vs margin, motion version (15 s). One huge number carries the story,
// as in references/NOTES.md: it counts down from 40% to 28.6% when the voice
// says it, a hand-drawn circle lands on it, and something new appears about
// every second. Facts and layout system as in 01-markup-vs-margin.

function priceBar(s, { y, h, costAt, profitAt, price = 140, profit = '$40' }) {
  const costW = (W * 100) / price;
  rect(s, { x: L, y, w: costW, h, color: SAND, at: costAt, grow: costAt !== -1 });
  small(s, 'Cost $100', { x: L + 28, y: y + h / 2, size: 46, color: INK, at: costAt });
  rect(s, { x: L + costW, y, w: W - costW, h, color: GREEN, at: profitAt, grow: profitAt !== -1, sfx: 'pop' });
  small(s, profit, { x: L + costW + (W - costW) / 2, y: y + h / 2, size: 46, color: CREAM, align: 'center', at: profitAt });
  rect(s, { x: L, y, w: W, h, stroke: INK, at: costAt });
}

export default {
  hook(s) {
    s.camera([]);
    head(s, 'Add 40%.', { y: TOP + 20, size: 124, at: -1 });
    head(s, 'Keep *40%*?', { y: TOP + 160, size: 124, at: '#keep' });
    small(s, 'Markup on cost', { y: 720, at: -1, out: '#keep' });
    small(s, 'You keep', { y: 720, at: '#keep' });
    head(s, '40%', { y: 760, size: 300, color: GREEN, at: -1 });
  },

  keep(s) {
    s.camera([]);
    head(s, 'Markup vs *margin*.', { y: TOP + 10, size: 96, at: 0 });
    small(s, 'Selling price $140', { y: 500, at: '#price' });
    priceBar(s, { y: 540, h: 160, costAt: '#price', profitAt: '$140' });
    rect(s, { x: L - 8, y: 532, w: W + 16, h: 176, stroke: RED, sw: 10, at: '#margin' });
    small(s, 'You keep', { y: 785, at: 0 });
    head(s, '40%', { y: 840, size: 200, color: GREEN, at: 0, out: '#margin' });
    bigCount(s, 28.6, { from: 40, y: 840, size: 200, color: RED, suffix: '%', decimals: 1, at: '#margin', dur: 1.0 });
    drawCircle(s, { x: L + 345, y: 946, rx: 392, ry: 116, at: s.time('28.6%') + 0.2 });
    head(s, '$40 ÷ $140 = *28.6%*', { y: 1120, size: 64, at: s.time('28.6%') + 0.6 });
    small(s, 'of the selling price', { y: 1225, color: INK, at: s.time('28.6%') + 0.6 });
  },

  fix(s) {
    s.camera([]);
    head(s, 'Price from the *margin*.', { y: TOP + 10, size: 96, mark: GREEN, at: 0 });
    small(s, 'Selling price', { y: 520, at: '#fix' });
    head(s, '$140', { y: 560, size: 170, at: '#fix', out: '#charge' });
    bigCount(s, 166.67, { from: 140, prefix: '$', decimals: 2, y: 560, size: 170, at: '#charge', dur: 0.9 });
    drawUnderline(s, { x: L, y: 762, w: 780, color: GREEN, at: '$166.67' });
    priceBar(s, { y: 820, h: 150, costAt: '#fix', profitAt: '$166.67', price: 166.67, profit: '$66.67' });
    head(s, '$66.67 ÷ $166.67 = *40%*', { y: 1010, size: 54, mark: GREEN, at: s.time('$166.67') + 0.4 });
    bookRow(s, 2, 'Pricing & Profit Made Clear, Book 2 of The Money Set', { y: 1090, at: s.time('$166.67') + 0.7 });
  },

  end(s) {
    endBook(s, 2);
  },
};
