// Carousel: loan-cost. See tools/carousels.py.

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

// Three loan offers as square bars; the online lender first.
function offers(s, bars) {
  const base = 1140, px = 52, bw = 240, gap = 72, names = ['Online lender', 'Bank loan', 'Bank loan'];
  bars.forEach(([r, c, t], i) => {
    const x = L + i * (bw + gap);
    rect(s, { x, y: base - r * px, w: bw, h: r * px, color: c, at: -1 });
    small(s, t, { x: x + bw / 2, y: base - r * px + 50, size: 50, color: CREAM, align: 'center', at: -1 });
    small(s, names[i], { x: x + bw / 2, y: base + 42, size: 34, color: INK, align: 'center', at: -1 });
  });
  rect(s, { x: L, y: base, w: W, h: 4, color: INK, at: -1 });
}

export default {
  s1(s) {
    slide(s, 1, 7);
    head(s, 'Which loan costs the *most*?', { y: TOP + 10, size: 88, at: -1 });
    small(s, 'Quoted rates', { y: 600, at: -1 });
    offers(s, [[5, GREEN, '5%'], [8.0, GREY, '8.0%'], [7.25, GREY, '7.25%']]);
    small(s, 'A worked example from Book 3. Swipe.', { y: 1260, size: 40, color: RED, at: -1 });
  },

  s2(s) {
    slide(s, 2, 7);
    stepLabel(s, 'The online lender');
    head(s, '"Just 5%" add-on, no fee.', { y: TOP + 80, size: 92, at: -1 });
    serif(s, '$100,000 over 5 years.', { x: L, y: 580, size: 52, weight: 600, valign: 'top', at: -1 });
    small(s, 'Monthly payment', { y: 760, at: -1 });
    head(s, '$2,083.33', { y: 800, size: 160, at: -1 });
  },

  s3(s) {
    slide(s, 3, 7);
    stepLabel(s, 'Paid back');
    head(s, '$2,083.33 × 60 months', { y: TOP + 80, size: 84, at: -1 });
    head(s, '$125,000', { y: 540, size: 165, color: RED, at: -1 });
    const bw = (W * 100) / 125;
    rect(s, { x: L, y: 820, w: bw, h: 150, color: SAND, at: -1 });
    small(s, '$100,000 borrowed', { x: L + 28, y: 895, size: 44, color: INK, at: -1 });
    rect(s, { x: L + bw, y: 820, w: W - bw, h: 150, color: RED, at: -1 });
    rect(s, { x: L, y: 820, w: W, h: 150, stroke: INK, at: -1 });
    small(s, '+$25,000', { x: R, y: 1010, size: 48, color: RED, align: 'right', at: -1 });
  },

  s4(s) {
    slide(s, 4, 7);
    stepLabel(s, 'True rates');
    head(s, '"Just 5%" is *9.55%*.', { y: TOP + 80, size: 96, at: -1 });
    offers(s, [[9.55, RED, '9.55%'], [8.0, GREY, '8.0%'], [7.25, GREY, '7.25%']]);
    small(s, 'The lowest quoted rate, the most expensive loan', { y: 1260, size: 38, color: INK, at: -1 });
  },

  s5(s) {
    slide(s, 5, 7);
    stepLabel(s, 'Another example');
    head(s, '6.9% add-on is about *12.3%*.', { y: TOP + 80, size: 92, at: -1 });
    small(s, '$50,000 over 5 years', { y: 590, color: INK, at: -1 });
    const pt = W / 12.3;
    hbar(s, { y: 700, w: 6.9 * pt, color: GREEN, text: '6.9%', label: 'Quoted add-on rate' });
    hbar(s, { y: 920, w: 12.3 * pt, color: RED, text: 'About 12.3%', label: 'True rate' });
    small(s, 'Close to double', { x: R, y: 1100, size: 48, color: RED, align: 'right', at: -1 });
  },

  s6(s) {
    slide(s, 6, 7);
    head(s, 'Before you sign, find the *true rate*.', { y: TOP + 10, size: 100, at: -1 });
    serif(s, 'Ask each lender for the effective annual rate. That is the true rate.', { x: L, y: 640, size: 48, weight: 600, valign: 'top', at: -1 });
    serif(s, 'Compare offers on their true rates, the way the worked example does.', { x: L, y: 900, size: 48, weight: 600, valign: 'top', at: -1 });
  },

  s7(s) {
    slide(s, 7, 7);
    closeSlide(s, 3, 'Loans and their true cost: *Book 3*.');
  },

};
