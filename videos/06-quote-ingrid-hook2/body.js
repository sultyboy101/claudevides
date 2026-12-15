// Hook variant (question) of 06-quote-ingrid: only the hook differs.
// Reader story: Ingrid L., starting a business (Book 3, page 77), used only as
// the brief summarizes it. The free-copy line stays on screen with her story.
const PT = W / 10; // 10% fills the content width

export default {
  hook(s) {
    s.camera([]);
    small(s, 'Ingrid L., starting a business', { y: TOP + 24, at: -1 });
    head(s, 'Was *5%* really 5%?', { y: TOP + 80, size: 96, mark: GREEN, at: -1 });
    pctBar(s, { y: 640, pct: 5, pt: PT, color: GREEN, text: '5%', label: 'Quoted rate', at: 'business' });
    small(s, 'True rate', { y: 864, size: 38, color: INK, at: '#q' });
    rect(s, { x: L, y: 900, w: W, h: 140, stroke: GREY, sw: 4, at: '#q', sfx: 'pop' });
    head(s, '?', { x: L + 28, y: 915, size: 100, color: GREY, at: '#q' });
    freeCopy(s);
  },

  story(s) {
    s.camera([]);
    head(s, 'It was really *9.55%*.', { y: TOP + 10, size: 96, at: 0 });
    pctBar(s, { y: 575, pct: 5, pt: PT, color: GREEN, text: '5%', label: 'Quoted rate', at: -1 });
    pctBar(s, { y: 805, pct: 9.55, pt: PT, color: RED, text: '9.55%', label: 'True rate', at: '9.55%' });
    small(s, 'Find the *true rate* before you sign', { y: 1000, size: 42, color: INK, mark: RED, at: '#check' });
    bookRow(s, 3, 'Business Funding & Returns Made Clear, page 77', { y: 1040, at: '#page' });
    freeCopy(s);
  },

  end(s) {
    endBook(s, 3);
  },
};
