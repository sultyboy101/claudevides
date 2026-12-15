# Free calculators for marginandmodel.com

Two single-file pages, built with the free-tools guide from your marketing skills. Each one does one job, answers a question your buyers have, and points to the book that covers it.

| File | What it does | Points to |
|---|---|---|
| `markup-margin-calculator.html` | Markup and margin from cost and price, and the price that keeps a target margin | Pricing & Profit Made Clear, then The Money Set |
| `add-on-loan-calculator.html` | Monthly payment, total paid, interest, APR and effective annual rate of an add-on loan | Business Funding & Returns Made Clear, then The Money Set |

Both open with the brief's worked examples as defaults ($100 cost, $140 price; $100,000 at 5% add-on over 5 years). I tested them in a phone browser: the results match the brief ($40 profit, 40% markup, 28.6% margin, $166.67 for a true 40% margin; $2,083.33 a month, $125,000 total, 9.55% effective annual rate). They make no outside requests and save nothing. The fonts are embedded, so each file works on its own.

## Why these two

Scored with the guide's scorecard (1 to 5). I have no search-volume data, so demand is a guess until you check it in Google Search Console or a keyword tool.

| Factor | Markup and margin | Add-on loan |
|---|---|---|
| Search demand | 4 (unverified) | 2 (unverified) |
| Audience matches buyers | 5 | 4 |
| Different from what exists | 2 (many exist) | 4 (fewer cover add-on loans; unverified) |
| Natural path to the product | 5 | 5 |
| Easy to build | 5 | 5 |
| Low upkeep | 5 | 5 |
| Earns links | 3 | 3 |
| Worth sharing | 3 | 3 |
| **Total** | **32** | **31** |

The guide calls 25 or more a strong candidate. The markup calculator has more search demand; the loan calculator faces less competition.

## Adding them to the site

- **Simplest:** upload each file to WordPress (Media, Add New) and link to it from the matching product page and the free chapter. The page then lives at a URL under `/wp-content/uploads/`.
- **Better for search:** create a page (for example `/markup-margin-calculator/`) and paste the file's contents into a Custom HTML block. WordPress lets administrators add scripts this way, but some security plugins strip them (unverified for your setup: preview the page and type in a number to check it works).
- Add each page to your menu or footer, and link to it from the matching book's product page, so search engines find it.

## Before you publish, check two things

1. **The definitions.** The loan page explains APR and the effective annual rate in two sentences. Those definitions go beyond the brief, so read them and change the wording if your book defines them differently.
2. **The brief's two "true rate" figures use different measures.** For $100,000 at 5% add-on, the effective annual rate is 9.55%, which matches the brief. For $50,000 at 6.9% add-on, the calculator gives an APR of 12.34% and an effective annual rate of 13.06%. The brief's "about 12.3%" matches the APR. The videos and ads repeat the brief's wording, "true rate of about 12.3%", so they're consistent with the brief. If Book 3 means the effective annual rate there, the 6.9% example should say about 13.1%.

## Rebuilding

`python3 tools/calculators.py` writes both files from one template. Edit the copy or styles there.
