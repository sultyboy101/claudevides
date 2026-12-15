// 15-second cut of 04-add-on-rate.
// Book 3: add-on rate vs true rate. 6.9% add-on on $50,000 over 5 years is a
// true rate of about 12.3%, close to double.

const SCALE = W / 12.3;

function rateBar(s, { y, rate, color, text, label, at, out, grow = true }) {
  small(s, label, { y: y - 38, at });
  rect(s, { x: L, y, w: rate * SCALE, h: 170, color, at, out, grow: at === -1 ? false : grow, sfx: at === -1 ? null : 'pop' });
  small(s, text, { x: L + 30, y: y + 85, size: 64, color: CREAM, at: at === -1 ? -1 : s.time(at) + 0.25, out });
}

export default {
  hook(s) {
    s.camera([]);
    head(s, '*6.9%* sounds cheap.', { y: TOP + 10, size: 96, mark: GREEN, at: -1 });
    rateBar(s, { y: 700, rate: 6.9, color: GREEN, text: '6.9%', label: 'Quoted add-on rate', at: -1 });
    small(s, 'True rate', { y: 962, at: '#really' });
    rect(s, { x: L, y: 1000, w: W, h: 170, stroke: GREY, sw: 4, at: '#really', sfx: 'pop' });
    head(s, '?', { x: L + 30, y: 1030, size: 110, color: GREY, at: '#really' });
  },

  rates(s) {
    s.camera([]);
    head(s, 'Add-on 6.9%. True rate *12.3%*.', { y: TOP + 10, size: 90, at: 0 });
    small(s, '$50,000 over 5 years', { y: 560, color: INK, at: '$50,000' });
    rateBar(s, { y: 700, rate: 6.9, color: GREEN, text: '6.9%', label: 'Quoted add-on rate', at: -1 });
    rateBar(s, { y: 1000, rate: 12.3, color: RED, text: 'About 12.3%', label: 'True rate', at: '#true' });
    // A second 6.9% outline next to the first shows "close to double".
    rect(s, { x: L + 6.9 * SCALE, y: 700, w: Math.min(6.9 * SCALE, W - 6.9 * SCALE), h: 170, stroke: GREEN, sw: 6, at: '#double', sfx: 'pop' });
    small(s, 'Nearly 2x', { x: R, y: 1235, size: 52, color: RED, align: 'right', at: '#double' });
  },

  end(s) {
    endBook(s, 3);
  },
};
