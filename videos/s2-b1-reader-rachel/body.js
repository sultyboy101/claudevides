// Series 2, video 06. Reader quote, used word for word: Rachel D., event planner
// (cleared for ads Dec 13; "Received a free copy before launch" stays on screen).
// Book 1, chapter 12.2 "Getting Paid Faster": invoice the same day; take deposits.

const KICK = 'Book 1 · Reader story';
const Q1 = '“My business made a profit every month and I still struggled to pay my bills. Chapter one finally explained why.”';
const Q2 = '“The part on getting paid faster had steps I used the same week. Now I invoice the day an event ends, and big bookings need a deposit.”';

function byline(s, at = -1) {
  small(s, 'Rachel D., event planner', { y: 1200, size: 42, color: INK, at });
  small(s, 'Received a free copy before launch', { y: 1258, size: 36, color: GREY, at });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Profit every month.\n*Bills* still hard to pay.', { y: TOP + 80, size: 92, at: -1 });
    s.icon('calendar-check', { x: CX, y: 930, size: 240, color: GREEN, at: 0.4 });
    byline(s);
  },

  quote(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    rect(s, { x: L, y: TOP + 90, w: 14, h: 70, color: GREEN, at: 0 });
    serif(s, Q1, { x: L, y: TOP + 190, size: 60, weight: 600, color: INK, valign: 'top', at: 0.2 });
    serif(s, Q2.split('. Now')[0] + '.”', { x: L, y: 860, size: 52, color: BODY, valign: 'top', at: '#steps' });
    byline(s);
  },

  change(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Two changes', { y: TOP + 80, size: 100, mark: GREEN, at: 0 });
    rect(s, { x: L, y: 560, w: W, h: 230, color: GREEN, at: 'invoices', grow: true, sfx: 'pop' });
    s.icon('receipt', { x: L + 110, y: 675, size: 120, color: CREAM, at: s.time('invoices') + 0.2 });
    s.text('Invoice the day\nan event ends', { x: L + 210, y: 675, align: 'left', size: 56, font: 'display', color: CREAM, at: s.time('invoices') + 0.2, sfx: false, lineHeight: 1.1 });
    rect(s, { x: L, y: 830, w: W, h: 230, color: INK, at: '#deposit', grow: true, sfx: 'pop' });
    s.icon('wallet', { x: L + 110, y: 945, size: 120, color: CREAM, at: s.time('#deposit') + 0.2 });
    s.text('A deposit on\nbig bookings', { x: L + 210, y: 945, align: 'left', size: 56, font: 'display', color: CREAM, at: s.time('#deposit') + 0.2, sfx: false, lineHeight: 1.1 });
    byline(s);
  },

  rule(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Invoice the *same day*.', { y: TOP + 80, size: 100, mark: GREEN, at: 0 });
    const n = 7, gap = 14, bw = (W - gap * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      rect(s, { x: L + i * (bw + gap), y: 620, w: bw, h: bw, color: i === 0 ? GREEN : SAND, at: s.time('#day') + i * 0.25, sfx: i === 0 ? 'pop' : null });
      small(s, i === 0 ? 'Sent' : `+${i}`, { x: L + i * (bw + gap) + bw / 2, y: 620 + bw / 2, size: 36, color: i === 0 ? CREAM : INK, align: 'center', at: s.time('#day') + i * 0.25 });
    }
    serif(s, 'Each day an invoice waits to be sent adds a day before the cash comes in.', { x: L, y: 820, size: 50, weight: 600, color: INK, valign: 'top', at: 'adds' });
    small(s, 'Book 1, section 12.2: Getting Paid Faster', { y: 1080, size: 40, color: GREY, at: 'paid' });
    byline(s);
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 1, 'Chapter 12: Managing Cash Day to Day', null, { at: 'Book' });
    small(s, 'Rachel D., event planner', { y: 1200, size: 42, color: INK, at: 0 });
    small(s, 'Received a free copy before launch', { y: 1258, size: 40, color: INK, at: 0 });
  },

  end(s) {
    endBook2(s, 1);
  },
};
