# Conversion review: homepage and The Money Set page

Ad traffic from the videos will land on one of these two pages, so they decide whether the ads pay. This review follows the CRO guide from your marketing skills. It only diagnoses: I changed nothing on your site.

**How I looked:** I read the public pages of marginandmodel.com on 2026-12-15 and took phone screenshots with a headless browser emulating an iPhone 13 (a 390 x 664 pixel screen). Screenshots are in `output/marketing/cro/`. I had no access to your analytics, so I don't know your current conversion rate; each finding comes from the pages themselves.

## The first phone screen

Most ad clicks come from phones. The guide's first check is whether a visitor sees three things before scrolling: the promise, one proof point, and the main button.

| Page | Promise | Proof point | Main button |
|---|---|---|---|
| Homepage | Yes: "Understand the numbers behind your business." | Partly: the 28.6% example is in the paragraph | No: "Get The Money Set, $90" sits just below the first screen |
| The Money Set | Yes: the title, the cover and $90.00 | No | No: "Add to cart" is about 1.4 screens down, below the pay-later block and the description |

See `cro/home-phone-first-screen.jpg` and `cro/set-phone-first-screen.jpg`.

## Quick wins (small changes, likely effect)

These are on **The Money Set page**, where the purchase happens.

1. **Move "Add to cart" up to the price.** Today four things sit between $90.00 and the button: the Affirm, Afterpay and Klarna logos, "4 interest-free payments of $22.50", a line explaining how to pick them at checkout, and the description. Put the button straight under the price, and move the pay-later message below it. In WooPayments the pay-later message on product pages can usually be moved or switched off (unverified for your version; check its settings).

2. **Show the saving at the price.** The homepage says the set saves $30, but the product page shows only $90.00. Add one line under the price: "All three books. Bought one by one: $120. The set saves $30." These are real prices. Keep them as plain text with no strikethrough, so nothing reads as a "was" price.

3. **Name the Worksheet Pack near the price.** The bonus is buried under "Format and download": all 15 worksheets in one printable PDF, with a Start here page. Add one line under the price: "Includes the Worksheet Pack: all 15 worksheets, printable."

4. **Soften the refund note under the button.** Right under "Add to cart" it says: "Refunds need a short note on what did not work for your business. We may decline requests without one." That's a warning at the moment of decision. Keep "14-day money-back guarantee · Instant PDF download" there. Move the condition to the refund terms, or use your homepage's own wording: "Read the book and try the worksheets. If you don't find at least one clear way to improve your pricing, cash flow or funding decisions, reply within 14 days and we'll refund 100%."

5. **Put proof before the free chapter.** The first thing under the button is a box linking to the free chapter PDF, which sends a ready buyer away from the page. Put the reader quotes first and move the chapter box below them, or into the description.

## High-impact changes (more work)

6. **Homepage, phone: bring the button onto the first screen.** The headline takes four lines at phone width. A smaller headline on phones, or moving the button above the paragraph, puts "Get The Money Set, $90" on the first screen. Add one proof line under it: "800+ pages · 15 worksheets · 14-day money-back guarantee".

7. **Fix the book card on phones.** In the "Our three latest releases" section, the cover title on the Business Finance & Cash Flow card runs off the edge at phone width ("Business" is cut off). See `cro/home-phone-top.jpg`. Use the cover image there, or a smaller font size on phones.

8. **Capture the free chapter readers.** The chapter is a direct PDF link with no email form, on both pages. `FREE-CHAPTER-EMAILS.md` has the form and a five-email sequence.

9. **Send ads to the product page, once the quick wins are in.** It's one tap from "Add to cart" and already carries the reader quotes. The homepage adds a step. If you'd rather have a page that matches each ad's message, `SALES-PAGE.md` has the copy.

10. **Show the homepage quotes without the carousel.** On the homepage the reader quotes rotate, with pause and play buttons, so most visitors see one or two. The product page shows them stacked, which lets a visitor scan them all. Note that only Simone A. and Ingrid L. are cleared by your brief for ads; the site's other quotes are your call.

## Test ideas

Run these one at a time, with the purchase tracking in `LAUNCH-CHECKLIST.md` working first.

| Test | Measure | Hypothesis (can be proven wrong) |
|---|---|---|
| Product page with the button under the price and pay-later below it, against today's page | Purchases per product page visit | Moving the button onto the first phone screen raises purchases per visit. |
| Pay-later message shown against hidden | Purchases per visit, and the share paid with pay-later | At $90, the pay-later message distracts more than it helps, so hiding it doesn't lower purchases. |
| Ads to the product page against ads to the homepage | Cost per purchase | The product page wins, because it's one step closer to checkout. |
| Free chapter behind an email form against an open link | Chapter readers who buy within 30 days | The form loses some downloads but produces more buyers, through the follow-up emails. |

## Copy alternatives

**Product page, first line under the title** (today the description starts "Why a 40% markup is only a 28.6% margin."):
- **A:** "Three PDF ebooks with worked examples and 15 worksheets. $90 for all three; the set saves $30." Rationale: says what you get and the saving before the questions.
- **B:** "Price for the margin you want, see the cash gap coming, and know a loan's true rate before you sign." Rationale: names the three jobs the set does.
- **C:** Keep today's line. It's specific and uses checked numbers; the bigger problem on this page is placement, not wording.

**Homepage button:**
- **A:** "Get The Money Set, $90" (today). Rationale: the price in the button answers the first question.
- **B:** "Get all three books for $90". Rationale: for visitors who don't know the name "The Money Set" yet.
