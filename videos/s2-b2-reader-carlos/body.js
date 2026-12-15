// Series 2, video 11. Reader quote, word for word: Carlos E., hardware store owner
// (cleared for ads; "Received a free copy before launch" stays on screen).
// Book 2, chapter 11 "The True Cost of a Discount": Cobalt & Thread's 20% scarf sale.
// Normal weekend 20, sale weekend 34 (+70%): 20 anyway, 8 pulled forward, 6 extra.
// Month's gross profit -$144. Needed 14 truly extra to break even.

const KICK = 'Book 2 · Reader story';
const Q1 = '“I used to run sales with no idea what they cost me.”';
const Q2 = '“The discounts chapter shows how many extra sales you need before a discount even breaks even. This spring I ran a smaller sale and made more than last year.”';

function byline(s, at = -1) {
  small(s, 'Carlos E., hardware store owner', { y: 1200, size: 42, color: INK, at });
  small(s, 'Received a free copy before launch', { y: 1258, size: 36, color: GREY, at });
}

function squares(s, { n, y, per = 10, sq = 70, gap = 14, color, stroke = false, at, step = 0.03, from = 0 }) {
  for (let i = 0; i < n; i++) {
    const k = from + i;
    const x = L + (k % per) * (sq + gap), yy = y + Math.floor(k / per) * (sq + gap);
    const t = at === -1 ? -1 : s.time(at) + i * step;
    if (stroke) rect(s, { x, y: yy, w: sq, h: sq, stroke: INK, sw: 4, at: t });
    else rect(s, { x, y: yy, w: sq, h: sq, color, at: t, sfx: i === 0 && at !== -1 ? 'pop' : null });
  }
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    rect(s, { x: L, y: TOP + 90, w: 14, h: 70, color: MUSTARD, at: -1 });
    serif(s, Q1, { x: L, y: TOP + 200, size: 76, weight: 600, color: INK, valign: 'top', at: -1 });
    s.icon('tag', { x: CX, y: 930, size: 200, color: INK, at: '#quote' });
    byline(s);
  },

  example(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'A *20% off* scarf sale', { y: TOP + 80, size: 96, at: 0 });
    small(s, 'Normal weekend: 20 scarves', { y: 630, size: 40, color: INK, at: '#sold' });
    rect(s, { x: L, y: 670, w: W * 20 / 34, h: 110, color: SAND, at: '#sold', grow: true });
    small(s, 'Sale weekend: 34 scarves, +70%', { y: 830, size: 40, color: INK, at: s.time('#sold') + 0.5 });
    rect(s, { x: L, y: 870, w: W, h: 110, color: MUSTARD, at: s.time('#sold') + 0.5, grow: true, sfx: 'pop' });
    statBlock(s, { y: 1030, h: 210, color: RED, label: 'Gross profit for the month', value: '−$144', at: '#less' });
  },

  why(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Most would have paid *full price*.', { y: TOP + 80, size: 84, at: 0 });
    squares(s, { n: 20, y: 580, color: INK, at: 0.2 });
    squares(s, { n: 8, y: 580, from: 20, color: GREY, at: 1.0 });
    rect(s, { x: L, y: 836, w: 30, h: 30, color: INK, at: 0.2 });
    small(s, 'Bought anyway: 20', { x: L + 44, y: 851, size: 38, color: INK, at: 0.2 });
    rect(s, { x: L + 500, y: 836, w: 30, h: 30, color: GREY, at: 1.0 });
    small(s, 'Bought early: 8', { x: L + 544, y: 851, size: 38, color: INK, at: 1.0 });
    small(s, 'Extra sales needed to break even: 14', { y: 950, size: 40, color: INK, at: '#need' });
    squares(s, { n: 14, y: 1000, per: 14, sq: 54, gap: 7, stroke: true, at: '#need', step: 0.02 });
    squares(s, { n: 6, y: 1000, per: 14, sq: 54, gap: 7, color: MUSTARD, at: '#six', step: 0.08 });
    small(s, 'The sale got 6', { y: 1110, size: 44, color: RED, at: '#six' });
  },

  change(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    rect(s, { x: L, y: TOP + 90, w: 14, h: 70, color: MUSTARD, at: 0 });
    serif(s, Q2, { x: L, y: TOP + 200, size: 58, weight: 600, color: INK, valign: 'top', at: 0.1, mark: RED });
    byline(s);
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 2, 'Chapter 11: The True Cost of a Discount', 'Worksheet B.3: Discount Break-Even', { at: 'Book' });
    small(s, 'Carlos E., hardware store owner', { y: 1200, size: 42, color: INK, at: 0 });
    small(s, 'Received a free copy before launch', { y: 1258, size: 40, color: INK, at: 0 });
  },

  end(s) {
    endBook2(s, 2);
  },
};
