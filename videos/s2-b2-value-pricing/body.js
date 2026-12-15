// Series 2, video 09. Book 2, chapter 5 (Table 5.1): Harbor Lighting's restaurant fixture.
// Landed cost $95. Standard fixture $120 + electricity saved $150 + service visit $40
// = economic value $310. Usual 40% margin price $158 (Harbor keeps $63). Dev prices
// at $180: restaurant $130 ahead, Harbor $85 (47.2%), $8,800 more on a 400-fixture order.

const KICK = 'Book 2 · Value pricing';
const PX = W / 310;
const Y = 640, H = 150;

function bar(s, from, to, color, at, grow = true) {
  rect(s, { x: L + from * PX, y: Y, w: (to - from) * PX, h: H, color, at, grow: at === -1 ? false : grow, sfx: at === -1 ? null : 'pop' });
}
function inBar(s, str, from, to, color, at, size = 46) {
  small(s, str, { x: L + ((from + to) / 2) * PX, y: Y + H / 2, size, color, align: 'center', at });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'A fixture that costs *$95*', { y: TOP + 80, size: 96, at: -1 });
    s.icon('lamp-ceiling', { x: CX, y: 800, size: 280, color: INK, at: 0.4 });
    head(s, 'What should it *sell for*?', { y: 1060, size: 80, at: '#q' });
  },

  worth(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'What is it *worth* to a restaurant?', { y: TOP + 80, size: 84, at: 0 });
    bar(s, 0, 120, SAND, '$120');
    inBar(s, '$120', 0, 120, INK, s.time('$120') + 0.3);
    bar(s, 120, 270, MUSTARD, '#power');
    inBar(s, '+$150', 120, 270, INK, s.time('#power') + 0.3);
    bar(s, 270, 310, '#C79A33', '#visit');
    s.icon('lamp', { x: L + 34, y: 900, size: 60, color: INK, at: '$120' });
    small(s, 'Standard fixture', { x: L + 100, y: 900, size: 42, color: INK, at: '$120' });
    s.text('$120', { x: R, y: 900, align: 'right', size: 52, font: 'display', color: INK, at: '$120', sfx: false });
    s.icon('zap', { x: L + 34, y: 990, size: 60, color: INK, at: '#power' });
    small(s, 'Power saved', { x: L + 100, y: 990, size: 42, color: INK, at: '#power' });
    s.text('+$150', { x: R, y: 990, align: 'right', size: 52, font: 'display', color: INK, at: '#power', sfx: false });
    s.icon('wrench', { x: L + 34, y: 1080, size: 60, color: INK, at: '#visit' });
    small(s, 'Service visit avoided', { x: L + 100, y: 1080, size: 42, color: INK, at: '#visit' });
    s.text('+$40', { x: R, y: 1080, align: 'right', size: 52, font: 'display', color: INK, at: '#visit', sfx: false });
  },

  value(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Worth up to *$310*', { y: TOP + 80, size: 100, at: 0 });
    statBlock(s, { y: 570, h: 210, color: MUSTARD, textColor: INK, label: 'Value to the restaurant', value: '$310', at: 0.2 });
    statBlock(s, { y: 805, h: 210, color: INK, label: 'Dev’s usual markup price', value: '$158', at: '#rule' });
    statBlock(s, { y: 1040, h: 210, color: SAND, textColor: INK, label: 'Cost to Harbor', value: '$95', at: s.time('#rule') + 0.6 });
  },

  price(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Dev charges *$180*.', { y: TOP + 80, size: 100, at: 0 });
    small(s, '$0', { x: L, y: Y - 40, size: 38, color: GREY, at: -1 });
    small(s, '$310 value', { x: R, y: Y - 40, size: 38, color: GREY, align: 'right', at: -1 });
    bar(s, 0, 95, SAND, -1);
    inBar(s, 'Cost', 0, 95, INK, -1, 42);
    bar(s, 180, 310, MUSTARD, '#gain');
    inBar(s, '$130', 180, 310, INK, s.time('#gain') + 0.3, 56);
    bar(s, 95, 180, INK, '#more');
    inBar(s, '$85', 95, 180, CREAM, s.time('#more') + 0.3, 56);
    rect(s, { x: L, y: Y, w: W, h: H, stroke: INK, at: -1 });
    calcRow(s, 'Restaurant is ahead by', '$130', { y: 900, at: '#gain', size: 52 });
    rule(s, { y: 960, color: SAND, at: '#more' });
    calcRow(s, 'Harbor earns a fixture', '$85', { y: 1020, at: '#more', size: 52 });
    calcRow(s, 'With the usual markup', '$63', { y: 1100, at: s.time('#more') + 0.9, size: 52, color: GREY, valueColor: GREY });
    small(s, 'On a 400-fixture order: $8,800 more gross profit', { y: 1200, size: 40, color: INK, at: s.time('#more') + 1.5 });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 2, 'Chapter 5: Value-Based Pricing', 'Economic value to the customer, worked out line by line', { at: 0, extraAt: '#evc' });
  },

  end(s) {
    endBook2(s, 2);
  },
};
