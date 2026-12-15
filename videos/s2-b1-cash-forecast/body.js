// Remake, video 03. Book 1, chapter 12: Hearth Bakery's 13-week cash forecast
// (Tables 12.1 and 12.2). Split refit: $9,000 in week 6 and $9,000 in week 13.

const BEFORE = [26350, 23900, 32300, 25280, 29280, 8480, 16880, 9860, 13860, 11060, 11660, 4640, 15140];
const AFTER = [26350, 23900, 32300, 25280, 29280, 17480, 25880, 18860, 22860, 20060, 20660, 13640, 15140];
const BASE = 1190, SCALE = 520 / 35000, MIN = 10000;
const GAPB = 12, BW = (W - GAPB * 12) / 13;
const bx = (i) => L + i * (BW + GAPB);
const KICK = '13-week cash forecast';

// The 13 weekly bars. vals: closing cash; from: earlier values to move from;
// at: when they grow or move; hi: week numbers (1-13) to outline.
function chart(s, { vals, from = null, at, still = false, hi = [], hiAt, red = true, labels = true }) {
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
  for (let i = 0; labels && i < 13; i++) {
    if (i % 2 === 0 || i === 5 || i === 11) small(s, String(i + 1), { x: bx(i) + BW / 2, y: BASE + 36, size: 32, color: GREY, align: 'center', at: still ? -1 : at });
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
    head(s, 'Profitable, and still *short of cash*?', { y: TOP + 80, size: 84, at: -1 });
    chart(s, { vals: BEFORE, at: 0.4, red: false });
    small(s, 'Cash at the end of each week', { y: 648, size: 38, color: GREY, at: 0.4 });
  },

  dip(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, "Rosa's bakery", { y: TOP + 80, size: 96, at: 0 });
    s.icon('croissant', { x: R - 70, y: 580, size: 110, color: MUSTARD, at: 0.2 });
    chart(s, { vals: BEFORE, still: true, red: false });
    small(s, 'Week 12: $4,640', { x: L, y: 600, size: 48, color: RED, at: '$4,640' });
    ringBar(s, 12, BEFORE, '$4,640');
    minLine(s, { at: '#min' });
  },

  fix(s) {
    s.camera([]);
    kicker(s, 1, KICK, { at: -1 });
    head(s, 'Split the *refit*.', { y: TOP + 80, size: 96, mark: GREEN, at: 0 });
    chart(s, { vals: BEFORE, still: true, hi: [6], hiAt: 0.4 });
    minLine(s, { at: -1 });
    small(s, 'Week 6: $18,000 refit', { x: L, y: 500, size: 44, color: RED, at: 0.4 });
    small(s, 'Paid in two halves of $9,000', { x: L, y: 555, size: 44, color: INK, at: '#split' });
    chart(s, { vals: AFTER, from: BEFORE, at: s.time('#split') + 0.4, labels: false });
    small(s, 'Lowest week: $13,640', { x: L, y: 610, size: 48, color: GREEN, at: '#low' });
  },

  cta(s) {
    ctaBook(s, 1);
  },
};
