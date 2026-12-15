// Series 2, video 03. Book 1, chapter 12: Hearth Bakery's 13-week cash forecast
// (Tables 12.1 and 12.2). Split refit: $9,000 in week 6 and $9,000 in week 13.

const BEFORE = [26350, 23900, 32300, 25280, 29280, 8480, 16880, 9860, 13860, 11060, 11660, 4640, 15140];
const AFTER = [26350, 23900, 32300, 25280, 29280, 17480, 25880, 18860, 22860, 20060, 20660, 13640, 15140];
const BASE = 1190, SCALE = 520 / 35000, MIN = 10000;
const GAPB = 12, BW = (W - GAPB * 12) / 13;
const bx = (i) => L + i * (BW + GAPB);
const KICK = 'Book 1 · Cash forecast';

// The 13 weekly bars. vals: closing cash; from: earlier values to move from;
// at: when they grow or move; hi: week numbers (1-13) to outline.
function chart(s, { vals, from = null, at, still = false, hi = [], hiAt, red = true }) {
  s.draw({ at: still ? -1 : at, dur: from ? 1.0 : 0.9, enter: 'none', box: { x: CX, y: BASE - 260, w: W, h: 520 } }, (ctx, life) => {
    for (let i = 0; i < 13; i++) {
      let v;
      if (from) v = s.lerp(from[i], vals[i], s.ease.inOut(life.p));
      else v = vals[i] * (still ? 1 : s.ease.outQuart(s.clamp((life.p - i * 0.04) / 0.5, 0, 1)));
      const below = from ? v < MIN : vals[i] < MIN;
      const h = v * SCALE;
      ctx.fillStyle = red && below ? RED : GREEN;
      ctx.fillRect(bx(i), BASE - h, BW, h);
    }
    ctx.fillStyle = INK;
    ctx.fillRect(L, BASE, W, 4);
  });
  for (let i = 0; i < 13; i++) {
    if (i % 2 === 0 || i === 5 || i === 11) small(s, String(i + 1), { x: bx(i) + BW / 2, y: BASE + 36, size: 32, color: GREY, align: 'center', at: -1 });
  }
  for (const wk of hi) ringBar(s, wk, vals, hiAt);
}

// A hand-drawn ring around one week's bar (1-13).
function ringBar(s, wk, vals, at) {
  const i = wk - 1, h = vals[i] * SCALE;
  drawCircle(s, { x: bx(i) + BW / 2, y: BASE - h / 2, rx: BW * 0.95, ry: Math.max(70, h / 2 + 30), at, sw: 7 });
}

function minLine(s, { at }) {
  const y = BASE - MIN * SCALE;
  s.draw({ at, dur: 0.5, enter: 'none', box: { x: CX, y, w: W, h: 8 } }, (ctx, life) => {
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.setLineDash([16, 12]);
    ctx.beginPath();
    ctx.moveTo(L, y);
    ctx.lineTo(L + W * s.ease.out(life.p), y);
    ctx.stroke();
    ctx.restore();
  });
  s.draw({ at, enter: 'none', box: { x: L + 40, y: 1290, w: 80, h: 6 } }, (ctx) => {
    ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.setLineDash([16, 12]);
    ctx.beginPath(); ctx.moveTo(L, 1290); ctx.lineTo(L + 80, 1290); ctx.stroke(); ctx.restore();
  });
  small(s, "Rosa's minimum: $10,000", { x: L + 104, y: 1290, size: 38, color: INK, at });
}

export default {
  hook(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Profitable.\nStill short of *cash*.', { y: TOP + 80, size: 100, at: -1 });
    small(s, 'Cash at the end of week 12', { y: 720, size: 44, color: INK, at: '#dip' });
    bigCount(s, 4640, { from: 22000, prefix: '$', y: 770, size: 210, color: RED, at: '#dip', dur: 1.3 });
    s.icon('croissant', { x: R - 110, y: 1130, size: 150, color: MUSTARD, at: 0.6 });
    serif(s, 'Hearth Bakery, a business you follow through Book 1', { x: L, y: 1130, size: 40, color: BODY, maxWidth: W - 260, at: 0.6 });
  },

  forecast(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, '13 weeks of *cash*', { y: TOP + 80, size: 96, mark: GREEN, at: 0 });
    small(s, 'Cash at the end of each week, April to June', { y: 590, size: 38, color: GREY, at: '#weeks' });
    chart(s, { vals: BEFORE, at: '#weeks', red: false });
    minLine(s, { at: '#min' });
  },

  refit(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Cash *dips* below the line.', { y: TOP + 80, size: 92, at: 0 });
    chart(s, { vals: BEFORE, still: true, hi: [6], hiAt: 'refit' });
    minLine(s, { at: -1 });
    small(s, 'Week 6: $18,000 refit', { x: L, y: 600, size: 44, color: RED, at: 0.3 });
    ringBar(s, 12, BEFORE, '#twelve');
    small(s, 'Week 12: $4,640', { x: L, y: 660, size: 44, color: RED, at: '#twelve' });
  },

  fix(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Split the *refit*.', { y: TOP + 80, size: 96, mark: GREEN, at: 0 });
    small(s, 'Refit paid in two halves of $9,000', { y: 600, size: 42, color: INK, at: 'split' });
    chart(s, { vals: AFTER, from: BEFORE, at: '#split' });
    minLine(s, { at: -1 });
    small(s, 'Lowest week: $13,640', { x: L, y: 660, size: 44, color: GREEN, at: '$13,640' });
  },

  book(s) {
    s.camera([]);
    inTheBook(s, 1, 'Chapter 12: Managing Cash Day to Day', 'Appendix B: a blank 13-week cash forecast to fill in.', { at: 0, extraAt: '#ws' });
  },

  end(s) {
    endBook2(s, 1);
  },
};
