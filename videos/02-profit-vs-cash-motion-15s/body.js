// Profit vs cash, motion version (15 s). A day counter ticks from day 1 to
// day 30 while profit is counted and the cash waits (references/NOTES.md
// techniques 1, 3 and 6). Days 1, 15 and 30 as in the brief's own idea.

function tile(s, { y, color, title, text, at }) {
  rect(s, { x: L, y, w: W, h: 120, color, at, sfx: 'pop' });
  small(s, title, { x: L + 30, y: y + 60, size: 40, color: CREAM, at });
  small(s, text, { x: R - 30, y: y + 60, size: 40, color: CREAM, align: 'right', at });
}

export default {
  hook(s) {
    s.camera([]);
    head(s, 'Profit on paper.', { y: TOP + 10, size: 96, at: -1 });
    head(s, 'No *cash* in the bank.', { y: TOP + 120, size: 96, at: '#where' });
    rect(s, { x: L, y: 700, w: W / 2 - 12, h: 360, color: GREEN, at: -1 });
    small(s, 'Profit', { x: L + 36, y: 760, size: 44, color: CREAM, at: -1 });
    head(s, 'Counted', { x: L + 36, y: 880, size: 66, color: CREAM, at: -1, maxWidth: W / 2 - 60 });
    rect(s, { x: L + W / 2 + 12, y: 700, w: W / 2 - 12, h: 360, color: RED, at: '#where', sfx: 'pop' });
    small(s, 'Cash', { x: L + W / 2 + 48, y: 760, size: 44, color: CREAM, at: '#where' });
    head(s, 'Not yet', { x: L + W / 2 + 48, y: 880, size: 66, color: CREAM, at: '#where', maxWidth: W / 2 - 60 });
  },

  wait(s) {
    s.camera([]);
    head(s, 'Profit now. *Cash* later.', { y: TOP + 10, size: 96, at: 0 });
    head(s, 'Day 1', { y: 520, size: 190, at: '#sale', out: '#count' });
    bigCount(s, 30, { from: 1, prefix: 'Day ', y: 520, size: 190, at: '#count', dur: 1.6 });
    drawUnderline(s, { x: L, y: 728, w: 700, at: s.time('#count') + 1.7 });
    tile(s, { y: 800, color: GREEN, title: 'Day 1', text: 'Sale: profit counted', at: '#sale' });
    tile(s, { y: 970, color: RED, title: 'Day 15', text: 'Bills due', at: '#bills' });
    tile(s, { y: 1140, color: GREEN, title: 'Day 30', text: 'Cash arrives', at: s.time('#count') + 1.7 });
    drawCircle(s, { x: CX, y: 1030, rx: 470, ry: 84, at: s.time('#bills') + 0.4 });
  },

  end(s) {
    endBook(s, 1);
  },
};
