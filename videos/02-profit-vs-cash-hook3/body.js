// Hook variant (mistake) of 02-profit-vs-cash: only the hook differs.
// Book 1: profit vs cash. A month calendar: sale on day 1, bills on day 15, cash on day 30.

const COLS = 6;
const CW = 134;
const CH = 92;
const GAP = 12;

function cell(d, top) {
  const col = (d - 1) % COLS;
  const row = Math.floor((d - 1) / COLS);
  return { x: L + col * (CW + GAP), y: top + row * (CH + GAP) };
}

// The month grid. marks: { day: { color, word, at } }.
function month(s, { top, at, marks = {}, wait = null }) {
  for (let d = 1; d <= 30; d++) {
    const { x, y } = cell(d, top);
    const m = marks[d];
    rect(s, { x, y, w: CW, h: CH, color: SAND, at });
    small(s, String(d), { x: x + 16, y: y + 26, size: 26, color: GREY, at, out: m ? m.at : undefined });
    if (m) {
      rect(s, { x, y, w: CW, h: CH, color: m.color, at: m.at, sfx: 'pop' });
      small(s, String(d), { x: x + 16, y: y + 26, size: 26, color: CREAM, at: m.at });
      small(s, m.word, { x: x + CW / 2, y: y + 62, size: 34, color: CREAM, align: 'center', at: m.at });
    }
  }
  if (wait) {
    // An ink outline around the days the cash is still out.
    for (let d = 2; d <= 29; d++) {
      const { x, y } = cell(d, top);
      rect(s, { x: x + 3, y: y + 3, w: CW - 6, h: CH - 6, stroke: GREY, sw: 3, at: wait });
    }
  }
}

export default {
  hook(s) {
    s.camera([]);
    small(s, 'The cash mistake', { y: TOP + 24, size: 44, color: RED, at: -1 });
    head(s, 'Profit means *cash*?', { y: TOP + 80, size: 104, at: -1 });
    const y = 640;
    rect(s, { x: L, y, w: W / 2 - 12, h: 420, color: GREEN, at: 'profit', sfx: 'pop' });
    small(s, 'Profit', { x: L + 36, y: y + 70, size: 44, color: CREAM, at: 'profit' });
    head(s, 'Counted', { x: L + 36, y: y + 200, size: 66, color: CREAM, at: 'profit', maxWidth: W / 2 - 60 });
    rect(s, { x: L + W / 2 + 12, y, w: W / 2 - 12, h: 420, color: RED, at: 'bank', sfx: 'pop' });
    small(s, 'Cash', { x: L + W / 2 + 48, y: y + 70, size: 44, color: CREAM, at: 'bank' });
    head(s, 'Not yet', { x: L + W / 2 + 48, y: y + 200, size: 66, color: CREAM, at: 'bank', maxWidth: W / 2 - 60 });
  },

  calendar(s) {
    s.camera([]);
    head(s, 'Profit now. *Cash* later.', { y: TOP + 10, size: 96, at: 0 });
    const top = 560;
    month(s, {
      top,
      at: 0,
      marks: {
        1: { color: GREEN, word: 'Sale', at: 'profit' },
        15: { color: RED, word: 'Bills', at: '#bills' },
        30: { color: GREEN, word: 'Cash', at: '30 days' },
      },
      wait: 'later',
    });
    small(s, 'Stock: paid for before it sells', { y: 520, size: 34, color: RED, at: '#stock' });
    bookRow(s, 1, 'Why profitable businesses run out of cash is in Business Finance & Cash Flow Made Clear, Book 1.', { y: 1110, at: '#bills' });
  },

  end(s) {
    endBook(s, 1);
  },
};
