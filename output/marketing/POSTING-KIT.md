# Posting kit

Copy for posting the videos in `output/` and for running them as ads. All copy uses only the facts, prices and reader stories in `video-brief.md`, and both reader stories carry "Received a free copy before launch". A script checked every field against the platform's character limit (`tools/kit.py`). Nothing has been posted.

## Which file goes where

- **TikTok, Instagram Reels, YouTube Shorts (organic):** the 20-second `-9x16.mp4` files. Upload the same file to all three, with the matching `.cover.jpg` as the cover.
- **Reels, Stories and TikTok ads:** the 15-second `-motion-15s-9x16` and `-15s-9x16` files. Fifteen seconds is the brief's ad length.
- **Facebook and Instagram feed (organic and ads):** the `-4x5.mp4` files. Feeds show 4:5 taller than square, so it takes more of the screen.
- **LinkedIn and X:** the `-1x1.mp4` files.
- **Static ads:** `output/static/<topic>-4x5.png` for feeds, `-9x16.png` for Stories, `-1x1.png` for anywhere square. They're cheap to run next to the videos, and they show whether a topic sells without motion.
- **30-second versions:** for the length test below, and for YouTube, where viewers stay longer.

## Two-week posting order (organic, one video a day)

| Day | Week 1 | Week 2 |
|---|---|---|
| Mon | markup-margin-9x16 | markup-margin-hook2-9x16 |
| Tue | profit-cash-9x16 | profit-cash-hook3-9x16 |
| Wed | loan-cost-9x16 | loan-cost-hook2-9x16 |
| Thu | quote-simone-9x16 | markup-margin-30s-9x16 |
| Fri | add-on-rate-9x16 | quote-simone-hook2-9x16 |
| Sat | quote-ingrid-9x16 | loan-cost-30s-9x16 |
| Sun | money-set-9x16 | quote-ingrid-hook3-9x16 |

Week 2 repeats each week-1 topic with a different opening, a week apart, at the same time of day. Comparing each pair's average watch time and 3-second retention gives a free first read on which opening style holds people. Organic numbers are noisy, so treat it as a hint for the paid test, not a result.

## Paid test plan

Change one thing per test. Keep audience, budget, placement and dates the same across the creatives in a test. Wait until each creative has at least 1,000 impressions before judging, and longer for purchase metrics.

| Test | Creatives | Metric | Hypothesis (can be proven wrong) |
|---|---|---|---|
| 1. Opening | markup-margin-9x16 (question), -hook2 (bold number), -hook3 (mistake) | 3-second view rate (3-second plays divided by impressions) | The bold-number opening (28.6% on the first frame) beats the question opening on 3-second view rate. |
| 2. Topic | markup-margin-9x16, profit-cash-9x16, loan-cost-9x16 | 3-second view rate, then link CTR | loan-cost gets the highest 3-second view rate because the cheapest-looking loan turns out to cost the most. markup-margin gets the highest link CTR because it applies to every seller. |
| 3. Story or explainer | quote-simone-9x16 against markup-margin-9x16 | Link CTR | The reader story beats the explainer on link CTR for the same fact. |
| 4. Motion | markup-margin-motion-15s-9x16 against markup-margin-15s-9x16 | 3-second view rate, then link CTR | The motion version (counting number, drawn circle) beats the plain cut on 3-second view rate, because something new happens every second. |
| 5. Video or image | markup-margin-motion-15s-4x5 against static markup-margin-4x5.png, in the feed | Link CTR, then cost per purchase | The video beats the static image on link CTR; the static image wins on cost per purchase if it is much cheaper to show. |
| 6. Length | The test 2 winner at 20 s against its 30 s version | Purchases per link click | The 30-second version converts clicks better, because it shows one more worked step. The 20-second version has the higher completion rate. |

Log each result next to its hypothesis, including the losers. A losing opening style is worth knowing before the next batch of videos.

## Copy for each topic

The caption goes under the video on TikTok, Reels and Shorts. The Meta and TikTok rows are for ads.

### Markup vs margin

Files: `markup-margin (9x16, 1x1, 30s, hook2, hook3)`. Book: Pricing & Profit Made Clear.

**TikTok, Reels and Shorts caption** (the first 150 characters show before "more"):

> Add 40% to a $100 cost and you keep 28.6% of the $140 price. To keep a true 40%, the price has to be about $166.67. We work through it step by step in Pricing & Profit Made Clear. $40 as a PDF, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee. Instant PDF download. marginandmodel.com
>
> #smallbusiness #pricing #ecommerce #profitmargin #entrepreneur

**YouTube Shorts title** (35/70): A 40% markup is only a 28.6% margin

| Meta ad field | Copy | Characters |
|---|---|---|
| Primary text | Added 40% to your costs? You keep 28.6% of the price. On a $100 cost, a true 40% margin needs about $166.67. | 108/125 |
| Headline | Pricing & Profit Made Clear, $40 PDF | 36/40 |
| Description | 14-day money-back guarantee | 27/30 |

**TikTok ad text** (55/80): A 40% markup keeps 28.6%. See the price that keeps 40%.

### Profit vs cash

Files: `profit-cash (9x16, 1x1, 30s, hook2, hook3)`. Book: Business Finance & Cash Flow Made Clear.

**TikTok, Reels and Shorts caption** (the first 150 characters show before "more"):

> A sale counts as profit the day you make it. If the customer pays 30 days later, the cash isn't in the bank yet, and bills don't wait. Business Finance & Cash Flow Made Clear shows why profitable businesses run out of cash. $40 as a PDF, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee. Instant PDF download. marginandmodel.com
>
> #smallbusiness #cashflow #bookkeeping #entrepreneur #smallbusinessowner

**YouTube Shorts title** (42/70): Why a profitable business runs out of cash

| Meta ad field | Copy | Characters |
|---|---|---|
| Primary text | A sale counts as profit today. If the customer pays in 30 days, the cash comes later, and your bills come first. | 112/125 |
| Headline | Business Finance & Cash Flow Made Clear | 39/40 |
| Description | $40 PDF, instant download | 25/30 |

**TikTok ad text** (49/80): Profit on day 1. Bills on day 15. Cash on day 30.

### The true cost of a loan

Files: `loan-cost (9x16, 1x1, 30s, hook2, hook3)`. Book: Business Funding & Returns Made Clear.

**TikTok, Reels and Shorts caption** (the first 150 characters show before "more"):

> In our worked example, three loan offers quote 5%, 8.0% and 7.25%. The "just 5%" add-on loan has a true rate of 9.55%, the most expensive of the three. On $100,000 over 5 years you pay back $125,000. Business Funding & Returns Made Clear shows how to find the true rate. $40 as a PDF, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee. Instant PDF download. marginandmodel.com
>
> #smallbusiness #businessloan #financing #entrepreneur #startup

**YouTube Shorts title** (41/70): The "just 5%" loan with a 9.55% true rate

| Meta ad field | Copy | Characters |
|---|---|---|
| Primary text | In our worked example, the "just 5%" loan has a true rate of 9.55%. It costs more than both bank loans. | 103/125 |
| Headline | Business Funding & Returns Made Clear | 37/40 |
| Description | $40 PDF, instant download | 25/30 |

**TikTok ad text** (55/80): "Just 5%" had a 9.55% true rate. Check before you sign.

### Add-on rates

Files: `add-on-rate (9x16, 1x1)`. Book: Business Funding & Returns Made Clear.

**TikTok, Reels and Shorts caption** (the first 150 characters show before "more"):

> An add-on rate of 6.9% on $50,000 over 5 years works out to a true rate of about 12.3%, close to double. Business Funding & Returns Made Clear shows how to check a loan's true rate before you sign. $40 as a PDF, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee. Instant PDF download. marginandmodel.com
>
> #smallbusiness #businessloan #interestrates #entrepreneur #financing

**YouTube Shorts title** (38/70): A 6.9% add-on rate is about 12.3% true

| Meta ad field | Copy | Characters |
|---|---|---|
| Primary text | A 6.9% add-on rate on $50,000 over 5 years is a true rate of about 12.3%, close to double. | 90/125 |
| Headline | Business Funding & Returns Made Clear | 37/40 |
| Description | $40 PDF, instant download | 25/30 |

**TikTok ad text** (48/80): 6.9% sounds cheap. The true rate is about 12.3%.

### Reader story: Simone A.

Files: `quote-simone (9x16, 1x1, 30s, hook2, hook3)`. Book: Pricing & Profit Made Clear.

**TikTok, Reels and Shorts caption** (the first 150 characters show before "more"):

> Simone A. runs an online shop. For years she added 40% to her costs and thought she kept 40%. She kept 28.6%. (Simone received a free copy before launch.) See Pricing & Profit Made Clear, page 38. $40 as a PDF, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee. Instant PDF download. marginandmodel.com
>
> #smallbusiness #pricing #ecommerce #onlineshop #profitmargin

**YouTube Shorts title** (41/70): She added 40% to her costs and kept 28.6%

| Meta ad field | Copy | Characters |
|---|---|---|
| Primary text | Simone A. added 40% to her costs and thought she kept 40%. She kept 28.6%. (Received a free copy before launch.) | 112/125 |
| Headline | Pricing & Profit Made Clear, $40 PDF | 36/40 |
| Description | 14-day money-back guarantee | 27/30 |

**TikTok ad text** (68/80): Simone added 40% and kept 28.6%. Received a free copy before launch.

### Reader story: Ingrid L.

Files: `quote-ingrid (9x16, 1x1, 30s, hook2, hook3)`. Book: Business Funding & Returns Made Clear.

**TikTok, Reels and Shorts caption** (the first 150 characters show before "more"):

> Ingrid L. was starting a business. Her loan was "just 5%". It was really 9.55%. (Ingrid received a free copy before launch.) See Business Funding & Returns Made Clear, page 77. $40 as a PDF, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee. Instant PDF download. marginandmodel.com
>
> #smallbusiness #startup #businessloan #entrepreneur #financing

**YouTube Shorts title** (35/70): Her "just 5%" loan was really 9.55%

| Meta ad field | Copy | Characters |
|---|---|---|
| Primary text | Ingrid L. was starting a business. Her "just 5%" loan was really 9.55%. (Received a free copy before launch.) | 109/125 |
| Headline | Business Funding & Returns Made Clear | 37/40 |
| Description | $40 PDF, instant download | 25/30 |

**TikTok ad text** (70/80): Ingrid's "just 5%" loan was 9.55%. Received a free copy before launch.

### The Money Set

Files: `money-set (9x16, 1x1)`. Book: The Money Set.

**TikTok, Reels and Shorts caption** (the first 150 characters show before "more"):

> Pricing too low, running short of cash, a costly loan. The Money Set covers all three, in order: read the numbers, earn money, grow it. Three PDF ebooks with over 800 pages and 15 worksheets. $90 for all three (save $30). 14-day money-back guarantee. Instant PDF download. marginandmodel.com
>
> #smallbusiness #entrepreneur #businessfinance #pricing #cashflow

**YouTube Shorts title** (38/70): Three money mistakes, three books, $90

| Meta ad field | Copy | Characters |
|---|---|---|
| Primary text | Pricing too low, short of cash, a costly loan. The Money Set covers all three in three PDF ebooks for $90. | 106/125 |
| Headline | The Money Set: 3 PDF ebooks, $90 | 32/40 |
| Description | Save $30 on all three | 21/30 |

**TikTok ad text** (68/80): Three PDF ebooks on the money side of a business. All three for $90.

## Carousels

Upload the PNGs as an Instagram carousel (4:5) and the PDF as a LinkedIn document post. Judge carousels on saves and on how many people reach the last slide, not on likes.

### Markup vs margin

Files: `output/carousels/markup-margin/ (7 slides) and markup-margin.pdf`.

**Instagram caption** (295 characters; the first 125 show before "more"):

> A 40% markup keeps 28.6% of the price. Swipe for the three steps, and the price that keeps a true 40% on a $100 cost: $166.67. The worked math is in Pricing & Profit Made Clear. $40 as a PDF, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee. marginandmodel.com
>
> #smallbusiness #pricing #ecommerce #profitmargin #entrepreneur

**LinkedIn post text** (307 characters; about 210 show before "more"):

> If you price by adding 40% to your costs, you keep 28.6% of the price. The fix takes three steps, and they're in this document: markup, margin, then a price worked back from the margin you want. On a $100 cost, that price is about $166.67. From Pricing & Profit Made Clear, Book 2 of The Money Set.

### Profit vs cash

Files: `output/carousels/profit-cash/ (6 slides) and profit-cash.pdf`.

**Instagram caption** (308 characters; the first 125 show before "more"):

> A sale counts as profit the day you make it. If the customer pays 30 days later, that's when the cash arrives, and the bills due on day 15 don't wait. One month, day by day. From Business Finance & Cash Flow Made Clear: $40 as a PDF, or $90 for all three books in The Money Set (save $30). marginandmodel.com
>
> #smallbusiness #cashflow #bookkeeping #entrepreneur #smallbusinessowner

**LinkedIn post text** (267 characters; about 210 show before "more"):

> A business can make a profit and still run out of cash. This document walks through one month: the sale on day 1, the bills on day 15, the cash on day 30. Then the three things that widen the gap. From Business Finance & Cash Flow Made Clear, Book 1 of The Money Set.

### The true cost of a loan

Files: `output/carousels/loan-cost/ (7 slides) and loan-cost.pdf`.

**Instagram caption** (320 characters; the first 125 show before "more"):

> Three loan offers, quoted at 5%, 8.0% and 7.25%. In our worked example, the "just 5%" add-on loan has a true rate of 9.55% and costs the most. Swipe for the math: $2,083.33 a month for 60 months is $125,000 on a $100,000 loan. From Business Funding & Returns Made Clear: $40, or $90 for The Money Set. marginandmodel.com
>
> #smallbusiness #businessloan #financing #entrepreneur #startup

**LinkedIn post text** (346 characters; about 210 show before "more"):

> In our worked example, the loan with the lowest quoted rate was the most expensive of three. "Just 5%" add-on on $100,000 over 5 years means $125,000 paid back and a true rate of 9.55%. The bank loans were quoted at 8.0% and 7.25%. The math is in this document, slide by slide. From Business Funding & Returns Made Clear, Book 3 of The Money Set.
