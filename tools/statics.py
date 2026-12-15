#!/usr/bin/env python3
"""Static image ads: one frame per topic in 9:16, 4:5 and 1:1.

Each ad has the problem headline, the chart from its video, the book cover,
the price ($40, or $90 for the set), the guarantee line and the URL. Facts
from video-brief.md only. Output: output/static/<topic>-<ratio>.png.

Usage: python3 tools/statics.py [make|stills]
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIDEOS = ROOT / "videos"

COMMON = r"""
// Static ads use the frame down to the URL line, so the 1:1 and 4:5 mapping
// in tools/build.py fits everything above y 1460.
const SQ_BOTTOM = 1460;
// Price block shared by the static ads: cover, price, set line, guarantee, URL.
function offerBlock(s, book) {
  const y = 1060;
  if (book === 'set') {
    s.image('assets/money-set-mockup.jpg', { x: L + 140, y: y + 125, w: 280, frame: 'none', radius: 0, shadow: false, at: -1 });
    head(s, '$90 for all three', { x: L + 300, y, size: 56, at: -1, maxWidth: W - 300 });
    serif(s, 'Three PDF ebooks. Save $30 on buying them one by one.', { x: L + 300, y: y + 150, size: 36, weight: 600, maxWidth: W - 300, valign: 'top', at: -1 });
  } else {
    cover(s, book, { x: L + 95, y: y + 123, w: 190, at: -1, enter: 'none' });
    head(s, '$40 · PDF ebook', { x: L + 230, y, size: 56, at: -1, maxWidth: W - 230 });
    serif(s, 'Or all three books in The Money Set: $90 (save $30)', { x: L + 230, y: y + 80, size: 36, weight: 600, maxWidth: W - 230, valign: 'top', at: -1 });
  }
  serif(s, '14-day money-back guarantee · Instant PDF download', { x: L, y: 1335, size: 32, color: GREY, valign: 'top', at: -1 });
  head(s, 'marginandmodel.com', { y: 1385, size: 60, color: RED, at: -1 });
}

function hbar(s, { y, w, color, text, label, h = 130, textColor = CREAM }) {
  small(s, label, { y: y - 34, size: 36, color: INK, at: -1 });
  rect(s, { x: L, y, w, h, color, at: -1 });
  small(s, text, { x: L + 26, y: y + h / 2, size: 54, color: textColor, at: -1 });
}
"""

ADS = {
 "markup-margin": (2, r"""
    head(s, 'A 40% markup keeps *28.6%*.', { y: TOP + 10, size: 100, at: -1 });
    small(s, 'Selling price $140', { y: 590, at: -1 });
    const cw = (W * 100) / 140;
    rect(s, { x: L, y: 625, w: cw, h: 150, color: SAND, at: -1 });
    small(s, 'Cost $100', { x: L + 26, y: 700, size: 46, color: INK, at: -1 });
    rect(s, { x: L + cw, y: 625, w: W - cw, h: 150, color: GREEN, at: -1 });
    small(s, '$40', { x: L + cw + (W - cw) / 2, y: 700, size: 46, color: CREAM, align: 'center', at: -1 });
    rect(s, { x: L, y: 625, w: W, h: 150, stroke: INK, at: -1 });
    small(s, 'Margin: $40 ÷ $140', { y: 815, size: 40, color: INK, at: -1 });
    head(s, '28.6%', { y: 872, size: 130, color: RED, at: -1 });
    drawCircle(s, { x: L + 230, y: 940, rx: 270, ry: 74, at: -1 });
    small(s, 'not 40%', { x: L + 560, y: 942, size: 48, color: INK, at: -1 });
"""),
 "profit-cash": (1, r"""
    head(s, 'Profit on day 1. *Cash* on day 30.', { y: TOP + 10, size: 96, at: -1 });
    const y = 600;
    rect(s, { x: L, y, w: W / 2 - 12, h: 300, color: GREEN, at: -1 });
    small(s, 'Profit', { x: L + 36, y: y + 60, size: 44, color: CREAM, at: -1 });
    head(s, 'Day 1', { x: L + 36, y: y + 150, size: 80, color: CREAM, at: -1, maxWidth: W / 2 - 60 });
    rect(s, { x: L + W / 2 + 12, y, w: W / 2 - 12, h: 300, color: RED, at: -1 });
    small(s, 'Cash', { x: L + W / 2 + 48, y: y + 60, size: 44, color: CREAM, at: -1 });
    head(s, 'Day 30', { x: L + W / 2 + 48, y: y + 150, size: 80, color: CREAM, at: -1, maxWidth: W / 2 - 60 });
    serif(s, "Bills don't wait for the cash.", { x: L, y: 960, size: 48, weight: 600, valign: 'top', at: -1 });
"""),
 "loan-cost": (3, r"""
    head(s, '"Just 5%" was a *9.55%* loan.', { y: TOP + 10, size: 96, at: -1 });
    const base = 960, px = 36, bw = 240, gap = 72, col = (i) => L + i * (bw + gap);
    const bars = [[9.55, RED, '9.55%', 'Online lender'], [8.0, GREY, '8.0%', 'Bank loan'], [7.25, GREY, '7.25%', 'Bank loan']];
    bars.forEach(([r, c, t, n], i) => {
      rect(s, { x: col(i), y: base - r * px, w: bw, h: r * px, color: c, at: -1 });
      small(s, t, { x: col(i) + bw / 2, y: base - r * px + 46, size: 48, color: CREAM, align: 'center', at: -1 });
      small(s, n, { x: col(i) + bw / 2, y: base + 34, size: 32, color: INK, align: 'center', at: -1 });
    });
    small(s, 'Quoted 5%, 8.0% and 7.25%. True rates below.', { y: 530, size: 28, color: GREY, at: -1 });
    rect(s, { x: L, y: base, w: W, h: 4, color: INK, at: -1 });
"""),
 "add-on-rate": (3, r"""
    head(s, '6.9% add-on. *12.3%* true rate.', { y: TOP + 10, size: 96, at: -1 });
    small(s, '$50,000 over 5 years', { y: 560, color: INK, at: -1 });
    const pt = W / 12.3;
    hbar(s, { y: 650, w: 6.9 * pt, color: GREEN, text: '6.9%', label: 'Quoted add-on rate' });
    hbar(s, { y: 860, w: 12.3 * pt, color: RED, text: 'About 12.3%', label: 'True rate' });
    small(s, 'Close to double', { x: R, y: 1025, size: 40, color: RED, align: 'right', at: -1 });
"""),
 "quote-simone": (2, r"""
    small(s, 'Simone A., online shop owner', { y: TOP + 24, at: -1 });
    head(s, 'Added 40%. Kept *28.6%*.', { y: TOP + 80, size: 96, at: -1 });
    const pt = W / 40;
    hbar(s, { y: 640, w: 40 * pt, color: GREY, text: '40%', label: 'What she thought she kept' });
    hbar(s, { y: 850, w: 28.6 * pt, color: RED, text: '28.6%', label: 'What she kept' });
    small(s, 'Received a free copy before launch', { y: 1012, size: 30, color: GREY, at: -1 });
"""),
 "quote-ingrid": (3, r"""
    small(s, 'Ingrid L., starting a business', { y: TOP + 24, at: -1 });
    head(s, '"Just 5%" was *9.55%*.', { y: TOP + 80, size: 96, at: -1 });
    const pt = W / 10;
    hbar(s, { y: 640, w: 5 * pt, color: GREEN, text: '5%', label: 'Quoted rate' });
    hbar(s, { y: 850, w: 9.55 * pt, color: RED, text: '9.55%', label: 'True rate' });
    small(s, 'Received a free copy before launch', { y: 1012, size: 30, color: GREY, at: -1 });
"""),
 "money-set": ("set", r"""
    head(s, 'Price. Cash. *Loans.*', { y: TOP + 10, size: 96, at: -1 });
    serif(s, 'Three PDF ebooks on the money side of a business, read in order.', { x: L, y: 478, size: 36, weight: 600, valign: 'top', at: -1 });
    const cw = 250, gap = (W - 3 * cw) / 2;
    ['Read the numbers', 'Earn money', 'Grow it'].forEach((t, i) => {
      const x = L + cw / 2 + i * (cw + gap);
      cover(s, i + 1, { x, y: 745, w: cw, at: -1, enter: 'none' });
      small(s, t, { x, y: 935, size: 32, color: INK, align: 'center', at: -1 });
    });
    small(s, 'Over 800 pages · 15 worksheets', { x: CX, y: 1000, size: 36, color: INK, align: 'center', at: -1 });
"""),
}


def make():
    for topic, (book, code) in ADS.items():
        d = VIDEOS / f"static-{topic}"
        d.mkdir(exist_ok=True)
        (d / "meta.json").write_text(json.dumps({"title": f"Static ad: {topic}", "captions": False, "targetSeconds": 2}) + "\n")
        (d / "script.md").write_text(f"# Static ad: {topic}\n\n## ad {{min=2}}\n")
        b = "'set'" if book == "set" else str(book)
        (d / "body.js").write_text(f"// Static image ad: {topic}. See tools/statics.py.\n{COMMON}\nexport default {{\n  ad(s) {{\n    s.camera([]);{code}    offerBlock(s, {b});\n  }},\n}};\n")
    print("made", len(ADS))


def stills():
    out = ROOT / "output" / "static"
    out.mkdir(parents=True, exist_ok=True)
    for topic in ADS:
        for suffix, ratio in (("", "9x16"), ("-4x5", "4x5"), ("-1x1", "1x1")):
            slug = f"static-{topic}{suffix}"
            subprocess.run(["python3", str(ROOT / "tools/build.py"), slug], check=True, capture_output=True)
            p = VIDEOS / slug
            subprocess.run("npx --yes explainroo voice . >/dev/null 2>&1; npx --yes explainroo still . ad@1.5 >/dev/null 2>&1", shell=True, cwd=p)
            shutil.copy(p / "out/stills/ad@1.5.png", out / f"{topic}-{ratio}.png")
            print("still", topic, ratio)


if __name__ == "__main__":
    (stills if sys.argv[1:] == ["stills"] else make)()
