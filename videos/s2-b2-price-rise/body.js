// Series 2, video 10. Book 2, chapter 12 "Rosa's Sourdough" (with the chapter 7 estimate).
// 900 loaves at $8.00, variable cost $1.70, contribution $6.30. $8.50 adds $0.50.
// Most sales she can lose = 0.50 / (6.30 + 0.50) = 7.35%: at least 834 loaves.
// Estimate at $8.50: 830 loaves, $5,644 vs $5,670 today. Rosa keeps $8.00.

const KICK = 'Book 2 · Raising prices';
const PX = W / 8.5;
const Y = 650, H = 170;

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, '900 loaves a month at *$8*', { y: TOP + 80, size: 96, at: -1 });
    s.icon('wheat', { x: CX, y: 760, size: 220, color: INK, at: 0.4 });
    rect(s, { x: L, y: 960, w: 380, h: 200, color: SAND, at: 0.6 });
    small(s, '$8.00', { x: L + 190, y: 1060, size: 80, color: INK, align: 'center', at: 0.6 });
    s.icon('arrow-right', { x: CX, y: 1060, size: 90, color: INK, at: '#q' });
    rect(s, { x: R - 380, y: 960, w: 380, h: 200, color: MUSTARD, at: '#q', sfx: 'pop' });
    small(s, '$8.50?', { x: R - 190, y: 1060, size: 80, color: INK, align: 'center', at: '#q' });
  },

  math(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'The rise adds *50 cents*.', { y: TOP + 80, size: 96, at: '#add' });
    small(s, 'One loaf', { y: Y - 40, size: 40, color: INK, at: -1 });
    rect(s, { x: L, y: Y, w: 1.7 * PX, h: H, color: SAND, at: -1 });
    small(s, '$1.70', { x: L + 0.85 * PX, y: Y + H / 2, size: 42, color: INK, align: 'center', at: -1 });
    rect(s, { x: L + 1.7 * PX, y: Y, w: 6.3 * PX, h: H, color: MUSTARD, at: '$6.30', grow: true, sfx: 'pop' });
    small(s, '$6.30', { x: L + 4.85 * PX, y: Y + H / 2, size: 64, color: INK, align: 'center', at: s.time('$6.30') + 0.3 });
    rect(s, { x: L + 8 * PX, y: Y, w: 0.5 * PX, h: H, color: RED, at: '#add', grow: true, sfx: 'pop' });
    small(s, '+$0.50', { x: R, y: Y - 40, size: 40, color: RED, align: 'right', at: '#add' });
    calcRow(s, 'Left from each loaf now', '$6.30', { y: 940, at: '$6.30', size: 56 });
    rule(s, { y: 1000, color: SAND, at: '#add' });
    calcRow(s, 'Left at $8.50', '$6.80', { y: 1060, at: s.time('#add') + 0.4, valueColor: RED, size: 56 });
  },

  formula(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, '$0.50 ÷ $6.80 = *7.35%*', { y: TOP + 80, size: 84, at: 0 });
    small(s, 'The most sales the rise can lose', { y: 590, size: 42, color: GREY, at: '#pct' });
    small(s, 'Loaves a month', { y: 700, size: 40, color: INK, at: '#floor' });
    rect(s, { x: L, y: 740, w: W, h: 150, stroke: INK, at: '#floor' });
    rect(s, { x: L, y: 740, w: W * 834 / 900, h: 150, color: INK, at: s.time('#floor') + 0.2, grow: true, sfx: 'pop' });
    small(s, '834 must still sell', { x: L + 28, y: 815, size: 64, color: CREAM, at: s.time('#floor') + 0.6 });
    small(s, '900 today', { x: R, y: 940, size: 40, color: GREY, align: 'right', at: '#floor' });
    rect(s, { x: L + W * 834 / 900, y: 740, w: W - W * 834 / 900, h: 150, color: RED, at: 'loaves', grow: true });
    small(s, '66 can go', { x: L + W * 834 / 900 - 10, y: 1010, size: 44, color: RED, align: 'right', at: 'loaves' });
    serif(s, 'Sell at least 834 a month at $8.50, and the rise adds profit.', { x: L, y: 1090, size: 48, weight: 600, color: INK, valign: 'top', at: s.time('loaves') + 0.6 });
  },

  estimate(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Her estimate: *830*', { y: TOP + 80, size: 100, at: 0 });
    calcRow(s, 'Needed at $8.50', '834', { y: 610, at: 0.2 });
    rule(s, { y: 670, color: SAND, at: 0.2 });
    calcRow(s, 'Estimated at $8.50', '830', { y: 730, at: '830', valueColor: RED });
    calcRow(s, 'Today: 900 × $6.30', '$5,670', { y: 845, at: s.time('830') + 0.5, size: 52 });
    calcRow(s, 'At $8.50: 830 × $6.80', '$5,644', { y: 920, at: s.time('830') + 0.9, size: 52, valueColor: RED });
    statBlock(s, { y: 1020, h: 220, color: MUSTARD, textColor: INK, label: 'Rosa’s decision', value: 'Keep $8.00', at: '#keep', valueSize: 96 });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 2, 'Chapter 12: Raising Prices', 'Worksheet B.4: Price-Increase Check', { at: 0, extraAt: '#ws' });
  },

  end(s) {
    endBook2(s, 2);
  },
};
