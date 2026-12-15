// Hook variant (bold number) of 05-quote-simone: only the hook differs.
// Reader story: Simone A., online shop owner (Book 2, page 38), used only as
// the brief summarizes it. The free-copy line stays on screen with her story.
const PT = W / 40; // 40% fills the content width

export default {
  hook(s) {
    s.camera([]);
    small(s, 'Simone A., online shop owner', { y: TOP + 24, at: -1 });
    head(s, '*40%*', { y: TOP + 70, size: 240, mark: GREEN, at: -1 });
    pctBar(s, { y: 680, pct: 40, pt: PT, color: GREEN, text: '+40%', label: 'Added to her costs, for years', at: '#added' });
    pctBar(s, { y: 940, pct: 40, pt: PT, color: GREY, text: '40%?', label: 'What she thought she kept', at: '#thought' });
    freeCopy(s);
  },

  story(s) {
    s.camera([]);
    head(s, 'She kept *28.6%*.', { y: TOP + 10, size: 96, at: 0 });
    pctBar(s, { y: 575, pct: 40, pt: PT, color: GREY, text: '40%', label: 'What she thought she kept', at: -1 });
    pctBar(s, { y: 805, pct: 28.6, pt: PT, color: RED, text: '28.6%', label: 'What she kept', at: '28.6%' });
    small(s, 'A 40% markup = a *28.6%* margin', { y: 1000, size: 42, color: INK, mark: RED, at: '#gap' });
    bookRow(s, 2, 'Pricing & Profit Made Clear, page 38', { y: 1040, at: '#page' });
    freeCopy(s);
  },

  end(s) {
    endBook(s, 2);
  },
};
