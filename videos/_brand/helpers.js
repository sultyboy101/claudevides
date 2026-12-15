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
function rect(s, { x, y, w, h, color, at, out, grow = false, dur = 0.45, stroke = null, sw = 4, sfx = null, overlap = false }) {
  s.draw(
    { at, out, outDur: 0.2, dur: grow === 'up' ? Math.max(dur, 0.7) : dur, enter: grow ? 'none' : 'fade', overlap, box: { x: x + w / 2, y: y + h / 2, w, h } },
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

// ---- Motion from the reference study (references/NOTES.md, techniques 1 and 6) ----

// A hand-drawn ellipse that draws itself on around a key number, with a
// scribble sound. x, y is the center; rx, ry the radii.
function drawCircle(s, { x, y, rx, ry, at, out, color = RED, sw = 9, dur = 0.55 }) {
  s.draw({ at, out, outDur: 0.2, dur, enter: 'none', overlap: true, box: { x, y, w: rx * 2 + sw * 4, h: ry * 2 + sw * 4 } }, (ctx, life) => {
    const p = s.ease.outQuart(life.p);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = sw;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    const steps = 90;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const a = -2.3 + Math.PI * 2.14 * p * f;
      const wob = 1 + 0.035 * Math.sin(a * 3 + 0.7);
      const grow = 1 + 0.07 * f * p; // ends overlap a little, like a pen
      const px = x + Math.cos(a) * rx * wob * grow;
      const py = y + Math.sin(a) * ry * wob * grow;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  });
  if (at !== -1 && at !== undefined) s.sfx('scribble', at, { gain: 0.35, dur });
}

// A hand-drawn underline that draws itself on from left to right.
function drawUnderline(s, { x, y, w, at, out, color = RED, sw = 10, dur = 0.4 }) {
  s.draw({ at, out, outDur: 0.2, dur, enter: 'none', box: { x: x + w / 2, y, w: w + sw * 2, h: 40 } }, (ctx, life) => {
    const p = s.ease.outQuart(life.p);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = sw;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y + 6);
    ctx.quadraticCurveTo(x + (w * p) / 2, y - 10, x + w * p, y + 2);
    ctx.stroke();
    ctx.restore();
  });
  if (at !== -1 && at !== undefined) s.sfx('scribble', at, { gain: 0.3, dur });
}

// One very large number that counts from one value to another with ticks
// (reference technique 1). x is the left edge, y the top.
function bigCount(s, value, { from = 0, x = L, y, size = 240, color = INK, prefix = '', suffix = '', decimals = 0, at, out, dur = 1.1 }) {
  return s.number(value, { from, x, y, size, color, prefix, suffix, decimals, at, out, dur, align: 'left', valign: 'top', font: 'display' });
}
// ---- end of brand helpers ----

// ---- Series 2 helpers (30 to 45 second videos, PLAN.md) ----
// New functions only; the first batch's helpers above are unchanged.

// A small label above the headline: a square in the book's color, then the text.
function kicker(s, n, str, { y = TOP, at = -1 } = {}) {
  const c = n ? BOOKS[n].color : INK;
  rect(s, { x: L, y: y + 4, w: 34, h: 34, color: c, at });
  small(s, str, { x: L + 52, y: y + 21, size: 40, color: INK, at });
}

// One line of a worked calculation: label on the left, value on the right.
function calcRow(s, label, value, { y, at, out, color = INK, valueColor = INK, size = 56, labelSize = 42 }) {
  small(s, label, { x: L, y, size: labelSize, color, at, out });
  return s.text(value, { x: R, y, align: 'right', size, font: 'display', color: valueColor, at, out, outDur: 0.2, sfx: false });
}

// A colored block with a small label on top and a large value under it.
function statBlock(s, { x = L, y, w = W, h = 240, color = GREEN, label, value, at, out, textColor = CREAM, valueSize = 110, grow = true }) {
  rect(s, { x, y, w, h, color, at, out, grow, sfx: at === -1 ? null : 'pop' });
  const t = at === -1 ? -1 : s.time(at) + 0.2;
  small(s, label, { x: x + 32, y: y + 54, size: 42, color: textColor, at: t, out });
  s.text(value, { x: x + 32, y: y + 96, align: 'left', valign: 'top', size: valueSize, font: 'display', color: textColor, at: t, out, outDur: 0.2, sfx: false });
}

// A reader quote in serif, with the name, job and the free-copy line under it.
function readerQuote(s, str, who, job, { y, at, size = 52, n }) {
  const c = n ? BOOKS[n].color : RED;
  rect(s, { x: L, y, w: 12, h: 60, color: c, at });
  const q = serif(s, str, { x: L, y: y + 90, size, color: INK, weight: 600, valign: 'top', at });
  const by = q.bottom + 40;
  small(s, `${who}, ${job}`, { y: by + 20, size: 40, color: INK, at });
  small(s, 'Received a free copy before launch', { y: by + 76, size: 34, color: GREY, at });
  return by + 100;
}

// Where it is in the book: cover, chapter line, worksheet line.
function inTheBook(s, n, chapter, extra, { y = TOP + 40, at = 0, extraAt }) {
  cover(s, n, { x: L + 190, y: y + 246, w: 380, at });
  const tx = L + 420;
  small(s, `Book ${n}`, { x: tx, y: y + 40, size: 44, color: GREY, at });
  serif(s, BOOKS[n].title, { x: tx, y: y + 84, size: 50, weight: 600, color: INK, maxWidth: R - tx, valign: 'top', at });
  rule(s, { y: y + 560, at: s.time(at) + 0.3 });
  serif(s, chapter, { x: L, y: y + 600, size: 52, weight: 600, color: INK, valign: 'top', at: s.time(at) + 0.4 });
  if (extra) serif(s, extra, { x: L, y: y + 780, size: 50, color: BODY, valign: 'top', at: extraAt ?? s.time(at) + 0.8 });
}

// End card for one book. No guarantee line: the store refunds within 14 days
// only if the ebook has not been downloaded (owner's rule, Dec 13).
function endBook2(s, n) {
  s.camera([]);
  s.image('assets/logo.png', { x: CX, y: 320, w: 520, frame: 'none', radius: 0, shadow: false, at: -1 });
  cover(s, n, { x: CX, y: 680, w: 380, at: 0.1 });
  head(s, '$40 · PDF ebook', { y: 965, size: 72, align: 'center', x: CX, at: 0.35 });
  serif(s, 'Or all three books in The Money Set: $90', { x: CX, y: 1092, size: 42, align: 'center', weight: 600, at: 0.6 });
  serif(s, 'Instant PDF download\nRead a free chapter first', { x: CX, y: 1178, size: 36, align: 'center', color: GREY, at: 0.8 });
  small(s, 'marginandmodel.com', { x: CX, y: 1264, size: 62, color: RED, align: 'center', at: 0.9 });
  s.sfx('pop', 0.1, { gain: 0.5 });
}

// End card for The Money Set.
function endSet2(s) {
  s.camera([]);
  s.image('assets/logo.png', { x: CX, y: 320, w: 520, frame: 'none', radius: 0, shadow: false, at: -1 });
  s.image('assets/money-set-mockup.jpg', { x: CX, y: 645, w: 480, frame: 'none', radius: 0, shadow: false, at: 0.1, enter: 'rise' });
  serif(s, 'The Money Set: three PDF ebooks on the money side of a business', { x: CX, y: 958, size: 42, align: 'center', weight: 600, at: 0.35 });
  head(s, '$90 for all three books', { y: 1040, size: 60, align: 'center', x: CX, at: 0.55 });
  serif(s, 'Worksheet Pack included · Instant PDF download\nRead a free chapter first', { x: CX, y: 1168, size: 36, align: 'center', color: GREY, at: 0.75 });
  small(s, 'marginandmodel.com', { x: CX, y: 1262, size: 60, color: RED, align: 'center', at: 0.9 });
  s.sfx('pop', 0.1, { gain: 0.5 });
}
// ---- end of series 2 helpers ----

// ---- Remake helpers (hook first, spoken CTA; PLAN.md "Remake") ----

// One line per book for the spoken and on-screen CTA.
const SUBJECT = {
  1: 'On reading your numbers and managing cash',
  2: 'On setting prices that leave a real profit',
  3: 'On loans, investors and judging big purchases',
};

// CTA card for one book, built while the voice says it. Script markers:
// [#title] before the book's title, [#price] before "$40", [#url] before
// "Read a free chapter".
function ctaBook(s, n, { title = '#title', price = '#price', url = '#url' } = {}) {
  s.camera([]);
  const c = BOOKS[n].color;
  kicker(s, n, `Book ${n} of The Money Set`, { at: 0 });
  cover(s, n, { x: L + 165, y: 548, w: 330, at: 0.1 });
  const tx = L + 372;
  serif(s, BOOKS[n].title, { x: tx, y: 336, size: 52, weight: 600, color: INK, maxWidth: R - tx, valign: 'top', at: title });
  s.text('$40', { x: tx, y: 560, align: 'left', valign: 'top', size: 120, font: 'display', color: INK, at: price, sfx: 'pop' });
  small(s, 'PDF ebook', { x: tx, y: 720, size: 46, color: INK, at: price });
  rule(s, { y: 806, color: c, h: 8, at: s.time(price) + 0.6 });
  serif(s, SUBJECT[n], { x: L, y: 840, size: 54, weight: 600, color: INK, valign: 'top', at: s.time(price) + 0.6 });
  serif(s, 'Read a free chapter first', { x: L, y: 1030, size: 46, color: BODY, valign: 'top', at: url });
  small(s, 'marginandmodel.com', { x: L, y: 1130, size: 66, color: RED, at: s.time(url) + 0.5 });
  small(s, 'Or all three books in The Money Set: $90', { x: L, y: 1230, size: 36, color: GREY, at: s.time(url) + 1.0 });
}

// CTA card for The Money Set. Same markers as ctaBook.
function ctaSet(s, { title = '#title', price = '#price', url = '#url', urlLine = 'Read a free chapter first' } = {}) {
  s.camera([]);
  kicker(s, 0, 'Margin & Model', { at: 0 });
  s.image('assets/money-set-mockup.jpg', { x: L + 200, y: 528, w: 400, frame: 'none', radius: 0, shadow: false, at: 0.1, enter: 'rise' });
  const tx = L + 430;
  serif(s, 'The Money Set', { x: tx, y: 340, size: 60, weight: 600, color: INK, maxWidth: R - tx, valign: 'top', at: 0.2 });
  s.text('All three books as PDF ebooks', { x: tx, y: 428, align: 'left', valign: 'top', size: 40, font: 'display', color: BODY, maxWidth: R - tx, lineHeight: 1.12, at: title, sfx: false });
  s.text('$90', { x: tx, y: 560, align: 'left', valign: 'top', size: 120, font: 'display', color: INK, at: price, sfx: 'pop' });
  small(s, 'for all three', { x: tx, y: 720, size: 46, color: INK, at: price });
  const sub = s.time(title) + 1.4;
  rule(s, { y: 806, color: INK, h: 8, at: sub });
  serif(s, 'Cash flow, pricing and funding, with 15 worksheets', { x: L, y: 840, size: 54, weight: 600, color: INK, valign: 'top', at: sub });
  serif(s, urlLine, { x: L, y: 1030, size: 46, color: BODY, valign: 'top', at: url });
  small(s, 'marginandmodel.com', { x: L, y: 1130, size: 66, color: RED, at: s.time(url) + 0.5 });
  small(s, 'Plus a 4th PDF: the Worksheet Pack', { x: L, y: 1230, size: 40, color: GREY, at: s.time(url) + 1.0 });
}
// ---- end of remake helpers ----
