// Remake, video 08. Book 2, section 2.2 Landed Cost (Table 2.1): Cobalt & Thread.
// 200 scarves at $14. Freight $1.80, duty and broker $1.55, insurance $0.45,
// handling $0.20: landed cost $18.00 a scarf, $3,600 for the order vs $2,800 invoiced.

const KICK = 'Landed cost';
const PX = W / 18; // the bar is the $18 landed cost
const Y = 640, H = 150;
const ADD = [
  { v: 1.80, ic: 'truck', lab: 'Freight', cue: '#freight' },
  { v: 1.55, ic: 'landmark', lab: 'Duty and broker', cue: '#duty' },
  { v: 0.45, ic: 'shield', lab: 'Insurance in transit', cue: '#ins' },
  { v: 0.20, ic: 'tag', lab: 'Unpacking, tagging', cue: '#handle' },
];
const SHADES = [MUSTARD, '#D9AE48', '#C79A33', '#B5891F'];

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'The invoice price isn’t your *real cost*', { y: TOP + 80, size: 92, at: -1 });
    s.icon('package', { x: CX, y: 860, size: 260, color: INK, at: 0.4, out: '#landed' });
    rect(s, { x: L, y: 720, w: W, h: 300, color: MUSTARD, at: '#landed', grow: true, sfx: 'pop' });
    s.text('Landed cost', { x: L + 40, y: 790, align: 'left', size: 70, font: 'display', color: INK, at: s.time('#landed') + 0.2, sfx: false });
    serif(s, 'The price, plus every cost of\ngetting it onto your shelf.', { x: L + 40, y: 870, size: 46, color: INK, valign: 'top', at: s.time('#landed') + 0.5 });
  },

  add(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Costs on the way to the *shelf*', { y: TOP + 80, size: 88, at: 0 });
    small(s, 'Cost of one scarf', { y: Y - 40, size: 40, color: INK, at: -1 });
    rect(s, { x: L, y: Y, w: 14 * PX, h: H, color: INK, at: -1 });
    small(s, 'Invoice $14.00', { x: L + 28, y: Y + H / 2, size: 48, color: CREAM, at: -1 });
    let x = L + 14 * PX;
    ADD.forEach((a, i) => {
      rect(s, { x, y: Y, w: a.v * PX, h: H, color: SHADES[i], at: a.cue, grow: true, sfx: 'pop' });
      x += a.v * PX;
      const ry = 880 + i * 100;
      s.icon(a.ic, { x: L + 34, y: ry, size: 60, color: INK, at: a.cue });
      small(s, a.lab, { x: L + 100, y: ry, size: 42, color: INK, at: a.cue });
      s.text(`+$${a.v.toFixed(2)}`, { x: R, y: ry, align: 'right', size: 52, font: 'display', color: INK, at: a.cue, sfx: false });
    });
  },

  landed(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Landed cost: *$18*', { y: TOP + 80, size: 100, at: 0 });
    statBlock(s, { y: 610, h: 200, color: SAND, textColor: INK, label: 'Supplier invoice', value: '$14.00', valueSize: 96, at: 0.2, grow: false });
    statBlock(s, { y: 830, h: 200, color: MUSTARD, textColor: INK, label: 'Landed cost on the shelf', value: '$18.00', valueSize: 96, at: '$18' });
    calcRow(s, 'More per scarf', '+$4.00', { y: 1090, at: s.time('$18') + 0.6, valueColor: RED, size: 60 });
    rect(s, { x: L, y: 1150, w: W, h: 130, color: RED, at: '#miss', grow: true, sfx: 'pop' });
    s.text('Priced from $14: $800 never\ncovered on 200 scarves', { x: L + 32, y: 1215, align: 'left', size: 42, font: 'display', color: CREAM, at: s.time('#miss') + 0.2, sfx: false, lineHeight: 1.1 });
  },

  cta(s) {
    ctaBook(s, 2);
  },
};
