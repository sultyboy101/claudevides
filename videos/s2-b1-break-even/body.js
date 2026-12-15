// Remake, video 01. Book 1, chapter 7: Jordan's food truck break-even.
// $14 a meal, $5.72 variable, $8.28 contribution, $6,500 fixed: 786 meals.

const VAR_W = (W * 5.72) / 14;
const KICK = 'Break-even point';

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'How many sales before your *first dollar*?', { y: TOP + 80, size: 88, at: -1 });
    s.text('?', { x: CX, y: 925, size: 320, font: 'display', color: RED, at: 0.4, out: '#name', outDur: 0.2, sfx: false });
    rect(s, { x: L, y: 760, w: W, h: 330, color: GREEN, at: '#name', grow: true, sfx: 'pop' });
    s.text('Break-even point', { x: L + 40, y: 830, align: 'left', size: 70, font: 'display', color: CREAM, at: s.time('#name') + 0.2, sfx: false });
    serif(s, 'The sales that cover every cost.\nProfit starts after it.', { x: L + 40, y: 910, size: 46, color: CREAM, valign: 'top', at: s.time('#name') + 0.5 });
  },

  price(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, "Jordan's food truck", { y: TOP + 80, size: 92, at: 0 });
    s.icon('truck', { x: R - 80, y: TOP + 300, size: 150, color: INK, at: 0.2 });
    small(s, 'Each meal sells for $14', { y: 600, size: 42, color: INK, at: '#var' });
    rect(s, { x: L, y: 640, w: W, h: 200, stroke: INK, at: '#var' });
    rect(s, { x: L, y: 640, w: VAR_W, h: 200, color: SAND, at: '#cm', grow: true });
    small(s, '$5.72', { x: L + 28, y: 740, size: 52, color: INK, at: s.time('#cm') + 0.2 });
    rect(s, { x: L + VAR_W, y: 640, w: W - VAR_W, h: 200, color: GREEN, at: s.time('#cm') + 0.3, grow: true, sfx: 'pop' });
    small(s, '$8.28', { x: L + VAR_W + (W - VAR_W) / 2, y: 740, size: 60, color: CREAM, align: 'center', at: s.time('#cm') + 0.5 });
    rect(s, { x: L, y: 640, w: W, h: 200, stroke: INK, at: '#cm', overlap: true });
    calcRow(s, 'Food, card fees, propane', '$5.72', { y: 930, at: 'food#2', size: 52 });
    rule(s, { y: 985, color: SAND, at: 'food#2' });
    calcRow(s, 'Left for fixed costs', '$8.28', { y: 1040, at: 'propane', valueColor: GREEN, size: 52 });
  },

  divide(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    statBlock(s, { y: TOP + 80, h: 220, color: INK, label: 'Fixed costs each month', value: '$6,500', valueSize: 100, at: 0.1 });
    small(s, '$6,500 ÷ $8.28 =', { y: 640, size: 52, color: INK, at: '#result' });
    bigCount(s, 786, { from: 0, y: 690, size: 280, color: GREEN, at: s.time('#result') + 0.3, dur: 1.2 });
    small(s, 'meals a month to break even', { y: 1030, size: 46, color: INK, at: 'meals' });
    calcRow(s, 'Sell 785 meals', '−$0.20', { y: 1170, at: s.time('meals') + 1.2, valueColor: RED });
  },

  cta(s) {
    ctaBook(s, 1);
  },
};
