// Carousel: markup-margin. See tools/carousels.py.

const SQ_BOTTOM = 1470;

// Same frame on every slide: logo footer and page count, as in brand-examples.
function slide(s, n, total) {
  s.camera([]);
  s.image('assets/logo.png', { x: L + 150, y: 1440, w: 300, frame: 'none', radius: 0, shadow: false, at: -1, enter: 'none' });
  small(s, `${n}/${total}`, { x: R, y: 1440, size: 34, color: GREY, align: 'right', at: -1 });
}

function stepLabel(s, text) {
  small(s, text, { y: TOP + 20, size: 40, color: RED, at: -1 });
}

function priceBar(s, { y, h = 170, price = 140, profit = '$40', outline = null }) {
  const cw = (W * 100) / price;
  rect(s, { x: L, y, w: cw, h, color: SAND, at: -1 });
  small(s, 'Cost $100', { x: L + 28, y: y + h / 2, size: 46, color: INK, at: -1 });
  rect(s, { x: L + cw, y, w: W - cw, h, color: GREEN, at: -1 });
  small(s, profit, { x: L + cw + (W - cw) / 2, y: y + h / 2, size: 46, color: CREAM, align: 'center', at: -1 });
  rect(s, { x: L, y, w: W, h, stroke: INK, at: -1 });
  if (outline === 'cost') rect(s, { x: L, y, w: cw, h, stroke: GREEN, sw: 10, at: -1 });
  if (outline === 'all') rect(s, { x: L - 8, y: y - 8, w: W + 16, h: h + 16, stroke: RED, sw: 10, at: -1 });
}

function hbar(s, { y, w, color, text, label, h = 130 }) {
  small(s, label, { y: y - 34, size: 38, color: INK, at: -1 });
  rect(s, { x: L, y, w, h, color, at: -1 });
  small(s, text, { x: L + 26, y: y + h / 2, size: 54, color: CREAM, at: -1 });
}

function closeSlide(s, book, line) {
  head(s, line, { y: TOP + 10, size: 84, at: -1 });
  cover(s, book, { x: CX, y: 720, w: 330, at: -1, enter: 'none' });
  head(s, '$40 · PDF ebook', { x: CX, y: 960, size: 64, align: 'center', at: -1 });
  serif(s, 'Or all three books in The Money Set:\n$90 (save $30)', { x: CX, y: 1050, size: 40, weight: 600, align: 'center', valign: 'top', at: -1 });
  serif(s, '14-day money-back guarantee · Instant PDF download', { x: CX, y: 1180, size: 32, color: GREY, align: 'center', valign: 'top', at: -1 });
  head(s, 'marginandmodel.com', { x: CX, y: 1250, size: 60, color: RED, align: 'center', at: -1 });
}

export default {
  s1(s) {
    slide(s, 1, 7);
    head(s, 'A 40% markup keeps', { y: TOP + 20, size: 100, at: -1 });
    head(s, '28.6%', { y: 520, size: 240, color: RED, at: -1 });
    drawCircle(s, { x: L + 405, y: 645, rx: 415, ry: 135, at: -1 });
    serif(s, 'Here is the math, step by step, and the price that keeps a true 40%.', { x: L, y: 880, size: 48, weight: 600, valign: 'top', at: -1 });
    small(s, 'Swipe', { y: 1100, size: 44, color: RED, at: -1 });
  },

  s2(s) {
    slide(s, 2, 7);
    stepLabel(s, 'The usual way');
    head(s, 'Add 40% to your costs.', { y: TOP + 80, size: 96, at: -1 });
    small(s, 'Selling price $140', { y: 600, at: -1 });
    priceBar(s, { y: 640 });
    serif(s, 'A $100 cost becomes a $140 price. It feels like you keep 40%.', { x: L, y: 880, size: 48, weight: 600, valign: 'top', at: -1 });
  },

  s3(s) {
    slide(s, 3, 7);
    head(s, '3 steps to price from the *margin*', { y: TOP + 10, size: 88, mark: GREEN, at: -1 });
    ['Work out your markup', 'Work out your margin', 'Price from the margin you want'].forEach((t, i) => {
      const y = 620 + i * 190;
      rect(s, { x: L, y, w: 130, h: 130, color: i === 1 ? RED : i === 2 ? GREEN : INK, at: -1 });
      head(s, String(i + 1), { x: L + 65, y: y + 18, size: 90, color: CREAM, align: 'center', at: -1 });
      serif(s, t, { x: L + 170, y: y + 65, size: 50, weight: 600, maxWidth: W - 170, at: -1 });
    });
  },

  s4(s) {
    slide(s, 4, 7);
    stepLabel(s, 'Step 1');
    head(s, 'Markup is profit ÷ *cost*.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    priceBar(s, { y: 620, outline: 'cost' });
    head(s, '$40 ÷ $100', { y: 870, size: 120, at: -1 });
    head(s, '= 40%', { y: 1020, size: 150, color: GREEN, at: -1 });
  },

  s5(s) {
    slide(s, 5, 7);
    stepLabel(s, 'Step 2');
    head(s, 'Margin is profit ÷ *price*.', { y: TOP + 80, size: 92, at: -1 });
    priceBar(s, { y: 620, outline: 'all' });
    head(s, '$40 ÷ $140', { y: 870, size: 120, at: -1 });
    head(s, '= 28.6%', { y: 1020, size: 150, color: RED, at: -1 });
    drawUnderline(s, { x: L + 150, y: 1185, w: 560, at: -1 });
  },

  s6(s) {
    slide(s, 6, 7);
    stepLabel(s, 'Step 3');
    head(s, 'Price from the *margin*.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    serif(s, 'At a 40% margin, the cost is 60% of the price. So divide the cost by 0.6.', { x: L, y: 560, size: 46, weight: 600, valign: 'top', at: -1 });
    head(s, '$100 ÷ 0.6', { y: 760, size: 120, at: -1 });
    head(s, '= $166.67', { y: 910, size: 140, color: GREEN, at: -1 });
    priceBar(s, { y: 1100, h: 130, price: 166.67, profit: '$66.67' });
    small(s, 'Check: $66.67 ÷ $166.67 = 40%', { y: 1275, size: 38, color: INK, at: -1 });
  },

  s7(s) {
    slide(s, 7, 7);
    closeSlide(s, 2, 'The worked math is in *Book 2*.');
  },

};
