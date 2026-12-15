// The just 5% loan, motion version (15 s). Book 3, chapter 5 (fictional
// example). The borrowed amount counts up to what is paid back while a red
// chunk grows on the bar, then the true rate is circled (references/NOTES.md
// techniques 1, 4 and 6). $25,000 is $125,000 minus $100,000.

const BASE_Y = 1150;
const PX = 52;
const BW = 240;
const BG = 72;
const col = (i) => L + i * (BW + BG);

function offer(s, i, { rate, text, color, name, at }) {
  const h = rate * PX;
  rect(s, { x: col(i), y: BASE_Y - h, w: BW, h, color, at, grow: at === -1 ? false : 'up', sfx: at === -1 ? null : 'pop' });
  small(s, text, { x: col(i) + BW / 2, y: BASE_Y - h + 50, size: 50, color: CREAM, align: 'center', at: at === -1 ? -1 : s.time(at) + 0.3 });
  if (name) small(s, name, { x: col(i) + BW / 2, y: BASE_Y + 46, size: 34, color: INK, align: 'center', at });
}

export default {
  hook(s) {
    s.camera([]);
    head(s, 'Which loan is *cheapest*?', { y: TOP + 10, size: 96, mark: GREEN, at: -1 });
    small(s, 'Quoted rates', { y: 560, at: -1 });
    rule(s, { y: BASE_Y, h: 4, at: -1 });
    offer(s, 1, { rate: 8.0, text: '8.0%', color: GREY, name: 'Bank loan', at: -1 });
    offer(s, 2, { rate: 7.25, text: '7.25%', color: GREY, name: 'Bank loan', at: -1 });
    offer(s, 0, { rate: 5, text: '5%', color: GREEN, name: 'Online lender', at: 'cheapest' });
  },

  cost(s) {
    s.camera([]);
    head(s, 'What "just 5%" *costs*.', { y: TOP + 10, size: 92, at: 0 });
    small(s, '$100,000 over 5 years at 5% add-on', { y: 515, size: 36, color: INK, at: '#borrow' });
    small(s, 'Borrowed', { y: 590, at: '#borrow', out: '#back' });
    small(s, 'Paid back', { y: 590, color: RED, at: '#back' });
    head(s, '$100,000', { y: 625, size: 150, at: '#borrow', out: '#back' });
    bigCount(s, 125000, { from: 100000, prefix: '$', y: 625, size: 150, color: RED, at: '#back', dur: 1.0 });
    const bw = (W * 100) / 125;
    rect(s, { x: L, y: 800, w: bw, h: 130, color: SAND, at: '#borrow', grow: true });
    small(s, '$100,000 borrowed', { x: L + 28, y: 865, size: 40, color: INK, at: '#borrow' });
    rect(s, { x: L + bw, y: 800, w: W - bw, h: 130, color: RED, at: '#back', grow: true, sfx: 'pop' });
    rect(s, { x: L, y: 800, w: W, h: 130, stroke: INK, at: '#borrow' });
    small(s, '+$25,000', { x: R, y: 960, size: 44, color: RED, align: 'right', at: s.time('#back') + 0.4 });
    small(s, 'True rate', { y: 995, at: '#true' });
    head(s, '9.55%', { y: 1045, size: 160, color: RED, at: '9.55%' });
    drawCircle(s, { x: L + 255, y: 1132, rx: 300, ry: 90, at: s.time('9.55%') + 0.2 });
    small(s, 'The most expensive of the three offers', { y: 1268, size: 36, color: INK, at: s.time('9.55%') + 0.6 });
  },

  end(s) {
    endBook(s, 3);
  },
};
