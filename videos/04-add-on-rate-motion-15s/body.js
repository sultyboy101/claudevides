// Add-on rates, motion version (15 s). Book 3: 6.9% add-on on $50,000 over
// 5 years is a true rate of about 12.3%, close to double. The quoted rate
// counts up to the true rate and the bar doubles.

const PT = W / 13.8; // two 6.9% bars fill the width

export default {
  hook(s) {
    s.camera([]);
    head(s, '*6.9%* sounds cheap.', { y: TOP + 10, size: 96, mark: GREEN, at: -1 });
    small(s, 'Quoted add-on rate', { y: 560, color: INK, at: -1 });
    head(s, '6.9%', { y: 600, size: 230, color: GREEN, at: -1 });
    head(s, 'Is it?', { y: 900, size: 120, color: GREY, at: '#really' });
  },

  rates(s) {
    s.camera([]);
    head(s, 'The true rate is *12.3%*.', { y: TOP + 10, size: 92, at: '12.3%' });
    small(s, '$50,000 over 5 years', { y: 500, color: INK, at: '#loan' });
    small(s, 'Quoted add-on rate', { y: 560, color: INK, at: 0, out: '#true' });
    small(s, 'True rate, about', { y: 560, color: RED, at: '#true' });
    head(s, '6.9%', { y: 600, size: 230, color: GREEN, at: 0, out: '#true' });
    bigCount(s, 12.3, { from: 6.9, y: 600, size: 230, color: RED, suffix: '%', decimals: 1, at: '#true', dur: 0.9 });
    drawCircle(s, { x: L + 370, y: 726, rx: 410, ry: 112, at: s.time('12.3%') + 0.3 });
    rect(s, { x: L, y: 900, w: 6.9 * PT, h: 140, color: GREEN, at: '#loan', grow: true });
    small(s, '6.9%', { x: L + 26, y: 970, size: 54, color: CREAM, at: '#loan' });
    rect(s, { x: L + 6.9 * PT, y: 900, w: 5.4 * PT, h: 140, color: RED, at: '#true', grow: true, sfx: 'pop' });
    rect(s, { x: L + 6.9 * PT, y: 900, w: 6.9 * PT, h: 140, stroke: GREEN, sw: 6, at: '#double', sfx: 'pop' });
    small(s, 'Close to double', { x: R, y: 1090, size: 48, color: RED, align: 'right', at: '#double' });
  },

  end(s) {
    endBook(s, 3);
  },
};
