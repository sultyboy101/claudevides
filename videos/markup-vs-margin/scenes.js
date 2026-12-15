// Margin & Model: markup vs margin. 9:16, 1080x1920, built for TikTok and Reels.
// Brand: cream background, Archivo Wide headlines, flat square bars with the
// values on them. Green means good, vermilion means bad, grey is context.
//
// Layout rules for the phone apps:
// - nothing important above y 150 (the app's top tabs);
// - text stays left of x 1004 (s.safe.right) and clear of the right-hand
//   buttons between y 850 and 1450;
// - the sand band at the bottom sits under the captions and the app's post text.

const INK = '#16181B';
const CREAM = '#F3F1EC';
const SAND = '#E8E4DB';
const GREEN = '#2F5D50';
const RED = '#E4572E';
const MUSTARD = '#E9C46A';
const GREY = '#6B6E73';

// A flat, square rectangle with no shadow. With grow: true it grows from its
// left edge; otherwise it fades in.
function rect(s, { x, y, w, h, color, at, out, grow = false, dur = 0.45 }) {
  s.draw(
    { at, out, outDur: 0.2, dur, enter: grow ? 'none' : 'fade', box: { x: x + w / 2, y: y + h / 2, w, h } },
    (ctx, life) => {
      const p = grow ? s.ease.outQuart(life.p) : 1;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, Math.max(1, w * p), h);
    },
  );
}

// Big display text, left aligned, with its top at y.
function head(s, str, { x, y, size, color = INK, mark, at, out, enter = 'rise' }) {
  return s.text(str, { x, y, valign: 'top', align: 'left', size, font: 'display', color, mark, at, out, outDur: 0.2, enter, dur: 0.35, maxWidth: 1000 });
}

// A short label in display type.
function label(s, str, { x, y, size = 48, color = GREY, align = 'left', at, out }) {
  return s.text(str, { x, y, size, font: 'display', color, align, at, out, outDur: 0.2, sfx: false, maxWidth: 1000 });
}

// A label in a vermilion block.
function tag(s, str, { x, y, at }) {
  const size = 44;
  const w = str.length * size * 0.78 + 44;
  rect(s, { x, y: y - size * 0.85, w, h: size * 1.7, color: RED, at });
  s.text(str, { x: x + 22, y, size, font: 'display', color: CREAM, align: 'left', at, sfx: false });
}

// Sand band behind the captions and the app's text.
function floor(s) {
  const top = s.safe.bottom + 40;
  rect(s, { x: 0, y: top, w: s.full.w, h: s.full.bottom - top, color: SAND, at: -1 });
}

// The $100 cost + $40 markup bar shared by the first two scenes.
function priceBar(s, { y, h, costAt, profitAt }) {
  const right = s.safe.right;
  const costW = (right * 100) / 140;
  const profitW = (right * 40) / 140;
  rect(s, { x: 0, y, w: costW, h, color: GREY, at: costAt, grow: costAt !== -1 });
  label(s, 'COST $100', { x: s.safe.left + 20, y: y + h / 2, size: 64, color: CREAM, at: costAt });
  rect(s, { x: costW, y, w: profitW, h, color: GREEN, at: profitAt, grow: profitAt !== -1 });
  label(s, '+$40', { x: costW + 28, y: y + h / 2, size: 64, color: CREAM, at: profitAt });
  return { costW, right };
}

export default {
  hook(s) {
    s.camera([]);
    const { left, right } = s.safe;
    floor(s);

    tag(s, 'PRICING MATH', { x: left, y: 190, at: -1 });
    head(s, 'ADD *40%*.', { x: left, y: 250, size: 150, mark: GREEN, at: -1 });

    label(s, 'YOUR COST', { x: left, y: 505, at: -1 });
    priceBar(s, { y: 545, h: 280, costAt: -1, profitAt: '40%#1' });
    label(s, '+40% MARKUP', { x: right, y: 890, size: 60, color: GREEN, align: 'right', at: '40%#1' });

    head(s, 'KEEP *40%*?', { x: left, y: 990, size: 132, mark: RED, at: '#keep' });
  },

  math(s) {
    s.camera([]);
    const { left, right } = s.safe;
    floor(s);

    head(s, 'SAME $40.', { x: left, y: 170, size: 124, at: 0 });
    head(s, 'TWO RATES.', { x: left, y: 320, size: 124, at: '#markup' });

    const barY = 545;
    const barH = 280;
    label(s, 'PRICE $140', { x: right, y: 505, color: INK, align: 'right', at: '#sell' });
    const { costW } = priceBar(s, { y: barY, h: barH, costAt: -1, profitAt: -1 });

    // Green under the cost (markup), vermilion under the whole price (margin).
    rect(s, { x: 0, y: barY + barH + 14, w: costW, h: 14, color: GREEN, at: '#markup', grow: true });
    rect(s, { x: 0, y: barY + barH + 38, w: right, h: 14, color: RED, at: '#margin', grow: true });

    label(s, 'MARKUP · ON COST', { x: left, y: 960, color: GREEN, at: '#markup' });
    head(s, '$40 ÷ $100 = *40%*', { x: left, y: 1000, size: 84, mark: GREEN, at: '40%' });

    label(s, 'MARGIN · ON PRICE', { x: left, y: 1140, color: RED, at: '#margin' });
    head(s, '$40 ÷ $140 = *28.6%*', { x: left, y: 1180, size: 84, mark: RED, at: '28.6%' });
    rect(s, { x: left, y: 1282, w: 860, h: 12, color: RED, at: 'price#2', grow: true });
  },

  fix(s) {
    s.camera([]);
    const { left, right } = s.safe;
    floor(s);

    // Part 1: the price that keeps a true 40% margin.
    label(s, 'TO KEEP A TRUE', { x: left, y: 200, size: 64, at: 0, out: '#book' });
    head(s, '*40%* MARGIN', { x: left, y: 265, size: 124, mark: GREEN, at: 0, out: '#book' });

    const barY = 470;
    const barH = 260;
    const costW = (right * 100) / 166.67;
    const profitW = right - costW;
    rect(s, { x: 0, y: barY, w: costW, h: barH, color: GREY, at: 'needs', out: '#book', grow: true });
    label(s, 'COST $100', { x: left + 20, y: barY + barH / 2, size: 64, color: CREAM, at: 'needs', out: '#book' });
    rect(s, { x: costW, y: barY, w: profitW, h: barH, color: GREEN, at: 'price', out: '#book', grow: true });
    label(s, '+$66.67', { x: costW + 28, y: barY + barH / 2, size: 64, color: CREAM, at: 'price', out: '#book' });

    label(s, 'NEW PRICE', { x: left, y: 810, size: 56, at: 'price', out: '#book' });
    s.number(166.67, { prefix: '$', decimals: 2, x: left, y: 935, align: 'left', size: 180, font: 'display', color: INK, at: 'about', dur: 0.9, out: '#book', outDur: 0.2, maxWidth: 1000 });
    rect(s, { x: left, y: 1030, w: 700, h: 14, color: GREEN, at: s.time('$166.67') + 1.1, out: '#book', grow: true });
    head(s, '$66.67 ÷ $166.67 = *40%*', { x: left, y: 1080, size: 54, mark: GREEN, at: '$166.67', out: '#book' });

    // Part 2: the book. A flat stand-in for the mustard Book 2 cover.
    const B = s.time('#book') + 0.22;
    const cw = 470;
    const ch = 640;
    const ct = 170;
    rect(s, { x: left, y: ct, w: cw, h: ch, color: MUSTARD, at: B });
    rect(s, { x: left, y: ct, w: cw, h: 44, color: INK, at: B });
    s.text('PRICING\n& PROFIT', { x: left + 36, y: ct + 120, align: 'left', valign: 'top', size: 74, font: 'display', color: INK, lineHeight: 1.05, at: B });
    s.text('MADE CLEAR', { x: left + 36, y: ct + 310, align: 'left', valign: 'top', size: 50, font: 'display', color: INK, at: B });
    rect(s, { x: left + 36, y: ct + ch - 90, w: cw - 72, h: 12, color: INK, at: B });

    const sx = left + cw + 44;
    label(s, 'BOOK 2', { x: sx, y: ct + 50, at: 'Pricing' });
    head(s, '$40', { x: sx, y: ct + 90, size: 130, at: 'Pricing' });
    s.text('PDF ebook', { x: sx, y: ct + 290, align: 'left', size: 46, font: 'body', color: INK, at: 'Pricing' });
    s.text('220+ pages', { x: sx, y: ct + 356, align: 'left', size: 46, font: 'body', color: INK, at: 'Profit' });
    s.text('5 worksheets', { x: sx, y: ct + 422, align: 'left', size: 46, font: 'body', color: INK, at: 'Made' });

    label(s, 'marginandmodel.com', { x: left, y: 920, size: 64, color: RED, at: 'Clear' });
    s.text('All 3 books in The Money Set: $90', { x: left, y: 1020, align: 'left', size: 46, font: 'body', color: INK, at: 'Clear' });
    s.text('14-day money-back guarantee', { x: left, y: 1085, align: 'left', size: 46, font: 'body', color: GREY, at: 'Clear' });
  },
};
