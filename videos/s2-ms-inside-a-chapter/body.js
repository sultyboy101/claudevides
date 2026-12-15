// Series 2, video 23. "How Each Chapter Works" (Book 1 preface; Books 2 and 3 use the
// same boxes): Key Question, Check Your Understanding, Key Terms, Business in Practice,
// Think Like an Analyst, Chapter Review with answers in Appendix C. Examples quoted from
// Book 2 topic 2.2 (key question) and Book 3 topic 4.5 (question 2, and the case title).

const KICK = 'The Money Set · Inside a chapter';
const PARTS = ['Key Question', 'Check Your Understanding', 'Key Terms', 'Business in Practice', 'Think Like an Analyst', 'Chapter Review'];
const PC = [GREEN, MUSTARD, GREY, RED, INK, GREEN];

function card(s, { y, h, label, body, source, at, color }) {
  rect(s, { x: L, y, w: W, h, color: SAND, at });
  rect(s, { x: L, y, w: 16, h, color, at });
  small(s, label, { x: L + 48, y: y + 50, size: 40, color: INK, at });
  serif(s, body, { x: L + 48, y: y + 90, size: 46, weight: 600, color: INK, maxWidth: W - 80, valign: 'top', at });
  if (source) small(s, source, { x: L + 48, y: y + h - 40, size: 40, color: GREY, at });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Every chapter, *the same pattern*', { y: TOP + 80, size: 88, at: -1 });
    PARTS.forEach((p, i) => {
      const y = 620 + i * 96;
      const t = s.time('#where') - 1.2 + i * 0.25;
      rect(s, { x: L, y: y - 30, w: 60, h: 60, color: PC[i], at: t });
      small(s, `${i + 1}`, { x: L + 30, y, size: 36, color: PC[i] === MUSTARD ? INK : CREAM, align: 'center', at: t });
      small(s, p, { x: L + 90, y, size: 48, color: INK, at: t });
    });
  },

  key(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Key *Question*', { y: TOP + 80, size: 100, at: 0 });
    card(s, { y: 560, h: 420, color: GREEN, label: 'Key Question', body: 'What does a product bought from a supplier really cost by the time it is ready to sell?', source: 'Book 2, topic 2.2', at: '#answer' });
  },

  check(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Check Your *Understanding*', { y: TOP + 80, size: 88, at: 0 });
    card(s, { y: 560, h: 530, color: MUSTARD, label: 'Check Your Understanding', body: 'Refinancing a loan costs $1,200 in fees and lowers the monthly payment by $80, with the same number of months remaining. How many months until the switch breaks even?', source: 'Book 3, topic 4.5', at: '#apply' });
    rect(s, { x: L, y: 1110, w: W, h: 120, color: SAND, at: '#terms' });
    rect(s, { x: L, y: 1110, w: 16, h: 120, color: GREY, at: '#terms' });
    small(s, 'Key Terms, each one defined', { x: L + 48, y: 1170, size: 44, color: INK, at: '#terms' });
  },

  case(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'A case and an *exercise*', { y: TOP + 80, size: 92, at: 0 });
    card(s, { y: 580, h: 250, color: RED, label: 'Business in Practice', body: 'Hearth Bakery: Is Refinancing Worth It?', source: null, at: 'case' });
    card(s, { y: 870, h: 250, color: INK, label: 'Think Like an Analyst', body: 'One hands-on exercise per chapter, often on a business you know', source: null, at: '#analyst' });
  },

  review(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Chapter *Review*', { y: TOP + 80, size: 100, at: 0 });
    ['Summary', 'Multiple-choice questions', 'Short-answer questions'].forEach((p, i) => {
      const y = 650 + i * 100;
      s.icon('check', { x: L + 30, y, size: 56, color: GREEN, at: 0.3 + i * 0.3 });
      small(s, p, { x: L + 90, y, size: 48, color: INK, at: 0.3 + i * 0.3 });
    });
    statBlock(s, { y: 970, h: 240, color: RED, label: 'Answers at the back', value: 'Appendix C', at: '#answers', valueSize: 100 });
  },

  end(s) {
    endSet2(s);
  },
};
