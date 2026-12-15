# Morning report: Margin & Model videos

## Summary

There are 29 finished videos in `output/`, 10.7 minutes in total. Every one passed the checks below. All of them use only the facts, prices and reader stories in `video-brief.md`.

| Set | Count | Notes |
|---|---|---|
| Main videos, 9:16 | 7 | markup-margin, profit-cash, loan-cost, add-on-rate, quote-simone, quote-ingrid, money-set |
| Hook variants, 9:16 | 10 | Two extra openings for each of the five PROMPT.md videos: a question, a bold number or a mistake |
| 30-second versions, 9:16 | 5 | Each of the five PROMPT.md videos with one more worked step |
| 1:1 versions, 1080 x 1080 | 7 | One for each main video |

Each video has three files next to it: the `.mp4`, a `.cover.jpg` thumbnail and a `.txt` with its voiceover script. `output/contact-sheets/` has a frame grid of every video, and `output/manifest.json` has the measurements behind the table at the end.

## The one I would run as an ad first

**`markup-margin-9x16.mp4`.** Every seller can answer its opening question for themselves in two seconds: "Add 40% to your costs. Do you keep 40%?" The answer (28.6%) surprises them, and the video gives them a fix they can act on today ($166.67). It also leads straight into Book 2 and the set.

Run it against `loan-cost-9x16.mp4`, which has the strongest visual twist: the cheapest-looking loan turns out to cost the most. Also test `markup-margin-hook2-9x16.mp4`, which opens on the bold number. Those three give you one test of the topic and one test of the hook.

## Voice, music and licenses

- **Voice:** Kokoro-82M, voice `af_heart`, Apache-2.0 license (I checked the model card). It runs locally, is free, needs no key, and its own voice list grades it A, the best English voice it has. The brief named Piper, but your HANDOFF.md said Piper sounded robotic, so I used Kokoro. It meets the same rules: free, local, commercial use allowed, and not a clone of anyone's voice.
- **Music:** an original backing track composed in code at render time by explainroo's built-in "upbeat" style: 112 BPM, plucked arpeggios, light drums and bass, no vocals, no samples. The `music/` folder was empty, so no outside track was used. It sits 16 to 18 dB under the voice.
- **Sound effects:** short pops on each reveal, synthesized in code.
- **Fonts:** Archivo (a 112.5-width instance made from your variable font file) and Source Serif 4, both under the SIL Open Font License.
- **Covers and logo:** your files from the brand repo, placed as they are and never redrawn.

## Checks run on every file

- **ffprobe:** duration; 1080 x 1920 (or 1080 x 1080 for 1:1); 30 fps; H.264 video; AAC audio. All 29 match.
- **Loudness:** -14.0 to -14.2 LUFS, true peak -1.1 to -1.5 dBTP.
- **Speech:** Whisper transcribed each voiceover and matched it against the script: 100% on all 29. The captions are built from the same script, so they match the voice word for word.
- **Frames:** I checked a contact sheet of every video, plus full-size stills of every new scene. Text stays out of the top 250 px, the bottom 400 px and the right 140 px of the 9:16 frame.
- **Content:** I scanned every script and scene for em dashes, banned words and numbers. There are no dashes and no banned words. Every number on screen comes from the brief or is plain arithmetic on it: $66.67 is $166.67 minus $100, 60% is what's left of the price after a 40% margin, and 60 months is 5 years.
- **Reader stories:** Simone A. and Ingrid L. appear only as the brief summarizes them, with "Received a free copy before launch" on screen for their whole story.
- **Price and guarantee:** every end card shows the price ($40 a book, or $90 for the set, which saves $30), "14-day money-back guarantee", "Instant PDF download" and marginandmodel.com.

## Where I departed from the brief, and why

- **Length.** The main videos are 20 seconds, not 15, because you asked for 20 in chat and approved the first one. A few run longer because their spoken numbers take longer to say: markup-margin is 21.5 s (its hook variants are 22.9 s and 23.0 s), and loan-cost is 20.07 s (its hook variants are 21.7 s and 20.7 s). The 30-second versions are exactly 30.0 s.
- **Tool.** I used explainroo instead of Hyperframes or Remotion, because you started this session with explainroo. It is also free, runs locally and needs no keys.
- **Captions** use Source Serif 4, because explainroo's bold caption style is fixed to Inter, which the brief bans.
- **1:1 versions** reuse the 9:16 layout, scaled to fit the square frame, instead of having a separate square design. The text is smaller (small labels are about 26 px). It's readable on a phone, but a purpose-built square layout would allow bigger type.
- **Cash calendar.** The first cut marked "Stock" on day 8, a day the brief does not give. It now shows as a label above the calendar instead, and the calendar marks only days 1, 15 and 30, as in the brief's own idea.

## What I did not do

- **PROMPT.md step 1** (studying the reference videos into `references/NOTES.md`) is not done. The look came from your `brand-examples/` images instead, and you approved it. Nothing from the reference videos was copied or used.
- **15-second cuts** were not made, because you chose 20 seconds. If ad placements need 15 seconds, the main scenes can be cut down.
- **1:1 versions of the hook variants and 30-second versions** were not made. PROMPT.md asks for 1:1 versions of the main videos only; I also made them for add-on-rate and money-set.
- Nothing was posted, uploaded, bought or signed up for, and no API keys were used.

## Extra work: posting kit

`output/marketing/POSTING-KIT.md` has what you need to post these videos:

- which file goes on which platform
- a two-week posting order
- a caption, hashtags and a YouTube Shorts title for each topic
- Meta and TikTok ad copy, checked against each platform's character limits
- a four-step paid test plan, where each hypothesis names its metric and can be proven wrong

It follows the ad-creative and social guides from your marketing skills, and it uses only the brief's facts.

## How to change or rebuild a video

The sources for each video are in `videos/<slug>/`: `script.md` (the voiceover), `body.js` (the scenes) and `meta.json`. The shared look and end cards are in `videos/_brand/`.

- `tools/make.sh <slug> all` voices, checks, renders and verifies one video, then copies it into `output/`.
- `tools/hooks.py`, `tools/long.py` and `tools/square.py` make the hook variants, the 30-second versions and the 1:1 versions.
- `tools/collect.py` rebuilds `output/` and `manifest.json`.

## Settings change

As you asked, auto-compact is off. The setting is in `~/.claude/settings.json` inside this cloud container, so it disappears when the container is reclaimed.

## Every file

| File | Length | Size | Loudness | Speech check | Verify |
|---|---|---|---|---|---|
| `markup-margin-9x16.mp4` | 21.5 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `markup-margin-hook2-9x16.mp4` | 22.9 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `markup-margin-hook3-9x16.mp4` | 23.0 s | 1080x1920 | -14.1 LUFS | 100% | passed |
| `markup-margin-30s-9x16.mp4` | 30.0 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `markup-margin-1x1.mp4` | 21.5 s | 1080x1080 | -14.0 LUFS | 100% | passed |
| `profit-cash-9x16.mp4` | 20.0 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `profit-cash-hook2-9x16.mp4` | 20.0 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `profit-cash-hook3-9x16.mp4` | 20.0 s | 1080x1920 | -14.1 LUFS | 100% | passed |
| `profit-cash-30s-9x16.mp4` | 30.0 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `profit-cash-1x1.mp4` | 20.0 s | 1080x1080 | -14.0 LUFS | 100% | passed |
| `loan-cost-9x16.mp4` | 20.07 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `loan-cost-hook2-9x16.mp4` | 21.67 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `loan-cost-hook3-9x16.mp4` | 20.73 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `loan-cost-30s-9x16.mp4` | 30.0 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `loan-cost-1x1.mp4` | 20.07 s | 1080x1080 | -14.0 LUFS | 100% | passed |
| `add-on-rate-9x16.mp4` | 20.0 s | 1080x1920 | -14.1 LUFS | 100% | passed |
| `add-on-rate-1x1.mp4` | 20.0 s | 1080x1080 | -14.1 LUFS | 100% | passed |
| `quote-simone-9x16.mp4` | 20.0 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `quote-simone-hook2-9x16.mp4` | 20.0 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `quote-simone-hook3-9x16.mp4` | 20.0 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `quote-simone-30s-9x16.mp4` | 30.0 s | 1080x1920 | -14.0 LUFS | 100% | passed |
| `quote-simone-1x1.mp4` | 20.0 s | 1080x1080 | -14.0 LUFS | 100% | passed |
| `quote-ingrid-9x16.mp4` | 20.0 s | 1080x1920 | -14.1 LUFS | 100% | passed |
| `quote-ingrid-hook2-9x16.mp4` | 20.0 s | 1080x1920 | -14.2 LUFS | 100% | passed |
| `quote-ingrid-hook3-9x16.mp4` | 20.0 s | 1080x1920 | -14.1 LUFS | 100% | passed |
| `quote-ingrid-30s-9x16.mp4` | 30.0 s | 1080x1920 | -14.1 LUFS | 100% | passed |
| `quote-ingrid-1x1.mp4` | 20.0 s | 1080x1080 | -14.1 LUFS | 100% | passed |
| `money-set-9x16.mp4` | 20.0 s | 1080x1920 | -14.1 LUFS | 100% | passed |
| `money-set-1x1.mp4` | 20.0 s | 1080x1080 | -14.1 LUFS | 100% | passed |

## Every script

The 1:1 versions use the same script as their 9:16 video.

**markup-margin-30s-9x16**, 48 words:
> Add 40% to your costs. Do you keep 40%? That $40 is 40% of the $100 cost, but only 28.6% of the $140 price. At a 40% margin, the cost is 60% of the price. So divide $100 by 0.6. For a true 40% margin, charge about $166.67.

**markup-margin-9x16** (also used by `markup-margin-1x1.mp4`), 32 words:
> Add 40% to your costs. Do you keep 40%? That $40 is 40% of the $100 cost, but only 28.6% of the $140 price. For a true 40% margin, charge about $166.67.

**markup-margin-hook2-9x16**, 35 words:
> 28.6%. That's what you keep when you add 40% to your costs. That $40 is 40% of the $100 cost, but only 28.6% of the $140 price. For a true 40% margin, charge about $166.67.

**markup-margin-hook3-9x16**, 36 words:
> The pricing mistake: add 40% to your costs and expect to keep 40%. That $40 is 40% of the $100 cost, but only 28.6% of the $140 price. For a true 40% margin, charge about $166.67.

**profit-cash-30s-9x16**, 68 words:
> You made a profit. So where is the cash? A sale counts as profit the day you make it. If the customer pays 30 days later, the cash isn't in the bank yet. And bills don't wait. Stock is paid for before it sells. Three things drain cash. Customers pay late. Stock is paid for before it sells. And loan payments still go out in a slow month.

**profit-cash-9x16** (also used by `profit-cash-1x1.mp4`), 44 words:
> You made a profit. So where is the cash? A sale counts as profit the day you make it. If the customer pays 30 days later, the cash isn't in the bank yet. And bills don't wait. Stock is paid for before it sells.

**profit-cash-hook2-9x16**, 47 words:
> 30 days. The customer pays late, and your profit isn't cash yet. A sale counts as profit the day you make it. If the customer pays 30 days later, the cash isn't in the bank yet. And bills don't wait. Stock is paid for before it sells.

**profit-cash-hook3-9x16**, 45 words:
> The cash mistake: thinking profit means cash in the bank. A sale counts as profit the day you make it. If the customer pays 30 days later, the cash isn't in the bank yet. And bills don't wait. Stock is paid for before it sells.

**loan-cost-30s-9x16**, 46 words:
> Three loan offers. The cheapest looks like just 5%. That's an add-on rate on $100,000 over 5 years. You pay back $125,000. The true rate is 9.55%, the most expensive of the three. Check the math. $2,083.33 a month, for 60 months, is $125,000 paid back.

**loan-cost-9x16** (also used by `loan-cost-1x1.mp4`), 33 words:
> Three loan offers. The cheapest looks like just 5%. That's an add-on rate on $100,000 over 5 years. You pay back $125,000. The true rate is 9.55%, the most expensive of the three.

**loan-cost-hook2-9x16**, 36 words:
> 9.55%. That's the true rate on a loan sold as just 5%. That's an add-on rate on $100,000 over 5 years. You pay back $125,000. The true rate is 9.55%, the most expensive of the three.

**loan-cost-hook3-9x16**, 35 words:
> The loan mistake: picking the lowest quoted rate. Like just 5%. That's an add-on rate on $100,000 over 5 years. You pay back $125,000. The true rate is 9.55%, the most expensive of the three.

**add-on-rate-9x16** (also used by `add-on-rate-1x1.mp4`), 31 words:
> A 6.9% loan rate sounds cheap. Is it? On $50,000 over 5 years, an add-on rate of 6.9% works out to a true rate of about 12.3%. That's close to double.

**quote-simone-30s-9x16**, 49 words:
> Simone A. added 40% to her costs for years. She thought she kept 40%. She kept 28.6%. A 40% markup is only a 28.6% margin. On a $100 cost, a 40% markup makes a $140 price. The $40 profit is only 28.6% of $140. See Book 2, page 38.

**quote-simone-9x16** (also used by `quote-simone-1x1.mp4`), 33 words:
> Simone A. added 40% to her costs for years. She thought she kept 40%. She kept 28.6%. A 40% markup is only a 28.6% margin. See Pricing and Profit Made Clear, page 38.

**quote-simone-hook2-9x16**, 32 words:
> Simone A. added 40% to her costs for years. Did she keep 40%? She kept 28.6%. A 40% markup is only a 28.6% margin. See Pricing and Profit Made Clear, page 38.

**quote-simone-hook3-9x16**, 34 words:
> 40%. Simone A. added it to her costs for years, and thought she kept it. She kept 28.6%. A 40% markup is only a 28.6% margin. See Pricing and Profit Made Clear, page 38.

**quote-ingrid-30s-9x16**, 52 words:
> Ingrid L. was starting a business. Her loan was just 5%. It was really 9.55%. Before you sign, find the true rate. Our worked example shows how. $100,000 at just 5% add-on, over 5 years, costs $125,000. That's a true rate of 9.55%. See Business Funding and Returns Made Clear, page 77.

**quote-ingrid-9x16** (also used by `quote-ingrid-1x1.mp4`), 31 words:
> Ingrid L. was starting a business. Her loan was just 5%. It was really 9.55%. Before you sign, find the true rate. See Business Funding and Returns Made Clear, page 77.

**quote-ingrid-hook2-9x16**, 32 words:
> Ingrid L. was starting a business. Was her 5% loan really 5%? It was really 9.55%. Before you sign, find the true rate. See Business Funding and Returns Made Clear, page 77.

**quote-ingrid-hook3-9x16**, 34 words:
> Just 5%. That was the quoted rate when Ingrid L. was starting a business. It was really 9.55%. Before you sign, find the true rate. See Business Funding and Returns Made Clear, page 77.

**money-set-9x16** (also used by `money-set-1x1.mp4`), 35 words:
> Pricing too low. Running short of cash. A costly loan. The Money Set covers all three, in order. Read the numbers. Earn money. Grow it. Over 800 pages and 15 worksheets, all three for $90.
