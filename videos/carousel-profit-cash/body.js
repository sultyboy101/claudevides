// Carousel: profit-cash. See tools/carousels.py.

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

// The month grid from 02-profit-vs-cash. marks: { day: [color, word] }.
function month(s, marks, wait = false) {
  const COLS = 6, CW = 134, CH = 92, GAP = 12, top = 640;
  for (let d = 1; d <= 30; d++) {
    const x = L + ((d - 1) % COLS) * (CW + GAP), y = top + Math.floor((d - 1) / COLS) * (CH + GAP);
    const m = marks[d];
    rect(s, { x, y, w: CW, h: CH, color: m ? m[0] : SAND, at: -1 });
    small(s, String(d), { x: x + 16, y: y + 26, size: 28, color: m ? CREAM : GREY, at: -1 });
    if (m) small(s, m[1], { x: x + CW / 2, y: y + 62, size: 34, color: CREAM, align: 'center', at: -1 });
    else if (wait) rect(s, { x: x + 3, y: y + 3, w: CW - 6, h: CH - 6, stroke: GREY, sw: 3, at: -1 });
  }
}

export default {
  s1(s) {
    slide(s, 1, 6);
    head(s, 'Profitable, and short of *cash*?', { y: TOP + 10, size: 104, at: -1 });
    rect(s, { x: L, y: 640, w: W / 2 - 12, h: 360, color: GREEN, at: -1 });
    small(s, 'Profit', { x: L + 36, y: 700, size: 44, color: CREAM, at: -1 });
    head(s, 'Counted', { x: L + 36, y: 820, size: 66, color: CREAM, at: -1, maxWidth: W / 2 - 60 });
    rect(s, { x: L + W / 2 + 12, y: 640, w: W / 2 - 12, h: 360, color: RED, at: -1 });
    small(s, 'Cash', { x: L + W / 2 + 48, y: 700, size: 44, color: CREAM, at: -1 });
    head(s, 'Not yet', { x: L + W / 2 + 48, y: 820, size: 66, color: CREAM, at: -1, maxWidth: W / 2 - 60 });
    serif(s, 'One month, day by day.', { x: L, y: 1070, size: 48, weight: 600, valign: 'top', at: -1 });
    small(s, 'Swipe', { y: 1200, size: 44, color: RED, at: -1 });
  },

  s2(s) {
    slide(s, 2, 6);
    stepLabel(s, 'Day 1');
    head(s, 'The sale counts as *profit*.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    month(s, { 1: [GREEN, 'Sale'] });
  },

  s3(s) {
    slide(s, 3, 6);
    stepLabel(s, 'Day 15');
    head(s, 'The *bills* are due.', { y: TOP + 80, size: 92, at: -1 });
    month(s, { 1: [GREEN, 'Sale'], 15: [RED, 'Bills'] });
  },

  s4(s) {
    slide(s, 4, 6);
    stepLabel(s, 'Day 30');
    head(s, 'If the customer pays 30 days later, the *cash* arrives now.', { y: TOP + 80, size: 72, at: -1 });
    month(s, { 1: [GREEN, 'Sale'], 15: [RED, 'Bills'], 30: [GREEN, 'Cash'] }, true);
  },

  s5(s) {
    slide(s, 5, 6);
    head(s, 'Three things widen the *gap*.', { y: TOP + 10, size: 92, at: -1 });
    ['Customers pay late', 'Stock is paid for before it sells', 'Loan payments still go out in a slow month'].forEach((t, i) => {
      const y = 600 + i * 200;
      rect(s, { x: L, y, w: 130, h: 150, color: RED, at: -1 });
      rect(s, { x: L + 33, y: y + 68, w: 64, h: 14, color: CREAM, at: -1 });
      serif(s, t, { x: L + 170, y: y + 75, size: 50, weight: 600, maxWidth: W - 170, at: -1 });
    });
  },

  s6(s) {
    slide(s, 6, 6);
    closeSlide(s, 1, 'Profit vs cash: *Book 1*.');
  },

};
