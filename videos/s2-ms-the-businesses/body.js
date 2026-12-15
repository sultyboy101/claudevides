// Series 2, video 20. The Money Set's made-up businesses that recur across the books
// (Book 1 preface: "Some of them come back across several chapters"). Sam's coffee cart:
// statements in Book 1, owner's time in Book 2 (2.5), extra loan payment in Book 3 (4.5).
// Hearth Bakery: monthly statements and cash forecast in Book 1, sourdough pricing in
// Book 2 (ch 2, 12), the third oven in Book 3 (ch 10, 11). Worksheet Pack: "built to be
// read in order, from Book 1 to Book 3".

const KICK = 'The Money Set · Inside the books';
const BIZ = [
  ['coffee', 'Sam’s\ncoffee cart'],
  ['croissant', 'Hearth\nBakery'],
  ['shirt', 'Cobalt &\nThread'],
  ['lamp', 'Harbor\nLighting'],
  ['warehouse', 'Northgate\nSupply'],
  ['pen-tool', 'Maria’s\nstudio'],
];
const TW = (W - 48) / 3, TH = 250;

function tiles(s, { at = -1, hi = null, hiAt = -1 } = {}) {
  BIZ.forEach(([ic, lab], i) => {
    const x = L + (i % 3) * (TW + 24), y = 610 + Math.floor(i / 3) * (TH + 24);
    const on = hi && hi.includes(i);
    const t = at === -1 ? -1 : s.time(at) + i * 0.2;
    const out = on ? hiAt : undefined;
    rect(s, { x, y, w: TW, h: TH, color: SAND, at: t, out });
    s.icon(ic, { x: x + TW / 2, y: y + 80, size: 90, color: INK, at: t, out });
    s.text(lab, { x: x + TW / 2, y: y + 180, align: 'center', size: 40, font: 'display', color: INK, at: t, out, lineHeight: 1.05, sfx: false });
    if (on) {
      const h = s.time(hiAt) + (i - 2) * 0.25;
      rect(s, { x, y, w: TW, h: TH, color: INK, at: h, sfx: 'pop' });
      s.icon(ic, { x: x + TW / 2, y: y + 80, size: 90, color: CREAM, at: h });
      s.text(lab, { x: x + TW / 2, y: y + 180, align: 'center', size: 40, font: 'display', color: CREAM, at: h, lineHeight: 1.05, sfx: false });
    }
  });
}

function thread(s, name, icon, steps) {
  s.camera([]);
  kicker(s, 0, KICK, { at: -1 });
  s.icon(icon, { x: L + 60, y: TOP + 150, size: 110, color: INK, at: 0 });
  head(s, name, { x: L + 150, y: TOP + 100, size: 84, maxWidth: W - 150, at: 0 });
  steps.forEach(([n, str, at], i) => {
    const y = 620 + i * 190;
    rect(s, { x: L, y, w: 16, h: 150, color: BOOKS[n].color, at });
    small(s, `Book ${n}`, { x: L + 44, y: y + 30, size: 40, color: GREY, at });
    serif(s, str, { x: L + 44, y: y + 62, size: 50, weight: 600, color: INK, maxWidth: W - 44, valign: 'top', at });
  });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Same businesses, *every book*', { y: TOP + 80, size: 84, at: -1 });
    tiles(s, { at: 0.3 });
  },

  cart(s) {
    thread(s, 'Sam’s *coffee cart*', 'coffee', [
      [1, 'Builds its first financial statements', 0.2],
      [2, 'Counts what the owner’s own time is worth', s.time('#loan') - 0.6],
      [3, 'Pays down its cart loan early', '#loan'],
    ]);
  },

  bakery(s) {
    thread(s, 'Rosa’s *Hearth Bakery*', 'croissant', [
      [1, 'Plans its cash week by week', 0.2],
      [2, 'Prices its sourdough', 'Book'],
      [3, 'Weighs buying a third oven', '#oven'],
    ]);
  },

  more(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'And *four more*', { y: TOP + 80, size: 100, at: 0 });
    tiles(s, { hi: [2, 3, 4, 5], hiAt: 'clothing' });
  },

  why(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Built to be read *in order*', { y: TOP + 80, size: 92, at: 0 });
    [1, 2, 3].forEach((n, i) => {
      cover(s, n, { x: L + 130 + i * 302, y: 820, w: 230, at: s.time('#joined') + i * 0.4 });
      if (i < 2) s.icon('arrow-right', { x: L + 281 + i * 302, y: 820, size: 60, color: INK, at: s.time('#joined') + i * 0.4 + 0.2 });
    });
    serif(s, 'Book 1, then Book 2, then Book 3, each building on the one before.', { x: L, y: 1050, size: 48, weight: 600, color: INK, valign: 'top', at: s.time('#joined') + 1.2 });
  },

  end(s) {
    endSet2(s);
  },
};
