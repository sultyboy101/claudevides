// Series 2, video 01. Book 1, chapter 7: Jordan's food truck break-even.
// $14 a meal, $5.72 variable, $8.28 contribution, $6,500 fixed: 786 meals.

const VAR_W = (W * 5.72) / 14;

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 1, 'Book 1 · Break-even', { at: -1 });
    head(s, 'How many meals before a *single dollar*?', { y: TOP + 80, size: 100, at: -1 });
    s.icon('truck', { x: CX, y: 860, size: 300, color: INK, at: 0.4 });
    head(s, '*?* meals a month', { y: 1080, size: 96, align: 'center', x: CX, at: 'single' });
  },

  price(s) {
    s.camera([]);
    kicker(s, 1, 'Book 1 · Break-even', { at: -1 });
    head(s, 'Each meal sells for *$14*.', { y: TOP + 80, size: 96, mark: GREEN, at: 0 });
    small(s, 'Price $14', { y: 600, size: 40, color: INK, at: 0.2 });
    rect(s, { x: L, y: 640, w: W, h: 200, stroke: INK, at: 0.2 });
    rect(s, { x: L, y: 640, w: VAR_W, h: 200, color: SAND, at: '#var', grow: true });
    small(s, '$5.72', { x: L + 28, y: 740, size: 52, color: INK, at: s.time('#var') + 0.3 });
    rect(s, { x: L + VAR_W, y: 640, w: W - VAR_W, h: 200, color: GREEN, at: '#cm', grow: true, sfx: 'pop' });
    small(s, '$8.28', { x: L + VAR_W + (W - VAR_W) / 2, y: 740, size: 60, color: CREAM, align: 'center', at: '$8.28' });
    rect(s, { x: L, y: 640, w: W, h: 200, stroke: INK, at: '#var' });
    calcRow(s, 'Food, card fees, propane', '$5.72', { y: 930, at: s.time('#var') + 0.3, size: 52 });
    rule(s, { y: 985, color: SAND, at: '$8.28' });
    calcRow(s, 'Left for fixed costs', '$8.28', { y: 1040, at: '$8.28', valueColor: GREEN, size: 52 });
    s.text('The book calls this the *contribution margin*.', { x: L, y: 1190, align: 'left', size: 46, font: 'body', weight: 600, color: INK, mark: GREEN, maxWidth: W, at: 'fixed', sfx: false });
  },

  fixed(s) {
    s.camera([]);
    kicker(s, 1, 'Book 1 · Break-even', { at: -1 });
    head(s, 'Fixed costs don’t move.', { y: TOP + 80, size: 96, at: 0 });
    statBlock(s, { y: 560, h: 270, color: INK, label: 'Fixed costs each month', value: '$6,500', at: '$6,500' });
    calcRow(s, '10 meals sold', '$6,500', { y: 950, at: '#same' });
    rule(s, { y: 1010, color: SAND, at: '#same' });
    calcRow(s, '1,000 meals sold', '$6,500', { y: 1070, at: 'meals' });
  },

  divide(s) {
    s.camera([]);
    kicker(s, 1, 'Book 1 · Break-even', { at: -1 });
    head(s, '$6,500 ÷ *$8.28*', { y: TOP + 80, size: 80, mark: GREEN, at: 0 });
    bigCount(s, 786, { from: 0, y: 560, size: 280, at: '#result', dur: 1.2 });
    small(s, 'meals a month to break even', { y: 905, size: 46, color: INK, at: 'meals' });
    drawCircle(s, { x: 400, y: 690, rx: 320, ry: 165, at: 'month', color: RED });
    calcRow(s, '785 meals', '−$0.20', { y: 1060, at: '#check', valueColor: RED });
    rule(s, { y: 1120, color: SAND, at: '#check' });
    calcRow(s, '786 meals', '+$8.08', { y: 1180, at: s.time('cents') + 0.3, valueColor: GREEN });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 1, 'Chapter 7: Break-Even, How Much You Need to Sell', 'Worksheet B.2: work out your own break-even point', { at: 0, extraAt: '#ws' });
  },

  end(s) {
    endBook2(s, 1);
  },
};
