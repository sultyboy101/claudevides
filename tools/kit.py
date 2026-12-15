#!/usr/bin/env python3
"""Posting kit: captions and ad copy per video topic, checked against platform
character limits (ad-creative and social marketing guides). Writes
output/marketing/_copy.md, the per-topic part of POSTING-KIT.md. Copy uses only
facts from video-brief.md.
"""
from pathlib import Path

LIM = {"shorts_title": 70, "meta_primary": 125, "meta_headline": 40, "meta_desc": 30, "tiktok_ad": 80, "caption_visible": 150}
SET = "$40 as a PDF, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee. Instant PDF download. marginandmodel.com"

T = [
 dict(topic="Markup vs margin", files="markup-margin (9x16, 1x1, 30s, hook2, hook3)", book="Pricing & Profit Made Clear",
  caption="Add 40% to a $100 cost and you keep 28.6% of the $140 price. To keep a true 40%, the price has to be about $166.67. We work through it step by step in Pricing & Profit Made Clear. " + SET,
  tags="#smallbusiness #pricing #ecommerce #profitmargin #entrepreneur",
  shorts_title="A 40% markup is only a 28.6% margin",
  meta_primary="Added 40% to your costs? You keep 28.6% of the price. On a $100 cost, a true 40% margin needs about $166.67.",
  meta_headline="Pricing & Profit Made Clear, $40 PDF", meta_desc="14-day money-back guarantee",
  tiktok_ad="A 40% markup keeps 28.6%. See the price that keeps 40%."),
 dict(topic="Profit vs cash", files="profit-cash (9x16, 1x1, 30s, hook2, hook3)", book="Business Finance & Cash Flow Made Clear",
  caption="A sale counts as profit the day you make it. If the customer pays 30 days later, the cash isn't in the bank yet, and bills don't wait. Business Finance & Cash Flow Made Clear shows why profitable businesses run out of cash. " + SET,
  tags="#smallbusiness #cashflow #bookkeeping #entrepreneur #smallbusinessowner",
  shorts_title="Why a profitable business runs out of cash",
  meta_primary="A sale counts as profit today. If the customer pays in 30 days, the cash comes later, and your bills come first.",
  meta_headline="Business Finance & Cash Flow Made Clear", meta_desc="$40 PDF, instant download",
  tiktok_ad="Profit on day 1. Bills on day 15. Cash on day 30."),
 dict(topic="The true cost of a loan", files="loan-cost (9x16, 1x1, 30s, hook2, hook3)", book="Business Funding & Returns Made Clear",
  caption="In our worked example, three loan offers quote 5%, 8.0% and 7.25%. The \"just 5%\" add-on loan has a true rate of 9.55%, the most expensive of the three. On $100,000 over 5 years you pay back $125,000. Business Funding & Returns Made Clear shows how to find the true rate. " + SET,
  tags="#smallbusiness #businessloan #financing #entrepreneur #startup",
  shorts_title="The \"just 5%\" loan with a 9.55% true rate",
  meta_primary="In our worked example, the \"just 5%\" loan has a true rate of 9.55%. It costs more than both bank loans.",
  meta_headline="Business Funding & Returns Made Clear", meta_desc="$40 PDF, instant download",
  tiktok_ad="\"Just 5%\" had a 9.55% true rate. Check before you sign."),
 dict(topic="Add-on rates", files="add-on-rate (9x16, 1x1)", book="Business Funding & Returns Made Clear",
  caption="An add-on rate of 6.9% on $50,000 over 5 years works out to a true rate of about 12.3%, close to double. Business Funding & Returns Made Clear shows how to check a loan's true rate before you sign. " + SET,
  tags="#smallbusiness #businessloan #interestrates #entrepreneur #financing",
  shorts_title="A 6.9% add-on rate is about 12.3% true",
  meta_primary="A 6.9% add-on rate on $50,000 over 5 years is a true rate of about 12.3%, close to double.",
  meta_headline="Business Funding & Returns Made Clear", meta_desc="$40 PDF, instant download",
  tiktok_ad="6.9% sounds cheap. The true rate is about 12.3%."),
 dict(topic="Reader story: Simone A.", files="quote-simone (9x16, 1x1, 30s, hook2, hook3)", book="Pricing & Profit Made Clear",
  caption="Simone A. runs an online shop. For years she added 40% to her costs and thought she kept 40%. She kept 28.6%. (Simone received a free copy before launch.) See Pricing & Profit Made Clear, page 38. " + SET,
  tags="#smallbusiness #pricing #ecommerce #onlineshop #profitmargin",
  shorts_title="She added 40% to her costs and kept 28.6%",
  meta_primary="Simone A. added 40% to her costs and thought she kept 40%. She kept 28.6%. (Received a free copy before launch.)",
  meta_headline="Pricing & Profit Made Clear, $40 PDF", meta_desc="14-day money-back guarantee",
  tiktok_ad="Simone added 40% and kept 28.6%. Received a free copy before launch."),
 dict(topic="Reader story: Ingrid L.", files="quote-ingrid (9x16, 1x1, 30s, hook2, hook3)", book="Business Funding & Returns Made Clear",
  caption="Ingrid L. was starting a business. Her loan was \"just 5%\". It was really 9.55%. (Ingrid received a free copy before launch.) See Business Funding & Returns Made Clear, page 77. " + SET,
  tags="#smallbusiness #startup #businessloan #entrepreneur #financing",
  shorts_title="Her \"just 5%\" loan was really 9.55%",
  meta_primary="Ingrid L. was starting a business. Her \"just 5%\" loan was really 9.55%. (Received a free copy before launch.)",
  meta_headline="Business Funding & Returns Made Clear", meta_desc="$40 PDF, instant download",
  tiktok_ad="Ingrid's \"just 5%\" loan was 9.55%. Received a free copy before launch."),
 dict(topic="The Money Set", files="money-set (9x16, 1x1)", book="The Money Set",
  caption="Pricing too low, running short of cash, a costly loan. The Money Set covers all three, in order: read the numbers, earn money, grow it. Three PDF ebooks with over 800 pages and 15 worksheets. $90 for all three (save $30). 14-day money-back guarantee. Instant PDF download. marginandmodel.com",
  tags="#smallbusiness #entrepreneur #businessfinance #pricing #cashflow",
  shorts_title="Three money mistakes, three books, $90",
  meta_primary="Pricing too low, short of cash, a costly loan. The Money Set covers all three in three PDF ebooks for $90.",
  meta_headline="The Money Set: 3 PDF ebooks, $90", meta_desc="Save $30 on all three",
  tiktok_ad="Three PDF ebooks on the money side of a business. All three for $90."),
]


def n(s):
    return len(s)


def check(t):
    bad = []
    for k, lim in LIM.items():
        v = t["caption"][:0] if k == "caption_visible" else t.get(k, "")
        if k != "caption_visible" and n(v) > lim:
            bad.append(f"{k} {n(v)}>{lim}")
    for k in ("caption", "meta_primary", "tiktok_ad", "shorts_title", "meta_headline", "meta_desc"):
        if "—" in t[k] or "–" in t[k]:
            bad.append(f"dash in {k}")
    if len(t["tags"].split()) > 5:
        bad.append("more than 5 hashtags")
    return bad


out = []
problems = []
for t in T:
    b = check(t)
    problems += [f'{t["topic"]}: {x}' for x in b]
    out.append(f"""### {t["topic"]}

Files: `{t["files"]}`. Book: {t["book"]}.

**TikTok, Reels and Shorts caption** (the first 150 characters show before "more"):

> {t["caption"]}
>
> {t["tags"]}

**YouTube Shorts title** ({n(t["shorts_title"])}/70): {t["shorts_title"]}

| Meta ad field | Copy | Characters |
|---|---|---|
| Primary text | {t["meta_primary"]} | {n(t["meta_primary"])}/125 |
| Headline | {t["meta_headline"]} | {n(t["meta_headline"])}/40 |
| Description | {t["meta_desc"]} | {n(t["meta_desc"])}/30 |

**TikTok ad text** ({n(t["tiktok_ad"])}/80): {t["tiktok_ad"]}
""")
Path(__file__).resolve().parent.parent.joinpath("output/marketing/_copy.md").write_text("\n".join(out))
print("problems:", problems or "none")
for t in T:
    print(f'{t["topic"][:24]:24} caption {n(t["caption"])} (first sentence {n(t["caption"].split(". ")[0])}) | meta {n(t["meta_primary"])} | tiktok {n(t["tiktok_ad"])} | head {n(t["meta_headline"])} | desc {n(t["meta_desc"])}')
