# Remake report: 24 videos, December 15

All 24 videos are remade and in one folder, `final-videos/`, numbered 01 to 24. Each one is 9:16 (1080 x 1920), runs between 36.7 and 44.1 seconds, and passed `explainroo verify` at -14 LUFS with 100% of the narration understood. The work is on a new branch, `claude/videos-remake-hooks-cta`. Nothing was posted or uploaded, and no pull request was opened.

## What changed

- Every video now starts with its topic or a hook, whichever was stronger for that video. The topic is on screen from the first frame and the first spoken line says it. Questions and surprising numbers became hooks (01, 02, 13); explainers open on the topic (03, 08, 22).
- The voice now names the book and says what it is, its price and where to get it. For a book video it sounds like this: "It's chapter 7 of Business Finance and Cash Flow Made Clear, a $40 PDF ebook on reading your numbers and managing cash. Read a free chapter at margin and model dot com." For The Money Set: "The Money Set is all three books as PDF ebooks, on cash, pricing and funding, for $90." The card on screen shows the same things while they are said: cover, title, price, subject and web address. The silent end card is gone.
- The 24 MP4 files sit together in `final-videos/`, named by number, product and topic, so they sort in order. Everything else goes in `final-videos/details/`.
- To avoid the first round's mistakes, I wrote each opening line and spoken call to action first and fitted the rest around them. Then I looked at the first and last frame of every finished MP4 to confirm the topic shows at once and the book is named at the end.

## The videos

| # | File in `final-videos/` | Opening line | Length | Words |
|---|---|---|---|---|
| 01 | `01-book1-break-even.mp4` | How many sales does your business need before it makes a single dollar? That number is your break-even point. | 43.7 s | 79 |
| 02 | `02-book1-early-pay-discount.mp4` | Thinking of giving customers 2% off to pay early? That discount can cost you about 37% a year. | 40.9 s | 86 |
| 03 | `03-book1-cash-forecast.mp4` | A profitable business can still run short of cash. A 13-week cash forecast shows you when. | 42.5 s | 81 |
| 04 | `04-book1-drop-wholesale.mp4` | Before you drop a product line that barely makes money, check which costs really go away. | 42.3 s | 80 |
| 05 | `05-book1-cash-cycle.mp4` | How long is your cash tied up before it comes back? That's your cash conversion cycle. For Northgate Supply, it's 80 days. | 40.8 s | 79 |
| 06 | `06-book1-reader-rachel.mp4` | Making a profit every month, but still struggling to pay the bills? That was Rachel's event business. | 39.0 s | 87 |
| 07 | `07-book2-full-cost.mp4` | Your price can look healthy and still barely make a profit. Here's how to find a product's full cost. | 42.9 s | 89 |
| 08 | `08-book2-landed-cost.mp4` | If you import stock, the price on the invoice isn't what it costs you. You need the landed cost. | 40.9 s | 87 |
| 09 | `09-book2-value-pricing.mp4` | Pricing from your costs can leave money on the table. Here's how to price from value. | 43.3 s | 85 |
| 10 | `10-book2-price-rise.mp4` | Thinking of raising your prices? Here's a quick check on whether it will pay. | 41.6 s | 83 |
| 11 | `11-book2-reader-carlos.mp4` | Are your sales making you money? Carlos used to run them with no idea what they cost. | 41.1 s | 86 |
| 12 | `12-book2-price-waterfall.mp4` | The price on your list isn't what you keep. Here's where the money goes. | 43.4 s | 84 |
| 13 | `13-book3-now-or-later.mp4` | Would you take $10,000 today, or $11,500 in three years? Here's how to decide. | 43.5 s | 83 |
| 14 | `14-book3-reader-tobias.mp4` | Need a big purchase approved? Tobias makes that case at work, and the last request was approved in one meeting. | 43.3 s | 85 |
| 15 | `15-book3-extra-payment.mp4` | Got spare cash and a business loan? Here's what one extra payment can save. | 44.1 s | 83 |
| 16 | `16-book3-refinance.mp4` | A lower rate on your business loan sounds good. Here's how to tell if switching is worth it. | 42.6 s | 82 |
| 17 | `17-book3-lease-or-buy.mp4` | Should you lease equipment or buy it? Here's how to compare them fairly. | 43.5 s | 74 |
| 18 | `18-book3-loan-or-share.mp4` | Borrow the money, or give up a share of your business? Here's what each one costs. | 41.6 s | 77 |
| 19 | `19-money-set-start-here.mp4` | The Money Set runs to more than 800 pages. Here's where to start. | 43.0 s | 93 |
| 20 | `20-money-set-the-businesses.mp4` | The Money Set teaches with small, made-up businesses, and the same ones come back from book to book. | 41.7 s | 91 |
| 21 | `21-money-set-free-chapter.mp4` | Not sure The Money Set is for you? Read a whole chapter first, free. | 37.4 s | 77 |
| 22 | `22-money-set-three-questions.mp4` | Three money questions keep coming up in a small business. The Money Set gives each one a book. | 36.7 s | 80 |
| 23 | `23-money-set-inside-a-chapter.mp4` | Every chapter of The Money Set follows the same pattern. Here's what you get. | 37.3 s | 80 |
| 24 | `24-money-set-who-its-for.mp4` | Who is The Money Set for? People who work in or around a business and want to understand its numbers. | 36.9 s | 82 |

Book 1 is *Business Finance & Cash Flow Made Clear*, Book 2 is *Pricing & Profit Made Clear* and Book 3 is *Business Funding & Returns Made Clear*, $40 each. The Money Set is all three for $90.

## Worth a listen

The speech check matched a few names loosely but still counted every script as fully understood: "Rosa's" heard as "Rose's" in 03, 07 and 20, "Rosa" as "Roa" in 16, "Dev's" as "Dev" in 09, "made-up" as "made" in 20 and "hands-on" as "hands" in 23. The "lease" heard as "least" in the old video 17 is gone, because that line was rewritten.

## Still open from the first report

The first batch of videos (in `output/`, not this series) and several files in `output/marketing/` still promise a "14-day money-back guarantee". The store's rule since Dec 13 is a refund within 14 days only if the ebook has not been downloaded. None of the 24 remade videos mention a guarantee. Decide whether to update or retire the old material.

## Notes

- The Money Set videos 21 to 24 run 36.7 to 37.4 seconds, shorter than the book videos, because their lines have no long figures. All 24 are inside the 30 to 45 second range.
- Video 17 has 74 words, one under the 75-word target, because its dollar figures take a long time to say and the 45-second cap comes first.
- I accepted two kinds of `check` warning on purpose: low-contrast warnings for light text on solid colour panels, which read clearly on the frames, and hints that the call-to-action card holds still for about two seconds at the end.

## Where everything is

- `final-videos/`: the 24 MP4 files.
- `final-videos/details/`: for each video, a cover image (`.cover.jpg`), a frame sheet (`.frames.jpg`) and the narration as a ready-to-paste caption (`.caption.txt`). `manifest.json` has length, word count, loudness and verify result for every video.
- `videos/s2-*/`: the explainroo project for each video. To rebuild one and copy it into `final-videos/`, run `tools/remake.sh <slug> all`, for example `tools/remake.sh s2-b1-break-even all`.
- `PLAN.md`: the remake rules and the 24-item checklist, all ticked.
- The old Series 2 files in `output/s2/` are removed on this branch, so only the new versions remain. They are still on `claude/dreamy-davinci-bhw6aw` if you need them.
