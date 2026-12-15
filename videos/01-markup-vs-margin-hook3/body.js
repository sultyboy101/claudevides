// Hook variant (mistake) of 01-markup-vs-margin: only the hook differs.
// Book 2: markup vs margin. Layout follows brand-examples/money-set-margin-9x16.png.

// The $100 + $40 bar with the ink outline of the brand examples.
function priceBar(s, { y, h, costAt, profitAt }) {
  const costW = (W * 100) / 140;
  rect(s, { x: L, y, w: costW, h, color: SAND, at: costAt, grow: costAt !== -1 });
  small(s, 'Cost $100', { x: L + 28, y: y + h / 2, size: 48, color: INK, at: costAt });
  rect(s, { x: L + costW, y, w: W - costW, h, color: GREEN, at: profitAt, grow: profitAt !== -1, sfx: 'pop' });
  small(s, '$40', { x: L + costW + (W - costW) / 2, y: y + h / 2, size: 48, color: CREAM, align: 'center', at: profitAt });
  rect(s, { x: L, y, w: W, h, stroke: INK, at: costAt });
}

export default {
  hook(s) {
    s.camera([]);
    small(s, 'The pricing mistake', { y: TOP + 24, size: 44, color: RED, at: -1 });
    head(s, 'Add 40%, expect *40%*.', { y: TOP + 80, size: 92, at: -1 });
    small(s, 'Your cost', { y: 640, at: '#add' });
    priceBar(s, { y: 680, h: 190, costAt: '#add', profitAt: '40%#1' });
    small(s, 'Markup: +40%', { x: R, y: 915, color: GREEN, align: 'right', at: '40%#1' });
    small(s, 'You keep', { y: 1040, at: '#expect' });
    head(s, '40%?', { y: 1080, size: 190, color: GREY, at: '#expect' });
  },

  math(s) {
    s.camera([]);
    head(s, 'A 40% markup is a *28.6%* margin.', { y: TOP + 10, size: 98, at: 0 });
    small(s, 'Selling price $140', { y: 650, at: 0 });
    priceBar(s, { y: 685, h: 160, costAt: -1, profitAt: -1 });
    rule(s, { y: 880, at: '#markup' });
    small(s, 'Markup: profit ÷ cost', { y: 925, at: '#markup' });
    head(s, '$40 ÷ $100 = 40%', { y: 955, size: 78, at: '40%' });
    rule(s, { y: 1065, color: RED, at: '#margin' });
    small(s, 'Margin: profit ÷ price', { y: 1110, color: RED, at: '#margin' });
    head(s, '$40 ÷ $140 = 28.6%', { y: 1140, size: 78, color: RED, at: '28.6%' });
    // Outline what each rate divides by: the cost for markup, the whole price for margin.
    rect(s, { x: L, y: 685, w: (W * 100) / 140, h: 160, stroke: GREEN, sw: 10, at: 'cost' });
    rect(s, { x: L - 8, y: 677, w: W + 16, h: 176, stroke: RED, sw: 10, at: '$140' });
    s.sfx('pop', '$140', { gain: 0.4 });
    s.sfx('pop', '28.6%', { gain: 0.5 });
  },

  fix(s) {
    s.camera([]);
    head(s, 'Price from the *margin*.', { y: TOP + 10, size: 98, mark: GREEN, at: 0 });
    small(s, 'Selling price', { y: 560, at: '#price' });
    s.number(166.67, { prefix: '$', decimals: 2, x: L, y: 665, align: 'left', size: 150, font: 'display', color: INK, at: 'about', dur: 0.8 });
    const costW = (W * 100) / 166.67;
    const y = 790;
    const h = 160;
    rect(s, { x: L, y, w: costW, h, color: SAND, at: 'margin', grow: true });
    small(s, 'Cost $100', { x: L + 28, y: y + h / 2, size: 48, color: INK, at: 'margin' });
    rect(s, { x: L + costW, y, w: W - costW, h, color: GREEN, at: '#price', grow: true, sfx: 'pop' });
    small(s, '$66.67', { x: L + costW + (W - costW) / 2, y: y + h / 2, size: 48, color: CREAM, align: 'center', at: '#price' });
    rect(s, { x: L, y, w: W, h, stroke: INK, at: 'margin' });
    head(s, '$66.67 ÷ $166.67 = *40%*', { y: 990, size: 54, mark: GREEN, at: '$166.67' });
    bookRow(s, 2, 'The worked math is in Pricing & Profit Made Clear, Book 2 of The Money Set.', { y: 1095, at: s.time('$166.67') + 0.5 });
  },

  end(s) {
    endBook(s, 2);
  },
};
