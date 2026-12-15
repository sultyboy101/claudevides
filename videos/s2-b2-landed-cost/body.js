// Series 2, video 08. Book 2, section 2.2 Landed Cost (Table 2.1): Cobalt & Thread.
// 200 scarves at $14. Freight $1.80, duty and broker $1.55, insurance $0.45,
// handling $0.20: landed cost $18.00 a scarf, $3,600 for the order vs $2,800 invoiced.

const KICK = 'Book 2 · Landed cost';
const PX = W / 18; // the bar is the $18 landed cost
const Y = 640, H = 150;
const ADD = [
  { v: 1.80, ic: 'truck', lab: 'Freight', cue: 'freight' },
  { v: 1.55, ic: 'landmark', lab: 'Duty and broker', cue: '#duty' },
  { v: 0.45, ic: 'shield', lab: 'Insurance in transit', cue: '#ins' },
  { v: 0.20, ic: 'tag', lab: 'Unpacking, tagging', cue: '#handle' },
];
const SHADES = [MUSTARD, '#D9AE48', '#C79A33', '#B5891F'];

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'The invoice says *$14* a scarf.', { y: TOP + 80, size: 96, at: -1 });
    s.icon('package', { x: CX, y: 800, size: 260, color: INK, at: 0.4 });
    small(s, '200 wool scarves', { x: CX, y: 990, size: 48, color: INK, align: 'center', at: 'scarves' });
    head(s, 'The real cost?', { y: 1110, size: 80, align: 'center', x: CX, mark: RED, at: '#q' });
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
    statBlock(s, { y: 600, h: 230, color: SAND, textColor: INK, label: 'Supplier invoice', value: '$14.00', at: 0.2, grow: false });
    statBlock(s, { y: 860, h: 230, color: MUSTARD, textColor: INK, label: 'Landed cost on the shelf', value: '$18.00', at: '$18' });
    calcRow(s, 'More per scarf', '+$4.00', { y: 1170, at: '#more', valueColor: RED, size: 64 });
    small(s, '28.6% on top of the invoice', { y: 1245, size: 40, color: GREY, at: 'invoice' });
  },

  mistake(s) {
    s.camera([]);
    kicker(s, 2, KICK, { at: -1 });
    head(s, 'Price from *$14*, and $4 goes missing.', { y: TOP + 80, size: 88, at: 0 });
    calcRow(s, 'Cost the price allows for', '$2,800', { y: 720, at: 0.3 });
    rule(s, { y: 780, color: SAND, at: 0.3 });
    calcRow(s, 'Cost Priya really paid', '$3,600', { y: 840, at: '#miss' });
    statBlock(s, { y: 940, h: 240, color: RED, label: 'Never covered, on 200 scarves', value: '$800', at: 'never' });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 2, 'Chapter 2: Knowing Your True Cost', 'Section 2.2: Landed Cost, and keeping it current', { at: 0, extraAt: '#update' });
  },

  end(s) {
    endBook2(s, 2);
  },
};
