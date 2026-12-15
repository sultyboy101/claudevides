// Series 2, video 05. Book 1, chapter 12.1: Northgate's cash conversion cycle.
// Inventory days 87.4 + DSO 37.7 - DPO 44.9 = 80.2 days. Targets DSO 32 and
// inventory days 75 release about $92,100 (more than a year of net income).

const KICK = 'Book 1 · Cash cycle';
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
    head(s, 'How long is your cash *tied up*?', { y: TOP + 80, size: 100, at: -1 });
    bigCount(s, 80, { from: 0, y: 700, size: 300, color: RED, at: '#eighty', dur: 1.1 });
    small(s, 'days', { x: L, y: 1010, size: 72, color: RED, at: '#eighty' });
    s.icon('package', { x: R - 120, y: 1170, size: 160, color: INK, at: 0.5 });
    serif(s, 'Northgate Supply, a distributor you follow through Book 1', { x: L, y: 1170, size: 40, color: BODY, maxWidth: W - 280, at: 0.5 });
  },

  stock(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Shelf, then *invoice*', { y: TOP + 80, size: 100, at: 0 });
    track(s, { at: 0.2, stockAt: '87', custAt: '#pay' });
    serif(s, 'Stock waits about 87 days to sell.\nCustomers take about 38 days to pay.', { x: L, y: 960, size: 46, valign: 'top', color: INK, at: s.time('#pay') + 0.8 });
  },

  supplier(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Suppliers wait *45 days*.', { y: TOP + 80, size: 100, mark: GREEN, at: 0 });
    track(s, {});
    rect(s, { x: L, y: Y + H + 30, w: D(44.9) - L, h: 90, color: GREEN, at: '45', grow: true, sfx: 'pop' });
    s.text('45', { x: L + 20, y: Y + H + 75, align: 'left', size: 46, font: 'display', color: CREAM, at: s.time('45') + 0.2, sfx: false });
    small(s, 'Suppliers paid', { x: L, y: Y + H + 160, size: 38, color: GREEN, at: '45' });
    rect(s, { x: D(44.9), y: Y + H + 30, w: R - D(44.9), h: 90, color: RED, at: '#gap', grow: true, sfx: 'pop' });
    s.text('80 days', { x: D(44.9) + 20, y: Y + H + 75, align: 'left', size: 46, font: 'display', color: CREAM, at: s.time('#gap') + 0.2, sfx: false });
    small(s, 'Your own cash', { x: R, y: Y + H + 160, size: 38, color: RED, align: 'right', at: '#gap' });
    small(s, '87.4 + 37.7 − 44.9 = 80.2 days', { y: 1160, size: 46, color: INK, at: s.time('#gap') + 1.2 });
  },

  release(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Shorten the *cycle*.', { y: TOP + 80, size: 100, mark: GREEN, at: 0 });
    calcRow(s, 'Customers pay in', '38 → 32 days', { y: 600, at: 'collections', size: 50 });
    rule(s, { y: 660, color: SAND, at: 'collections' });
    calcRow(s, 'Stock on the shelf', '87 → 75 days', { y: 720, at: 'stock', size: 50 });
    small(s, 'Cash freed', { y: 850, size: 44, color: INK, at: '#free' });
    bigCount(s, 92100, { from: 0, prefix: '$', y: 890, size: 190, color: GREEN, at: '#free', dur: 1.3 });
    small(s, 'More than a full year of net income', { y: 1150, size: 44, color: INK, at: 'year' });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 1, 'Chapter 12: Managing Cash Day to Day', 'Section 12.1: the cash conversion cycle, with the three measures behind it.', { at: 0, extraAt: '#own' });
  },

  end(s) {
    endBook2(s, 1);
  },
};
