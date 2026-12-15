// Static image ad: loan-cost. See tools/statics.py.

// Static ads use the frame down to the URL line, so the 1:1 and 4:5 mapping
// in tools/build.py fits everything above y 1460.
const SQ_BOTTOM = 1460;
// Price block shared by the static ads: cover, price, set line, guarantee, URL.
function offerBlock(s, book) {
  const y = 1060;
  if (book === 'set') {
    s.image('assets/money-set-mockup.jpg', { x: L + 140, y: y + 125, w: 280, frame: 'none', radius: 0, shadow: false, at: -1 });
    head(s, '$90 for all three', { x: L + 300, y, size: 56, at: -1, maxWidth: W - 300 });
    serif(s, 'Three PDF ebooks. Save $30 on buying them one by one.', { x: L + 300, y: y + 150, size: 36, weight: 600, maxWidth: W - 300, valign: 'top', at: -1 });
  } else {
    cover(s, book, { x: L + 95, y: y + 123, w: 190, at: -1, enter: 'none' });
    head(s, '$40 · PDF ebook', { x: L + 230, y, size: 56, at: -1, maxWidth: W - 230 });
    serif(s, 'Or all three books in The Money Set: $90 (save $30)', { x: L + 230, y: y + 80, size: 36, weight: 600, maxWidth: W - 230, valign: 'top', at: -1 });
  }
  serif(s, '14-day money-back guarantee · Instant PDF download', { x: L, y: 1335, size: 32, color: GREY, valign: 'top', at: -1 });
  head(s, 'marginandmodel.com', { y: 1385, size: 60, color: RED, at: -1 });
}

function hbar(s, { y, w, color, text, label, h = 130, textColor = CREAM }) {
  small(s, label, { y: y - 34, size: 36, color: INK, at: -1 });
  rect(s, { x: L, y, w, h, color, at: -1 });
  small(s, text, { x: L + 26, y: y + h / 2, size: 54, color: textColor, at: -1 });
}

export default {
  ad(s) {
    s.camera([]);
    head(s, '"Just 5%" was a *9.55%* loan.', { y: TOP + 10, size: 96, at: -1 });
    const base = 960, px = 36, bw = 240, gap = 72, col = (i) => L + i * (bw + gap);
    const bars = [[9.55, RED, '9.55%', 'Online lender'], [8.0, GREY, '8.0%', 'Bank loan'], [7.25, GREY, '7.25%', 'Bank loan']];
    bars.forEach(([r, c, t, n], i) => {
      rect(s, { x: col(i), y: base - r * px, w: bw, h: r * px, color: c, at: -1 });
      small(s, t, { x: col(i) + bw / 2, y: base - r * px + 46, size: 48, color: CREAM, align: 'center', at: -1 });
      small(s, n, { x: col(i) + bw / 2, y: base + 34, size: 32, color: INK, align: 'center', at: -1 });
    });
    small(s, 'Quoted 5%, 8.0% and 7.25%. True rates below.', { y: 530, size: 28, color: GREY, at: -1 });
    rect(s, { x: L, y: base, w: W, h: 4, color: INK, at: -1 });
    offerBlock(s, 3);
  },
};
