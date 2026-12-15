#!/usr/bin/env python3
"""Instagram and LinkedIn carousels (4:5, 1080 x 1350), one per topic.

Each carousel is one explainroo project with one scene per slide and no
narration. Slides are laid out in the 9:16 brand coordinates and mapped into
4:5 by tools/build.py (layout "4x5", SQ_BOTTOM). Facts from video-brief.md.
Output: output/carousels/<name>/NN.png and output/carousels/<name>.pdf.

Usage: python3 tools/carousels.py [make|stills]
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
VIDEOS = ROOT / "videos"

COMMON = r"""
const SQ_BOTTOM = 1470;

// Same frame on every slide: logo footer and page count, as in brand-examples.
function slide(s, n, total) {
  s.camera([]);
  s.image('assets/logo.png', { x: L + 150, y: 1440, w: 300, frame: 'none', radius: 0, shadow: false, at: -1, enter: 'none' });
  small(s, `${n}/${total}`, { x: R, y: 1440, size: 34, color: GREY, align: 'right', at: -1 });
}

function stepLabel(s, text) {
  small(s, text, { y: TOP + 20, size: 40, color: RED, at: -1 });
}

function priceBar(s, { y, h = 170, price = 140, profit = '$40', outline = null }) {
  const cw = (W * 100) / price;
  rect(s, { x: L, y, w: cw, h, color: SAND, at: -1 });
  small(s, 'Cost $100', { x: L + 28, y: y + h / 2, size: 46, color: INK, at: -1 });
  rect(s, { x: L + cw, y, w: W - cw, h, color: GREEN, at: -1 });
  small(s, profit, { x: L + cw + (W - cw) / 2, y: y + h / 2, size: 46, color: CREAM, align: 'center', at: -1 });
  rect(s, { x: L, y, w: W, h, stroke: INK, at: -1 });
  if (outline === 'cost') rect(s, { x: L, y, w: cw, h, stroke: GREEN, sw: 10, at: -1 });
  if (outline === 'all') rect(s, { x: L - 8, y: y - 8, w: W + 16, h: h + 16, stroke: RED, sw: 10, at: -1 });
}

function hbar(s, { y, w, color, text, label, h = 130 }) {
  small(s, label, { y: y - 34, size: 38, color: INK, at: -1 });
  rect(s, { x: L, y, w, h, color, at: -1 });
  small(s, text, { x: L + 26, y: y + h / 2, size: 54, color: CREAM, at: -1 });
}

function closeSlide(s, book, line) {
  head(s, line, { y: TOP + 10, size: 84, at: -1 });
  cover(s, book, { x: CX, y: 720, w: 330, at: -1, enter: 'none' });
  head(s, '$40 · PDF ebook', { x: CX, y: 960, size: 64, align: 'center', at: -1 });
  serif(s, 'Or all three books in The Money Set:\n$90 (save $30)', { x: CX, y: 1050, size: 40, weight: 600, align: 'center', valign: 'top', at: -1 });
  serif(s, '14-day money-back guarantee · Instant PDF download', { x: CX, y: 1180, size: 32, color: GREY, align: 'center', valign: 'top', at: -1 });
  head(s, 'marginandmodel.com', { x: CX, y: 1250, size: 60, color: RED, align: 'center', at: -1 });
}
"""

CAROUSELS = {
 "markup-margin": [
  r"""head(s, 'A 40% markup keeps', { y: TOP + 20, size: 100, at: -1 });
    head(s, '28.6%', { y: 520, size: 240, color: RED, at: -1 });
    drawCircle(s, { x: L + 405, y: 645, rx: 415, ry: 135, at: -1 });
    serif(s, 'Here is the math, step by step, and the price that keeps a true 40%.', { x: L, y: 880, size: 48, weight: 600, valign: 'top', at: -1 });
    small(s, 'Swipe', { y: 1100, size: 44, color: RED, at: -1 });""",
  r"""stepLabel(s, 'The usual way');
    head(s, 'Add 40% to your costs.', { y: TOP + 80, size: 96, at: -1 });
    small(s, 'Selling price $140', { y: 600, at: -1 });
    priceBar(s, { y: 640 });
    serif(s, 'A $100 cost becomes a $140 price. It feels like you keep 40%.', { x: L, y: 880, size: 48, weight: 600, valign: 'top', at: -1 });""",
  r"""head(s, '3 steps to price from the *margin*', { y: TOP + 10, size: 88, mark: GREEN, at: -1 });
    ['Work out your markup', 'Work out your margin', 'Price from the margin you want'].forEach((t, i) => {
      const y = 620 + i * 190;
      rect(s, { x: L, y, w: 130, h: 130, color: i === 1 ? RED : i === 2 ? GREEN : INK, at: -1 });
      head(s, String(i + 1), { x: L + 65, y: y + 18, size: 90, color: CREAM, align: 'center', at: -1 });
      serif(s, t, { x: L + 170, y: y + 65, size: 50, weight: 600, maxWidth: W - 170, at: -1 });
    });""",
  r"""stepLabel(s, 'Step 1');
    head(s, 'Markup is profit ÷ *cost*.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    priceBar(s, { y: 620, outline: 'cost' });
    head(s, '$40 ÷ $100', { y: 870, size: 120, at: -1 });
    head(s, '= 40%', { y: 1020, size: 150, color: GREEN, at: -1 });""",
  r"""stepLabel(s, 'Step 2');
    head(s, 'Margin is profit ÷ *price*.', { y: TOP + 80, size: 92, at: -1 });
    priceBar(s, { y: 620, outline: 'all' });
    head(s, '$40 ÷ $140', { y: 870, size: 120, at: -1 });
    head(s, '= 28.6%', { y: 1020, size: 150, color: RED, at: -1 });
    drawUnderline(s, { x: L + 150, y: 1185, w: 560, at: -1 });""",
  r"""stepLabel(s, 'Step 3');
    head(s, 'Price from the *margin*.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    serif(s, 'At a 40% margin, the cost is 60% of the price. So divide the cost by 0.6.', { x: L, y: 560, size: 46, weight: 600, valign: 'top', at: -1 });
    head(s, '$100 ÷ 0.6', { y: 760, size: 120, at: -1 });
    head(s, '= $166.67', { y: 910, size: 140, color: GREEN, at: -1 });
    priceBar(s, { y: 1100, h: 130, price: 166.67, profit: '$66.67' });
    small(s, 'Check: $66.67 ÷ $166.67 = 40%', { y: 1275, size: 38, color: INK, at: -1 });""",
  r"""closeSlide(s, 2, 'The worked math is in *Book 2*.');""",
 ],
 "profit-cash": [
  r"""head(s, 'Profitable, and short of *cash*?', { y: TOP + 10, size: 104, at: -1 });
    rect(s, { x: L, y: 640, w: W / 2 - 12, h: 360, color: GREEN, at: -1 });
    small(s, 'Profit', { x: L + 36, y: 700, size: 44, color: CREAM, at: -1 });
    head(s, 'Counted', { x: L + 36, y: 820, size: 66, color: CREAM, at: -1, maxWidth: W / 2 - 60 });
    rect(s, { x: L + W / 2 + 12, y: 640, w: W / 2 - 12, h: 360, color: RED, at: -1 });
    small(s, 'Cash', { x: L + W / 2 + 48, y: 700, size: 44, color: CREAM, at: -1 });
    head(s, 'Not yet', { x: L + W / 2 + 48, y: 820, size: 66, color: CREAM, at: -1, maxWidth: W / 2 - 60 });
    serif(s, 'One month, day by day.', { x: L, y: 1070, size: 48, weight: 600, valign: 'top', at: -1 });
    small(s, 'Swipe', { y: 1200, size: 44, color: RED, at: -1 });""",
  r"""stepLabel(s, 'Day 1');
    head(s, 'The sale counts as *profit*.', { y: TOP + 80, size: 92, mark: GREEN, at: -1 });
    month(s, { 1: [GREEN, 'Sale'] });""",
  r"""stepLabel(s, 'Day 15');
    head(s, 'The *bills* are due.', { y: TOP + 80, size: 92, at: -1 });
    month(s, { 1: [GREEN, 'Sale'], 15: [RED, 'Bills'] });""",
  r"""stepLabel(s, 'Day 30');
    head(s, 'If the customer pays 30 days later, the *cash* arrives now.', { y: TOP + 80, size: 72, at: -1 });
    month(s, { 1: [GREEN, 'Sale'], 15: [RED, 'Bills'], 30: [GREEN, 'Cash'] }, true);""",
  r"""head(s, 'Three things widen the *gap*.', { y: TOP + 10, size: 92, at: -1 });
    ['Customers pay late', 'Stock is paid for before it sells', 'Loan payments still go out in a slow month'].forEach((t, i) => {
      const y = 600 + i * 200;
      rect(s, { x: L, y, w: 130, h: 150, color: RED, at: -1 });
      rect(s, { x: L + 33, y: y + 68, w: 64, h: 14, color: CREAM, at: -1 });
      serif(s, t, { x: L + 170, y: y + 75, size: 50, weight: 600, maxWidth: W - 170, at: -1 });
    });""",
  r"""closeSlide(s, 1, 'Profit vs cash: *Book 1*.');""",
 ],
 "loan-cost": [
  r"""head(s, 'Which loan costs the *most*?', { y: TOP + 10, size: 88, at: -1 });
    small(s, 'Quoted rates', { y: 600, at: -1 });
    offers(s, [[5, GREEN, '5%'], [8.0, GREY, '8.0%'], [7.25, GREY, '7.25%']]);
    small(s, 'A worked example from Book 3. Swipe.', { y: 1260, size: 40, color: RED, at: -1 });""",
  r"""stepLabel(s, 'The online lender');
    head(s, '"Just 5%" add-on, no fee.', { y: TOP + 80, size: 92, at: -1 });
    serif(s, '$100,000 over 5 years.', { x: L, y: 580, size: 52, weight: 600, valign: 'top', at: -1 });
    small(s, 'Monthly payment', { y: 760, at: -1 });
    head(s, '$2,083.33', { y: 800, size: 160, at: -1 });""",
  r"""stepLabel(s, 'Paid back');
    head(s, '$2,083.33 × 60 months', { y: TOP + 80, size: 84, at: -1 });
    head(s, '$125,000', { y: 540, size: 165, color: RED, at: -1 });
    const bw = (W * 100) / 125;
    rect(s, { x: L, y: 820, w: bw, h: 150, color: SAND, at: -1 });
    small(s, '$100,000 borrowed', { x: L + 28, y: 895, size: 44, color: INK, at: -1 });
    rect(s, { x: L + bw, y: 820, w: W - bw, h: 150, color: RED, at: -1 });
    rect(s, { x: L, y: 820, w: W, h: 150, stroke: INK, at: -1 });
    small(s, '+$25,000', { x: R, y: 1010, size: 48, color: RED, align: 'right', at: -1 });""",
  r"""stepLabel(s, 'True rates');
    head(s, '"Just 5%" is *9.55%*.', { y: TOP + 80, size: 96, at: -1 });
    offers(s, [[9.55, RED, '9.55%'], [8.0, GREY, '8.0%'], [7.25, GREY, '7.25%']]);
    small(s, 'The lowest quoted rate, the most expensive loan', { y: 1260, size: 38, color: INK, at: -1 });""",
  r"""stepLabel(s, 'Another example');
    head(s, '6.9% add-on is about *12.3%*.', { y: TOP + 80, size: 92, at: -1 });
    small(s, '$50,000 over 5 years', { y: 590, color: INK, at: -1 });
    const pt = W / 12.3;
    hbar(s, { y: 700, w: 6.9 * pt, color: GREEN, text: '6.9%', label: 'Quoted add-on rate' });
    hbar(s, { y: 920, w: 12.3 * pt, color: RED, text: 'About 12.3%', label: 'True rate' });
    small(s, 'Close to double', { x: R, y: 1100, size: 48, color: RED, align: 'right', at: -1 });""",
  r"""head(s, 'Before you sign, find the *true rate*.', { y: TOP + 10, size: 100, at: -1 });
    serif(s, 'Ask each lender for the effective annual rate. That is the true rate.', { x: L, y: 640, size: 48, weight: 600, valign: 'top', at: -1 });
    serif(s, 'Compare offers on their true rates, the way the worked example does.', { x: L, y: 900, size: 48, weight: 600, valign: 'top', at: -1 });""",
  r"""closeSlide(s, 3, 'Loans and their true cost: *Book 3*.');""",
 ],
}

EXTRA = {
 "profit-cash": r"""
// The month grid from 02-profit-vs-cash. marks: { day: [color, word] }.
function month(s, marks, wait = false) {
  const COLS = 6, CW = 134, CH = 92, GAP = 12, top = 640;
  for (let d = 1; d <= 30; d++) {
    const x = L + ((d - 1) % COLS) * (CW + GAP), y = top + Math.floor((d - 1) / COLS) * (CH + GAP);
    const m = marks[d];
    rect(s, { x, y, w: CW, h: CH, color: m ? m[0] : SAND, at: -1 });
    small(s, String(d), { x: x + 16, y: y + 26, size: 28, color: m ? CREAM : GREY, at: -1 });
    if (m) small(s, m[1], { x: x + CW / 2, y: y + 62, size: 34, color: CREAM, align: 'center', at: -1 });
    else if (wait) rect(s, { x: x + 3, y: y + 3, w: CW - 6, h: CH - 6, stroke: GREY, sw: 3, at: -1 });
  }
}
""",
 "loan-cost": r"""
// Three loan offers as square bars; the online lender first.
function offers(s, bars) {
  const base = 1140, px = 52, bw = 240, gap = 72, names = ['Online lender', 'Bank loan', 'Bank loan'];
  bars.forEach(([r, c, t], i) => {
    const x = L + i * (bw + gap);
    rect(s, { x, y: base - r * px, w: bw, h: r * px, color: c, at: -1 });
    small(s, t, { x: x + bw / 2, y: base - r * px + 50, size: 50, color: CREAM, align: 'center', at: -1 });
    small(s, names[i], { x: x + bw / 2, y: base + 42, size: 34, color: INK, align: 'center', at: -1 });
  });
  rect(s, { x: L, y: base, w: W, h: 4, color: INK, at: -1 });
}
""",
}


def make():
    for name, slides in CAROUSELS.items():
        d = VIDEOS / f"carousel-{name}"
        d.mkdir(exist_ok=True)
        (d / "meta.json").write_text(json.dumps({"title": f"Carousel: {name}", "captions": False, "layout": "4x5", "targetSeconds": 2 * len(slides)}) + "\n")
        (d / "script.md").write_text(f"# Carousel: {name}\n\n" + "".join(f"## s{i + 1} {{min=2}}\n\n" for i in range(len(slides))))
        n = len(slides)
        fns = "".join(f"  s{i + 1}(s) {{\n    slide(s, {i + 1}, {n});\n    {code}\n  }},\n\n" for i, code in enumerate(slides))
        (d / "body.js").write_text(f"// Carousel: {name}. See tools/carousels.py.\n{COMMON}{EXTRA.get(name, '')}\nexport default {{\n{fns}}};\n")
    print("made", len(CAROUSELS))


def stills():
    for name, slides in CAROUSELS.items():
        slug = f"carousel-{name}"
        subprocess.run(["python3", str(ROOT / "tools/build.py"), slug], check=True, capture_output=True)
        p = VIDEOS / slug
        out = ROOT / "output" / "carousels" / name
        out.mkdir(parents=True, exist_ok=True)
        cmd = "npx --yes explainroo voice . >/dev/null 2>&1; " + "; ".join(f"npx --yes explainroo still . s{i + 1}@1.5 >/dev/null 2>&1" for i in range(len(slides)))
        subprocess.run(cmd, shell=True, cwd=p)
        pngs = []
        for i in range(len(slides)):
            dst = out / f"{i + 1:02d}.png"
            shutil.copy(p / f"out/stills/s{i + 1}@1.5.png", dst)
            pngs.append(Image.open(dst).convert("RGB"))
        pngs[0].save(ROOT / "output" / "carousels" / f"{name}.pdf", save_all=True, append_images=pngs[1:], resolution=150)
        print("carousel", name, len(pngs), "slides", pngs[0].size)


if __name__ == "__main__":
    (stills if sys.argv[1:] == ["stills"] else make)()
