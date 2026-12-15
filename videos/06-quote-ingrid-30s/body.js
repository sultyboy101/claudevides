// 30-second version of 06-quote-ingrid: one more worked step.
// Reader story: Ingrid L., starting a business (Book 3, page 77), used only as
// the brief summarizes it. The free-copy line stays on screen with her story.
const PT = W / 10; // 10% fills the content width

export default {
  hook(s) {
    s.camera([]);
    small(s, 'Ingrid L., starting a business', { y: TOP + 24, at: -1 });
    head(s, 'A *"just 5%"* loan.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    pctBar(s, { y: 640, pct: 5, pt: PT, color: GREEN, text: '5%', label: 'Quoted rate', at: '#offer' });
    small(s, 'True rate', { y: 864, size: 38, color: INK, at: '5%' });
    rect(s, { x: L, y: 900, w: W, h: 140, stroke: GREY, sw: 4, at: '5%', sfx: 'pop' });
    head(s, '?', { x: L + 28, y: 915, size: 100, color: GREY, at: '5%' });
    freeCopy(s);
  },

  story(s) {
    s.camera([]);
    head(s, 'It was really *9.55%*.', { y: TOP + 10, size: 96, at: 0 });
    pctBar(s, { y: 575, pct: 5, pt: PT, color: GREEN, text: '5%', label: 'Quoted rate', at: -1 });
    pctBar(s, { y: 805, pct: 9.55, pt: PT, color: RED, text: '9.55%', label: 'True rate', at: '9.55%' });
    small(s, 'Find the *true rate* before you sign', { y: 1000, size: 42, color: INK, mark: RED, at: '#check' });
    freeCopy(s);
  },

  why(s) {
    s.camera([]);
    head(s, 'Our worked *example*.', { y: TOP + 10, size: 92, at: 0 });
    small(s, '$100,000 over 5 years, "just 5%" add-on', { y: 540, size: 36, color: INK, at: '#loan' });
    const kw = W / 125000;
    small(s, 'Borrowed', { y: 614, size: 38, color: INK, at: '#loan' });
    rect(s, { x: L, y: 650, w: 100000 * kw, h: 140, color: SAND, at: '#loan', grow: true });
    small(s, '$100,000', { x: L + 28, y: 720, size: 52, color: INK, at: '#loan' });
    small(s, 'Paid back', { y: 844, size: 38, color: INK, at: '#paid' });
    rect(s, { x: L, y: 880, w: W, h: 140, color: RED, at: '#paid', grow: true, sfx: 'pop' });
    small(s, '$125,000', { x: L + 28, y: 950, size: 52, color: CREAM, at: '#paid' });
    small(s, 'True rate: *9.55%*', { y: 1060, size: 48, color: INK, mark: RED, at: '#true' });
    bookRow(s, 3, 'Business Funding & Returns Made Clear, page 77', { y: 1100, at: '#page' });
  },

  end(s) {
    endBook(s, 3);
  },
};
