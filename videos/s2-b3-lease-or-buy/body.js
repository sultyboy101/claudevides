// Remake, video 17. Book 3, chapter 5 (lease or buy, Table 5.x): Rosa's $45,000 oven.
// Lease: 60 payments of $930 at the start of each month, $55,800 in total, worth
// $46,702.01 today at 7.5% (0.625% a month). Buy: $45,000 less an assumed $8,000
// end value in today's money ($5,504.73) = $39,495.27. Buying is about $7,200 less.

const KICK = 'Lease or buy';
const PX = W / 46702;

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Lease it, or *buy it*?', { y: TOP + 80, size: 100, at: -1 });
    rect(s, { x: L, y: 620, w: 420, h: 300, color: INK, at: 0.4, sfx: 'pop' });
    s.icon('key-round', { x: L + 210, y: 730, size: 120, color: CREAM, at: 0.4 });
    small(s, 'Buy', { x: L + 210, y: 860, size: 56, color: CREAM, align: 'center', at: 0.4 });
    rect(s, { x: R - 420, y: 620, w: 420, h: 300, color: RED, at: 0.9, sfx: 'pop' });
    s.icon('calendar-days', { x: R - 210, y: 730, size: 120, color: CREAM, at: 0.9 });
    small(s, 'Lease', { x: R - 210, y: 860, size: 56, color: CREAM, align: 'center', at: 0.9 });
    small(s, 'Compare both in today’s money', { y: 1010, size: 44, color: INK, at: '#fair' });
  },

  lease(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, "Rosa's *$45,000* oven", { y: TOP + 80, size: 88, at: 0 });
    calcRow(s, '60 payments of $930', '$55,800', { y: 640, at: '#lease', size: 56 });
    small(s, 'Each paid at the start of the month', { y: 705, size: 40, color: GREY, at: '#lease' });
    statBlock(s, { y: 790, h: 250, color: RED, label: 'Lease, worth today at 7.5% a year', value: '$46,702', at: '#today', valueSize: 116 });
    serif(s, 'Payments made later are worth less today.', { x: L, y: 1090, size: 46, color: BODY, valign: 'top', at: s.time('#today') + 1.0 });
  },

  buy(s) {
    s.camera([]);
    kicker(s, 3, KICK, { at: -1 });
    head(s, 'Buying', { y: TOP + 80, size: 100, at: 0, out: '#less' });
    head(s, 'Buying: about *$7,200* less', { y: TOP + 80, size: 88, at: s.time('#less') + 0.35 });
    small(s, 'Cost in today’s money', { y: 630, size: 40, color: GREY, at: 0 });
    small(s, 'Lease', { y: 690, size: 42, color: INK, at: 0.2 });
    rect(s, { x: L, y: 720, w: W, h: 130, color: RED, at: 0.2, grow: true, sfx: 'pop' });
    small(s, '$46,702', { x: L + 28, y: 785, size: 60, color: CREAM, at: 0.5 });
    small(s, 'Buy', { y: 900, size: 42, color: INK, at: '#keep' });
    rect(s, { x: L, y: 930, w: 39495 * PX, h: 130, color: INK, at: '#keep', grow: true, sfx: 'pop' });
    small(s, '$39,495', { x: L + 28, y: 995, size: 60, color: CREAM, at: s.time('#keep') + 0.3 });
    rect(s, { x: L + 39495 * PX, y: 930, w: W - 39495 * PX, h: 130, stroke: RED, sw: 4, at: '#less' });
    small(s, '$7,207 less', { x: R, y: 1110, size: 44, color: RED, align: 'right', at: '#less' });
    small(s, '$45,000 less the oven’s value after 5 years\n(say $8,000), counted in today’s money', { y: 1200, size: 34, color: GREY, at: s.time('#keep') + 0.8 });
  },

  cta(s) {
    ctaBook(s, 3);
  },
};
