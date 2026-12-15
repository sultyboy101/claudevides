// Remake, video 18. Book 3, chapter 7 "Dev's $30,000" (Table 7.2): a relative's
// $30,000 as a loan (an assumed 6% for nine months: $1,350 interest) or as an assumed
// 10% share. Harbor's profit that year: $179,000, so the share claims $17,900, more
// than 13 times the interest, plus 10% of later profits and of any sale.

const KICK = 'Loan or share';
const CA = L + 300, CB = L + 600;

function cell(s, str, x, y, at, color = INK, maxWidth = 270) {
  s.text(str, { x, y, align: 'left', valign: 'top', size: 40, font: 'display', color, at, maxWidth, lineHeight: 1.1, sfx: false });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Borrow it, or *sell a share*?', { y: TOP + 80, size: 96, at: -1 });
    rect(s, { x: L, y: 700, w: W, h: 150, stroke: INK, at: 0.4 });
    s.icon('handshake', { x: L + 80, y: 775, size: 80, color: INK, at: 0.4 });
    small(s, 'Loan: repay it with interest', { x: L + 150, y: 775, size: 42, color: INK, at: 0.4 });
    rect(s, { x: L, y: 880, w: W, h: 150, color: RED, at: 'share', sfx: 'pop' });
    s.icon('pie-chart', { x: L + 80, y: 955, size: 80, color: CREAM, at: 'share' });
    small(s, 'Share: give up some profit', { x: L + 150, y: 955, size: 42, color: CREAM, at: 'share' });
  },

  loan(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Dev needs *$30,000*', { y: TOP + 80, size: 96, at: 0 });
    calcRow(s, '$30,000 × 6% × 9 ÷ 12', '', { y: 640, at: '#interest', size: 52, labelSize: 52 });
    statBlock(s, { y: 720, h: 260, color: INK, label: 'Loan interest, nine months', value: '$1,350', at: s.time('#interest') + 0.8, valueSize: 120 });
    small(s, 'The 6% rate is an assumption for this example', { y: 1040, size: 40, color: GREY, at: s.time('#interest') + 1.3 });
  },

  share(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'The *10% share*', { y: TOP + 80, size: 100, at: 0 });
    calcRow(s, 'Profit that year', '$179,000', { y: 580, at: 0.3, size: 56 });
    small(s, 'First year’s cost', { y: 680, size: 40, color: GREY, at: '$17,900' });
    small(s, 'Loan interest $1,350', { y: 740, size: 42, color: INK, at: '$17,900' });
    rect(s, { x: L, y: 770, w: W * 1350 / 17900, h: 100, color: INK, at: '$17,900', grow: true });
    small(s, '10% share $17,900', { y: 920, size: 42, color: INK, at: s.time('$17,900') + 0.5 });
    rect(s, { x: L, y: 950, w: W, h: 100, color: RED, at: s.time('$17,900') + 0.5, grow: true, sfx: 'pop' });
    small(s, 'Plus 10% of every later year, and of any sale', { y: 1120, size: 42, color: RED, at: '#later' });
  },

  cta(s) {
    ctaBook(s, 3);
  },
};
