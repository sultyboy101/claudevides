// Remake, video 09. Book 2, chapter 5 (Table 5.1): Harbor Lighting's restaurant fixture.
// Landed cost $95. Standard fixture $120 + electricity saved $150 + service visit $40
// = economic value $310. Usual 40% margin price $158 (Harbor keeps $63). Dev prices
// at $180: restaurant $130 ahead, Harbor $85 (47.2%), $8,800 more on a 400-fixture order.

const KICK = 'Value pricing';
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
    head(s, 'Price from what it’s *worth to the buyer*', { y: TOP + 80, size: 92, at: -1 });
    s.icon('lamp-ceiling', { x: CX, y: 880, size: 280, color: INK, at: 0.4 });
    small(s, 'Cost plus markup leaves money on the table', { x: CX, y: 1120, size: 42, color: RED, align: 'center', at: 'table' });
  },

  worth(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'What is it *worth* to a restaurant?', { y: TOP + 80, size: 84, at: 0 });
    bar(s, 0, 120, SAND, '#other');
    inBar(s, '$120', 0, 120, INK, s.time('#other') + 0.3);
    bar(s, 120, 270, MUSTARD, '#power');
    inBar(s, '+$150', 120, 270, INK, s.time('#power') + 0.3);
    bar(s, 270, 310, '#C79A33', '#visit');
    s.icon('lamp', { x: L + 34, y: 900, size: 60, color: INK, at: '#other' });
    small(s, 'Standard fixture', { x: L + 100, y: 900, size: 42, color: INK, at: '#other' });
    s.text('$120', { x: R, y: 900, align: 'right', size: 52, font: 'display', color: INK, at: '#other', sfx: false });
    s.icon('zap', { x: L + 34, y: 990, size: 60, color: INK, at: '#power' });
    small(s, 'Power saved', { x: L + 100, y: 990, size: 42, color: INK, at: '#power' });
    s.text('+$150', { x: R, y: 990, align: 'right', size: 52, font: 'display', color: INK, at: '#power', sfx: false });
    s.icon('wrench', { x: L + 34, y: 1080, size: 60, color: INK, at: '#visit' });
    small(s, 'Service visit avoided', { x: L + 100, y: 1080, size: 42, color: INK, at: '#visit' });
    s.text('+$40', { x: R, y: 1080, align: 'right', size: 52, font: 'display', color: INK, at: '#visit', sfx: false });
    rule(s, { y: 1140, at: '#total' });
    calcRow(s, 'Worth up to', '$310', { y: 1210, at: '#total', valueColor: GREEN, size: 64 });
  },

  price(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Markup says *$158*.', { y: TOP + 80, size: 84, at: 0, out: '#charge' });
    head(s, 'Dev charges *$180*.', { y: TOP + 80, size: 84, at: s.time('#charge') + 0.35 });
    small(s, '$0', { x: L, y: Y - 40, size: 38, color: GREY, at: -1 });
    small(s, '$310 value', { x: R, y: Y - 40, size: 38, color: GREY, align: 'right', at: -1 });
    bar(s, 0, 95, SAND, -1);
    inBar(s, 'Cost', 0, 95, INK, -1, 42);
    bar(s, 95, 180, INK, '#charge');
    inBar(s, '$85', 95, 180, CREAM, s.time('#charge') + 0.3, 56);
    bar(s, 180, 310, MUSTARD, '#ahead');
    inBar(s, '$130', 180, 310, INK, s.time('#ahead') + 0.3, 56);
    rect(s, { x: L, y: Y, w: W, h: H, stroke: INK, at: -1 });
    calcRow(s, 'Usual markup price', '$158', { y: 900, at: 0.3, size: 52, color: GREY, valueColor: GREY });
    rule(s, { y: 960, color: SAND, at: '#charge' });
    calcRow(s, 'Dev earns a fixture', '$85', { y: 1020, at: s.time('#charge') + 0.4, size: 52 });
    rule(s, { y: 1080, color: SAND, at: '#ahead' });
    calcRow(s, 'Restaurant is ahead by', '$130', { y: 1140, at: '#ahead', size: 52 });
    small(s, '400 fixtures: $8,800 more profit', { y: 1230, size: 40, color: INK, at: s.time('#ahead') + 1.2 });
  },

  cta(s) {
    ctaBook(s, 2);
  },
};
