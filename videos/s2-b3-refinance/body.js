// Series 2, video 16. Book 3, section 4.5, "Hearth Bakery: Is Refinancing Worth It?"
// (Table 4.6). After 24 payments: balance $32,208.84, 36 payments of $1,001.90 left at 7.5%.
// Offer: an assumed 6% for 36 months, $750 fee. New payment $979.86: $22.04 a month,
// $793.44 over 36 months, net $43.44. The fee takes 34 months to earn back. Rosa keeps the loan.

const KICK = 'Book 3 · Refinancing';
const SQ = 62, SG = (W - 12 * SQ) / 11;

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Switch to a *lower rate*?', { y: TOP + 80, size: 96, at: -1 });
    statBlock(s, { y: 580, w: 420, h: 260, color: INK, label: 'Rosa’s loan', value: '7.5%', valueSize: 110, at: '7.5%' });
    statBlock(s, { x: R - 420, y: 580, w: 420, h: 260, color: RED, label: 'New offer', value: '6%', valueSize: 110, at: 0.2 });
    calcRow(s, 'Still owed', '$32,208.84', { y: 930, at: '#q', size: 52 });
    rule(s, { y: 990, color: SAND, at: '#q' });
    calcRow(s, 'Monthly payments left', '36', { y: 1050, at: s.time('#q') + 0.4, size: 52 });
  },

  saving(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, '*$22* a month less', { y: TOP + 80, size: 100, at: 0 });
    calcRow(s, 'Payment now, at 7.5%', '$1,001.90', { y: 630, at: 0.2, size: 52 });
    calcRow(s, 'New payment, at 6%', '$979.86', { y: 710, at: 0.6, size: 52 });
    rule(s, { y: 770, at: 1.0 });
    calcRow(s, 'Saving each month', '$22.04', { y: 830, at: 1.0, size: 52, valueColor: RED });
    statBlock(s, { y: 930, h: 240, color: RED, label: 'Saving over 36 months', value: '$793.44', at: '#total' });
  },

  fee(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Minus a *$750* fee', { y: TOP + 80, size: 100, at: 0 });
    small(s, 'The 36 months left', { y: 600, size: 40, color: GREY, at: 0.2 });
    for (let i = 0; i < 36; i++) {
      const x = L + (i % 12) * (SQ + SG), y = 640 + Math.floor(i / 12) * (SQ + SG);
      rect(s, { x, y, w: SQ, h: SQ, stroke: INK, sw: 3, at: 0.2 });
      const t = i < 34 ? s.time('#back') + i * 0.06 : s.time('#net') + (i - 34) * 0.2;
      rect(s, { x, y, w: SQ, h: SQ, color: i < 34 ? GREY : RED, at: t, sfx: i === 0 || i === 34 ? 'pop' : null });
    }
    rect(s, { x: L, y: 920, w: 30, h: 30, color: GREY, at: '#back' });
    small(s, 'Months 1 to 34: earning back the fee', { x: L + 44, y: 935, size: 40, color: INK, at: '#back' });
    rect(s, { x: L, y: 990, w: 30, h: 30, color: RED, at: '#net' });
    small(s, 'Months 35 and 36: ahead', { x: L + 44, y: 1005, size: 40, color: INK, at: '#net' });
    calcRow(s, 'Net saving', '$43.44', { y: 1110, at: s.time('#net') + 0.5, size: 64, valueColor: RED });
  },

  keep(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Rosa keeps *the loan*.', { y: TOP + 80, size: 100, at: 0 });
    s.icon('trending-down', { x: CX, y: 720, size: 220, color: INK, at: '#late' });
    serif(s, 'Late in a loan the balance is small, so even a big rate cut saves little.', { x: L, y: 900, size: 52, weight: 600, color: INK, valign: 'top', at: 'saves' });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 3, 'Chapter 4: Business Loans and How They Are Repaid', 'Months to break even = costs of switching ÷ monthly saving', { at: 0, extraAt: '#switch' });
  },

  end(s) {
    endBook2(s, 3);
  },
};
