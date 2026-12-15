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
      const y = 660 + i * 96;
      const t = 0.5 + i * 0.3;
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
    card(s, { y: 620, h: 530, color: MUSTARD, label: 'Check Your Understanding', body: 'Refinancing a loan costs $1,200 in fees and lowers the monthly payment by $80, with the same number of months remaining. How many months until the switch breaks even?', source: 'Book 3, topic 4.5', at: '#apply' });
  },

  case(s) {
    s.camera([]);
    kicker(s, 0, KICK, { at: -1 });
    head(s, 'Case, exercise, *review*', { y: TOP + 80, size: 92, at: 0 });
    card(s, { y: 560, h: 220, color: RED, label: 'Business in Practice', body: 'Hearth Bakery: Is Refinancing Worth It?', source: null, at: 'case' });
    card(s, { y: 805, h: 220, color: INK, label: 'Think Like an Analyst', body: 'A hands-on exercise on a business you know', source: null, at: '#analyst' });
    card(s, { y: 1050, h: 220, color: GREEN, label: 'Chapter Review', body: 'Answers at the back, in Appendix C', source: null, at: '#answers' });
  },

  cta(s) {
    ctaSet(s);
  },
};
