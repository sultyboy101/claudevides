// Series 2, video 04. Book 1, chapter 5 (Tables 5.5 and 5.6): Hearth's wholesale
// channel. Contribution $8,221, overhead allocated by oven hours $8,148, "profit"
// $73. Dropping it: lose $18,000 of sales, save $6,579 + $3,200 = $9,779.

const KICK = 'Book 1 · Costs';

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Drop the *$73* channel?', { y: TOP + 80, size: 108, at: -1 });
    rect(s, { x: L, y: 620, w: W, h: 330, color: SAND, at: 0.3 });
    s.icon('truck', { x: L + 130, y: 785, size: 160, color: INK, at: 0.3 });
    small(s, 'Wholesale to cafés', { x: L + 260, y: 720, size: 42, color: INK, at: 0.3 });
    small(s, 'Profit after overhead', { x: L + 260, y: 790, size: 40, color: GREY, at: '$73' });
    s.text('$73', { x: L + 260, y: 830, align: 'left', valign: 'top', size: 100, font: 'display', color: RED, at: '$73', sfx: false });
    head(s, 'The bookkeeper says *cut it*.', { y: 1040, size: 64, at: '#drop' });
  },

  alloc(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Where the $73 comes from', { y: TOP + 80, size: 88, at: 0 });
    calcRow(s, 'Wholesale contribution', '$8,221', { y: 640, at: 0.3, valueColor: GREEN });
    rule(s, { y: 700, color: SAND, at: 0.3 });
    calcRow(s, 'Rent, bakers, ovens', '−$8,148', { y: 760, at: 'rent', valueColor: RED });
    rule(s, { y: 820, at: 'ovens' });
    calcRow(s, '“Profit”', '$73', { y: 880, at: 'ovens', size: 64 });
    rect(s, { x: L, y: 1000, w: W, h: 220, color: INK, at: '#stay', grow: true, sfx: 'pop' });
    s.icon('lock', { x: L + 100, y: 1110, size: 110, color: CREAM, at: s.time('#stay') + 0.2 });
    s.text('Rent, bakers and ovens\nstay either way.', { x: L + 190, y: 1110, align: 'left', size: 44, font: 'display', color: CREAM, at: s.time('#stay') + 0.2, sfx: false, lineHeight: 1.1 });
  },

  lose(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'What really changes', { y: TOP + 80, size: 96, at: 0 });
    small(s, 'Sales lost', { y: 600, size: 42, color: INK, at: '$18,000' });
    rect(s, { x: L, y: 640, w: W, h: 170, color: RED, at: '$18,000', grow: true, sfx: 'pop' });
    s.text('−$18,000', { x: L + 30, y: 725, align: 'left', size: 80, font: 'display', color: CREAM, at: s.time('$18,000') + 0.2, sfx: false });
    small(s, 'Costs that would go away', { y: 880, size: 42, color: INK, at: '#save' });
    rect(s, { x: L, y: 920, w: (W * 9779) / 18000, h: 170, color: GREEN, at: '#save', grow: true, sfx: 'pop' });
    s.text('+$9,779', { x: L + 30, y: 1005, align: 'left', size: 80, font: 'display', color: CREAM, at: s.time('#save') + 0.2, sfx: false });
    small(s, '$8,221 a month gone', { x: R, y: 1160, size: 48, color: RED, align: 'right', at: s.time('#save') + 0.9 });
  },

  result(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Operating income, March', { y: TOP + 80, size: 88, at: 0 });
    bigCount(s, 1779, { from: 10000, prefix: '$', y: 600, size: 230, color: RED, at: '#fall', dur: 1.4 });
    small(s, 'from $10,000 with wholesale', { y: 900, size: 46, color: INK, at: '#fall' });
    drawUnderline(s, { x: L, y: 860, w: 700, at: '$1,779' });
    head(s, 'A drop of more than *80%*.', { y: 1010, size: 72, at: '#because' });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 1, 'Chapter 5: Costs: Fixed, Variable, Direct and Overhead', 'The rule: compare the sales you would lose with the costs that would really go away.', { at: 0, extraAt: '#rule' });
  },

  end(s) {
    endBook2(s, 1);
  },
};
