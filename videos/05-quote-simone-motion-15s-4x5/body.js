// Reader story: Simone A. (Book 2, page 38), motion version (15 s). Her
// summary only, as the brief gives it; the free-copy line stays on screen.
// The number she thought she kept counts down to what she kept.

export default {
  hook(s) {
    s.camera([]);
    small(s, 'Simone A., online shop owner', { y: TOP + 24, at: -1 });
    head(s, 'Added *40%* to her costs.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    small(s, 'Markup on cost', { y: 660, color: INK, at: -1, out: '#thought' });
    small(s, 'What she thought she kept', { y: 660, color: INK, at: '#thought' });
    head(s, '40%', { y: 700, size: 260, color: GREEN, at: -1 });
    freeCopy(s);
  },

  story(s) {
    s.camera([]);
    small(s, 'Simone A., online shop owner', { y: TOP + 24, at: 0 });
    head(s, 'She kept *28.6%*.', { y: TOP + 80, size: 92, at: '28.6%' });
    small(s, 'What she kept', { y: 660, color: INK, at: 0 });
    head(s, '40%', { y: 700, size: 230, color: GREEN, at: 0, out: '#kept' });
    bigCount(s, 28.6, { from: 40, y: 700, size: 230, color: RED, suffix: '%', decimals: 1, at: '#kept', dur: 0.9 });
    drawCircle(s, { x: L + 400, y: 826, rx: 440, ry: 112, at: s.time('28.6%') + 0.3 });
    bookRow(s, 2, 'Pricing & Profit Made Clear, page 38', { y: 1030, at: '#page' });
    freeCopy(s);
  },

  end(s) {
    endBook(s, 2);
  },
};
