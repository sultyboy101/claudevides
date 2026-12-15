# Facebook ads launch

## Human



[attachment: learn.md]

[attachment: Margin-and-Model-backup.zip]

## Assistant

_[Claude used Skill]_

_[Claude used Skill]_

Setting up the backup and checking that Book 3 builds.

_[Claude used Bash]_

The backup is unpacked and Book 3 builds as before: 287 pages ("front 11 body 274"), and all 20 check files print ALL PASS. Book 1 and Book 2 are in place too. The store is still in Coming soon mode and test mode is off.

What would you like to do in this chat?

1. **Launch tasks.** These are switching the store from Coming soon to Live, fixing Apple Pay and then setting up ads. I'll only switch the store to Live once you write "go live".
2. **Plan the next batch of 3 to 5 books.** The candidates so far are Team Leadership & Management, Sales Strategy & Closing, Marketing Positioning & Messaging and Competitive Strategy & Advantage. There's also the possible Stock Market & Investing book. If you pick this, tell me which topics you want, or ask me to suggest a set that builds on each other like the money set.
3. **Something else.**

## Human

i need to start launching and using Facebook ads

## Assistant

_[Claude used WebSearch]_

_[Claude used WebSearch]_

Launch first, then ads. Ads should only start once the store is open and Facebook can see your sales.

**Order:**

1. **Go live.** I switch the store from Coming soon to Live, then check it in a logged-out window.
2. **Apple Pay.** Right after going live, I turn express checkout off and on so Apple can verify the domain. Card payments work either way.
3. **Your Facebook accounts.** You create these yourself because they use your login and your card:
   - a Facebook Page called "Margin & Model"
   - a Meta Business account at business.facebook.com
   - an ad account inside it, with a payment card added
4. **Tracking plugin.** This is the free official plugin, Meta for WooCommerce, which connects your WooCommerce website to Facebook, Instagram and WhatsApp and installs the Facebook pixel. It reports each sale to Facebook so the ads learn who buys. Many users report the connection step looping. One fix reported: temporarily allow third-party cookies in the browser, complete the Meta connection, then disable them again.
5. **Domain check.** You verify marginandmodel.com in Meta Business settings, and I add the code it gives you to the site.
6. **Ads.** I write 2 to 3 test ads that lead with The Money Set. They run as a Sales campaign at $10 to $20 a day. We check them after 3 to 4 days and keep the best one.

One more thing: your notes said to have an accountant confirm sales tax before launch. That hasn't been done yet. You can launch without it, but it's still open.

**Questions:**

1. Do you already have a Facebook Page and a Meta Business account for Margin & Model, or are we starting from zero?
2. Is it OK for me to install the free Meta for WooCommerce plugin once the store is live?

To make the store public now, reply with the words "go live". Do you want me to switch marginandmodel.com from Coming soon to Live?

## Human

first checck my backend frontend or whatever needs to be checked and if everything is right do steps 1 and 2

## Assistant

_[Claude used Skill]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

Backend check by REST.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__read_console_messages]_

_[Claude used mcp__claude-in-chrome__computer]_

Checkout loads with card fields. Emptying the cart, then going live.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

Now purge cache and check as a logged-out visitor.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

Live and working for visitors. Now step 2: toggle express checkout (Apple Pay).

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__find]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

The store is live, and steps 1 and 2 are both done.

**What I checked before going live:**
- **Payments:** WooPayments is in live mode, not test mode, and the account is complete. The checkout page loads real card fields with no errors.
- **Products:** all four are published at the right prices ($40 each, and The Money Set shows $120 crossed out, then $90). Each has 5 downloads and never expires. All 6 PDF files open.
- **Pages:** all pages and product pages load, there are no PHP errors, and none of the 28 internal links is broken. The old Book 3 link still redirects. The store has no orders yet.

**Step 1, going live:** the store is now Live. As a logged-out visitor, the home, shop, product and bundle pages load with no Coming soon screen, and prices and the Add to cart button show. I tested checkout with The Money Set in the cart, then emptied it.

**Step 2, Apple Pay:** I turned express checkout off and on. The "domain verification failed" warning is gone, and Apple Pay / Google Pay is on. I have no Apple device to test it. To confirm, open a product on an iPhone in Safari and look for the Apple Pay button.

**One problem I found:** your PDFs can be downloaded without buying if someone has the exact file address. The folder itself is blocked, but the files inside it aren't. Guessing an address is hard because each file name ends in random letters. Buyers' emails don't show these addresses either, so the risk is low. It's still worth closing. The fix is in SiteGround: Site Tools → Security → Protected URLs, then protect `/wp-content/uploads/woocommerce_uploads`. Buyer downloads keep working, because WooCommerce reads the files on the server. I'd test one download afterwards.

**Also noticed:**
- Updates are waiting for WooCommerce and WooPayments, plus the Kadence theme, which isn't in use.
- The purple chat bubble you see at the bottom right is SiteGround's AI tool. Only you see it while logged in. Visitors don't.

Questions:
1. Do you want to set up the protected folder in SiteGround yourself, or should I do it in Chrome? If I do it, you need to be logged into SiteGround first.
2. Should I install the WooCommerce and WooPayments updates? I'd run one checkout test after.
3. For the ads: do you already have a Facebook Page and a Meta Business account for Margin & Model? And is it OK for me to install the free Meta for WooCommerce plugin?

## Human

when clicking things like these it isn't a smooth animation can you add them is it worth the time for the lxury feel?

[attachment: 1796965660408_image.png]

## Assistant

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

Worth it: about 15 minutes of work, small risk, and it changes how every FAQ on the site feels. Adding it now as one snippet, so it's easy to switch off.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__read_console_messages]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

Works. One fix: add a hold at the end of closing so there is no one-frame flash.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__read_console_messages]_

_[Claude used mcp__claude-in-chrome__find]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

The questions now slide open and closed smoothly. It took about 15 minutes, and yes, it was worth it: these lists are on the FAQ page, the homepage and every product page, so the change shows up all over the site.

- **Open:** the answer slides down and fades in, in about a third of a second.
- **Close:** it slides back up just as smoothly. Before, it snapped shut.
- **Icon:** the + turns into a − with a small turn as it opens. I drew it as two thin lines, so the change animates.
- **Fast clicks:** clicking again mid-animation reverses it from where it is, with no jump.
- **Motion setting:** visitors who turn off motion in their phone or computer settings get the old instant open and close.
- **Menu:** the phone menu button is unchanged.

I checked it on the FAQ page: the opening and closing heights move step by step, and there are no errors. It's also loaded on the homepage and the product pages.

It's in one place: Snippets → "Smooth FAQ open and close". Switch that off to go back to the old behaviour.

The new +/− lines are thinner than the old symbols. If you'd like them heavier to match the bold questions, I can thicken them.

## Human

make it smooth when loading them

[attachment: 1796966033680_image.png]

## Assistant

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__read_console_messages]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

The book pictures now fade in smoothly as they load. Before, they popped in all at once.

- **What it looks like:** each picture fades in over about half a second and rises 6 pixels into place. On the shop page the books appear one after another, 0.06 seconds apart.
- **Where:** the shop page, the main product picture and the "related" books under it.
- **Load-based only:** it plays once, when a picture finishes loading. It doesn't replay while scrolling, so it stays clear of the no-fade-in-on-scroll rule in your design bans.
- **Safety net:** if a picture is slow or fails to load, everything shows after 4 seconds anyway. Visitors who turn off motion in their settings see the pictures straight away.

I checked it on the shop page and on The Money Set product page: every picture ends fully visible and there are no errors.

To undo it, switch off Snippets → "Smooth product image load".

## Human

I want to download coreyhaines31/marketingskills but I don't want to zip all 54 skills is there anyway I can download them all at once?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: marketingskills-53.zip**

Yes. I've zipped every skill for you and put them all in one download, marketingskills-53.zip (2 MB). The repo has 53 skills, not 54.

- **Inside:** a folder with 53 zip files, one per skill (ads.zip, ad-creative.zip, conversion-tracking.zip and so on), each ready to upload as it is. The MIT license is included as LICENSE.txt.
- **Uploading to Claude:** I don't know of a bulk import for skills, so each zip goes up one at a time. You won't have to zip anything yourself.
- **Without me next time:** open the repo page on GitHub, click the green **Code** button, then **Download ZIP**. That gets the whole repo in one file, but the skills come as plain folders, so you'd have to zip each one before uploading.
- **One skill runs code:** reverse-engineer-marketing includes a small script (`teardown.mjs`). The rest are instructions only.

The plan from earlier chats was to use only the skills that fit the store: ads, ad-creative and conversion-tracking for the Facebook ads. Uploading those three first keeps things simple, and our own rules still come first.

[attachment: marketingskills-53.zip]

## Human

https://www.tiktok.com/t/ZT5AK2UsY/

## Assistant

_[Claude used WebFetch]_

I can't open that TikTok link here because TikTok blocks the page reader I use. Even if I opened it in your Chrome, I can't watch or hear the video. At most I could read the caption.

What's in the video, and what would you like to do with it? A short description or a screenshot of the main points is enough. If it's a marketing tip or an ad idea, I can tell you whether it fits the store and the Facebook ads plan.

## Human

its skills that help Claude with meta ads copy gen, /ad-score, competitor extractor and /spy

## Assistant

_[Claude used WebSearch]_

You probably don't need them. The 53 skills you just downloaded already cover most of this:

- **Meta ad copy:** `ads` has playbooks written for Meta and `ad-creative` writes the ads. Together they handle copy writing.
- **Ad scoring:** `ad-creative` includes a creative review template, so it can grade a draft ad. That covers what /ad-score does.
- **Competitor spying (/spy, extractor):** Meta's Ad Library is public and free. I can open it in your Chrome, look up any ebook or business-book seller, and read their running ads. You don't need a skill for that. Skills like this exist; one popular version just has Claude use your own Chrome to open each competitor's ads, scroll them, and read the details. That's the same thing I can already do.

Things to watch with skills from TikTok:
- You can't tell who made them or what they contain. Some are a funnel into a paid course, and some include scraper scripts. Scraping the Ad Library with a script can break Meta's rules. Looking at it in a browser is fine.
- Your store rules still apply. Competitor ads are for learning what works. Never copy their wording, brand or fake countdowns.

If you still want them, send me the GitHub link from the video. I'll read the files first and tell you if they're safe and whether they add anything over what you have.

The next real step for ads is still the same: a Facebook Page, a Meta Business account and the tracking plugin. Do you have the Page and Business account yet?

## Human

ok make a new learn.md and what I need to comnintue in another chat I also added /markets kills 53 to context

## Assistant

**Claude created `learn.md`**

```markdown
# Margin & Model: Project Summary (as of Dec 11, 2026, about 12:40 am)

## 0000) Dec 11 session (store went live)

- **The store is LIVE.** The owner said "check everything, and if everything is right do steps 1 and 2". Checks passed, so `woocommerce_coming_soon` was set to `no` by REST (POST `/wp-json/wc-admin/options`). `woocommerce_store_pages_only` is `no`. The admin bar shows "Live".
- **Pre-live checks (all passed):** WooPayments live mode (`is_test_mode_enabled: false`, dev mode false, account status "complete"). Products 81, 105, 119 at $40; bundle 123 at $120 regular, $90 sale; all published, 5 downloads, never expire. All 6 download files return application/pdf. Currency USD, store country US:NY, taxes off, email from hello@. All pages return 200 with no PHP errors; 28 internal links checked, none broken; old Book 3 slug still redirects. Checkout with The Money Set showed live Stripe card fields (card number, expiry, CVC), Affirm, Afterpay, Klarna, no console errors. Cart emptied after the test. Orders list empty.
- **Logged-out check after going live:** home, shop, bundle, Book 3, bundles, about, FAQ, cart, my account all 200 with no Coming soon page. Price shows "$120.00 crossed out, $90.00" and the "Add to cart" button. Testimonials marquee present (12 cards = 6 plus the looping copy).
- **Apple Pay:** express checkout toggled off then on by REST (POST `/wp-json/wc/v3/payments/settings`, `is_payment_request_enabled` false, then true). The "Apple Pay domain verification failed" warning is gone from Payments settings; Apple Pay / Google Pay is ticked. `/.well-known/apple-developer-merchantid-domain-association` still returns 404. Not tested on an Apple device: the owner should open a product in Safari on an iPhone and look for the Apple Pay button. If missing, check WooCommerce → Status → Logs.
- **Problem found, not fixed yet (owner to decide):** PDFs in `/wp-content/uploads/woocommerce_uploads/` can be downloaded directly by anyone who has the exact file URL (folders return 403, but files return 200 without login). Risk is low because file names end in random letters and buyers never see these URLs, but it should be closed. Fix: SiteGround Site Tools → Security → Protected URLs → protect `/wp-content/uploads/woocommerce_uploads`. Downloads keep working because the download method is "force" (PHP reads the file). After the fix, run a $0 test order and check each download. The owner can do it, or Claude can in Chrome if the owner is logged into SiteGround and says yes. Do not write full file names (with their random suffixes) into notes.
- **Updates waiting (owner has not said yes):** WooCommerce (11.3.1 installed), WooPayments (11.3.0 installed), Kadence theme (inactive). WordPress is 7.2 (latest). If updated, run one checkout test afterwards.
- **SG AI Studio plugin** (`sg-ai-studio` 2.0.3, SiteGround) is active. It shows a purple floating chat bubble only to the logged-in admin; logged-out pages do not include it (checked). Leave it, or deactivate if the owner wants.
- **Snippet 6 "Smooth FAQ open and close"** (Code Snippets, front end). Animates every `.mm details:not(.mnav)` list (FAQ page, homepage, product pages): wraps the answer in `.acc-body`, slides height open (320 ms) and closed (280 ms, `fill:"forwards"` then cancel, so no flash), reverses mid-animation on fast clicks. The +/− is now two drawn lines (18 px, 2 px stroke) that turn into a minus with a half turn. Respects `prefers-reduced-motion`. Phone menu (`.mnav`) unchanged. Owner may want the +/− lines thicker. Undo: switch the snippet off.
- **Snippet 7 "Smooth product image load"** (front end). Product images (`.wc-block-components-product-image img`, `img.wp-post-image`, `.woocommerce-product-gallery img`) fade in and rise 6 px over 0.6 s once loaded, staggered 60 ms on the shop page. Plays on load only, never on scroll (design ban on fade-in on scroll). A head script adds `html.mm-imgfade`; a 4 s fallback shows every image anyway. Respects `prefers-reduced-motion`. Undo: switch the snippet off.
- **Snippet writing trap:** when building PHP snippet code by REST, do not put newlines inside the CSS or JS strings. In PHP single quotes, `\n` becomes a literal backslash-n and breaks the CSS and JS. Keep CSS and JS on one line.
- **Marketing skills:** all 53 skills from github.com/coreyhaines31/marketingskills (MIT) were zipped one per skill into `marketingskills-53.zip`. The owner added it to the project files. Use only the skills that fit (ads, ad-creative, conversion-tracking first; the wider allowed list is in section 4). One skill (`reverse-engineer-marketing`) includes a script, `teardown.mjs`. Our rules win over any skill.
- **TikTok skills (Meta ad copy, /ad-score, competitor extractor, /spy):** not added. Covered already by `ads` + `ad-creative`, and Claude can read the public Meta Ad Library in Chrome without a skill. If the owner sends the GitHub link, read every file before use. No scraper scripts against the Ad Library (Meta's rules). Competitor ads are for learning only: never copy wording, brand or fake countdowns.
- **Ads plan agreed (not started):**
  1. Owner creates a Facebook Page "Margin & Model", a Meta Business account (business.facebook.com) and an ad account with a card. Owner does these (own login and card). Unknown yet whether any of them already exist.
  2. Install the free official **Meta for WooCommerce** plugin (wordpress.org slug `facebook-for-woocommerce`) for Pixel + Conversions API. Needs the owner's yes first. Known issue: the connection step can loop; reported fix is to allow third-party cookies in the browser during the connection, then turn them off again.
  3. Owner verifies marginandmodel.com in Meta Business settings; Claude adds the code it gives to the site.
  4. Claude writes 2 to 3 test ads leading with The Money Set. Sales campaign, $10 to $20 a day. Review after 3 to 4 days, keep the best.
- **Still open from before:** accountant on sales tax (owner can launch without it, but it is unconfirmed); Cloudflare (free) then test hello@ and admin@.

## 000) Dec 10 session (launch prep)

- **Testimonials added** to the homepage (page 23, `#testimonials` marquee). The owner says all six are real readers who got free copies and checked their wording. Words are used exactly as sent. Each card: quote, name, detail, then a grey line "Read: <book title>" (span class `tbook`). The track has 6 cards plus an aria-hidden copy of the same 6 for the loop; both were updated. "These readers received a free copy before launch." kept.
  1. Rachel D., Event planner, Book 1 (invoice the day an event ends, deposits).
  2. Felix N., Café owner, Book 1 (break-even worksheet, coffees to pay rent).
  3. Simone A., Online shop owner, Book 2 (page 38, 40% markup is 28.6% margin).
  4. Carlos E., Hardware store owner, Book 2 (discounts chapter, smaller spring sale).
  5. Ingrid L., Starting a business, Book 3 (page 77 three-loan example, "just 5%" is 9.55%). Checked: the example starts on printed page 77, the table is on page 78, so the quote is accurate. Left as is.
  6. Tobias W., Operations manager, Book 3 (payback and NPV chapters, request approved in one meeting).
  The owner was asked about dates and chapter numbers (Book 3 published Dec 8; Carlos "this spring"; Rachel says "Chapter one", while Book 1's profit-versus-cash chapter is Ch11). The owner said there are no timing issues and the readers confirmed. Do not raise this again.
- **Checked by REST:** WooPayments `is_test_mode_enabled: false` (test mode is OFF). Enabled methods: card, Affirm, Afterpay, Klarna, Amazon Pay; express checkout (`is_payment_request_enabled`) on.
- **Decisions:** no Christmas sale. Launch at $40 per book and $90 for The Money Set. First real sale late January or February, after regular prices have been live at least a month (FTC 16 CFR 233.1 former-price rule; no fake "was" prices). No launch list exists yet, so no launch email or coupon. Keep the email sign-up form so a list builds.
- **Real test purchase:** the owner declined (the test-mode purchase was enough). Instead, watch the first real order: Completed in Orders, money in Payments → Overview, first payout reaches the bank.

## 00) Book 3 rename (done Dec 9)

Book 3 is now **Business Funding & Returns Made Clear** (was "Funding & Investment Decisions Made Clear"). Reason: "Investment" made buyers think of the stock market, and "Decisions" added length without meaning. Subtitle and topic line unchanged. Done everywhere:
- Book source: cover (3 lines "Business / Funding / & Returns" + "Made Clear"), title page, copyright page, closing page, build.py BOOK_TITLE and PDF name, backmatter.py PDF name. Preface line now "This book explains how a business raises money and decides which spending will pay off." Rebuilt: 287 pages, all checks ALL PASS.
- Design canvas: Book3-Funding.dc.html, End3-Funding.dc.html and the board title in canvas.json (file names kept).
- Store: product 119 name, slug, description line, image, PDF; bundle 123 description, short description, image, download; Home 23 and Bundles 50. Old link /product/funding-investment-decisions-made-clear/ redirects to the new one.
- Test order 145 ($0, Book 3 + bundle): all 4 downloads returned real PDFs with clean names, 5 downloads each, never expire. Order trashed.
- Fixed: Book 3 cover link on the homepage had aria-label "Pricing and Profit Made Clear"; now "Business Funding and Returns Made Clear".
- Deleted unused media 118 (old Book 3 mockup), 120 (old PDF), 122 (old set mockup), 141 (first upload of the new PDF).

## 0) START HERE

**The store is live (Dec 11).** All three money-set books and the $90 bundle "The Money Set" are on sale. No real orders yet.

**What the next chat is likely to do (ask the owner which):**
- (a) Facebook ads (section 0000, "Ads plan"): first ask whether the Facebook Page, Meta Business account and ad account exist, and get a yes for the Meta for WooCommerce plugin.
- (b) Close the open items from Dec 11: protect the downloads folder in SiteGround, install the WooCommerce and WooPayments updates (with a yes), check Apple Pay on an iPhone.
- (c) Plan the next batch of 3 to 5 books (section 2, "Next batch"). Same pipeline and rules as Books 1 to 3.

**First steps every chat:**
1. Load the caveman and humanizer skills with the Skill tool (owner preference, every chat). Book prose stays in full, plain sentences for beginners; no em dashes, no not-X-but-Y, no staged openers or aphoristic closers.
2. If book work is needed: the owner attaches Margin-and-Model-backup.zip. Unzip into an empty folder, move `book`, `book2`, `book3` to /home/claude. Copy fonts: `mkdir -p /root/.fonts/mm && cp /home/claude/book2/fonts/Schola-*.ttf /root/.fonts/mm/ && fc-cache -f`. (Dec 11: unpacked and rebuilt fine; the zip did not change this session.)
3. Check a book builds: `cd /home/claude/book3/build && python3 figs.py && python3 build.py`. Expect 287 pages ("front 11 body 274"). Every `checks/*_check.py` prints ALL PASS. (Book 2: 272 pages, "front 11 body 259".)
4. A new book starts from a copy of `book3` with its content stripped (keep cover.html, endpage.html, front pages, plan.json, build helpers, checks/RULES.md; carry over book1_facts.md, book2_facts.md and Book 3's book_facts.md renamed book3_facts.md; start an empty book_facts.md).
5. Store work: Claude in Chrome on the owner's Chromebook, logged into wp-admin (section 8).
6. Marketing skills: unzip the needed skill from the project file `marketingskills-53.zip` and read its SKILL.md before using it.
7. The owner watches usage limits. Keep chat replies brief. Ask all open questions in one message.

## 1) Book 3 (finished Dec 8, renamed Dec 9)

- **Business Funding & Returns Made Clear.** Subtitle: "How to raise money for a business and decide which spending will pay for itself." Topic line: Loans · Investors · Returns · Payback.
- 287 real pages (site says "230+ pages"). 5 units, 15 chapters, 75 tables (63 in chapters, 12 in appendices), 18 figures, 161 glossary terms, 195 index entries, 5 worksheets. Interior accent #B83A1E (darker vermilion). PDF about 2.93 MB: book3/out/Business-Funding-and-Returns-Made-Clear.pdf (not in the zip; the live copy is on the store).
- Contents: Unit 1 Money Today and Later (Ch1 Why Money Has a Time Value, Ch2 Interest and Compounding, Ch3 Present and Future Value); Unit 2 Borrowing (Ch4 Business Loans and How They Are Repaid, Ch5 The True Cost of Borrowing, Ch6 How Lenders Judge a Business); Unit 3 Owner Money and Investors (Ch7 Owner Money and Self-Funding, Ch8 Selling a Share to Investors, Ch9 Debt or Equity: Choosing the Mix); Unit 4 Judging an Investment (Ch10 Payback and Return on Investment, Ch11 Net Present Value, Ch12 Internal Rate of Return and Comparing Projects); Unit 5 Funding Plans (Ch13 Matching Funding to the Need, Ch14 Forecasting and Writing a Funding Request, Ch15 Reviewing Results After the Money Is Spent). Appendix A sample data (A.1 to A.7), Appendix B worksheets (B.1 to B.5), Appendix C answers, Glossary, Official Sources, Index.
- Owner's outline answer: core, timeless ideas only; unique but clean and minimal; 300 pages ideal but never pad.
- All running facts: book3/checks/book_facts.md (Tidewell, founder Amara "she"; Hearth's third oven and second shop; Ledgerly's round; Northgate WACC 12.13% and Offer A; Cedar leased its router; Cobalt's line paid off, limit $75,000; ch15 café counts plan 3/3, actual 1/4; and more). Book 1 and 2 facts in book1_facts.md and book2_facts.md.
- Official sources used: Reg Z 12 CFR 1026 (incl. 1026.3(a) business-credit exemption); ECOA/Reg B 12 CFR 1002 (incl. 1002.9); SEC registration or exemption; Investor.gov; SBA loan guarantees; IRS AFR and 26 U.S.C. 7872; BLS CPI.
- Build extras added for Book 3: figs.py helper `cash_timeline`; BOX_LABELS "sample"; style.css `.ansl{break-after:avoid}` and `.box.kq{break-before:avoid}`; backmatter.py keeps `<sup>`, index stops at "appendix a: sample data", OVERRIDES and ADD lists for page fixes.

## 2) Business

- **Margin & Model**, digital ebook store at **marginandmodel.com**. Online only, no business address, based in **New York**.
- In-depth PDF ebooks on business and finance. No physical shipping.
- **Model:** follow the volume model of business-explained.com with our own brand, more care and full fact checking. Publish in **batches of 3 to 5 books**.
- **Reader:** everyday people who want to understand business, from students to working professionals.

### The money set (launch batch, all published)
| # | Title | Product | Real pages / site wording | Cover colours |
| --- | --- | --- | --- | --- |
| 1 | Business Finance & Cash Flow Made Clear | 81 | 400 / "350+ pages" | Green #2F5D50 ground, mustard accent |
| 2 | Pricing & Profit Made Clear | 105 | 272 / "220+ pages" | Mustard #E9C46A ground, ink text, green accent |
| 3 | Business Funding & Returns Made Clear | 119 | 287 / "230+ pages" | Vermilion #E4572E ground, ink text, cream accent |
| Bundle | **The Money Set** (all three) | 123 | "800+ pages across 45 chapters" | three-book image |

- Core idea of the set (owner asked): the money side of a business, in order. Read the numbers (Book 1), earn money (Book 2), grow it (Book 3).
- Next batch (later): Team Leadership & Management, Sales Strategy & Closing, Marketing Positioning & Messaging, Competitive Strategy & Advantage Made Clear. Old covers need new colours. Pick topics that build on each other, like the money set.
- Possible future book (noted Dec 9): "Stock Market & Investing Made Clear" (evergreen only: how shares and exchanges work, risk and return, diversification, costs and fees, reading company results; no current returns or tips).
- Later topic ideas: negotiation, decision-making, project management, productivity, business communication, change management, customer service.

### Prices
- Single ebook **$40**. The Money Set: regular $120, sale $90 (WooCommerce shows $120 crossed out; owner chose this).
- Never call any book "best-selling". Prices only shown by WooCommerce, never typed into page text.

### Dropped (do not use)
Old 5-book lineup and its bundles ($75, $95). Old personal-finance Book 1 draft. Title styles "___, Broken Down", one-word titles, "___ Explained". Bundle name "How To: Money" (owner asked; rejected as sounding like personal finance and too casual).

## 3) Competitor: business-explained.com
About 70 "___ Explained" ebooks at $39 (crossed-out $49), $99 all-products deal, fake countdowns. Copy the model only. Never copy their brand, title word, cover look, fake countdowns or fake "was" prices. Never name or attack competitors on the site.

## 4) Key decisions
- **Platform:** WordPress 7.2 + WooCommerce + Twenty Twenty-Four (block theme). Kadence installed but inactive.
- **Hosting:** SiteGround GrowBig, paid 12 months ($47.88), renews $29.99/mo Nov 2027. Max upload 256 MB. Domain at Spaceship, nameservers ns1/ns2.siteground.net.
- **Payments:** WooPayments only (v11.3.0), no PayPal, live mode. Card checkout tested Dec 8 in test mode; live card fields confirmed Dec 11. Afterpay/Klarna message shows under prices.
- **Refunds:** within 7 days, only if not downloaded, must include feedback, reply in 2 to 3 business days.
- **Downloads:** 5 per file per purchase, never expire, printing for personal use allowed, emailed as a link (never the PDF). Download method "force".
- **Forms:** Contact Form 7. Email sign-ups stored with Flamingo. No launch list yet; when one builds, email it by hand from hello@.
- **Sales tax:** WooCommerce taxes off. Accountant confirmation still open.
- **Cloudflare:** add (free), then test email.
- **Launch plan:** ads at about $10 to $20 a day, mostly Facebook, The Money Set as the main offer. Ad budget about $1,020, keep $100 to $200 as buffer. Steps in section 0000.
- **Marketing skills** (github.com/coreyhaines31/marketingskills, MIT): all 53 in the project file `marketingskills-53.zip`. If used: only copywriting, copy-editing, product-marketing, offers, pricing, launch, ads, ad-creative, conversion-tracking, seo-audit, schema, emails. Our rules win.
- **AI disclosure:** no US law requires it on our store. Nothing in the books or site mentions AI. Never claim the books are written by hand or by a human author.

## 5) Email
- SiteGround email. **hello@marginandmodel.com** public (support, contact and refund forms; store emails come from it). **admin@marginandmodel.com** private (WordPress notices, launch list).
- Owner's Gmail is the WordPress login, not a store address.
- IMAP: mail.marginandmodel.com, in 993 SSL, out 465 SSL, full address as username. Archive, don't delete in Gmail.
- Store order emails: a real paid ebook order goes straight to Completed, so the buyer gets one "Completed order" email ("Your Margin & Model ebook is ready to download"). Admin-made test orders set Processing then Completed send two buyer emails; that is only a test artefact.
- The download email lists one row per file. The Money Set shows three rows all labelled "The Money Set", one per book. That is normal.
- Later: Google Workspace once the store makes money.

## 6) Website design (approved)
- "Ledger" look: warm light background, heavy wide headlines, flat coloured covers.
- Colours: background #F3F1EC, ink #16181B, vermilion #E4572E, green #2F5D50, mustard #E9C46A, sand #E8E4DB, body #2B2E33, grey #6B6E73, darker orange #C2410C for links.
- Fonts: Archivo (width 112%) headings; Source Serif 4 body.
- Tagline: "Business and finance, broken down."
- Logo: open book with an orange rising chart arrow on the right page, beside "Margin & Model".
- **Wording rules:** no author names on covers; no "Look inside"; say "Browse our ebooks" and "Our three latest releases"; never "Explained"; no invented reviews, stats or "As featured in"; countdowns only for a real sale with a real end date; testimonials from free early readers keep "These readers received a free copy before launch"; always "we/our", never state team size or claim experts; never mention AI.
- **Page-count rule:** site shows real page count minus 50, rounded down to a round number. Book 1 "350+ pages", Book 2 "220+ pages", Book 3 "230+ pages", bundle "800+ pages" (in its description "Over 800 pages").
- **Small HTML covers** (shelf, Bundles page, homepage `#home-latest`): show "Margin & Model" at the top and the full title with "Made Clear" on its own line in the book's accent colour (Book 1 #E9C46A, Book 2 #2F5D50, Book 3 #F3F1EC). Never "M&M" plus a short title.
- **Batches wording:** Home and About say "We publish our books in batches of three to five, so each one gets the attention it needs."
- **Motion (Dec 11):** FAQ lists slide open and closed (snippet 6); product images fade in on load (snippet 7). No scroll-triggered effects.

## 7) Site status (updated Dec 11)
- **Live** since Dec 11 (WooCommerce → Settings → Site visibility). Watch woocommerce_store_pages_only: must be "no".
- Pages live: Home, Shop, Cart, Checkout, My account, About, Contact, FAQ, Bundles, Request a refund, Privacy, Refund policy, Terms, Disclaimer.
- **Products** (all simple, virtual, downloadable, category Finance 27, 5 downloads, never expire, reviews off, five empty outline stars under the price via CSS):
  - **81 Book 1**, featured. Image media 103. Description source book/site/product1-description.html + product1.css.
  - **105 Book 2**, not featured. Image media 106. Description book/site/product2-description.html.
  - **119 Book 3**, published Dec 8, renamed Dec 9, /product/business-funding-returns-made-clear/ (old slug redirects), not featured. Image media 139 (book/site/mockup/book3-mockup.jpg, spine #E4572E, text #16181B). PDF media 144 in woocommerce_uploads, named "Business Funding & Returns Made Clear (PDF)". Description book/site/product3-description.html (full JSON in p3body.json): facts 230+, 15, 75 tables, 18 charts, 161 terms, 5 worksheets; feature panel "What a loan really costs" with bars Bank 7.5%, With fee 8.36%, Dealer 12.34% (15 `<span>` tags; restore by REST PUT if an editor click strips them).
  - **123 The Money Set**, published Dec 8, /product/the-money-set/. Regular $120, sale $90. Downloads: the same three PDF files as products 81, 105, 119. Image media 140 (book/site/mockup/set-mockup.jpg, three fanned books, built from mock3.html). Description book/site/bundle-description.html: 3 facts cards (3 PDF ebooks; 800+ pages across 45 chapters; 15 fill-in worksheets), the three books with links, reading order, who it's for, format and download, refund line "if none of the ebooks has been downloaded". Menu order 4.
  - Shop order (menu_order): Book 1 = 1, Book 2 = 2, Book 3 = 3, bundle = 4. Shop shows reading order.
- **Homepage (page 23):**
  - Hero: three-book stack (not links). Line under the buttons: "Our three latest releases form The Money Set: finance and cash flow, pricing and profit, and business funding and returns. See the three books or check out the bundle." ("check out the bundle" links to /product/the-money-set/.)
  - `#home-latest` "Our three latest releases", sub-line "Together they make The Money Set: ...". All three columns have cover links, description, spec line and "Get the ebook". Book 3 spec: "PDF ebook · 230+ pages · 15 chapters · 5 worksheets".
  - "Browse our ebooks" shelf: all three link to their products; covers in the full-title style (section 6).
  - `#home-bundles`: text "Buy related titles together in one checkout. The Money Set gets you all three of our money books, on finance, pricing and funding, for less than buying them one by one." Front cover reads "The Money Set". Button "See the bundles" to /bundles/.
  - "What early readers say": six real testimonials added Dec 10 (section 000).
- **Bundles page (50):** one card only: three small covers (full-title style, Margin & Model 11px, title 14px), "The Money Set", description, button "See the bundle" to the product. No price typed.
- **CSS added Dec 8** (end of Additional CSS, global styles post 35):
  - `footer.mm{padding:104px 0 48px!important}` and on phones `72px 0 40px`. Reason: the rule `.mm{...padding:0!important}` was wiping the footer's top padding.
  - Sale badge: `.onsale` restyled as a small vermilion pill with ink text reading "SALE" (text hidden, shown with ::after).
- **Code Snippets (free, v4.2.0):**
  - Snippet 5 "Clean ebook download names": filter `woocommerce_file_download_filename` strips WooCommerce's random 6-character suffix from the name buyers save. Stored files keep the suffix (security). Tested: Business-Finance-and-Cash-Flow-Made-Clear.pdf, Pricing-and-Profit-Made-Clear.pdf, Business-Funding-and-Returns-Made-Clear.pdf.
  - Snippet 6 "Smooth FAQ open and close" and Snippet 7 "Smooth product image load" (Dec 11, section 0000).
  - Undo any: Snippets → All Snippets, switch off.
- **Orders:** all test orders trashed (89, 129, 134, 135, 136, 137, 145). Orders list empty as of Dec 11.
- **Apple Pay:** see section 0000. Cards (and Google Pay) work.
- **Downloads folder:** files directly reachable by exact URL; fix pending (section 0000).
- Cleanup: media 91 (old PDF) unused, can be deleted.
- Google Search Console connected. Plugins (Dec 11): WooCommerce 11.3.1, WooPayments 11.3.0, Contact Form 7 6.2.6, Flamingo 2.6.4, Code Snippets 4.2.0, SG Speed Optimizer (sg-cachepress), SG Security, SG AI Studio, wordpress-starter. Updates waiting for WooCommerce and WooPayments.

## 8) Where things live
- **Site CSS:** Appearance > Editor > Styles > Additional CSS (global styles post 35). By REST: GET `/wp-json/wp/v2/themes?status=active` → `_links['wp:user-global-styles'][0].href` (post 35) with `context=edit`, append to `styles.css`, POST back `{styles}`.
- **Pages:** one Custom HTML block each, "Page No Title" template. IDs: Home 23, About 16, Contact 17, FAQ 45, Bundles 50, Request a refund 46, Terms 47, Disclaimer 48, Refund policy 11, Shop 7, Cart 8, Checkout 9, My account 10.
- **Editing by Claude:** Claude in Chrome, logged into wp-admin. Open a new tab on /wp-admin/ first. REST nonce: `await (await fetch('/wp-admin/admin-ajax.php?action=rest-nonce')).text()`. Pages `/wp-json/wp/v2/pages/<id>?context=edit`, products `/wp-json/wc/v3/products/<id>`, orders `/wp-json/wc/v3/orders/<id>` (DELETE without force = trash), media `/wp-json/wp/v2/media/<id>`, plugins `/wp-json/wp/v2/plugins` (POST `{slug,status:'active'}` installs), snippets `/wp-json/code-snippets/v1/snippets` (POST `{name,desc,code,scope:'front-end',active:true}`; update with POST to `/snippets/<id>`), site options `/wp-json/wc-admin/options`, payments `/wp-json/wc/v3/payments/settings`. Edit page HTML by parsing content.raw with DOMParser, then `doc.body.innerHTML`; re-add the leading `<!-- wp:html -->\n` that DOMParser drops (the closing comment survives). Then purge: fetch the admin bar "Purge SG Cache" link href.
- **Logged-out checks:** `fetch(url, {credentials:'omit', cache:'no-store'})` from a wp-admin tab.
- **Browser-tool limits:** JS output cut after about 1,100 characters; replace `?`, `&`, `=`, `%` before returning text. If Chrome says "Tabs cannot be edited right now", the owner has to click inside Chrome (or restart it); stop after 2 to 3 tries and tell them.
- **Uploads:** images via upload.php (find the hidden file input with the find tool) + file_upload (file must be in /home/claude, max 3.8 MB per call). **Product PDF:** product edit page → Downloadable files → `jQuery('.downloadable_files a.insert').trigger('click')` then trigger `.upload_file_button` → file_upload on the modal's hidden input → "Insert file URL" → Update. For a bundle, reuse existing download file URLs from the book products by REST (no upload needed).
- **Publishing a product:** REST PUT `{status:'publish'}` worked for product 123 after the owner's OK; the Publish button on the edit page also works. Always get the owner's explicit OK first. Set featured only if the owner asks.
- **Warning:** Save Draft / Publish / Update on the product edit page strips `<span>` tags from the long description. After any click there, re-PUT the description by REST.
- **Test orders:** create by REST with line items at `subtotal:'0', total:'0'`, status processing then completed; check `/wc/v3/customers/<id>/downloads` and fetch each download_url (should return application/pdf). Trash afterwards. Trashed orders' links show "Invalid order". Claude must never type card numbers (even test cards on the live site); the owner runs card tests.
- **Design canvases:** covers and closing pages: https://claude.ai/artifact/Rn9pZjgjjC8nVrxjQVCivc. Website design: https://claude.ai/artifact/2WVJeqhpkHXtYs3b8Z93tb. Clickable preview: https://claude.ai/artifact/GcYpQDov1VPF7XZEZVXuFZ.
- **3D product mockups:** book/site/mockup/mock.html + render.sh. Render the cover (`pdftoppm -r 200 -f 1 -l 1 -png <book.pdf> coverN`, or print src/cover.html with headless Chrome then pdftoppm), then `./render.sh coverN.png "<spine>" "<spine text>" "<title>" bookN-mockup.jpg`. Multi-book image: mock3.html (three books fanned, covers cover1.png, cover2-001.png, cover3-001.png); screenshot with headless Chrome at 2000 x 2000.
- Screen recordings: owner can attach .webm; read frames with ffmpeg.
- TikTok links cannot be read (the page reader is blocked and videos cannot be watched). Ask the owner to describe the video or send a screenshot or GitHub link.

## 9) Constraints & voice
- Owner is a complete beginner: simple, step-by-step, no jargon. Ask all open questions together in one message. Owner asks "what do I do next?" often: answer with a short ordered list.
- Tone professional. Brand voice plain, practical, no hype.
- Avoid paid tools; flag any cost. Explain any plugin or setting change before doing it and get a yes.
- Customer quotes: real ones only.
- **Design bans:** purple/blue gradients, gradient text, grain, glassmorphism, glowing borders, emojis in headings, coloured left-border cards, low-contrast dark mode, rows of three icon boxes, badges above headlines, Lucide icons everywhere, untouched shadcn, fade-in on scroll, cursor effects, buttons that fade on hover, em dashes, buzzword copy, serif italics for accent words, Space Grotesk + Instrument Serif, Inter everywhere. Charts: no pastel defaults, no rounded dashboard bars.
- Design skills (taste, impeccable, img2threejs) only when the owner asks. Never DESIGN.md / design-SKILL.md.
- Book graphics: vector SVG so nothing blurs.
- **Do NOT write or update learn.md, book1-progress.md or the project progress doc unless the owner asks.** Only at the end of a chat, on request.
- Owner is on a Chromebook.

## 10) How a book is written (rules from Books 1 to 3)
- Precision over speed. Owner's instruction: "I want you to know it's a book, so I need page numbers at the bottom and stuff, and it needs to be organized good with subheadings and stuff. Please don't rush it when building the book. I want it precise, precision."
- **Content:** evergreen only. No current rates, limits, program amounts, tax figures or market returns; round fictional rates labelled as assumptions. Legal points: lasting principle only, cite the official source, add the not-legal-advice line.
- **Length:** from content only, never pad. Minimum 200 pages; about 275 to 300 if the ideas fill it. No near-empty pages, no stranded headings, no blank pages.
- **Writing rhythm:** outline first, owner approves, then rounds of 2 to 4 chapters. After each round send the full PDF, the updated backup zip and a short report; continue unless told to stop. Book 3 took 5 writing rounds plus a back-matter round.
- **Per-chapter routine:**
  1. Plan the numbers in `checks/chNN_check.py` (must print ALL PASS).
  2. Write `src/chNN.md` in the chapter format (section 11).
  3. Write `src/answers/chNN.md` (MCQ answers spread across a to d, no repeating pattern).
  4. Check real-world facts against official sources; add each to book_facts.md for src/sources.md.
  5. Humanizer pass (`grep -c "—\|–" src/*.md` must be 0).
  6. Add figures to build/figs.py (`chNN()` appended to CHAPTERS; helpers hbars, grouped_bars, line_chart, waterfall_sub, seg_bar, price_scale, pos_map, cash_timeline). Render and look; no overflowing headlines.
  7. Build, extract text to `checks/rN_reader.txt`, run a fresh-reader subagent (a separate Claude helper that reads cold): confusion, arithmetic, MCQs, undefined terms, contradictions with earlier chapters and books, AI-sounding writing, dated legal claims. Fix everything real.
  8. Rebuild; scan for thin pages (under 90 words) and stranded headings; contact sheet (pdftoppm -r 40).
  9. Append running facts to checks/book_facts.md.
- **Back matter round:** Appendix A sample data, Appendix B worksheets, Appendix C (`python3 backmatter.py answers`), Glossary (`glossary`), Official Sources (whole pages), Index (`index`; rerun until page numbers settle; EXTRA, NAMES, ALIASES, OVERRIDES, ADD in backmatter.py). Then two final subagents: back-matter accuracy and whole-book consistency.
- **After a book is finished:** 3D mockup → product as a draft by REST (description, short description, image) → PDF upload on the edit page → owner's OK → publish → re-PUT description → homepage shelf, hero line and `#home-latest` column → purge cache → check pages. Then bundle if the batch has one.
- Keep running characters consistent across books. Sam has no pronoun. Maria works alone. Amara (Tidewell) is "she".

## 11) Book format spec
- One PDF, US Letter 8.5 x 11 in. Markdown + directives → HTML/CSS → headless Chrome → pypdf/pdfplumber for TOC page numbers (two passes). Lossless shrink at the end; keep the PDF under 3.8 MB.
- Chapter file format: `@chapter N | Title`, `@unit N`, `@intro ... @endintro`, objectives, `## N.1 Topic` sections each with `::: box kq`, body, `::: box cyu` (3 questions), `::: box terms`; one `::: box bip long "Title"` and one `::: box tla long "Title"` per chapter; optional `::: box sample`; `## Chapter Review` with Summary, 8 to 9 MCQs (`::mcq ... ::end`), 3 short-answer questions. Tables `::table Table N.x | Title` / `cols:` / `head:` / `row:` / `sub:` / `total:` / `src:` / `::end`. Figures `::figure figN_x`. Formulas `::formula ...`. HTML entities for math signs.
- Unit files: unitN_overview.md, unitN_review.md, answers/unitN.md.
- Page 1 full-bleed cover; last page "Thanks for reading" closing page, both in the book's cover colours.
- Page numbers bottom outer edge, roman in front matter; running headers; chapters and units on new pages; white pages; feature boxes on sand #E8E4DB.
- Fonts: body TeX Gyre Schola 11 pt; headings Liberation Sans Bold; chapter and unit titles Archivo Black; tables and captions Liberation Sans.
- Chart style: white background, ink totals, green increases, vermilion decreases, grey context, "FIGURE N.x" label, bold finding headline, one-line subtitle, values on bars, square bars, source line.
- Interior accent colours: Book 1 #E4572E, Book 2 #2F5D50, Book 3 #B83A1E.

## 12) Books 1 to 3 contents (do not reteach)
**Book 1 (Business Finance & Cash Flow):** money flow, three statements, income statement, cash vs accrual, costs, profit levels, break-even, balance sheet (2 ch), cash flow statement, why profitable businesses run out of cash, managing cash day to day, budgets, key ratios, reading an annual report.

**Book 2 (Pricing & Profit):** costs and margins, markup vs margin, cost-plus, value-based, competitive pricing, customer response to price, services and time, bundles/tiers/subscriptions, channels, true cost of a discount, raising prices, promotions/coupons/payment terms, product mix and customer profitability, pricing plan.

**Book 3 (Business Funding & Returns):** see section 1.

Running examples (fictional; full figures in the facts files): Sam's coffee cart, Maria's design studio, Rosa's Hearth Bakery, Ledgerly, Cobalt & Thread (Priya), Cedar Joinery, Ridgeway Print, Harbor Lighting (Dev), Northgate Supply, Tidewell (Amara, Book 3 startup).

## 13) Next steps
1. **Facebook ads setup** (section 0000, "Ads plan"): owner's Facebook Page, Meta Business account and ad account → Meta for WooCommerce plugin (with a yes) → domain verification → 2 to 3 test ads for The Money Set → Sales campaign at $10 to $20 a day.
2. **Protect the downloads folder** in SiteGround (Protected URLs), then a $0 test order to confirm downloads still work.
3. **Apple Pay:** owner checks on an iPhone in Safari. If missing, check WooCommerce → Status → Logs.
4. **Plugin updates:** WooCommerce and WooPayments (with a yes), then one checkout test.
5. **First real order:** check it is Completed, the money shows in Payments → Overview, and the first payout reaches the bank.
6. **Early readers:** the owner sends the store link to the six testimonial readers and asks them to share it.
7. **First sale:** late January or February, real end date, after regular prices have been live at least a month.
8. Later, optional: accountant on sales tax; Cloudflare (free), then test hello@ and admin@; WooPayments support for checkout branding (icon media 56, colours #16181B / #E4572E); delete media 91; thicker +/− lines on the FAQ if the owner wants.
9. **Next batch of books:** owner picks 3 to 5 related topics; then outline, cover colours, and the Book 3 pipeline.

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: learn.md**

I've written a new learn.md. Today's work is in a new section at the top, "0000) Dec 11 session". The "START HERE" and "Next steps" sections are also updated.

**What's new in it:**
- The store went live, with the checks that passed and the logged-out test.
- The Apple Pay status, which still needs a test on an iPhone.
- The downloads-folder problem and how to fix it in SiteGround.
- The plugin updates that are waiting.
- The two new snippets, 6 and 7, and how to switch them off.
- `marketingskills-53.zip` is in the project files, and which of its skills to use.
- The TikTok skills decision.
- The Facebook ads plan, step by step.
- I took the PDF file names with their random letters out of the notes, so the exact download addresses aren't written down anywhere.

**To continue in a new chat:**
1. Attach **learn.md**.
2. Attach **Margin-and-Model-backup.zip** only if you're writing or changing a book. The books didn't change in this chat, so your current zip is still correct.
3. Have Chrome open and stay logged into wp-admin.
4. Start with what you want to do, for example: "Facebook ads: I have / don't have a Facebook Page and Meta Business account."

The marketing skills are already in the project files, so you don't need to attach them.

[attachment: learn.md]
