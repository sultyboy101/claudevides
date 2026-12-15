// The Money Set, motion version (15 s). Three mistakes, each underlined as it
// lands; then the three books pop in and the page and worksheet counts tick
// up (references/NOTES.md techniques 1, 3, 5 and 6). No price animation from
// $120 to $90: the brief bans anything that reads like a "was" price.

const CW = 230;
const GAP = (W - 3 * CW) / 2;
const cx = (i) => L + CW / 2 + i * (CW + GAP);

export default {
  hook(s) {
    s.camera([]);
    head(s, 'Pricing too *low*.', { y: TOP + 40, size: 100, at: -1 });
    drawUnderline(s, { x: L, y: TOP + 165, w: 720, at: 0.4 });
    head(s, 'Short of *cash*.', { y: TOP + 300, size: 100, at: '#cash' });
    drawUnderline(s, { x: L, y: TOP + 425, w: 640, at: s.time('#cash') + 0.4 });
    head(s, 'A *costly* loan.', { y: TOP + 560, size: 100, at: '#loan' });
    drawUnderline(s, { x: L, y: TOP + 685, w: 660, at: s.time('#loan') + 0.4 });
  },

  set(s) {
    s.camera([]);
    head(s, 'Three books, *in order*.', { y: TOP + 10, size: 88, at: 0 });
    [0, 1, 2].forEach((i) => {
      cover(s, i + 1, { x: cx(i), y: 690, w: CW, at: s.time('#b1') + i * 0.3 });
      s.sfx('pop', s.time('#b1') + i * 0.3, { gain: 0.4 });
    });
    bigCount(s, 800, { from: 0, suffix: '+ pages', y: 880, size: 100, at: '#pages', dur: 0.9 });
    bigCount(s, 15, { from: 0, suffix: ' worksheets', y: 1010, size: 80, color: GREEN, at: '#sheets', dur: 0.6 });
    head(s, '$90 for all three', { y: 1120, size: 66, color: RED, at: '#price' });
    drawUnderline(s, { x: L, y: 1200, w: 790, at: s.time('#price') + 0.4 });
    small(s, 'The set saves $30', { y: 1255, size: 40, color: INK, at: s.time('#price') + 0.2 });
  },

  end(s) {
    endSet(s);
  },
};
