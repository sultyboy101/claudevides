// Reader story: Ingrid L. (Book 3, page 77), motion version (15 s). Her
// summary only, as the brief gives it; the free-copy line stays on screen.
// The quoted rate counts up to the true rate.

export default {
  hook(s) {
    s.camera([]);
    small(s, 'Ingrid L., starting a business', { y: TOP + 24, at: -1 });
    head(s, 'A loan at *"just 5%"*.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    small(s, 'Quoted rate', { y: 660, color: INK, at: '#offer' });
    head(s, '5%', { y: 700, size: 260, color: GREEN, at: '#offer' });
    freeCopy(s);
  },

  story(s) {
    s.camera([]);
    small(s, 'Ingrid L., starting a business', { y: TOP + 24, at: 0 });
    head(s, 'It was really *9.55%*.', { y: TOP + 80, size: 92, at: '9.55%' });
    small(s, 'Quoted rate', { y: 660, color: INK, at: 0, out: '#really' });
    small(s, 'True rate', { y: 660, color: RED, at: '#really' });
    head(s, '5%', { y: 700, size: 230, color: GREEN, at: 0, out: '#really' });
    bigCount(s, 9.55, { from: 5, y: 700, size: 230, color: RED, suffix: '%', decimals: 2, at: '#really', dur: 0.9 });
    drawCircle(s, { x: L + 370, y: 826, rx: 410, ry: 112, at: s.time('9.55%') + 0.3 });
    bookRow(s, 3, 'Business Funding & Returns Made Clear, page 77', { y: 1030, at: '#page' });
    freeCopy(s);
  },

  end(s) {
    endBook(s, 3);
  },
};
