// 30-second version of 03-just-5-percent: one more worked step.
// Book 3, chapter 5 (fictional example): three loan offers. The online lender's
// "just 5%" add-on rate is the lowest quote but a 9.55% true rate.

const BASE_Y = 1150; // bottom of the bars
const PX = 52; // pixels per percentage point
const BW = 240; // bar width
const BG = 72; // gap between bars

function col(i) {
  return L + i * (BW + BG);
}

// One loan offer: a square bar with its rate on it and its name under it.
function offer(s, i, { rate, text, color, name, at, out, grow = 'up', textColor = CREAM }) {
  const h = rate * PX;
  rect(s, { x: col(i), y: BASE_Y - h, w: BW, h, color, at, out, grow: at === -1 ? false : grow, sfx: at === -1 ? null : 'pop' });
  small(s, text, { x: col(i) + BW / 2, y: BASE_Y - h + 50, size: 50, color: textColor, align: 'center', at: at === -1 ? -1 : s.time(at) + 0.3, out });
  if (name) small(s, name, { x: col(i) + BW / 2, y: BASE_Y + 46, size: 34, color: INK, align: 'center', at });
}

function quotes(s, at) {
  rule(s, { y: BASE_Y, h: 4, at });
  offer(s, 1, { rate: 8.0, text: '8.0%', color: GREY, name: 'Bank loan', at });
  offer(s, 2, { rate: 7.25, text: '7.25%', color: GREY, name: 'Bank loan', at });
}

export default {
  hook(s) {
    s.camera([]);
    head(s, 'Which loan is *cheapest*?', { y: TOP + 10, size: 96, mark: GREEN, at: -1 });
    small(s, 'Quoted rates', { y: 560, at: -1 });
    quotes(s, -1);
    offer(s, 0, { rate: 5, text: '5%', color: GREEN, name: 'Online lender', at: 'cheapest' });
  },

  offers(s) {
    s.camera([]);
    head(s, '"Just 5%" is really *9.55%*.', { y: TOP + 10, size: 92, at: 0 });
    small(s, '$100,000 over 5 years, 5% add-on, no fee', { y: 520, size: 36, color: INK, at: '$100,000' });
    small(s, 'Paid back: $125,000 ($2,083.33 a month)', { y: 575, size: 36, color: INK, at: '#total' });
    quotes(s, -1);
    offer(s, 0, { rate: 5, text: '5%', color: GREEN, name: 'Online lender', at: -1, out: '#true' });
    offer(s, 0, { rate: 9.55, text: '9.55%', color: RED, at: '#true' });
    small(s, 'True rate', { x: col(0) + BW / 2, y: BASE_Y - 9.55 * PX + 108, size: 32, color: CREAM, align: 'center', at: s.time('#true') + 0.4 });
    small(s, 'Costs the most of the three', { x: col(0), y: BASE_Y + 110, size: 40, color: RED, at: '#most' });
  },

  check(s) {
    s.camera([]);
    head(s, 'Check the *math*.', { y: TOP + 10, size: 96, at: 0 });
    small(s, 'Monthly payment', { y: 560, at: '#month' });
    head(s, '$2,083.33', { y: 600, size: 110, at: '#month' });
    small(s, 'For 60 months (5 years)', { y: 790, at: '#months' });
    head(s, '× 60', { y: 830, size: 110, at: '#months' });
    rule(s, { y: 990, at: '#total' });
    small(s, 'Paid back on a $100,000 loan', { y: 1040, at: '#total' });
    head(s, '*$125,000*', { y: 1080, size: 130, at: '#total' });
  },

  end(s) {
    endBook(s, 3);
  },
};
