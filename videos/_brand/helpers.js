// ---- Margin & Model brand helpers (videos/_brand/helpers.js) ----
// tools/build.py puts this block at the top of every video's scenes.js.
// Frame: 1080 x 1920. Brief safe zones: no text in the top 250 px, the bottom
// 400 px or the right 140 px. Captions sit in a band just above y 1520, so
// scene content stays between TOP and BOTTOM.

const INK = '#16181B';
const CREAM = '#F3F1EC';
const SAND = '#E8E4DB';
const GREEN = '#2F5D50';
const RED = '#E4572E';
const MUSTARD = '#E9C46A';
const GREY = '#6B6E73';
const BODY = '#2B2E33';

const L = 76; // left edge of content
const R = 940; // right edge of content (the right 140 px stay clear)
const W = R - L;
const CX = (L + R) / 2;
const TOP = 262;
const BOTTOM = 1300;

const BOOKS = {
  1: { title: 'Business Finance & Cash Flow Made Clear', color: GREEN },
  2: { title: 'Pricing & Profit Made Clear', color: MUSTARD },
  3: { title: 'Business Funding & Returns Made Clear', color: RED },
};

// A flat, square rectangle, no shadow. grow: true grows it from the left edge.
// stroke draws an ink outline (like the bars in the brand examples).
// grow: 'up' grows it from the bottom edge instead.
function rect(s, { x, y, w, h, color, at, out, grow = false, dur = 0.45, stroke = null, sw = 4, sfx = null }) {
  s.draw(
    { at, out, outDur: 0.2, dur: grow === 'up' ? Math.max(dur, 0.7) : dur, enter: grow ? 'none' : 'fade', box: { x: x + w / 2, y: y + h / 2, w, h } },
    (ctx, life) => {
      const p = grow ? s.ease.outQuart(life.p) : 1;
      const ww = grow === 'up' ? w : Math.max(1, w * p);
      const hh = grow === 'up' ? Math.max(1, h * p) : h;
      const yy = grow === 'up' ? y + h - hh : y;
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, yy, ww, hh);
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = sw;
        ctx.strokeRect(x + sw / 2, yy + sw / 2, ww - sw, hh - sw);
      }
    },
  );
  if (sfx && at !== -1 && at !== undefined) s.sfx(sfx, at, { gain: 0.5 });
}

// A thin rule across the content width.
function rule(s, { y, color = INK, h = 4, at, out, x = L, w = W }) {
  rect(s, { x, y, w, h, color, at, out, grow: true, dur: 0.35 });
}

// Headline: Archivo Wide, sentence case, top at y. *word* takes the mark color.
function head(s, str, { y, size = 104, color = INK, mark = RED, at, out, enter = 'rise', x = L, maxWidth = W, align = 'left' }) {
  return s.text(str, { x, y, valign: 'top', align, size, font: 'display', color, mark, at, out, outDur: 0.2, enter, dur: 0.35, maxWidth, lineHeight: 1.04 });
}

// Small label in Archivo (like "Selling price $140" in the brand examples).
function small(s, str, { x = L, y, size = 40, color = GREY, align = 'left', at, out, mark }) {
  return s.text(str, { x, y, size, font: 'display', color, align, at, out, outDur: 0.2, mark, sfx: false, maxWidth: W });
}

// Body copy in Source Serif 4.
function serif(s, str, { x = L, y, size = 46, color = BODY, align = 'left', at, out, maxWidth = W, valign, weight = 400, mark }) {
  return s.text(str, { x, y, size, font: 'body', weight, color, align, valign, at, out, outDur: 0.2, maxWidth, mark, lineHeight: 1.3, sfx: false });
}

// A book cover from assets/, never redrawn. Returns its box.
function cover(s, n, { x, y, w, at, out, enter = 'rise' }) {
  return s.image(`assets/book${n}-cover.png`, { x, y, w, frame: 'none', radius: 0, at, out, enter });
}

// A row with a small cover and a line of serif text, as in the brand examples.
function bookRow(s, n, str, { y, at }) {
  const cw = 150;
  const c = cover(s, n, { x: L + cw / 2, y: y + 97, w: cw, at });
  serif(s, str, { x: L + cw + 36, y: y + 97, size: 40, maxWidth: W - cw - 36, at });
  return c;
}

// End card for a single-book video: that book and $40, the set as a second line.
function endBook(s, n) {
  s.camera([]);
  s.image('assets/logo.png', { x: CX, y: 330, w: 560, frame: 'none', radius: 0, shadow: false, at: -1 });
  cover(s, n, { x: CX, y: 720, w: 430, at: 0.1 });
  head(s, '$40 · PDF ebook', { y: 1030, size: 72, align: 'center', x: CX, at: 0.35 });
  serif(s, 'Or all three books in The Money Set:\n$90 (save $30)', { x: CX, y: 1170, size: 42, align: 'center', weight: 600, at: 0.6 });
  serif(s, '14-day money-back guarantee\nInstant PDF download', { x: CX, y: 1272, size: 36, align: 'center', color: GREY, at: 0.8 });
  small(s, 'marginandmodel.com', { x: CX, y: 1370, size: 62, color: RED, align: 'center', at: 0.9 });
  s.sfx('pop', 0.1, { gain: 0.5 });
}

// End card for The Money Set.
function endSet(s) {
  s.camera([]);
  s.image('assets/logo.png', { x: CX, y: 330, w: 560, frame: 'none', radius: 0, shadow: false, at: -1 });
  s.image('assets/money-set-mockup.jpg', { x: CX, y: 712, w: 580, frame: 'none', radius: 0, shadow: false, at: 0.1, enter: 'rise' });
  serif(s, 'The Money Set: three PDF ebooks on the money side of a business', { x: CX, y: 1065, size: 42, align: 'center', weight: 600, at: 0.35 });
  head(s, '$90 for all three (save $30)', { y: 1150, size: 56, align: 'center', x: CX, at: 0.55 });
  serif(s, '14-day money-back guarantee\nInstant PDF download', { x: CX, y: 1275, size: 36, align: 'center', color: GREY, at: 0.75 });
  small(s, 'marginandmodel.com', { x: CX, y: 1370, size: 62, color: RED, align: 'center', at: 0.9 });
  s.sfx('pop', 0.1, { gain: 0.5 });
}

// "Received a free copy before launch": the brief requires it on screen
// whenever a reader's story is shown.
function freeCopy(s, { y = 1268, at = -1 } = {}) {
  small(s, 'Received a free copy before launch', { y, size: 34, color: GREY, at });
}

// A labelled horizontal bar for a percentage. pt = pixels per point.
function pctBar(s, { y, pct, pt, color, text, label, at, out, textColor = CREAM }) {
  const still = at === -1;
  small(s, label, { y: y - 36, size: 38, color: INK, at });
  rect(s, { x: L, y, w: pct * pt, h: 140, color, at, out, grow: !still, sfx: still ? null : 'pop' });
  small(s, text, { x: L + 28, y: y + 70, size: 58, color: textColor, at: still ? -1 : s.time(at) + 0.25, out });
}
// ---- end of brand helpers ----
