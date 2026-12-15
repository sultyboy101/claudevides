// Remake, video 07. Book 2, chapter 2.4 (Table 2.4): Hearth's sourdough loaf.
// Price $8.00, variable $1.70, contribution $6.30. Direct fixed $2.78, kitchen
// overhead $0.66, shop and office overhead $2.39: full cost $7.53, profit $0.47 (5.9%).

const KICK = 'Full cost';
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
  small(s, 'Price $8.00', { y: Y - 40, size: 40, color: INK, at });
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
    head(s, 'What does one product *really* cost you?', { y: TOP + 80, size: 92, at: -1 });
    s.icon('receipt', { x: CX, y: 830, size: 240, color: INK, at: 0.4, out: '#how' });
    rect(s, { x: L, y: 720, w: W, h: 300, color: MUSTARD, at: '#how', grow: true, sfx: 'pop' });
    s.text('Full cost', { x: L + 40, y: 790, align: 'left', size: 70, font: 'display', color: INK, at: s.time('#how') + 0.2, sfx: false });
    serif(s, 'Every cost the product carries,\nnot only what goes into it.', { x: L + 40, y: 870, size: 46, color: INK, valign: 'top', at: s.time('#how') + 0.5 });
  },

  looks(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, "Rosa's *$8* loaf", { y: TOP + 80, size: 100, at: 0 });
    priceBar(s, 0.2);
    rect(s, { x: L, y: Y, w: 1.7 * PX, h: H, color: SAND, at: '#var', grow: true, sfx: 'pop' });
    small(s, '$1.70', { x: L + 0.85 * PX, y: Y + H / 2, size: 44, color: INK, align: 'center', at: s.time('#var') + 0.2 });
    rect(s, { x: xAt(1), y: Y, w: W - 1.7 * PX, h: H, color: MUSTARD, at: '#big', grow: true, sfx: 'pop' });
    small(s, '$6.30', { x: xAt(1) + (W - 1.7 * PX) / 2, y: Y + H / 2, size: 72, color: INK, align: 'center', at: s.time('#big') + 0.3 });
    calcRow(s, 'Ingredients, bag, card fee', '$1.70', { y: 950, at: '#var', size: 52 });
    rule(s, { y: 1010, color: SAND, at: '#big' });
    calcRow(s, 'Left from each loaf', '$6.30', { y: 1070, at: '#big', size: 52 });
    serif(s, 'Looks like a very healthy price.', { x: L, y: 1150, size: 46, color: BODY, valign: 'top', at: s.time('#big') + 0.8 });
  },

  layers(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Each loaf carries *more*.', { y: TOP + 80, size: 100, at: 0, out: '#total' });
    head(s, 'Full cost: *$7.53*', { y: TOP + 80, size: 100, at: s.time('#total') + 0.35 });
    priceBar(s);
    seg(s, 0, -1);
    seg(s, 1, 'shift');
    seg(s, 2, '#kitchen');
    seg(s, 3, s.time('#kitchen') + 0.7);
    calcRow(s, 'Ingredients, bag, card fee', '$1.70', { y: 950, at: -1, size: 52 });
    calcRow(s, 'Baker’s shift and mixer', '$2.78', { y: 1030, at: 'shift', size: 52 });
    calcRow(s, 'Share of the kitchen', '$0.66', { y: 1110, at: '#kitchen', size: 52 });
    calcRow(s, 'Share of shop and office', '$2.39', { y: 1190, at: s.time('#kitchen') + 0.7, size: 52 });
    rect(s, { x: xAt(4), y: Y, w: 0.47 * PX, h: H, color: MUSTARD, at: '#profit', grow: true, sfx: 'pop' });
    drawCircle(s, { x: xAt(4) + 0.235 * PX, y: Y + H / 2, rx: 70, ry: 140, at: s.time('#profit') + 0.3, color: RED });
    small(s, 'Profit: 47 cents', { x: R, y: Y - 40, size: 44, color: RED, align: 'right', at: s.time('just') + 0.4 });
  },

  cta(s) {
    ctaBook(s, 2);
  },
};
