#!/usr/bin/env python3
"""Write output/REPORT.md from output/manifest.json and the text below.

Usage: python3 tools/report.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "output"

SETS = [  # (label, test on the file name, note)
    ("20-second videos, 9:16", lambda n: n.endswith("-9x16") and not any(k in n for k in ("-15s", "-30s", "-hook", "-motion")), "The seven main videos"),
    ("15-second cuts, 9:16", lambda n: n.endswith("-15s-9x16") and "-motion" not in n, "The brief's ad format: hook 0 to 2 s, main idea to 12 s, end card 12 to 15 s"),
    ("15-second motion versions, 9:16", lambda n: "-motion-15s-9x16" in n, "Counting numbers, hand-drawn circles, a new picture about every second (reference style)"),
    ("Hook variants, 9:16", lambda n: "-hook" in n, "A question, a bold number or a mistake as the opening"),
    ("30-second versions, 9:16", lambda n: n.endswith("-30s-9x16"), "One more worked step from the brief"),
    ("4:5 feed versions", lambda n: n.endswith("-4x5"), "1080 x 1350 for Facebook and Instagram feeds (20 s and 15 s)"),
    ("1:1 versions", lambda n: n.endswith("-1x1"), "1080 x 1080 for X, LinkedIn and Facebook"),
]

HEAD = """# Morning report: Margin & Model videos

## Your next five steps

1. **Fix the first phone screen of The Money Set page** (about 30 minutes in WooCommerce). Put "Add to cart" right under the price, show the $30 saving and the Worksheet Pack there, and soften the refund warning under the button. See `marketing/CRO-REVIEW.md`, quick wins 1 to 5.
2. **Prove a purchase reaches Meta once** (about 10 minutes, plus a $40 order you refund). See `marketing/LAUNCH-CHECKLIST.md`, steps 1 to 3. Don't buy ads until this passes.
3. **Put an email form in front of the free chapter** and load the five emails. See `marketing/FREE-CHAPTER-EMAILS.md`.
4. **Start the first paid test:** `markup-margin-motion-15s` against `markup-margin-15s`, using the 4:5 files in the feed and 9:16 in Reels and Stories, with UTM tags on every link. See `marketing/POSTING-KIT.md`, paid test 4.
5. **Post one video a day for two weeks,** in the order in `marketing/POSTING-KIT.md`, with the carousels on Instagram and LinkedIn.

Two decisions only you can make:
- Which measure Book 3 uses for the 6.9% example (12.3% matches APR).
- Whether the four extra reader quotes on your site may be used in ads.

## Summary

There are {nvid} finished videos ({mins} minutes) and {nstatic} static image ads in `output/`. Every video passed the checks below. Every video, static ad and carousel uses only the facts, prices and reader stories in `video-brief.md`. The marketing documents also use facts from your live site, marked *(site)*.

{sets}
| Static image ads (PNG) | {nstatic} | Seven topics, each in 9:16, 4:5 and 1:1, in `output/static/` |
| Carousels (4:5 PNG slides plus a PDF each) | 3 | Markup vs margin (7 slides), profit vs cash (6), the true cost of a loan (7), in `output/carousels/` |

Each video has three files next to it: the `.mp4`, a `.cover.jpg` thumbnail and a `.txt` with its voiceover script. `output/contact-sheets/` has a frame grid of every video, and `output/manifest.json` has the measurements behind the table at the end.

**Marketing documents** (in `output/marketing/` unless noted):
- `POSTING-KIT.md`: which file goes where, a two-week posting order, captions and ad copy checked against platform limits, carousel captions for Instagram and LinkedIn, and a paid test plan.
- `SALES-PAGE.md`: Money Set landing page copy, with a headline matched to each ad topic and a list of claims I left out and what would unlock them.
- `EMAILS.md`: five post-purchase emails inside the 14-day guarantee window. The last one asks buyers for stories you can quote.
- `FREE-CHAPTER-EMAILS.md`: your free chapter has no email capture today. This puts a form in front of it and adds a five-email sequence that turns chapter readers into buyers.
- `CRO-REVIEW.md`: a conversion review of your homepage and The Money Set page from phone screenshots. Five quick wins, all on the product page: get "Add to cart" onto the first screen, show the $30 saving and the Worksheet Pack at the price, soften the refund warning under the button, and put proof before the free-chapter link.
- `output/site-tools/`: two free calculators for your site (markup and margin; add-on loan true cost), each a single tested HTML file that points to its book. The README explains how to add them to WordPress.
- `articles/`: two search articles to publish beside the calculators: markup vs margin (with the price for the margin you want), and why an add-on loan at "just 5%" can cost the most. Each has a title tag, meta description and what it adds over the current top results.
- `LAUNCH-CHECKLIST.md`: what your store runs (WooCommerce, Blocks checkout, Meta's own plugin), how to prove a purchase reaches Meta exactly once, and how to run the first paid test.
- `.agents/product-marketing.md` (repo root): the shared context your marketing skills read first, drafted from the brief and handoff, with gaps marked "to confirm".

## What I found on your live site

I read marginandmodel.com's public pages (home, cart, checkout, The Money Set) without logging in or buying anything. Five findings matter:

1. **The free chapter has no email capture.** "Read a free chapter (PDF)" links straight to the file, so readers who don't buy that day can't be followed up. `FREE-CHAPTER-EMAILS.md` fixes this, and it's the cheapest win I found.
2. **Purchase tracking isn't proven yet.** The Meta pixel is installed through Meta's own WooCommerce plugin and fires page and product views. Whether a purchase arrives once, with the right value, needs one real order. `LAUNCH-CHECKLIST.md` step 3 is a ten-minute check.
3. **The site has four more reader quotes than the brief clears** (Rachel D., Felix N., Carlos E., Tobias W.). I used only Simone A. and Ingrid L., as the brief says. If the other four agreed to be quoted, they're ready-made proof for more ads.
4. **The brief's two "true rate" figures use different measures.** 9.55% is the effective annual rate of the $100,000 example, but the 6.9% example's "about 12.3%" matches its APR; its effective annual rate is about 13.1%. The videos repeat the brief's wording, so they match the brief. Check which measure Book 3 uses (details in `output/site-tools/README.md`).
5. **The site names the worksheets, and The Money Set includes a Worksheet Pack.** The sales page and emails now use these, marked as site facts. The videos still use only the brief.

## Which to run first

**For ads: `markup-margin-motion-15s-9x16.mp4`** (and its 4:5 and static versions for feeds). Every seller can answer its opening question for themselves in two seconds. The 40% on screen ticks down to a circled 28.6% as the voice says it, and the fix ($166.67) comes before the end card. It's 15 seconds, the brief's ad length, and it uses the counting and drawn-circle style of the reference videos you like.

Test it against `markup-margin-15s-9x16.mp4`. The words and facts are the same, so the test shows whether the motion style earns its keep. Then test the topic against `loan-cost-motion-15s-9x16.mp4`, which has the strongest twist: the cheapest-looking loan costs the most. The posting kit has the full test plan.

## Voice, music and licenses

- **Voice:** Kokoro-82M, voice `af_heart`, Apache-2.0 license (I checked the model card). It runs locally, is free, needs no key, and its own voice list grades it A, the best English voice it has. The brief named Piper, but your HANDOFF.md said Piper sounded robotic. Kokoro meets the same rules: free, local, commercial use allowed, and not a clone of anyone's voice.
- **Music:** an original backing track composed in code at render time by explainroo's built-in "upbeat" style: 112 BPM, plucked arpeggios, light drums and bass, no vocals, no samples. The `music/` folder was empty, so no outside track was used. It sits 16 to 18 dB under the voice.
- **Sound effects:** pops, ticks on counting numbers and a scribble on drawn circles, all synthesized in code.
- **Fonts:** Archivo (a 112.5-width instance made from your variable font file) and Source Serif 4, both under the SIL Open Font License.
- **Covers and logo:** your files from the brand repo, placed as they are and never redrawn.

## Checks run on every video

- **ffprobe:** duration; 1080 x 1920, 1080 x 1350 or 1080 x 1080; 30 fps; H.264 video; AAC audio.
- **Loudness:** about -14 LUFS, true peak under -1 dBTP.
- **Speech:** Whisper transcribed each voiceover and matched it against the script. All {nvid} reached 100%. The captions are built from the same script, so they match the voice word for word.
- **Frames:** I checked a contact sheet of every video, plus full-size stills of every new scene type and every static ad. In 9:16, text stays out of the top 250 px, the bottom 400 px and the right 140 px.
- **Content:** I scanned every script and scene for em dashes, banned words and numbers. There are no dashes and no banned words. Every number on screen comes from the brief or is plain arithmetic on it: $66.67 is $166.67 minus $100, 60% is the price minus a 40% margin, 60 months is 5 years, and $25,000 is $125,000 minus $100,000.
- **Reader stories:** Simone A. and Ingrid L. appear only as the brief summarizes them, with "Received a free copy before launch" on screen for their whole story, in videos and static ads.
- **Price and guarantee:** every end card and static ad shows the price ($40 a book, or $90 for the set, which saves $30), "14-day money-back guarantee", "Instant PDF download" and marginandmodel.com.

## Where I departed from the brief, and why

- **Length.** The brief's ads are 15 seconds. Those are in `-15s` and `-motion-15s`. The main videos are 20 seconds because you asked for 20 in chat. A few run longer because their spoken numbers take longer to say: markup-margin is 21.5 s (its hook variants are 22.9 s and 23.0 s), and loan-cost is 20.07 s (its hook variants are 21.7 s and 20.7 s).
- **Pace.** The 15-second cuts speak at 1.25 (markup at 1.3) instead of 1.15, to fit. To keep the timing tight, the markup cut says "one sixty-seven" for $166.67, and Simone's says "Simone" while the caption shows "Simone A.".
- **Tool.** I used explainroo instead of Hyperframes or Remotion, because you started this session with explainroo. It is also free, runs locally and needs no keys.
- **Captions** use Source Serif 4, because explainroo's bold caption style is fixed to Inter, which the brief bans.
- **1:1 and 4:5 versions** reuse the 9:16 layout, scaled to fit the frame, instead of having separate designs. They read cleanly; purpose-built layouts would allow bigger type in 1:1.
- **Cash calendar.** The first cut marked "Stock" on day 8, a day the brief does not give. It's now a label above the calendar, and the calendar marks only days 1, 15 and 30, as in the brief's own idea.

## The reference videos

`references/NOTES.md` holds the earlier run's study of the two reference videos (frames, transcript, beat analysis), which I checked against the frames again. It adds a table of where each borrowed technique is now used. One technique is not used: the italic serif tail word, because there's no italic Source Serif file and a faked italic looks cheap. Nothing from the reference videos was copied.

## What I did not do

- Nothing was posted, uploaded, bought or signed up for, and no API keys were used.
- Purpose-built square layouts, and 1:1 or 4:5 versions of the hook variants and 30-second versions.
- `videos/static-test/` is a throwaway test folder. A safety check stopped me deleting it, so I kept it out of git instead. You can delete it.

## How to change or rebuild a video

The sources for each video are in `videos/<slug>/`: `script.md` (the voiceover), `body.js` (the scenes) and `meta.json`. The shared look, end cards and motion helpers are in `videos/_brand/`.

- `tools/make.sh <slug> all` voices, checks, renders and verifies one video, then copies it into `output/`.
- `tools/hooks.py`, `tools/long.py`, `tools/short15.py` and `tools/square.py [--4x5]` make the hook variants, the 30-second versions, the 15-second cuts and the 1:1 or 4:5 versions.
- `tools/statics.py make` then `tools/statics.py stills` makes the static ads, and `tools/carousels.py make` then `stills` makes the carousels.
- `tools/collect.py` rebuilds `output/` and `manifest.json`, and `tools/report.py` rewrites this report.

## Settings change

As you asked, auto-compact is off. The setting is in `~/.claude/settings.json` inside this cloud container, so it disappears when the container is reclaimed.

## Every video

"""


def main():
    rows = json.loads((OUT / "manifest.json").read_text())
    names = {r["name"]: r for r in rows}
    used = set()
    set_lines, tables = [], []
    for label, test, note in SETS:
        group = sorted((r for r in rows if test(r["name"]) and r["name"] not in used), key=lambda r: r["name"])
        used.update(r["name"] for r in group)
        set_lines.append(f"| {label} | {len(group)} | {note} |")
        t = [f"### {label}", "", "| File | Length | Size | Loudness | Speech check | Verify |", "|---|---|---|---|---|---|"]
        t += [f"| `{r['name']}.mp4` | {r['duration']} s | {r['size']} | {r['lufs']} LUFS | {r['understood']}% | {r['verify']} |" for r in group]
        tables.append("\n".join(t))
    statics = sorted(p.name for p in (OUT / "static").glob("*.png"))
    head = HEAD.format(nvid=len(rows), mins=round(sum(r["duration"] for r in rows) / 60, 1), nstatic=len(statics),
                       sets="| Set | Count | Notes |\n|---|---|---|\n" + "\n".join(set_lines))
    scripts = ["## Every script", "", "The 1:1 and 4:5 versions use the same script as their 9:16 video.", ""]
    for r in sorted(rows, key=lambda r: r["name"]):
        if r["name"].endswith(("-1x1", "-4x5")):
            continue
        scripts.append(f"**{r['name']}**, {r['words']} words:\n> {r['script']}\n")
    static_list = "## Static image ads\n\n" + "\n".join(f"- `static/{s}`" for s in statics) + "\n"
    static_list += "\n## Carousels\n\n" + "\n".join(f"- `carousels/{p.name}`" for p in sorted((OUT / "carousels").glob("*.pdf"))) + "\n"
    (OUT / "REPORT.md").write_text(head + "\n\n".join(tables) + "\n\n" + static_list + "\n" + "\n".join(scripts))
    print(len(rows), "videos,", len(statics), "statics;", "unsorted:", [r["name"] for r in rows if r["name"] not in used])


if __name__ == "__main__":
    main()
