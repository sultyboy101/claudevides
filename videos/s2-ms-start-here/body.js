// Series 2, video 19. The Money Set Worksheet Pack, "Start here" page: eight problems,
// each pointing to a chapter and a worksheet. Rows used: profit but short of cash
// (Book 1 ch 11, B.3 13-Week Cash Forecast); a sale or discount (Book 2 ch 11,
// B.3 Discount Break-Even); offered a loan (Book 3 ch 5 and 6, B.2 Borrowing Offer
// Comparison and B.3 Can the Business Afford the Loan?).

const KICK = 'The Money Set · Start here';
const PROBLEMS = [
  'I make a profit but I’m always short of cash.',
  'I don’t know how much I have to sell.',
  'I’m writing a budget for next year.',
  'I’m not sure my prices leave enough profit.',
  'I’m planning a sale or a discount.',
  'I want to raise my prices.',
  'I’ve been offered a loan.',
  'I need to show a purchase will pay for itself.',
];

function route(s, n, problem, read, fill, { readAt, fillAt }) {
  s.camera([]);
  kicker(s, 0, KICK, { at: -1 });
  small(s, 'Your problem', { y: TOP + 110, size: 40, color: GREY, at: 0 });
  head(s, problem, { y: TOP + 160, size: 76, at: 0, mark: RED });
  rule(s, { y: 700, at: readAt });
  cover(s, n, { x: L + 120, y: 940, w: 230, at: readAt });
  const tx = L + 280;
  small(s, 'Read first', { x: tx, y: 770, size: 40, color: GREY, at: readAt });
  serif(s, read, { x: tx, y: 800, size: 46, weight: 600, color: INK, maxWidth: R - tx, valign: 'top', at: readAt });
  small(s, 'Then fill in', { x: tx, y: 1050, size: 40, color: GREY, at: fillAt });
  serif(s, fill, { x: tx, y: 1080, size: 46, weight: 600, color: RED, maxWidth: R - tx, valign: 'top', at: fillAt });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Three books. Start with *your problem*.', { y: TOP + 80, size: 88, at: -1 });
    [1, 2, 3].forEach((n, i) => cover(s, n, { x: L + 140 + i * 292, y: 820, w: 250, at: 0.3 + i * 0.25 }));
    small(s, 'No need to begin on page one', { x: CX, y: 1100, size: 48, color: INK, align: 'center', at: '#quick' });
  },

  page(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, '*Start here*', { y: TOP + 80, size: 100, at: 'Start' });
    small(s, 'From the Worksheet Pack', { y: 510, size: 40, color: GREY, at: 0.2 });
    PROBLEMS.forEach((p, i) => {
      const y = 620 + i * 80;
      const t = s.time('#problems') + i * 0.18;
      rect(s, { x: L, y: y - 26, w: 52, h: 52, color: i % 3 === 0 ? GREEN : i % 3 === 1 ? MUSTARD : RED, at: t });
      small(s, `${i + 1}`, { x: L + 26, y, size: 34, color: i % 3 === 1 ? INK : CREAM, align: 'center', at: t });
      serif(s, p, { x: L + 76, y, size: 40, color: INK, at: t });
    });
  },

  cash(s) {
    route(s, 1, 'Profit, but always *short of cash*?', 'Book 1, Chapter 11: Why Profitable Businesses Run Out of Cash', 'Worksheet B.3: 13-Week Cash Forecast', { readAt: '#read', fillAt: '#fill' });
  },

  sale(s) {
    route(s, 2, 'Planning a *sale*?', 'Book 2, Chapter 11: The True Cost of a Discount', 'Worksheet B.3: Discount Break-Even', { readAt: '#discount', fillAt: '#ws' });
  },

  loan(s) {
    route(s, 3, 'Offered a *loan*?', 'Book 3, Chapter 5: The True Cost of Borrowing, then Chapter 6', 'Worksheet B.2: Borrowing Offer Comparison', { readAt: '#borrow', fillAt: '#compare' });
  },

  end(s) {
    endSet2(s);
  },
};
