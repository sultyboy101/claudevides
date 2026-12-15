#!/usr/bin/env python3
"""15-second cuts (the brief's ad format): hook 0-2 s, main idea and price to
12 s, end card 12-15 s. Each keeps its base video's scenes and a tighter
script that still has every word and [#marker] the scenes are cued on.

Usage: python3 tools/short15.py
"""
import json
import shutil
from pathlib import Path

VIDEOS = Path(__file__).resolve().parent.parent / "videos"
END = "## end {min=3}\n"

S = {
 "01-markup-vs-margin": ("""## hook {lead=0 hold=0.2}
Add 40%. [#keep] Keep 40%?

## math {lead=0.1 hold=0.1}
[#markup] On a *$100* cost, [#margin] you keep *28.6%* of the [#sell] *$140* price.

## fix {lead=0.1 hold=0.2}
[#price] A true 40% margin needs about *{$166.67|one sixty-seven}*.
""", [], [("size: 78, at: '40%' }", "size: 78, at: s.time('#markup') + 0.4 }")], 1.3),
 "02-profit-vs-cash": ("""## hook {lead=0 hold=0.2}
You made a profit. [#where] Where's the *cash*?

## calendar {lead=0.1 hold=0.4}
A sale is *profit* the day you make it. [#paid] If the customer pays *30 days* later, [#bills] your bills still don't wait.
""", ["'Stock: paid for before it sells'"], [], 1.25),
 "03-just-5-percent": ("""## hook {lead=0 hold=0.2}
Which of these loans is *cheapest*? [#cheap]

## offers {lead=0.1 hold=0.2}
On *$100,000*, the 5% loan [#total] costs *$125,000*. [#true] Its true rate is *9.55%*, [#most] the highest of the three.
""", [], [], 1.25),
 "04-add-on-rate": ("""## hook {lead=0 hold=0.2}
*6.9%* sounds cheap. [#really] Is it?

## rates {lead=0.1 hold=0.4}
On *$50,000* over 5 years, [#true] the true rate is about *12.3%*. [#double] Close to double.
""", [], [], 1.25),
 "05-quote-simone": ("""## hook {lead=0 hold=0.2}
{Simone A.|Simone} added *40%* to her costs for years. [#thought] She thought she kept 40%.

## story {lead=0.1 hold=0.4}
She kept *28.6%*. [#gap] That's a 28.6% margin. [#page] Book 2, page 38.
""", [], [], 1.25),
 "06-quote-ingrid": ("""## hook {lead=0 hold=0.2}
Ingrid L. was starting a business. [#offer] Her loan was *just 5%*.

## story {lead=0.1 hold=0.4}
It was really *9.55%*. [#check] Find the true rate before you sign. [#page] Book 3, page 77.
""", [], [], 1.25),
 "07-money-set": ("""## hook {lead=0 hold=0.2}
Pricing too low. [#cash] Short of cash. [#loan] A costly loan.

## set {lead=0.1 hold=0.4}
The Money Set covers all three: [#b1] read the numbers, [#b2] earn money, [#b3] grow it. [#pages] 15 worksheets, [#price] all three for *$90*.
""", [], [], 1.25),
}

for base, (script, drop, repl, pace) in S.items():
    src, dst = VIDEOS / base, VIDEOS / f"{base}-15s"
    dst.mkdir(exist_ok=True)
    meta = json.loads((src / "meta.json").read_text())
    meta.update({"title": meta["title"] + " (15 s)", "targetSeconds": 15, "pace": pace})
    if "one sixty-seven" in script:
        meta["heard"] = {"$166.67": ["167", "$167", "one sixty-seven"]}
    (dst / "meta.json").write_text(json.dumps(meta) + "\n")
    title = (src / "script.md").read_text().splitlines()[0]
    (dst / "script.md").write_text(f"{title} (15 s)\n\n{script}\n{END}")
    body = (src / "body.js").read_text()
    body = "\n".join(l for l in body.split("\n") if not any(d in l for d in drop))
    for old, new in repl:
        assert old in body, (base, old)
        body = body.replace(old, new)
    (dst / "body.js").write_text(f"// 15-second cut of {base}.\n" + body)
    print("wrote", dst.name)
