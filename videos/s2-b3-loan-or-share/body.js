// Series 2, video 18. Book 3, chapter 7 "Dev's $30,000" (Table 7.2): a relative's
// $30,000 as a loan (an assumed 6% for nine months: $1,350 interest) or as an assumed
// 10% share. Harbor's profit that year: $179,000, so the share claims $17,900, more
// than 13 times the interest, plus 10% of later profits and of any sale.

const KICK = 'Book 3 · Loan or share';
const CA = L + 300, CB = L + 600;

function cell(s, str, x, y, at, color = INK, maxWidth = 270) {
  s.text(str, { x, y, align: 'left', valign: 'top', size: 40, font: 'display', color, at, maxWidth, lineHeight: 1.1, sfx: false });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Borrow it, or *sell a share*?', { y: TOP + 80, size: 92, at: -1 });
    statBlock(s, { y: 580, h: 250, color: INK, label: 'Dev needs, for a big contract', value: '$30,000', at: -1, grow: false });
    rect(s, { x: L, y: 880, w: W, h: 150, stroke: INK, at: 'lend' });
    s.icon('handshake', { x: L + 80, y: 955, size: 80, color: INK, at: 'lend' });
    small(s, 'A loan from a relative', { x: L + 150, y: 955, size: 50, color: INK, at: 'lend' });
    rect(s, { x: L, y: 1060, w: W, h: 150, color: RED, at: '10%', sfx: 'pop' });
    s.icon('pie-chart', { x: L + 80, y: 1135, size: 80, color: CREAM, at: '10%' });
    small(s, 'Or a 10% share', { x: L + 150, y: 1135, size: 50, color: CREAM, at: '10%' });
  },

  loan(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'The loan', { y: TOP + 80, size: 100, at: 0 });
    calcRow(s, '$30,000 × 6% × 9 ÷ 12', '', { y: 580, at: 0.2, size: 52, labelSize: 52 });
    statBlock(s, { y: 680, h: 260, color: INK, label: 'Interest for nine months', value: '$1,350', at: '#interest', valueSize: 120 });
    small(s, 'The 6% rate is an assumption for this example', { y: 1010, size: 40, color: GREY, at: s.time('#interest') + 0.5 });
  },

  share(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'The share', { y: TOP + 80, size: 100, at: 0 });
    calcRow(s, 'Profit that year', '$179,000', { y: 580, at: '$179,000', size: 56 });
    small(s, 'First year’s claim', { y: 700, size: 40, color: GREY, at: '#claim' });
    small(s, 'Loan interest $1,350', { y: 760, size: 42, color: INK, at: '#claim' });
    rect(s, { x: L, y: 790, w: W * 1350 / 17900, h: 110, color: INK, at: '#claim', grow: true });
    small(s, '10% share $17,900', { y: 950, size: 42, color: INK, at: s.time('#claim') + 0.6 });
    rect(s, { x: L, y: 980, w: W, h: 110, color: RED, at: s.time('#claim') + 0.6, grow: true, sfx: 'pop' });
    small(s, 'More than 13 times the interest', { y: 1150, size: 44, color: RED, at: s.time('#claim') + 1.4 });
  },

  later(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'And the share *keeps going*.', { y: TOP + 80, size: 92, at: 0 });
    cell(s, 'Loan', CA, 600, 0.2, GREY);
    cell(s, '10% share', CB, 600, 0.2, RED);
    rule(s, { y: 670, color: INK, at: 0.2 });
    const rows = [['Later years', 'Nothing', '10% of profit', '#sale'], ['If sold', 'Nothing', '10% of the price', 'sale'], ['If it fails', 'Dev still owes it', 'Relative loses it', s.time('sale') + 0.8]];
    rows.forEach(([a, b, c, cue], i) => {
      const y = 700 + i * 150;
      cell(s, a, L, y, cue, GREY, 220);
      cell(s, b, CA, y, cue, INK);
      cell(s, c, CB, y, cue, RED, 264);
      if (i < 2) rule(s, { y: y + 125, color: SAND, at: cue });
    });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 3, 'Chapter 7: Owner Money and Self-Funding', 'Table 7.2: the $30,000 as a loan or as a 10% share', { at: 0, extraAt: '#fits' });
  },

  end(s) {
    endBook2(s, 3);
  },
};
