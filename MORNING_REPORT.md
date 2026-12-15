# Morning report: Series 2 videos, December 15

All 24 planned videos are finished: six for each book and six for The Money Set. Each one is 9:16 (1080 x 1920), runs between 36.5 and 44.4 seconds, and passed `explainroo verify`. Every box in `PLAN.md` is ticked. The work is on branch `claude/dreamy-davinci-bhw6aw`, pushed after every two or three videos. Nothing was posted or uploaded, and no pull request was opened.

## Two things to decide

1. The first batch still promises a "14-day money-back guarantee". Since Dec 13 the store refunds within 14 days only if the ebook has not been downloaded, so that line overstates the policy. The Series 2 end cards say "Read a free chapter first" instead. The old wording appears in the first batch's end cards and static ads (for example `videos/07-money-set-15s`) and in `output/REPORT.md`. In `output/marketing/` it is in `SALES-PAGE.md`, `EMAILS.md`, `FREE-CHAPTER-EMAILS.md`, `POSTING-KIT.md`, `LAUNCH-CHECKLIST.md`, `CRO-REVIEW.md` and two of the articles. I left all of them as they were. Decide whether to update them, re-render the old videos or retire them.
2. Listen to video 17 (`b3-lease-or-buy-9x16.mp4`) around the 9-second mark. The speech check heard "lease" as "least" there. It still counted the narration as fully understood, but I could not listen to the audio myself.

## The videos

| # | File in `output/s2/` | Product | Topic | Length | Words | Verify |
|---|---|---|---|---|---|---|
| 01 | `b1-break-even-9x16.mp4` | Book 1 | Break-even: how many meals before a profit | 40.6 s | 79 | passed |
| 02 | `b1-early-pay-discount-9x16.mp4` | Book 1 | What a 2% early-payment discount really costs | 37.7 s | 79 | passed |
| 03 | `b1-cash-forecast-9x16.mp4` | Book 1 | The week a profitable bakery runs low on cash | 42.7 s | 80 | passed |
| 04 | `b1-drop-wholesale-9x16.mp4` | Book 1 | The $73 channel a bakery should keep | 44.4 s | 71 | passed |
| 05 | `b1-cash-cycle-9x16.mp4` | Book 1 | 80 days of your own cash, tied up | 38.4 s | 79 | passed |
| 06 | `b1-reader-rachel-9x16.mp4` | Book 1 | Reader story: Rachel D., event planner | 37.9 s | 83 | passed |
| 07 | `b2-full-cost-9x16.mp4` | Book 2 | The full cost of one loaf | 41.1 s | 86 | passed |
| 08 | `b2-landed-cost-9x16.mp4` | Book 2 | What a scarf really costs | 39.1 s | 85 | passed |
| 09 | `b2-value-pricing-9x16.mp4` | Book 2 | Price from value, not markup | 43.6 s | 74 | passed |
| 10 | `b2-price-rise-9x16.mp4` | Book 2 | Will a price rise pay? | 42.6 s | 69 | passed |
| 11 | `b2-reader-carlos-9x16.mp4` | Book 2 | Reader story: Carlos E., hardware store owner | 41.7 s | 86 | passed |
| 12 | `b2-price-waterfall-9x16.mp4` | Book 2 | Where the list price goes | 42.5 s | 79 | passed |
| 13 | `b3-now-or-later-9x16.mp4` | Book 3 | Money now or more later? | 43.8 s | 78 | passed |
| 14 | `b3-reader-tobias-9x16.mp4` | Book 3 | Reader story: Tobias W., operations manager | 42.1 s | 76 | passed |
| 15 | `b3-extra-payment-9x16.mp4` | Book 3 | What one extra loan payment saves | 43.2 s | 68 | passed |
| 16 | `b3-refinance-9x16.mp4` | Book 3 | Is a lower rate worth switching for? | 43.3 s | 82 | passed |
| 17 | `b3-lease-or-buy-9x16.mp4` | Book 3 | Lease the oven or buy it? | 42.7 s | 66 | passed |
| 18 | `b3-loan-or-share-9x16.mp4` | Book 3 | Borrow it, or sell a share? | 41.5 s | 79 | passed |
| 19 | `ms-start-here-9x16.mp4` | The Money Set | Start with your own problem | 37.8 s | 83 | passed |
| 20 | `ms-the-businesses-9x16.mp4` | The Money Set | The businesses inside the books | 36.5 s | 83 | passed |
| 21 | `ms-free-chapter-9x16.mp4` | The Money Set | Read a chapter before you buy | 39.2 s | 79 | passed |
| 22 | `ms-three-questions-9x16.mp4` | The Money Set | Three questions, three books | 38.3 s | 86 | passed |
| 23 | `ms-inside-a-chapter-9x16.mp4` | The Money Set | How every chapter works | 38.6 s | 94 | passed |
| 24 | `ms-who-its-for-9x16.mp4` | The Money Set | Who The Money Set is for | 40.6 s | 90 | passed |

Book 1 is *Business Finance & Cash Flow Made Clear*, Book 2 is *Pricing & Profit Made Clear* and Book 3 is *Business Funding & Returns Made Clear*. `PLAN.md` gives the figures and the chapter behind each video.

In every verify run the loudness was -14 LUFS with a true peak between -1.2 and -1.5 dBTP, the speech check understood 100% of the narration, the music sat about 17 to 20 dB under the voice, and `check` reported no errors.

## Why the first batch felt rushed, and what changed

The first batch sped the voice up to pace 1.15 on the 20-second videos and 1.25 to 1.3 on the 15-second cuts. It held each scene for only 0.3 to 0.5 seconds, packed three to five figures into 15 to 20 seconds, and fixed the length before the words were written, so the script was squeezed to fit.

This batch keeps the voice at pace 1.0, holds 0.8 to 0.9 seconds after each scene, uses no more than two figures in a sentence and says every number in full. I wrote each script first and let the timing follow. The first scene of each video still starts at once, so the hook isn't delayed. None of the first batch's topics are repeated (markup vs margin, profit vs cash, the "just 5%" loan, the 6.9% add-on rate, Simone's and Ingrid's stories, and the "three problems, one set" video).

## Issues and notes

Five number-heavy videos are under the 75-word target: 04 (71 words), 09 (74), 10 (69), 15 (68) and 17 (66). A figure like $1,538.77 takes a long time to say, so at pace 1.0 these already run 42 to 44 seconds. I treated the 45-second cap as the hard limit and kept them short rather than speed up the voice.

Some videos needed a second pass. Three ran long and I trimmed lines: video 09 went from 45.0 to 43.6 seconds, 10 from 44.5 to 42.6, and 17 from 45.7 to 42.7. Two ran short and got another sentence or scene: 23 went from 32.4 to 38.6 seconds and 24 from 32.8 to 40.6. I reworded a few lines because the speech check misheard short words ("brings in", "a loan", "Should she"), and I spelled out the web address so the voice says "margin and model dot com". Most videos also needed layout fixes after I looked at their frame sheets, mainly headlines that wrapped into the content below and labels that ran off the frame.

Video 06 was voiced and rendered again so the narration refers to Rachel by name only. The Carlos and Tobias videos also use names only. All three reader quotes are word for word and show "Received a free copy before launch" on screen.

The speech check matched some names loosely: "Hearth" as "Harth", "Tobias's" as "To biases", "break-even" as "Brake Even" and "Rosa's" as "Rose's". It still counted every script as fully understood. These matter less than the "lease" case above, but they're worth a listen.

I accepted two kinds of `check` warning on purpose. Hints that the picture stays still for more than two seconds come from the longer holds, which are what slow the pacing down. The low-contrast warnings are about text on solid colour panels, and on the frame sheets that text reads clearly.

Where the book labels a figure as an assumption, the video labels it too: the 6% refinance rate, the $8,000 value of the oven after five years, the 6% loan and 10% share in Dev's example, and the 4% savings rate.

On the repository side, the 18 chat transcripts are in `chats/` as Markdown, but the large `chats.zip` attachment (238 MB) was not committed. `CLAUDE.md` mentions a `CONTEXT.md` file. I didn't write it because it wasn't part of this task. The branch builds on `claude/epic-gauss-gluxmk`, so the first batch is in this branch too. The spare topics at the end of `PLAN.md` were not used.

## Where everything is

- `output/s2/`: the 24 MP4 files, a cover image for each (`.cover.jpg`) and a narration script for each (`.txt`), ready to paste as a caption.
- `output/s2/contact-sheets/`: one frame sheet per video.
- `output/s2/manifest.json`: length, word count, loudness and verify result for every video.
- `videos/s2-*/`: the explainroo project for each video. To rebuild one, run `tools/s2make.sh <slug> all`, for example `tools/s2make.sh s2-b3-lease-or-buy all`. Generated folders (`assets/`, `build/`, `out/`) are ignored by git and come back on rebuild.
- `videos/_brand/helpers.js`: the shared look, including the new end cards and reader-quote layout.
