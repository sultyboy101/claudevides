// 30-second version of 05-quote-simone: one more worked step.
// Reader story: Simone A., online shop owner (Book 2, page 38), used only as
// the brief summarizes it. The free-copy line stays on screen with her story.
const PT = W / 40; // 40% fills the content width

export default {
  hook(s) {
    s.camera([]);
    small(s, 'Simone A., online shop owner', { y: TOP + 24, at: -1 });
    head(s, 'Added *40%* to her costs.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    pctBar(s, { y: 640, pct: 40, pt: PT, color: GREEN, text: '+40%', label: 'Markup on cost', at: 'costs' });
    pctBar(s, { y: 900, pct: 40, pt: PT, color: GREY, text: '40%?', label: 'What she thought she kept', at: '#thought' });
    freeCopy(s);
  },

  story(s) {
    s.camera([]);
    head(s, 'She kept *28.6%*.', { y: TOP + 10, size: 96, at: 0 });
    pctBar(s, { y: 575, pct: 40, pt: PT, color: GREY, text: '40%', label: 'What she thought she kept', at: -1 });
    pctBar(s, { y: 805, pct: 28.6, pt: PT, color: RED, text: '28.6%', label: 'What she kept', at: '28.6%' });
    small(s, 'A 40% markup = a *28.6%* margin', { y: 1000, size: 42, color: INK, mark: RED, at: '#gap' });
    freeCopy(s);
  },

  why(s) {
    s.camera([]);
    head(s, "Here's *why*.", { y: TOP + 10, size: 96, at: 0 });
    small(s, 'Selling price $140', { y: 560, color: INK, at: '#cost' });
    const y = 600, h = 170, cw = (W * 100) / 140;
    rect(s, { x: L, y, w: cw, h, color: SAND, at: '#cost', grow: true });
    small(s, 'Cost $100', { x: L + 28, y: y + h / 2, size: 46, color: INK, at: '#cost' });
    rect(s, { x: L + cw, y, w: W - cw, h, color: GREEN, at: '$140#1', grow: true, sfx: 'pop' });
    small(s, '$40', { x: L + cw + (W - cw) / 2, y: y + h / 2, size: 46, color: CREAM, align: 'center', at: '$140#1' });
    rect(s, { x: L, y, w: W, h, stroke: INK, at: '#cost' });
    small(s, 'Markup: $40 ÷ $100 = 40%', { y: 840, size: 44, color: INK, at: s.time('$140#1') + 0.5 });
    small(s, 'Margin: $40 ÷ $140 = *28.6%*', { y: 910, size: 44, color: INK, mark: RED, at: '#share' });
    bookRow(s, 2, 'Pricing & Profit Made Clear, page 38', { y: 1040, at: '#page' });
  },

  end(s) {
    endBook(s, 2);
  },
};
