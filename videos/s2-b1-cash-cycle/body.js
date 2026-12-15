// Remake, video 05. Book 1, chapter 12.1: Northgate's cash conversion cycle.
// Inventory days 87.4 + DSO 37.7 - DPO 44.9 = 80.2 days. Targets DSO 32 and
// inventory days 75 release about $92,100 (more than a year of net income).

const KICK = 'Cash conversion cycle';
const D = (d) => L + (W * d) / 125.1;
const Y = 700, H = 150;

function track(s, { at = -1, stockAt = -1, custAt = -1 }) {
  rect(s, { x: L, y: Y, w: D(87.4) - L, h: H, color: MUSTARD, at: stockAt, grow: stockAt !== -1, sfx: stockAt === -1 ? null : 'pop' });
  s.text('Stock 87 days', { x: L + 24, y: Y + H / 2, align: 'left', size: 46, font: 'display', color: INK, at: stockAt === -1 ? -1 : s.time(stockAt) + 0.2, sfx: false });
  rect(s, { x: D(87.4), y: Y, w: R - D(87.4), h: H, color: SAND, at: custAt, grow: custAt !== -1, sfx: custAt === -1 ? null : 'pop' });
  s.text('38', { x: D(87.4) + 22, y: Y + H / 2, align: 'left', size: 46, font: 'display', color: INK, at: custAt === -1 ? -1 : s.time(custAt) + 0.2, sfx: false });
  small(s, 'Day 0', { x: L, y: Y - 40, size: 36, color: GREY, at });
  small(s, 'Day 125: cash in', { x: R, y: Y - 40, size: 36, color: INK, align: 'right', at: custAt });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'How long is your cash *tied up*?', { y: TOP + 80, size: 92, at: -1 });
    s.icon('hourglass', { x: CX, y: 930, size: 260, color: INK, at: 0.4, out: '#name' });
    rect(s, { x: L, y: 680, w: W, h: 150, color: INK, at: '#name', grow: true, sfx: 'pop' });
    s.text('Cash conversion cycle', { x: L + 36, y: 755, align: 'left', size: 56, font: 'display', color: CREAM, at: s.time('#name') + 0.2, sfx: false });
    bigCount(s, 80, { from: 0, y: 870, size: 260, color: RED, at: '#eighty', dur: 1.0 });
    small(s, 'days at Northgate Supply', { x: L, y: 1170, size: 52, color: RED, at: '#eighty' });
  },

  cycle(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Where the *80 days* come from', { y: TOP + 80, size: 92, at: 0 });
    track(s, { at: 0.2, stockAt: '87', custAt: '#pay' });
    rect(s, { x: L, y: Y + H + 30, w: D(44.9) - L, h: 90, color: GREEN, at: '#sup', grow: true, sfx: 'pop' });
    s.text('45', { x: L + 20, y: Y + H + 75, align: 'left', size: 46, font: 'display', color: CREAM, at: s.time('#sup') + 0.2, sfx: false });
    small(s, 'Suppliers paid', { x: L, y: Y + H + 160, size: 38, color: GREEN, at: '#sup' });
    rect(s, { x: D(44.9), y: Y + H + 30, w: R - D(44.9), h: 90, color: RED, at: s.time('45') + 0.6, grow: true, sfx: 'pop' });
    s.text('80 days', { x: D(44.9) + 20, y: Y + H + 75, align: 'left', size: 46, font: 'display', color: CREAM, at: s.time('45') + 0.8, sfx: false });
    small(s, 'Your own cash', { x: R, y: Y + H + 160, size: 38, color: RED, align: 'right', at: s.time('45') + 0.8 });
    small(s, '87.4 + 37.7 − 44.9 = 80.2 days', { y: 1160, size: 46, color: INK, at: s.time('45') + 1.2 });
  },

  release(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Shorten the *cycle*.', { y: TOP + 80, size: 100, mark: GREEN, at: 0 });
    calcRow(s, 'Customers pay in', '38 → 32 days', { y: 670, at: 'collections', size: 50 });
    rule(s, { y: 730, color: SAND, at: 'collections' });
    calcRow(s, 'Stock on the shelf', '87 → 75 days', { y: 790, at: 'stock', size: 50 });
    small(s, 'Cash freed', { y: 910, size: 44, color: INK, at: 'free' });
    bigCount(s, 92100, { from: 0, prefix: '$', y: 950, size: 190, color: GREEN, at: 'free', dur: 1.3 });
    small(s, 'More than a full year of net income', { y: 1200, size: 44, color: INK, at: s.time('free') + 1.4 });
  },

  cta(s) {
    ctaBook(s, 1);
  },
};
