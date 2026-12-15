#!/usr/bin/env python3
"""30-second versions (PROMPT.md step 6): each main video plus one more worked
step from the brief's facts. Copies the base video, adds one scene, and sets
targetSeconds to 30.

Usage: python3 tools/long.py
"""
import json
import re
from pathlib import Path

VIDEOS = Path(__file__).resolve().parent.parent / "videos"

# slug: (base, {before-heading: new script section}, {before-function: js}, [lines to drop], {section: new text})
L30 = {}

L30["01-markup-vs-margin-30s"] = ("01-markup-vs-margin",
  {"## fix": "## step {lead=0.15 hold=0.4}\n[#sixty] At a 40% margin, the cost is *60%* of the price. [#div] So divide $100 by 0.6.\n\n"},
  {"  fix(s) {": """  step(s) {
    s.camera([]);
    head(s, 'Work back from the *margin*.', { y: TOP + 10, size: 88, mark: GREEN, at: 0 });
    small(s, 'Selling price = 100%', { y: 600, color: INK, at: '#sixty' });
    const y = 640, h = 190, cw = W * 0.6;
    rect(s, { x: L, y, w: cw, h, color: SAND, at: '#sixty', grow: true });
    small(s, 'Cost 60%', { x: L + 28, y: y + h / 2, size: 48, color: INK, at: '#sixty' });
    rect(s, { x: L + cw, y, w: W - cw, h, color: GREEN, at: s.time('#sixty') + 0.5, grow: true, sfx: 'pop' });
    small(s, 'Margin 40%', { x: L + cw + (W - cw) / 2, y: y + h / 2, size: 44, color: CREAM, align: 'center', at: s.time('#sixty') + 0.6 });
    rect(s, { x: L, y, w: W, h, stroke: INK, at: '#sixty' });
    small(s, 'Price = cost ÷ 0.6', { y: 920, size: 44, color: INK, at: '#div' });
    head(s, '$100 ÷ *0.6*', { y: 970, size: 104, mark: GREEN, at: s.time('#div') + 0.4 });
  },

"""}, [], {})

L30["02-profit-vs-cash-30s"] = ("02-profit-vs-cash",
  {"## end": "## leaks {lead=0.15 hold=0.5}\nThree things drain cash. [#late] Customers pay late. [#stock] Stock is paid for before it sells. [#loan] And loan payments still go out in a slow month.\n\n"},
  {"  end(s) {": """  leaks(s) {
    s.camera([]);
    head(s, 'Three cash *drains*.', { y: TOP + 10, size: 96, at: 0 });
    const rows = [['Customers pay late', '#late'], ['Stock is paid for before it sells', '#stock'], ['Loan payments still go out in a slow month', '#loan']];
    rows.forEach(([t, cue], i) => {
      const y = 560 + i * 200;
      rect(s, { x: L, y, w: 120, h: 150, color: RED, at: cue, sfx: 'pop' });
      rect(s, { x: L + 30, y: y + 68, w: 60, h: 14, color: CREAM, at: cue });
      serif(s, t, { x: L + 160, y: y + 75, size: 48, weight: 600, maxWidth: W - 160, at: cue });
    });
  },

"""}, [], {})

L30["03-just-5-percent-30s"] = ("03-just-5-percent",
  {"## end": "## check {lead=0.15 hold=0.5}\nCheck the math. [#month] *{$2,083.33|two thousand eighty-three dollars and thirty-three cents}* a month, [#months] for 60 months, [#total] is *$125,000* paid back.\n\n"},
  {"  end(s) {": """  check(s) {
    s.camera([]);
    head(s, 'Check the *math*.', { y: TOP + 10, size: 96, at: 0 });
    small(s, 'Monthly payment', { y: 560, at: '#month' });
    head(s, '$2,083.33', { y: 600, size: 110, at: '#month' });
    small(s, 'For 60 months (5 years)', { y: 790, at: '#months' });
    head(s, '× 60', { y: 830, size: 110, at: '#months' });
    rule(s, { y: 990, at: '#total' });
    small(s, 'Paid back on a $100,000 loan', { y: 1040, at: '#total' });
    head(s, '*$125,000*', { y: 1080, size: 130, at: '#total' });
  },

"""}, [], {})

WHY_SIMONE = """  why(s) {
    s.camera([]);
    head(s, "Here's *why*.", { y: TOP + 10, size: 96, at: 0 });
    small(s, 'Selling price $140', { y: 560, color: INK, at: '#cost' });
    const y = 600, h = 170, cw = (W * 100) / 140;
    rect(s, { x: L, y, w: cw, h, color: SAND, at: '#cost', grow: true });
    small(s, 'Cost $100', { x: L + 28, y: y + h / 2, size: 46, color: INK, at: '#cost' });
    rect(s, { x: L + cw, y, w: W - cw, h, color: GREEN, at: '$140#1', grow: true, sfx: 'pop' });
    small(s, '$40', { x: L + cw + (W - cw) / 2, y: y + h / 2, size: 46, color: CREAM, align: 'center', at: '$140#1' });
    rect(s, { x: L, y, w: W, h, stroke: INK, at: '#cost' });
    small(s, 'Markup: $40 ÷ $100 = 40%', { y: 840, size: 44, color: INK, at: s.time('$140#1') + 0.5 });
    small(s, 'Margin: $40 ÷ $140 = *28.6%*', { y: 910, size: 44, color: INK, mark: RED, at: '#share' });
    bookRow(s, 2, 'Pricing & Profit Made Clear, page 38', { y: 1040, at: '#page' });
  },

"""

L30["05-quote-simone-30s"] = ("05-quote-simone",
  {"## end": "## why {lead=0.15 hold=0.5}\n[#cost] On a $100 cost, a 40% markup makes a *$140* price. [#share] The $40 profit is only *28.6%* of $140. [#page] See Book 2, page 38.\n\n"},
  {"  end(s) {": WHY_SIMONE}, ["bookRow(s, 2,"],
  {"story": "She kept *28.6%*. [#gap] A 40% markup is only a 28.6% margin."})

WHY_INGRID = """  why(s) {
    s.camera([]);
    head(s, 'Our worked *example*.', { y: TOP + 10, size: 92, at: 0 });
    small(s, '$100,000 over 5 years, "just 5%" add-on', { y: 540, size: 36, color: INK, at: '#loan' });
    const kw = W / 125000;
    small(s, 'Borrowed', { y: 614, size: 38, color: INK, at: '#loan' });
    rect(s, { x: L, y: 650, w: 100000 * kw, h: 140, color: SAND, at: '#loan', grow: true });
    small(s, '$100,000', { x: L + 28, y: 720, size: 52, color: INK, at: '#loan' });
    small(s, 'Paid back', { y: 844, size: 38, color: INK, at: '#paid' });
    rect(s, { x: L, y: 880, w: W, h: 140, color: RED, at: '#paid', grow: true, sfx: 'pop' });
    small(s, '$125,000', { x: L + 28, y: 950, size: 52, color: CREAM, at: '#paid' });
    small(s, 'True rate: *9.55%*', { y: 1060, size: 48, color: INK, mark: RED, at: '#true' });
    bookRow(s, 3, 'Business Funding & Returns Made Clear, page 77', { y: 1100, at: '#page' });
  },

"""

L30["06-quote-ingrid-30s"] = ("06-quote-ingrid",
  {"## end": "## why {lead=0.15 hold=0.5}\nOur worked example shows how. [#loan] $100,000 at just 5% add-on, over 5 years, [#paid] costs *$125,000*. [#true] That's a true rate of *9.55%*. [#page] See Business Funding and Returns Made Clear, page 77.\n\n"},
  {"  end(s) {": WHY_INGRID}, ["bookRow(s, 3,"],
  {"story": "It was really *9.55%*. [#check] Before you sign, find the true rate."})


def make(slug, base, sections, funcs, drop, replace):
    src, dst = VIDEOS / base, VIDEOS / slug
    dst.mkdir(exist_ok=True)
    meta = json.loads((src / "meta.json").read_text())
    meta["title"] += " (30 s)"
    meta["targetSeconds"] = 30
    (dst / "meta.json").write_text(json.dumps(meta) + "\n")
    script = (src / "script.md").read_text()
    for name, text in replace.items():
        script = re.sub(rf"(## {name}[^\n]*\n).*?(\n## )", lambda m: m.group(1) + text + "\n" + m.group(2), script, count=1, flags=re.S)
    for before, text in sections.items():
        i = script.index(before)
        script = script[:i] + text + script[i:]
    (dst / "script.md").write_text(script)
    body = (src / "body.js").read_text()
    body = "\n".join(l for l in body.split("\n") if not any(d in l for d in drop))
    for before, js in funcs.items():
        i = body.index(before)
        body = body[:i] + js + body[i:]
    (dst / "body.js").write_text(f"// 30-second version of {base}: one more worked step.\n" + body)
    print("wrote", slug)


if __name__ == "__main__":
    for slug, args in L30.items():
        make(slug, *args)
