// Series 2, video 21. The free sample: Book 1, chapter 11 "Why Profitable Businesses
// Run Out of Cash", a 24-page PDF linked from every book page ("Read a free chapter
// (PDF)"). Sections 11.2 to 11.5: growing too fast, customers who pay slowly, too much
// inventory, loan repayments and big purchases; 11.6 warning signs (chapter intro text).

const KICK = 'The Money Set · Free chapter';

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Read a chapter *before you buy*', { y: TOP + 80, size: 88, at: -1 });
    cover(s, 1, { x: CX, y: 820, w: 320, at: 0.3 });
    rect(s, { x: CX - 160, y: 1110, w: 320, h: 100, color: RED, at: '#free', sfx: 'pop' });
    small(s, 'Free PDF', { x: CX, y: 1160, size: 48, color: CREAM, align: 'center', at: '#free' });
  },

  chapter(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    cover(s, 1, { x: L + 170, y: 620, w: 340, at: -1, enter: 'none' });
    small(s, 'Book 1 · Chapter 11', { x: L + 380, y: 420, size: 44, color: GREY, at: 0 });
    serif(s, 'Why Profitable Businesses Run Out of Cash', { x: L + 380, y: 470, size: 58, weight: 600, color: INK, maxWidth: R - L - 380, valign: 'top', at: '#title' });
    statBlock(s, { y: 940, h: 230, color: GREEN, label: 'The whole chapter', value: '24 pages', at: '#pages', valueSize: 110 });
  },

  inside(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Where the cash *goes*', { y: TOP + 80, size: 100, at: 0 });
    const rows = [['trending-up', 'Growing too fast', '#grow'], ['clock', 'Customers who pay slowly', '#slow'], ['package', 'Too much inventory', '#stock'], ['landmark', 'Loans and big purchases', '#loans']];
    rows.forEach(([ic, lab, cue], i) => {
      const y = 660 + i * 140;
      rect(s, { x: L, y: y - 60, w: W, h: 120, color: SAND, at: cue, sfx: 'pop', overlap: true });
      s.icon(ic, { x: L + 70, y, size: 70, color: INK, at: cue });
      small(s, lab, { x: L + 140, y, size: 44, color: INK, at: cue });
    });
  },

  signs(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Warning signs, *months early*', { y: TOP + 80, size: 92, at: 0 });
    s.icon('triangle-alert', { x: CX, y: 720, size: 200, color: RED, at: 'warning' });
    serif(s, '“The warning signs that show up in the figures months before the bank account runs dry.”', { x: L, y: 880, size: 52, weight: 600, color: INK, valign: 'top', at: '#months' });
    small(s, 'From the chapter’s opening page', { y: 1170, size: 40, color: GREY, at: s.time('#months') + 0.5 });
  },

  where(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'On every *book page*', { y: TOP + 80, size: 100, at: 0 });
    rect(s, { x: L, y: 600, w: W, h: 520, stroke: INK, at: 0.2 });
    [1, 2, 3].forEach((n, i) => cover(s, n, { x: L + 150 + i * 282, y: 770, w: 200, at: 0.3 + i * 0.15 }));
    rect(s, { x: L + 40, y: 970, w: W - 80, h: 100, color: INK, at: 'link', sfx: 'pop', overlap: true });
    small(s, 'Read a free chapter (PDF)', { x: CX, y: 1020, size: 42, color: CREAM, align: 'center', at: 'link' });
    small(s, 'marginandmodel.com', { x: CX, y: 1210, size: 62, color: RED, align: 'center', at: '#site' });
  },

  end(s) {
    endSet2(s);
  },
};
