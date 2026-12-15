// Series 2, video 22. The Money Set: one question per book. Book 1 ch 7 (break-even),
// Book 2 ch 2 (true cost), Book 3 ch 10 and 11 (payback, NPV). Set facts: 3 books,
// 45 chapters, 15 worksheets, 800+ pages.

const KICK = 'The Money Set · Three questions';

function question(s, n, q, ans, chapter, cue) {
  s.camera([]);
  kicker(s, n, `Book ${n}`, { at: -1 });
  head(s, q, { y: TOP + 80, size: 84, at: 0 });
  cover(s, n, { x: L + 150, y: 900, w: 300, at: cue });
  const tx = L + 340;
  serif(s, ans, { x: tx, y: 730, size: 52, weight: 600, color: INK, maxWidth: R - tx, valign: 'top', at: cue });
  s.text(chapter, { x: tx, y: 1040, align: 'left', valign: 'top', size: 40, font: 'display', color: GREY, maxWidth: R - tx, lineHeight: 1.15, at: s.time(cue) + 0.5, sfx: false });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Three questions,\n*three books*', { y: TOP + 80, size: 84, at: -1 });
    [1, 2, 3].forEach((n, i) => {
      cover(s, n, { x: L + 140 + i * 292, y: 920, w: 250, at: s.time('#one') + i * 0.25 });
      small(s, '?', { x: L + 140 + i * 292, y: 650, size: 90, color: BOOKS[n].color === MUSTARD ? INK : BOOKS[n].color, align: 'center', at: 0.4 + i * 0.4 });
    });
  },

  q1(s) {
    question(s, 1, 'How much do I have to *sell*?', 'Your break-even point, worked out step by step', 'Chapter 7\nWorksheet B.2', '#b1');
  },

  q2(s) {
    question(s, 2, 'What does each product *really cost*?', 'Every layer of cost, so the price leaves a profit', 'Chapters 2 and 3\nWorksheet B.1', '#b2');
  },

  q3(s) {
    question(s, 3, 'Will this purchase *pay for itself*?', 'Payback and net present value, in plain arithmetic', 'Chapters 10 and 11\nWorksheet B.4', '#b3');
  },

  set(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'The Money Set', { y: TOP + 80, size: 100, at: 0 });
    statBlock(s, { y: 500, w: 420, h: 230, color: GREEN, label: 'Books', value: '3', at: 0.1, valueSize: 120 });
    statBlock(s, { x: R - 420, y: 500, w: 420, h: 230, color: MUSTARD, textColor: INK, label: 'Chapters', value: '45', at: 0.5, valueSize: 120 });
    statBlock(s, { y: 760, w: 420, h: 230, color: RED, label: 'Worksheets', value: '15', at: '#ws', valueSize: 120 });
    statBlock(s, { x: R - 420, y: 760, w: 420, h: 230, color: INK, label: 'Pages', value: '800+', at: '#pages', valueSize: 120 });
    small(s, 'All 15 worksheets come together in the Worksheet Pack', { y: 1080, size: 40, color: INK, at: s.time('#pages') + 0.6 });
  },

  end(s) {
    endSet2(s);
  },
};
