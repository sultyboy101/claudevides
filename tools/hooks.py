#!/usr/bin/env python3
"""Hook variants: copy a base video and replace only its hook scene.

PROMPT.md step 6 asks for 2 more versions of each main video with a different
first 2 seconds: a question, a bold number or a mistake. Each variant keeps the
base video's main scene and end card, so only the hook below is new.

Usage: python3 tools/hooks.py   (writes videos/<base>-hook2 and -hook3)
"""
import json
import re
import shutil
from pathlib import Path

VIDEOS = Path(__file__).resolve().parent.parent / "videos"

V = {}

V["01-markup-vs-margin-hook2"] = ("01-markup-vs-margin", "bold number",
"*28.6%*. [#keep] That's what you keep when you add 40% to your costs.",
"""  hook(s) {
    s.camera([]);
    small(s, 'A 40% markup keeps:', { y: TOP + 24, at: -1 });
    head(s, '*28.6%*', { y: TOP + 70, size: 220, at: -1 });
    small(s, 'Your cost', { y: 640, at: '#keep' });
    priceBar(s, { y: 680, h: 190, costAt: '#keep', profitAt: '40%' });
    small(s, 'Markup: +40%', { x: R, y: 915, color: GREEN, align: 'right', at: '40%' });
  },""")

V["01-markup-vs-margin-hook3"] = ("01-markup-vs-margin", "mistake",
"The pricing mistake: [#add] add *40%* to your costs [#expect] and expect to keep 40%.",
"""  hook(s) {
    s.camera([]);
    small(s, 'The pricing mistake', { y: TOP + 24, size: 44, color: RED, at: -1 });
    head(s, 'Add 40%, expect *40%*.', { y: TOP + 80, size: 92, at: -1 });
    small(s, 'Your cost', { y: 640, at: '#add' });
    priceBar(s, { y: 680, h: 190, costAt: '#add', profitAt: '40%#1' });
    small(s, 'Markup: +40%', { x: R, y: 915, color: GREEN, align: 'right', at: '40%#1' });
    small(s, 'You keep', { y: 1040, at: '#expect' });
    head(s, '40%?', { y: 1080, size: 190, color: GREY, at: '#expect' });
  },""")

TILES = """    const y = 640;
    rect(s, { x: L, y, w: W / 2 - 12, h: 420, color: GREEN, at: @A@, sfx: 'pop' });
    small(s, 'Profit', { x: L + 36, y: y + 70, size: 44, color: CREAM, at: @A@ });
    head(s, @T1@, { x: L + 36, y: y + 200, size: 66, color: CREAM, at: @A@, maxWidth: W / 2 - 60 });
    rect(s, { x: L + W / 2 + 12, y, w: W / 2 - 12, h: 420, color: RED, at: @B@, sfx: 'pop' });
    small(s, 'Cash', { x: L + W / 2 + 48, y: y + 70, size: 44, color: CREAM, at: @B@ });
    head(s, @T2@, { x: L + W / 2 + 48, y: y + 200, size: 66, color: CREAM, at: @B@, maxWidth: W / 2 - 60 });"""

V["02-profit-vs-cash-hook2"] = ("02-profit-vs-cash", "bold number",
"*30 days*. [#late] The customer pays late, [#profit] and your profit isn't cash yet.",
"""  hook(s) {
    s.camera([]);
    small(s, 'From sale to cash', { y: TOP + 24, at: -1 });
    head(s, '*30 days*', { y: TOP + 70, size: 150, at: -1 });
""" + TILES.replace("@A@", "'#late'").replace("@B@", "'#profit'").replace("@T1@", "'Day 1'").replace("@T2@", "'Day 30'") + """
  },""")

V["02-profit-vs-cash-hook3"] = ("02-profit-vs-cash", "mistake",
"The cash mistake: [#think] thinking *profit* means cash in the bank.",
"""  hook(s) {
    s.camera([]);
    small(s, 'The cash mistake', { y: TOP + 24, size: 44, color: RED, at: -1 });
    head(s, 'Profit means *cash*?', { y: TOP + 80, size: 104, at: -1 });
""" + TILES.replace("@A@", "'profit'").replace("@B@", "'bank'").replace("@T1@", "'Counted'").replace("@T2@", "'Not yet'") + """
  },""")

V["03-just-5-percent-hook2"] = ("03-just-5-percent", "bold number",
"*9.55%*. [#sold] That's the true rate on a loan sold as *just 5%*.",
"""  hook(s) {
    s.camera([]);
    small(s, 'The true rate', { y: TOP + 24, at: -1 });
    head(s, '*9.55%*', { y: TOP + 70, size: 220, at: -1 });
    quotes(s, '#sold');
    offer(s, 0, { rate: 5, text: '5%', color: GREEN, name: 'Online lender', at: 'just' });
  },""")

V["03-just-5-percent-hook3"] = ("03-just-5-percent", "mistake",
"The loan mistake: [#pick] picking the lowest quoted rate. [#cheap] Like *just 5%*.",
"""  hook(s) {
    s.camera([]);
    small(s, 'The loan mistake', { y: TOP + 24, size: 44, color: RED, at: -1 });
    head(s, 'Picking the lowest *quoted* rate.', { y: TOP + 80, size: 84, at: -1 });
    quotes(s, '#pick');
    offer(s, 0, { rate: 5, text: '5%', color: GREEN, name: 'Online lender', at: '#cheap' });
  },""")

V["05-quote-simone-hook2"] = ("05-quote-simone", "question",
"Simone A. added *40%* to her costs for years. [#q] Did she keep 40%?",
"""  hook(s) {
    s.camera([]);
    small(s, 'Simone A., online shop owner', { y: TOP + 24, at: -1 });
    head(s, 'Did she keep *40%*?', { y: TOP + 80, size: 96, mark: GREEN, at: -1 });
    pctBar(s, { y: 640, pct: 40, pt: PT, color: GREEN, text: '+40%', label: 'Markup on cost', at: 'costs' });
    pctBar(s, { y: 900, pct: 40, pt: PT, color: GREY, text: '?', label: 'What she kept', at: '#q' });
    freeCopy(s);
  },""")

V["05-quote-simone-hook3"] = ("05-quote-simone", "bold number",
"*40%*. [#added] Simone A. added it to her costs for years, [#thought] and thought she kept it.",
"""  hook(s) {
    s.camera([]);
    small(s, 'Simone A., online shop owner', { y: TOP + 24, at: -1 });
    head(s, '*40%*', { y: TOP + 70, size: 240, mark: GREEN, at: -1 });
    pctBar(s, { y: 680, pct: 40, pt: PT, color: GREEN, text: '+40%', label: 'Added to her costs, for years', at: '#added' });
    pctBar(s, { y: 940, pct: 40, pt: PT, color: GREY, text: '40%?', label: 'What she thought she kept', at: '#thought' });
    freeCopy(s);
  },""")

QBOX = """    small(s, 'True rate', { y: 864, size: 38, color: INK, at: Q });
    rect(s, { x: L, y: 900, w: W, h: 140, stroke: GREY, sw: 4, at: Q, sfx: 'pop' });
    head(s, '?', { x: L + 28, y: 915, size: 100, color: GREY, at: Q });"""

V["06-quote-ingrid-hook2"] = ("06-quote-ingrid", "question",
"Ingrid L. was starting a business. [#q] Was her *5%* loan really 5%?",
"""  hook(s) {
    s.camera([]);
    small(s, 'Ingrid L., starting a business', { y: TOP + 24, at: -1 });
    head(s, 'Was *5%* really 5%?', { y: TOP + 80, size: 96, mark: GREEN, at: -1 });
    pctBar(s, { y: 640, pct: 5, pt: PT, color: GREEN, text: '5%', label: 'Quoted rate', at: 'business' });
""" + QBOX.replace("Q }", "'#q' }").replace("Q,", "'#q',") + """
    freeCopy(s);
  },""")

V["06-quote-ingrid-hook3"] = ("06-quote-ingrid", "bold number",
"*Just 5%*. [#ingrid] That was the quoted rate when Ingrid L. was starting a business.",
"""  hook(s) {
    s.camera([]);
    small(s, 'The quoted rate', { y: TOP + 24, at: -1 });
    head(s, '*5%*', { y: TOP + 70, size: 260, mark: GREEN, at: -1 });
    small(s, 'Ingrid L., starting a business', { y: 700, size: 44, color: INK, at: '#ingrid' });
""" + QBOX.replace("Q }", "'business' }").replace("Q,", "'business',") + """
    freeCopy(s);
  },""")


def make(slug, base, kind, line, js):
    src, dst = VIDEOS / base, VIDEOS / slug
    dst.mkdir(exist_ok=True)
    meta = json.loads((src / "meta.json").read_text())
    meta["title"] += f" (hook: {kind})"
    (dst / "meta.json").write_text(json.dumps(meta) + "\n")
    script = (src / "script.md").read_text()
    script = re.sub(r"(## hook[^\n]*\n).*?(\n## )", lambda m: m.group(1) + line + "\n" + m.group(2), script, count=1, flags=re.S)
    (dst / "script.md").write_text(script)
    body = (src / "body.js").read_text()
    a = body.index("  hook(s) {")
    b = body.index("\n  },\n", a) + len("\n  },")
    (dst / "body.js").write_text(f"// Hook variant ({kind}) of {base}: only the hook differs.\n" + body[:a] + js + body[b:])
    print("wrote", slug)


if __name__ == "__main__":
    for slug, (base, kind, line, js) in V.items():
        make(slug, base, kind, line, js)
