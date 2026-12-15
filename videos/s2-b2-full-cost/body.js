// Series 2, video 07. Book 2, chapter 2.4 (Table 2.4): Hearth's sourdough loaf.
// Price $8.00, variable $1.70, contribution $6.30. Direct fixed $2.78, kitchen
// overhead $0.66, shop and office overhead $2.39: full cost $7.53, profit $0.47 (5.9%).

const KICK = 'Book 2 · True cost';
const PX = W / 8; // pixels per dollar: the bar is the $8 price
const Y = 670, H = 190;
const SEG = [
  { v: 1.70, c: SAND, t: INK },
  { v: 2.78, c: INK, t: CREAM },
  { v: 0.66, c: GREY, t: CREAM },
  { v: 2.39, c: BODY, t: CREAM },
];
const xAt = (i) => L + SEG.slice(0, i).reduce((a, g) => a + g.v * PX, 0);

function priceBar(s, at = -1) {
  small(s, 'Price $8.00 a loaf', { y: Y - 40, size: 40, color: INK, at });
  rect(s, { x: L, y: Y, w: W, h: H, stroke: INK, at });
}

function seg(s, i, at, grow = true) {
  const g = SEG[i];
  rect(s, { x: xAt(i), y: Y, w: g.v * PX, h: H, color: g.c, at, grow, sfx: at === -1 ? null : 'pop' });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'One loaf sells for *$8*.', { y: TOP + 80, size: 100, at: -1 });
    s.icon('store', { x: CX, y: 690, size: 200, color: INK, at: 0.4 });
    const icons = [['wheat', 'Ingredients', 'Ingredients'], ['shopping-bag', 'Bag', 'bag'], ['credit-card', 'Card fee', 'card']];
    icons.forEach(([ic, lab, cue], i) => {
      const x = L + 144 + i * 288;
      s.icon(ic, { x, y: 900, size: 130, color: INK, at: cue });
      small(s, lab, { x, y: 1010, size: 42, color: INK, align: 'center', at: cue });
    });
    rule(s, { y: 1080, color: SAND, at: 'come' });
    calcRow(s, 'Cost of one loaf', '$1.70', { y: 1150, at: 'come', size: 64 });
  },

  looks(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'That leaves *$6.30*.', { y: TOP + 80, size: 100, at: 0 });
    priceBar(s);
    seg(s, 0, -1);
    rect(s, { x: xAt(1), y: Y, w: W - 1.7 * PX, h: H, color: MUSTARD, at: '$6.30', grow: true, sfx: 'pop' });
    small(s, '$6.30', { x: xAt(1) + (W - 1.7 * PX) / 2, y: Y + H / 2, size: 72, color: INK, align: 'center', at: s.time('$6.30') + 0.3 });
    small(s, '$1.70', { x: L + 0.85 * PX, y: Y + H / 2, size: 44, color: INK, align: 'center', at: -1 });
    serif(s, 'Left over from each loaf after the ingredients.', { x: L, y: 950, size: 50, color: BODY, valign: 'top', at: '#big' });
    s.icon('thumbs-up', { x: CX, y: 1180, size: 140, color: INK, at: 'healthy' });
  },

  layers(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Each loaf carries *more*.', { y: TOP + 80, size: 100, at: 0 });
    priceBar(s);
    seg(s, 0, -1);
    seg(s, 1, 'shift');
    seg(s, 2, '#kitchen');
    seg(s, 3, '#shop');
    calcRow(s, 'Ingredients, bag, card fee', '$1.70', { y: 950, at: -1, size: 52 });
    calcRow(s, 'Baker’s shift and mixer', '$2.78', { y: 1030, at: 'shift', size: 52 });
    calcRow(s, 'Share of the kitchen', '$0.66', { y: 1110, at: '#kitchen', size: 52 });
    calcRow(s, 'Share of shop and office', '$2.39', { y: 1190, at: '#shop', size: 52 });
  },

  full(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Full cost: *$7.53*', { y: TOP + 80, size: 100, at: '#total' });
    priceBar(s);
    for (let i = 0; i < 4; i++) seg(s, i, -1, false);
    rect(s, { x: xAt(4), y: Y, w: 0.47 * PX, h: H, color: MUSTARD, at: '#profit', grow: true, sfx: 'pop' });
    drawCircle(s, { x: xAt(4) + 0.235 * PX, y: Y + H / 2, rx: 70, ry: 140, at: s.time('#profit') + 0.3, color: RED });
    statBlock(s, { y: 950, h: 240, color: MUSTARD, textColor: INK, label: 'Profit per loaf', value: '47 cents', at: 'cents' });
    small(s, 'A 5.9% profit margin, before the owner’s own time', { y: 1250, size: 40, color: GREY, at: s.time('cents') + 0.5 });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 2, 'Chapter 2: Knowing Your True Cost', 'Worksheet B.1: Unit Cost, for your own products', { at: 0, extraAt: '#ws' });
  },

  end(s) {
    endBook2(s, 2);
  },
};
