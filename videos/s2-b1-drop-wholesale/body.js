// Remake, video 04. Book 1, chapter 5 (Tables 5.5 and 5.6): Hearth's wholesale
// channel. Contribution $8,221, overhead allocated by oven hours $8,148, "profit"
// $73. Dropping it: lose $18,000 of sales, save $6,579 + $3,200 = $9,779.

const KICK = 'Keep or drop?';

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Before you drop a *weak product line*', { y: TOP + 80, size: 100, at: -1 });
    rect(s, { x: L, y: 760, w: W, h: 300, color: SAND, at: 0.4 });
    s.icon('scissors', { x: L + 130, y: 910, size: 150, color: RED, at: 0.4 });
    s.text('Which costs\nreally go away?', { x: L + 260, y: 910, align: 'left', size: 60, font: 'display', color: INK, at: '#check', sfx: false, lineHeight: 1.1 });
  },

  paper(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Wholesale made *$73*', { y: TOP + 80, size: 92, at: 0 });
    small(s, 'Hearth Bakery, March', { y: 610, size: 42, color: GREY, at: 0.2 });
    calcRow(s, 'Wholesale contribution', '$8,221', { y: 700, at: 0.3, valueColor: GREEN });
    rule(s, { y: 760, color: SAND, at: 0.3 });
    calcRow(s, 'Rent, bakers, ovens', '−$8,148', { y: 820, at: '#share', valueColor: RED });
    rule(s, { y: 880, at: '#share' });
    calcRow(s, 'Profit on paper', '$73', { y: 940, at: s.time('#share') + 0.4, size: 64 });
    rect(s, { x: L, y: 1040, w: W, h: 220, color: INK, at: '#stay', grow: true, sfx: 'pop' });
    s.icon('lock', { x: L + 100, y: 1150, size: 110, color: CREAM, at: s.time('#stay') + 0.2 });
    s.text('Rent, bakers and ovens\nstay either way.', { x: L + 190, y: 1150, align: 'left', size: 44, font: 'display', color: CREAM, at: s.time('#stay') + 0.2, sfx: false, lineHeight: 1.1 });
  },

  result(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'If wholesale goes', { y: TOP + 80, size: 92, at: 0 });
    calcRow(s, 'Sales lost', '−$18,000', { y: 640, at: 0.3, valueColor: RED });
    rule(s, { y: 700, color: SAND, at: 0.3 });
    calcRow(s, 'Costs that go away', '+$9,779', { y: 760, at: '#most', valueColor: GREEN });
    small(s, 'Operating income, March', { y: 880, size: 44, color: INK, at: '#fall' });
    bigCount(s, 1779, { from: 10000, prefix: '$', y: 930, size: 220, color: RED, at: '#fall', dur: 1.4 });
    small(s, 'down from $10,000', { y: 1210, size: 46, color: INK, at: '$10,000' });
  },

  cta(s) {
    ctaBook(s, 1);
  },
};
