// Static image ad: markup-margin. See tools/statics.py.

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
    head(s, 'A 40% markup keeps *28.6%*.', { y: TOP + 10, size: 100, at: -1 });
    small(s, 'Selling price $140', { y: 590, at: -1 });
    const cw = (W * 100) / 140;
    rect(s, { x: L, y: 625, w: cw, h: 150, color: SAND, at: -1 });
    small(s, 'Cost $100', { x: L + 26, y: 700, size: 46, color: INK, at: -1 });
    rect(s, { x: L + cw, y: 625, w: W - cw, h: 150, color: GREEN, at: -1 });
    small(s, '$40', { x: L + cw + (W - cw) / 2, y: 700, size: 46, color: CREAM, align: 'center', at: -1 });
    rect(s, { x: L, y: 625, w: W, h: 150, stroke: INK, at: -1 });
    small(s, 'Margin: $40 ÷ $140', { y: 815, size: 40, color: INK, at: -1 });
    head(s, '28.6%', { y: 872, size: 130, color: RED, at: -1 });
    drawCircle(s, { x: L + 230, y: 940, rx: 270, ry: 74, at: -1 });
    small(s, 'not 40%', { x: L + 560, y: 942, size: 48, color: INK, at: -1 });
    offerBlock(s, 2);
  },
};
