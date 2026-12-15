// Remake, video 10. Book 2, chapter 12 "Rosa's Sourdough" (with the chapter 7 estimate).
// 900 loaves at $8.00, variable cost $1.70, contribution $6.30. $8.50 adds $0.50.
// Most sales she can lose = 0.50 / (6.30 + 0.50) = 7.35%: at least 834 loaves.
// Estimate at $8.50: 830 loaves, $5,644 vs $5,670 today. Rosa keeps $8.00.

const KICK = 'Raising prices';
const PX = W / 8.5;
const Y = 650, H = 170;

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Will a price rise *pay*?', { y: TOP + 80, size: 100, at: -1 });
    s.icon('trending-up', { x: CX, y: 740, size: 220, color: INK, at: 0.4 });
    rect(s, { x: L, y: 960, w: 380, h: 200, color: SAND, at: 0.6 });
    small(s, 'Price now', { x: L + 190, y: 1010, size: 36, color: INK, align: 'center', at: 0.6 });
    s.icon('arrow-right', { x: CX, y: 1060, size: 90, color: INK, at: '#check' });
    rect(s, { x: R - 380, y: 960, w: 380, h: 200, color: MUSTARD, at: '#check', sfx: 'pop' });
    small(s, 'Price later?', { x: R - 190, y: 1010, size: 36, color: INK, align: 'center', at: '#check' });
    small(s, '?', { x: L + 190, y: 1090, size: 80, color: INK, align: 'center', at: 0.6 });
    small(s, '?', { x: R - 190, y: 1090, size: 80, color: INK, align: 'center', at: '#check' });
  },

  math(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, "Rosa's *sourdough*", { y: TOP + 80, size: 100, at: 0 });
    calcRow(s, 'Loaves a month today', '900', { y: 660, at: 0.3 });
    rule(s, { y: 720, color: SAND, at: 0.3 });
    calcRow(s, 'Price', '$8.00 → $8.50', { y: 780, at: '#q', valueColor: RED });
    rule(s, { y: 840, color: SAND, at: '#rise' });
    calcRow(s, 'Each loaf leaves', '$6.30 → $6.80', { y: 900, at: '#rise' });
    small(s, 'Loaves she must still sell', { y: 1000, size: 40, color: INK, at: '#floor' });
    rect(s, { x: L, y: 1040, w: W, h: 140, stroke: INK, at: '#floor' });
    rect(s, { x: L, y: 1040, w: W * 834 / 900, h: 140, color: INK, at: s.time('#floor') + 0.2, grow: true, sfx: 'pop' });
    small(s, '834', { x: L + 28, y: 1110, size: 72, color: CREAM, at: s.time('#floor') + 0.6 });
    rect(s, { x: L + W * 834 / 900, y: 1040, w: W - W * 834 / 900, h: 140, color: RED, at: s.time('#floor') + 0.9, grow: true });
    small(s, 'At most 66 fewer, or 7.35%', { x: R, y: 1225, size: 40, color: RED, align: 'right', at: s.time('#floor') + 1.0 });
  },

  estimate(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Her estimate: *830*', { y: TOP + 80, size: 100, at: 0 });
    calcRow(s, 'Needed at $8.50', '834', { y: 660, at: 0.2 });
    rule(s, { y: 720, color: SAND, at: 0.2 });
    calcRow(s, 'Estimated at $8.50', '830', { y: 780, at: '830', valueColor: RED });
    calcRow(s, 'Today: 900 × $6.30', '$5,670', { y: 890, at: s.time('830') + 0.5, size: 52 });
    calcRow(s, 'At $8.50: 830 × $6.80', '$5,644', { y: 960, at: s.time('830') + 0.9, size: 52, valueColor: RED });
    statBlock(s, { y: 1050, h: 210, color: MUSTARD, textColor: INK, label: 'Rosa’s decision', value: 'Keep $8.00', at: '#keep', valueSize: 96 });
  },

  cta(s) {
    ctaBook(s, 2);
  },
};
