// 15-second cut of 07-money-set.
// The Money Set as a whole: three books in order (read the numbers, earn
// money, grow it), 800+ pages, 15 worksheets, $90 for all three.
const CW = 250; // cover width
const GAP = (W - 3 * CW) / 2;
const cx = (i) => L + CW / 2 + i * (CW + GAP);

export default {
  hook(s) {
    s.camera([]);
    head(s, 'Pricing too *low*.', { y: TOP + 40, size: 100, at: -1 });
    head(s, 'Short of *cash*.', { y: TOP + 300, size: 100, at: '#cash' });
    head(s, 'A *costly* loan.', { y: TOP + 560, size: 100, at: '#loan' });
    rule(s, { y: TOP + 250, at: '#cash' });
    rule(s, { y: TOP + 510, at: '#loan' });
  },

  set(s) {
    s.camera([]);
    head(s, 'Three books, *in order*.', { y: TOP + 10, size: 88, at: 0 });
    const steps = [['Read the\nnumbers', '#b1'], ['Earn\nmoney', '#b2'], ['Grow it', '#b3']];
    steps.forEach(([label, cue], i) => {
      cover(s, i + 1, { x: cx(i), y: 720, w: CW, at: cue });
      small(s, `${i + 1}`, { x: cx(i), y: 520, size: 44, color: BOOKS[i + 1].color === MUSTARD ? INK : BOOKS[i + 1].color, align: 'center', at: cue });
      small(s, label, { x: cx(i), y: 940, size: 36, color: INK, align: 'center', at: cue });
    });
    small(s, 'Over 800 pages · 15 worksheets', { x: CX, y: 1060, size: 44, color: INK, align: 'center', at: '#pages' });
    head(s, '$90 for all three (save $30)', { x: CX, y: 1120, size: 58, align: 'center', at: '#price' });
    serif(s, '14-day money-back guarantee · Instant PDF download', { x: CX, y: 1235, size: 32, color: GREY, align: 'center', at: '#price' });
  },

  end(s) {
    endSet(s);
  },
};
