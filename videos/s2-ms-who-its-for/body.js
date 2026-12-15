// Series 2, video 24. Who it's for, from the prefaces: Book 1 ("You might run a small
// business, manage a team with a budget, work in sales or operations, sit on the board
// of a nonprofit, or be studying business for the first time. You need basic arithmetic.
// You do not need any background in accounting."; "A calculator or a spreadsheet program
// is enough."), Book 3 ("people starting a business").

const KICK = 'The Money Set · Who it’s for';
const TW = (W - 24) / 2, TH = 300;

function tile(s, i, icon, str, at, color = SAND, text = INK) {
  const x = L + (i % 2) * (TW + 24), y = 560 + Math.floor(i / 2) * (TH + 24);
  rect(s, { x, y, w: TW, h: TH, color, at, sfx: 'pop', overlap: true });
  s.icon(icon, { x: x + 70, y: y + 70, size: 80, color: text, at });
  s.text(str, { x: x + 36, y: y + 140, align: 'left', valign: 'top', size: 42, font: 'display', color: text, maxWidth: TW - 72, lineHeight: 1.08, at, sfx: false });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Who it’s *for*', { y: TOP + 80, size: 100, at: -1 });
    s.icon('briefcase', { x: CX, y: 640, size: 200, color: INK, at: 0.3 });
    serif(s, 'People who work in or around a business and want to understand its numbers, without training as accountants.', { x: L, y: 820, size: 54, weight: 600, color: INK, valign: 'top', at: '#numbers' });
    small(s, 'From the preface to Book 1', { y: 1200, size: 40, color: GREY, at: s.time('#numbers') + 0.6 });
  },

  who(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'You might…', { y: TOP + 80, size: 100, at: 0 });
    tile(s, 0, 'store', 'Run a small business', 'run');
    tile(s, 1, 'users', 'Manage a team with a budget', '#team');
    tile(s, 2, 'handshake', 'Work in sales or operations', '#sales');
    tile(s, 3, 'landmark', 'Sit on a nonprofit board', '#board');
  },

  students(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Or you’re *just starting*', { y: TOP + 80, size: 96, at: 0 });
    tile(s, 0, 'rocket', 'Starting a business', 'starting', INK, CREAM);
    tile(s, 1, 'graduation-cap', 'Studying business for the first time', '#study', INK, CREAM);
    serif(s, 'Book 1 starts from the three financial statements and builds from there.', { x: L, y: 930, size: 48, color: BODY, valign: 'top', at: s.time('#study') + 0.8 });
  },

  examples(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Made-up businesses,\n*round numbers*', { y: TOP + 80, size: 70, at: 0 });
    [['coffee', 'Sam’s coffee cart'], ['croissant', 'Hearth Bakery'], ['shirt', 'Cobalt & Thread']].forEach(([ic, lab], i) => {
      const y = 660 + i * 120;
      s.icon(ic, { x: L + 45, y, size: 76, color: INK, at: 0.3 + i * 0.3 });
      small(s, lab, { x: L + 120, y, size: 50, color: INK, at: 0.3 + i * 0.3 });
    });
    calcRow(s, 'A sourdough loaf at Hearth', '$8.00', { y: 1060, at: '#easy', size: 56 });
    small(s, 'Every calculation checked, and easy to redo with a calculator', { y: 1150, size: 40, color: GREY, at: s.time('#easy') + 0.5 });
  },

  need(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'What you *need*', { y: TOP + 80, size: 100, at: 0 });
    s.icon('check', { x: L + 40, y: 620, size: 70, color: GREEN, at: 'basic' });
    small(s, 'Basic arithmetic', { x: L + 110, y: 620, size: 50, color: INK, at: 'basic' });
    s.icon('check', { x: L + 40, y: 730, size: 70, color: GREEN, at: '#calc' });
    small(s, 'A calculator or spreadsheet', { x: L + 110, y: 730, size: 46, color: INK, at: '#calc' });
    rule(s, { y: 820, color: SAND, at: '#noacct' });
    s.icon('x', { x: L + 40, y: 910, size: 70, color: RED, at: '#noacct' });
    small(s, 'Accounting background', { x: L + 110, y: 910, size: 50, color: INK, at: '#noacct' });
    small(s, 'Not needed', { x: L + 110, y: 990, size: 44, color: RED, at: '#noacct' });
  },

  end(s) {
    endSet2(s);
  },
};
