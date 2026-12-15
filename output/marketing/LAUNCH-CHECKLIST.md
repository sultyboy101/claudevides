# Launch checklist: purchase tracking and the first paid test

Run this before spending on the ads in `POSTING-KIT.md`. A paid test is only as good as its purchase count: if Meta counts a sale twice, misses it, or records the wrong value, the "winning" ad is a guess.

Written with the conversion-tracking guide from your marketing skills. Each point says how I know it:
- **Observed:** I saw it myself, by reading your public pages on 2026-12-15 (home, cart, checkout and The Money Set product page). I didn't log in or place an order.
- **Inferred:** I reasoned it from what I saw.
- **Unverified:** it comes from what I know and needs checking in the tool's current documentation.

## What your store runs

| Fact | How I know |
|---|---|
| WooCommerce on WordPress | Observed: WooCommerce plugin files on every page |
| The newer Blocks cart and checkout, not the classic one | Observed: block checkout markup on /cart/ and /checkout/ |
| Payments through WooPayments | Observed: the WooPayments plugin loads on the site |
| The Meta pixel, installed by Meta's official plugin (Facebook for WooCommerce) | Observed: the plugin's files and its "WooCommerce Facebook Integration" markers |
| The pixel sends PageView on every page and ViewContent on product pages | Observed: in the page code of the pages above |
| The pixel code can tag events with an event ID | Observed: `{ eventID: eventId }` in the plugin's pixel code. Meta uses the event ID to count a sale once when both the browser and your server report it |
| The pixel waits for consent | Observed: consent grant and revoke calls in the pixel code |
| No Google tag, GA4, Google Ads or TikTok pixel in the page code | Observed. A server can still send events without leaving anything in the page, so this doesn't prove nothing else is sending |
| The Money Set sells at $90.00 | Observed: on its product page |

## What I could not check

- **Whether a purchase reaches Meta once, with the right value.** Only a real order shows that. Unverified until step 3 below.
- **Whether the plugin's server events (Conversions API) are switched on.** That is a plugin setting. Inferred: the plugin offers it, but I can't see the setting.
- **Whether anything else also sends Meta events,** such as a second pixel plugin, code in the theme, or a server tool. Only you can see that.

## Before the first ad (in this order)

1. **Keep one sender for Meta.** In WordPress, under Plugins, check that only Facebook for WooCommerce sends Meta events: no second pixel plugin, and no pixel code pasted into the theme. A second sender is how every sale ends up counted twice.

2. **Switch on server events and advanced matching.** In the plugin's settings, turn on the Conversions API. In Meta Events Manager, turn on automatic advanced matching. Server events still count sales when an ad blocker or Safari's cookie limits stop the browser pixel. Advanced matching helps Meta tie each sale to the person who clicked the ad. Unverified: setting names change between plugin versions, so follow the plugin's current documentation.

3. **Prove one purchase arrives once.** In Events Manager, open your dataset and click Test events. Then buy one book on the live site, at $40.
   - **Expected:** one Purchase row with value 40.00 in your store currency. If both browser and server events are on, the row is marked Deduplicated. You should also see ViewContent, AddToCart and InitiateCheckout rows for the same visit.
   - **If you see two Purchase rows,** two senders are firing without a shared event ID. Go back to step 1.
   - **If you see none,** the plugin isn't catching the order. A Blocks checkout breaks some older tracking, though Meta's own plugin should work with it (inferred). Check the plugin is up to date and that page caching isn't serving the checkout.
   - **Afterwards,** refund the order in WooCommerce. The refund won't reach Meta, because Meta has no way to take a purchase back.

4. **Decide what the value means.** Choose whether the purchase value includes tax, and check the currency in WooCommerce settings. Keep it the same on every channel you add later.

5. **Tag every ad link.** Add UTM parameters, for example `?utm_source=meta&utm_medium=paid&utm_campaign=money-set-test&utm_content=markup-margin-motion-15s`. Use the video's file name as `utm_content`, so each order shows which video sold it. Recent WooCommerce versions record each order's origin from these tags (unverified for your version: look for an Origin column on the Orders screen).

6. **Only if you'll run Google or TikTok ads:** add their official WooCommerce plugins (Google for WooCommerce, TikTok for WooCommerce; unverified, check their current documentation and pricing). Keep one sender per platform, and repeat step 3 using that platform's test screen (GA4 DebugView, TikTok's test events).

## Running the first test

- **Give each creative a fair share.** Use Meta's A/B test tool, or one ad set per creative with equal budgets. In a single ad set, Meta shifts spend to an early favourite before the test has an answer. (From what I know; check Meta's current Experiments tool.)
- **Wait before judging.** At least 1,000 impressions per creative before judging a creative (ad-creative guide). Purchases lag up to 72 hours, so never judge the last three days (conversion-tracking guide).
- **Know your ceiling.** A Money Set sale is $90. If cost per purchase goes above $90 minus your payment fees, each sale loses money before you count your own time. Your fees aren't in the brief, so fill them into the Paid Ads section of `.agents/product-marketing.md`.

## Each week while ads run

- **Compare counts.** Set Meta's purchases beside WooCommerce's orders for the same dates. Meta showing 10 to 30% fewer is normal browser loss. A gap over 40%, a sudden change, or Meta showing more than WooCommerce is worth investigating (conversion-tracking guide).
- **Net out refunds.** With a 14-day money-back guarantee, Meta's numbers will slightly overstate sales, because refunds never reach it. Judge winners on WooCommerce orders minus refunds.
- **Log the result.** Add it to the Learnings table in `.agents/product-marketing.md`, winners and losers alike.
