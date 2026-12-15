// Series 2, video 17. Book 3, chapter 5 (lease or buy, Table 5.x): Rosa's $45,000 oven.
// Lease: 60 payments of $930 at the start of each month, $55,800 in total, worth
// $46,702.01 today at 7.5% (0.625% a month). Buy: $45,000 less an assumed $8,000
// end value in today's money ($5,504.73) = $39,495.27. Buying is about $7,200 less.

const KICK = 'Book 3 · Lease or buy';
const PX = W / 46702;

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Buy the oven, or *lease* it?', { y: TOP + 80, size: 92, at: -1 });
    statBlock(s, { y: 600, w: 420, h: 300, color: INK, label: 'Buy with a loan', value: '$45,000', valueSize: 74, at: 0.2 });
    statBlock(s, { x: R - 420, y: 600, w: 420, h: 300, color: RED, label: 'Lease, 5 years', value: '$930', valueSize: 96, at: '#lease' });
    small(s, 'a month', { x: R - 388, y: 850, size: 40, color: CREAM, at: s.time('#lease') + 0.3 });
    s.icon('flame', { x: CX, y: 1080, size: 160, color: INK, at: 0.3 });
  },

  lease(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'The lease', { y: TOP + 80, size: 100, at: 0 });
    calcRow(s, '60 payments of $930', '$55,800', { y: 560, at: 0.2, size: 56 });
    small(s, 'Each paid at the start of the month', { y: 625, size: 40, color: GREY, at: 0.2 });
    statBlock(s, { y: 720, h: 260, color: RED, label: 'Worth today, at 7.5% a year', value: '$46,702', at: '#today', valueSize: 120 });
    serif(s, 'Payments made later are worth less today, so the total shrinks.', { x: L, y: 1030, size: 46, color: BODY, valign: 'top', at: s.time('#today') + 1.0 });
  },

  buy(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Buying', { y: TOP + 80, size: 100, at: 0 });
    calcRow(s, 'Price today', '$45,000', { y: 560, at: 0.2, size: 56 });
    rule(s, { y: 620, color: SAND, at: '#keep' });
    calcRow(s, 'Oven’s value in 5 years', '$8,000', { y: 680, at: '#keep', size: 56 });
    small(s, 'An assumption for this example', { y: 745, size: 40, color: GREY, at: '#keep' });
    calcRow(s, 'Worth today', '−$5,505', { y: 840, at: '$8,000', size: 56, valueColor: RED });
    s.icon('key-round', { x: CX, y: 1060, size: 160, color: INK, at: 'owns' });
  },

  result(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Buying: about *$7,200* less', { y: TOP + 80, size: 88, at: '#less' });
    small(s, 'Cost in today’s money', { y: 630, size: 40, color: GREY, at: 0 });
    small(s, 'Lease', { y: 690, size: 42, color: INK, at: 0.2 });
    rect(s, { x: L, y: 720, w: W, h: 130, color: RED, at: 0.2, grow: true, sfx: 'pop' });
    small(s, '$46,702', { x: L + 28, y: 785, size: 60, color: CREAM, at: 0.5 });
    small(s, 'Buy', { y: 900, size: 42, color: INK, at: 'money' });
    rect(s, { x: L, y: 930, w: 39495 * PX, h: 130, color: INK, at: 'money', grow: true, sfx: 'pop' });
    small(s, '$39,495', { x: L + 28, y: 995, size: 60, color: CREAM, at: s.time('money') + 0.3 });
    rect(s, { x: L + 39495 * PX, y: 930, w: W - 39495 * PX, h: 130, stroke: RED, sw: 4, at: '#less' });
    small(s, '$7,207 less', { x: R, y: 1110, size: 44, color: RED, align: 'right', at: '#less' });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 3, 'Chapter 5: The True Cost of Borrowing', 'Why lease, then? When leasing can still be the right choice', { at: 0, extraAt: '#why' });
  },

  end(s) {
    endBook2(s, 3);
  },
};
