# Book writing preferences

## Human



[attachment: learn.md]

## Assistant

_[Claude used Skill]_

_[Claude used Skill]_

Summary read. Book 2 job is clear: write "Pricing & Profit Made Clear" from the approved outline, in rounds of one or two chapters.

I can't start yet because the backup zip (`Margin-and-Model-Book1-backup.zip`) isn't attached. Only `learn.md` came through. The zip has the build system, fonts, Book 1's `checks/book_facts.md` and the mockup source, and Book 2 is built from all of them.

Please attach the zip. Once it's here I'll:
1. Unzip it, install the fonts and rebuild Book 1 to check it still comes out at 400 pages with every check passing.
2. Set up `/home/claude/book2` with Book 2's title, colours, plan, cover and closing page.
3. Write round 1: front matter plus Chapter 1, "How Price Drives Profit". Then I'll send the PDF, the updated backup zip and a short report.

## Human

why do you need book 1 backup?

## Assistant

Book 2 reuses Book 1's machinery, and I can't get to it any other way. Each new chat starts with an empty workspace, so nothing from the last chat is still here.

The zip has:

1. **The build system.** It holds the scripts that turn the chapters into the finished PDF: page numbers, running headers, the contents page, boxes, tables, charts, the index and the file shrink. Book 2 is supposed to look exactly like Book 1, so I copy these and change the title and colours.
2. **The fonts.** These are the book's body and heading fonts. Without them the PDF uses different fonts and won't match Book 1.
3. **Book 1's facts file.** Book 2 reuses Sam, Maria, Rosa's Hearth Bakery and Ledgerly. This file has their exact numbers from Book 1, so the two books never contradict each other.
4. **The website files.** These include the 3D mockup source for Book 2's product image later, plus a backup that covers both books.

Without the zip I could rebuild everything from scratch. That would cost a lot of your usage, the layout could drift from Book 1, and the running examples could clash with Book 1's numbers. Attaching the zip is faster and safer.

## Human

ok

[attachment: Margin-and-Model-Book1-backup.zip]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Fonts in place. Rebuilding Book 1.

_[Claude used Bash]_

_[Claude used Bash]_

Book 1 rebuilds to 400 pages, byte-identical to the published PDF, and all 21 checks pass. Now studying the build system to set up Book 2.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__list_files]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

Canvas read. Setting up `/home/claude/book2`.

## Human

wait before you ustart you don't have to force yourself to get 400 pages I don't know why you did it that long before I want precise precesiion with no wasted space and time and always have /caveman and /humanizer skill on when writing the books and 200 pages is the absolute minimum and I want you to at the end of this chat to make me a learn.md that has this info inside

## Assistant

Got it. New rules for Book 2:

- Length comes from the content. No padding, no filler topics or sections. Minimum 200 pages. Expect about 220 to 260.
- Caveman and humanizer stay on for all book writing. In the book that means every sentence earns its place: no filler, repetition, stock phrases, em dashes or not-X-but-Y. The prose stays in full, plain sentences, because beginners need complete sentences to follow the steps.
- At the end of this chat I'll write a new learn.md with all of this in it.

Continuing setup.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Cover and closing page match the canvas. Now reading Book 1's facts and chapter format.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Build system ready for Book 2. Writing round 1: preface, introduction, Unit 1 overview and Chapter 1. First I'll check the numbers.

_[Claude used Bash]_

Numbers pass. Writing Chapter 1.

**Claude created `ch01.md`**

```markdown
@chapter 1 | How Price Drives Profit
@unit 1
@intro
A business can make more profit in three ways: charge more for each sale, make more sales, or spend less on each sale and on running the business. These are the three **profit levers**. Most owners spend their effort on the second and third. They chase more customers and cut costs. Price gets set once, often by copying a competitor, and is rarely looked at again.

This chapter shows why that is a mistake. Using Sam's coffee cart, it measures how much each lever moves profit, explains why price is usually the strongest of the three, and shows why a price cut has to win back far more sales than most people expect. It then sets out the lowest and highest prices a business can sensibly charge, and the most common reasons businesses charge too little.
@endintro

By the end of this chapter you will be able to:

- write profit as price, volume and cost, and explain what each lever does;
- calculate how much a 1% change in each lever moves profit;
- explain why a thin profit margin makes price changes more powerful;
- calculate how many sales a price rise can lose, or a price cut must gain, to leave profit unchanged;
- identify a price floor and a price ceiling for a product;
- recognize the common causes of underpricing.

## 1.1 The Three Profit Levers

::: box kq
What are the parts of profit, and which of them can a business control?
:::

Every sale brings in a price. Each unit sold also carries some costs of its own, such as ingredients, packaging or the fee on a card payment. These are **variable costs**, because they rise and fall with the number of units sold. Other costs, such as rent, insurance and salaries, stay the same whether the business sells a little or a lot. These are **fixed costs**. Book 1 in this series, *Business Finance & Cash Flow Made Clear*, explains both kinds in chapter 5; this book uses them throughout.

Price minus variable cost per unit is the **contribution margin** per unit. It is what each sale contributes, first toward the fixed costs and then, once they are covered, toward profit. Put together, profit for any period is:

::formula Profit = (Price &minus; Variable cost per unit) &times; Units sold &minus; Fixed costs

The formula has four inputs, which make up the three levers:

- **Price**, what the customer pays for each unit;
- **Volume**, the number of units sold;
- **Cost**, both the variable cost of each unit and the fixed costs of running the business.

A change to any one of them changes profit. The levers are not independent, though. A higher price usually means fewer sales. Cutting variable cost by switching to cheaper ingredients may lose customers. Most of this book is about pulling the price lever while watching the other two.

### Sam's Coffee Cart

Sam sells coffee from a cart. Readers of Book 1 met Sam there; this book uses Sam's budget for the cart's first year. Sam planned to sell 24,000 drinks at $5.00 each. Each drink uses about $1.50 of coffee, milk and cups, and card fees average $0.15 a drink, so variable cost is $1.65 a drink. Fixed costs, including wages, the shared kitchen, permits, insurance, depreciation on the cart and loan interest, total $42,000 for the year.

::table Table 1.1 | Sam's coffee cart: budget for one year
cols: l | n | n
head: | Per drink | Year (24,000 drinks)
row: Sales | $5.00 | $120,000
row: Variable costs | &minus;$1.65 | &minus;$39,600
sub: Contribution margin | $3.35 | $80,400
row: Fixed costs | | &minus;$42,000
total: Profit | | $38,400
src: Source: Sam's coffee cart, a fictional business, from the budget in Book 1, chapter 13. Owner's pay and income tax are not included.
::end

Each drink contributes $3.35. The first 12,538 drinks or so pay the fixed costs, and the rest earn profit.

::: box cyu
1. A gift shop sells a candle for $12. Its variable cost is $7, it sells 8,000 a year, and fixed costs for the candle line are $25,000. What is the line's profit?
2. Name one way a business could pull the volume lever that would also change its variable cost per unit.
3. A café owner says, "Our price is set by the market, so profit is all about costs." What is missing from this view?
:::

::: box terms
<dl><dt>Profit lever</dt> <dd>One of the three things a business can change to change profit: price, volume or cost.</dd>
<dt>Variable cost</dt> <dd>A cost that rises and falls with the number of units sold, such as ingredients or packaging.</dd>
<dt>Fixed cost</dt> <dd>A cost that stays the same over a period whatever the number of units sold, such as rent or insurance.</dd>
<dt>Contribution margin</dt> <dd>Price minus variable cost per unit; the amount each sale contributes toward fixed costs and profit.</dd>
<dt>Volume</dt> <dd>The number of units a business sells in a period.</dd></dl>
:::

## 1.2 Why Price Is the Strongest Lever

::: box kq
If a business could improve one lever by 1%, which would add the most profit?
:::

Suppose Sam could improve any one lever by 1% and leave the others alone. Table 1.2 shows what each change would add to the $38,400 profit.

::table Table 1.2 | Sam's coffee cart: the effect of a 1% improvement in each lever
cols: l | l | n | n
head: Lever | Change | Profit | Change in profit
row: None (budget) | | $38,400 |
row: Price | $5.00 to $5.05 | $39,600 | +$1,200 (+3.1%)
row: Volume | 24,000 to 24,240 drinks | $39,204 | +$804 (+2.1%)
row: Fixed costs | $42,000 to $41,580 | $38,820 | +$420 (+1.1%)
row: Variable cost | $1.65 to $1.6335 a drink | $38,796 | +$396 (+1.0%)
src: Source: Table 1.1. Each row changes one lever and holds the others at budget.
::end

::figure fig1_1

Price wins, and the reason is simple. When Sam charges 5 cents more, every one of those 5 cents reaches profit, because nothing else changes: the same drinks, the same cups, the same staff. When Sam sells 1% more drinks, the extra sales bring in $1,200 of revenue but also use $396 of extra coffee, milk and cups, so only $804 reaches profit. The cost levers are weaker still, because costs are smaller than revenue. A 1% cut in a $42,000 cost saves less than a 1% rise in $120,000 of sales.

The same logic works in reverse. A price cut of 1% takes $1,200 straight off Sam's profit, a fall of 3.1%. Nothing is saved to offset it.

### Thin Margins Make Price More Powerful

How much a 1% price rise adds to profit depends on how much profit there is to begin with. If volume and costs stay the same, the extra revenue equals 1% of sales, and all of it is profit. As a share of profit, that is:

::formula Profit increase from a 1% price rise &asymp; 1% &divide; Operating margin

**Operating margin** is operating profit divided by sales (Book 1, chapter 6). Table 1.3 applies the formula to three businesses from Book 1.

::table Table 1.3 | The same 1% price rise in three businesses
cols: l | n | n
head: Business | Operating margin | Profit increase from a 1% price rise
row: Sam's coffee cart (budget) | 32.0% | 3.1%
row: Ledgerly, a small software firm | 14% | 7.1%
row: Northgate Supply, a wholesale distributor | 4.67% | 21.4%
src: Sources: Table 1.1; Book 1, chapters 3 and 6. Fictional businesses. Assumes volume and costs do not change.
::end

At Northgate Supply, which sells $2.4 million of goods a year and earns $112,000 of operating income, 1% more on every price would add $24,000. That is a fifth more operating profit from a change most customers would barely notice. The same arithmetic makes a 1% price cut at Northgate cost a fifth of its operating profit. The thinner the margin, the more each cent of price matters, in both directions.

These figures assume that volume does not change. In practice it usually does, which is the subject of the next topic.

::: box cyu
1. A business has an operating margin of 8%. Roughly how much would a 1% price rise add to operating profit if volume and costs did not change?
2. For the candle in question 1 of section 1.1, calculate the profit gained from a 1% price rise and from a 1% rise in volume. Which is larger, and why?
3. A manager says, "A 1% discount is nothing; customers expect it." Using Northgate's figures, explain what that discount would cost.
:::

::: box terms
<dl><dt>Operating margin</dt> <dd>Operating profit divided by sales; the share of each sales dollar left after all operating costs.</dd>
<dt>Profit sensitivity</dt> <dd>How much profit changes, in percent, when one lever changes by a given percent.</dd></dl>
:::

## 1.3 Price and Volume Move Together

::: box kq
When a business changes its price, how many sales can it lose, or must it gain, before profit is unchanged?
:::

A higher price usually means some customers buy less or go elsewhere. A lower price usually brings some extra sales. So the real question about a price change is not what it does at today's volume. It is whether the change in volume will be large enough to cancel it out.

### A Price Rise

Suppose Sam raises the price by 10%, from $5.00 to $5.50. Variable cost stays at $1.65, so each drink now contributes $3.85. To earn the same $80,400 of contribution as before, Sam needs:

$80,400 &divide; $3.85 = 20,883.1, or 20,884 drinks.

Sam could sell 3,116 fewer drinks, 13.0% fewer, and still make the same profit. If the price rise lost only 5% of sales, 1,200 drinks, profit would be 22,800 &times; $3.85 &minus; $42,000 = $45,780, which is $7,380 more than budget.

### A Price Cut

Now suppose Sam cuts the price by 10%, to $4.50. Each drink contributes only $2.85. To earn $80,400 of contribution, Sam needs:

$80,400 &divide; $2.85 = 28,210.5, or 28,211 drinks.

That is 4,211 more drinks, 17.5% more, just to stand still.

::table Table 1.4 | Sam's coffee cart: the same profit at three prices
cols: l | n | n | n
head: | Price cut 10% | Budget | Price rise 10%
row: Price | $4.50 | $5.00 | $5.50
row: Contribution margin per drink | $2.85 | $3.35 | $3.85
row: Drinks needed for $38,400 profit | 28,211 | 24,000 | 20,884
total: Change in drinks needed | +17.5% | | &minus;13.0%
src: Source: Table 1.1. Fixed costs of $42,000 in each case.
::end

### Why the Two Are Not Equal

The same 10% move in price needs very different moves in volume. A price cut shrinks the contribution margin, so each extra sale earns less, and many more sales are needed. A price rise grows the contribution margin, so each remaining sale earns more, and fewer sales are needed. This lopsided result holds for any business: a discount must win back more volume, in percent, than a price rise of the same size can afford to lose.

Whether a change pays off depends on how customers respond. Some customers hardly notice a price change; others switch at once. Chapter 7 shows how to estimate that response, and chapters 11 and 12 turn this topic's arithmetic into tools for discounts and price rises.

::: box cyu
1. A product sells for $20 and has a variable cost of $12. If the price rises by $2, what share of unit sales can the business lose and keep the same total contribution? If the price falls by $2, how many more units must it sell?
2. Why does a business with a high contribution margin need fewer extra sales to make up for a discount than one with a low contribution margin?
3. Sam's price rise to $5.50 loses 15% of drinks. Is Sam better or worse off than at budget, and by how much?
:::

::: box terms
<dl><dt>Demand</dt> <dd>The amount customers will buy at a given price.</dd></dl>
:::

## 1.4 The Price Floor and the Price Ceiling

::: box kq
What is the lowest price a business should accept, and what is the highest it can charge?
:::

Every price sits somewhere between two limits.

The **price floor** is set by cost. In the short run, a business that sells below its variable cost loses money on every unit, so variable cost is the absolute floor. Over the long run, prices must also cover a fair share of fixed costs, because those costs have to be paid. The **full cost** of a unit, its variable cost plus its share of fixed costs, is the long-run floor. Chapter 2 shows how to work it out.

The **price ceiling** is set by the customer. It is the most a customer would pay, given what the product does for them and what else they could buy instead. Above the ceiling, the customer walks away. The ceiling differs from one customer to another, which is why chapter 9 shows how tiers and options let a business charge different customers different amounts.

Competitors' prices sit between the two. They do not set the ceiling on their own, because customers may value one product more than another. They do shape what customers think is normal.

### Hearth's Sourdough

Rosa owns Hearth Bakery, another business from Book 1. Her sourdough loaf sells for $8.00. Its variable cost is $1.70: $1.40 of ingredients, a $0.12 bag and an average $0.18 card fee. The sourdough line also has $2,500 a month of its own fixed costs: a baker's shift and depreciation on a mixer. At 900 loaves a month, that is $2.78 a loaf, so the line's cost is about $4.48 a loaf before any share of rent, utilities or Rosa's other overhead.

::figure fig1_2

Rosa's floor is therefore $1.70 for a one-off order that uses spare oven time, and more than $4.48 for everyday pricing, once the bakery's shared costs are added in chapter 2. Her ceiling is less certain. A supermarket sells a plain sourdough for much less, but Rosa's customers come for a fresh loaf baked that morning. Finding out how high the ceiling is takes careful testing, covered in chapter 7.

### Three Ways to Set a Price

The floor and ceiling suggest three starting points, and Unit 2 takes each in turn:

- **Cost-plus pricing** starts at the floor and adds a markup (chapter 4).
- **Value-based pricing** starts at the ceiling and works down (chapter 5).
- **Competitor-based pricing** starts from what rivals charge (chapter 6).

Good pricing uses all three. Cost shows the lowest price that makes sense, value shows how much room there is above it, and competitors show where customers will compare.

::: box cyu
1. A printer is offered a one-off job at a price above its variable cost but below its full cost. Its presses are idle that week. Should it take the job? What would change your answer?
2. Why is a competitor's price not the same thing as the price ceiling?
3. If Rosa sold only 600 loaves a month, what would the sourdough line's fixed cost per loaf be? What does this show about full cost?
:::

::: box terms
<dl><dt>Price floor</dt> <dd>The lowest price a business should accept: variable cost in the short run, full cost in the long run.</dd>
<dt>Full cost</dt> <dd>The variable cost of a unit plus its share of fixed costs.</dd>
<dt>Price ceiling</dt> <dd>The highest price a customer would pay, given the value of the product and the alternatives available.</dd>
<dt>Cost-plus pricing</dt> <dd>Setting a price by adding a markup to cost.</dd>
<dt>Value-based pricing</dt> <dd>Setting a price from what the product is worth to the customer.</dd>
<dt>Competitor-based pricing</dt> <dd>Setting a price by reference to what rivals charge.</dd></dl>
:::

## 1.5 Why Businesses Underprice

::: box kq
Why do so many businesses charge less than they could, and what does it cost them?
:::

Small businesses are much more likely to charge too little than too much. The reasons are familiar.

- **Fear of losing customers.** Owners overestimate how many customers will leave if the price rises. Section 1.3 showed that Sam could lose 13% of sales after a 10% rise and be no worse off.
- **Pricing from incomplete costs.** Owners add a markup to the ingredients and forget rent, insurance, equipment and their own time. The price looks profitable and is not.
- **Copying competitors.** A rival's price reflects the rival's costs and customers, which may be nothing like yours.
- **Never reviewing prices.** Costs creep up every year. A price that was right three years ago may now leave little or nothing.
- **Chasing revenue.** Sales are easy to see and celebrate. Profit is what pays the bills.

### Low Prices Use Up Capacity

The last reason deserves a closer look. Every business has limits on its **capacity**: hours in the week, ovens, staff, seats. Work taken at a low price uses capacity that higher-paying work could have used.

Maria runs a design studio, also from Book 1. She charges $100 an hour, has fixed costs of $3,400 a month and spends about $10 on software and supplies for each billable hour. She bills about 80 hours a month. A large client offers her 40 hours a month at $70 an hour.

If those 40 hours would otherwise sit idle, the work adds 40 &times; ($70 &minus; $10) = $2,400 a month, and Maria's profit rises from $3,800 to $6,200. If instead the work would push out 40 hours of her usual $100 work, she gives up $30 for every hour she switches: 40 &times; ($70 &minus; $100) = &minus;$1,200 a month. The value Maria gives up by choosing one use of her time over another is an **opportunity cost**. A low-price job can look like extra revenue while it quietly replaces better-paid work.

The answer depends on facts Maria knows best: how much spare time she really has, whether the large client would later pay more, and whether her other clients would hear about the lower rate. The arithmetic makes the choice clear; it does not make it for her.

::: box cyu
1. Pick a business you know. Which of the five reasons for underpricing is most likely to affect it, and what evidence would you look for?
2. Maria takes the 40 hours at $70. Six months later, demand for her regular work has grown, and she could fill those hours at $100. What does the client's work now cost her each month?
3. Why might an owner see more revenue after a price cut and still be worse off?
:::

::: box terms
<dl><dt>Capacity</dt> <dd>The most a business can produce or deliver in a period with its current staff, space and equipment.</dd>
<dt>Opportunity cost</dt> <dd>The value given up by choosing one use of time, money or capacity instead of the next best use.</dd>
<dt>Underpricing</dt> <dd>Charging less than customers would readily pay, or less than the full cost of the product.</dd></dl>
:::

::: box bip long "Should Hearth Match a Rival's Price?"
A new bakery has opened four blocks from Hearth and sells a sourdough loaf for $7.00. Rosa sells 900 sourdough loaves a month at $8.00. Some of her staff think she should match the new price before customers drift away.

Rosa sets out the numbers. At $8.00, each loaf contributes $6.30, so the line earns 900 &times; $6.30 &minus; $2,500 = $3,170 a month. At $7.00, each loaf would contribute $5.30.

::table Table 1.5 | Hearth sourdough: match the rival or hold the price?
cols: l | n | n | n
head: | Monthly loaves | Contribution per loaf | Line profit
row: Today, $8.00 | 900 | $6.30 | $3,170
row: Match at $7.00, keep every customer | 900 | $5.30 | $2,270
row: Hold at $8.00, lose 5% of loaves | 855 | $6.30 | $2,887
row: Hold at $8.00, lose 10% of loaves | 810 | $6.30 | $2,603
src: Source: Hearth Bakery, a fictional business. Line profit is after the line's own fixed costs of $2,500 a month and before shared overhead. Figures rounded to the nearest dollar.
::end

Matching the rival costs $900 a month even if Rosa keeps every customer. To make up for it at $7.00, she would need 1,070 loaves a month, 170 more, 18.9% more than today. A small new bakery is unlikely to push that many extra customers her way.

Holding the price is safer. Even if she lost 10% of her loaves to the rival, the line would earn $2,603, more than matching and keeping everyone. Holding at $8.00 stays ahead of matching unless sales fall below 758 loaves a month, a loss of 142 loaves, or 15.8%.

Rosa holds the price. She asks her counter staff to note when customers mention the new bakery, and she tracks sourdough sales each week against the same weeks last year. She will look again in three months.

**Questions**

1. Show how Rosa calculated the 1,070 loaves needed at $7.00 and the 758-loaf point at which matching would become the better choice.
2. Suppose Rosa cut her price only to $7.50. How many loaves would she need to sell to keep the line's profit at $3,170?
3. Which facts in this case come from Rosa's records, and which are guesses? Which guess matters most to her decision?
4. Name one thing other than price that Rosa could do to keep sourdough customers, and say how you would know whether it worked.
:::

::: box tla long "Test Your Profit Levers"
Use a business you know: your employer, a business you own or one you can get figures for. If you cannot get real figures, make careful estimates and write down where each came from.

1. Choose one main product or service. Find its price, its variable cost per unit and the number of units sold in a year.
2. Estimate the fixed costs that the product must cover, and calculate its yearly profit in the form of Table 1.1.
3. Calculate the profit added by a 1% improvement in each lever, as in Table 1.2. Which lever is strongest?
4. Calculate how many units the business could lose after a 5% price rise, and how many it would need to gain after a 5% price cut, to keep the same profit.
5. When was the price last changed? List the costs that have risen since then.
6. Write three sentences for the owner on what you found and what you would test first.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Profit equals price minus variable cost per unit, times units sold, minus fixed costs. Price, volume and cost are the three profit levers. (1.1)
- A 1% price rise adds more profit than a 1% improvement in volume or cost, because none of the extra revenue is used up by costs. The thinner the operating margin, the larger the effect, in both directions. (1.2)
- A price rise can lose some volume and still raise profit; a price cut must gain more volume, in percent, than a price rise of the same size can afford to lose. (1.3)
- Variable cost is the short-run price floor and full cost is the long-run floor. The customer sets the ceiling. Competitors' prices shape what customers expect. (1.4)
- Businesses underprice from fear, incomplete costing, copying rivals, never reviewing prices and chasing revenue. Low-price work also uses capacity that better-paid work could use. (1.5)

</div>

### Multiple-Choice Questions

::mcq
1. A product sells for $20 and has a variable cost of $12. The business sells 5,000 units a year and has fixed costs of $30,000. What is its yearly profit?
   a) $70,000
   b) $10,000
   c) $40,000
   d) $100,000
2. For the business in question 1, by how much does profit rise if the price goes up 1% and nothing else changes?
   a) 1%
   b) 2.5%
   c) 10%
   d) 20%
3. A distributor has an operating margin of 5%. Volume and costs stay the same. Roughly how much does a 1% price rise increase its operating profit?
   a) 20%
   b) 5%
   c) 1%
   d) 95%
4. A product sells for $10 and has a variable cost of $4. The business sells 10,000 units and has fixed costs of $40,000. Which single change adds the most profit?
   a) Cutting fixed costs by 1%
   b) Cutting variable cost per unit by 1%
   c) Selling 1% more units
   d) Raising the price by 1%
5. A product sells for $50 and has a variable cost of $30. If the price rises to $55, what share of unit sales can the business lose and keep the same total contribution?
   a) 10%
   b) 20%
   c) 25%
   d) 16.7%
6. For the product in question 5, if the price is cut to $45, how many more units, in percent, must the business sell to keep the same total contribution?
   a) 10%
   b) 11.1%
   c) 33.3%
   d) 50%
7. A business has idle capacity and is offered a one-off order. What is the lowest price it should accept for that order?
   a) Its variable cost per unit
   b) Its full cost per unit
   c) Its competitors' price
   d) The price its regular customers pay
8. A designer with a variable cost of $10 per billable hour is offered 40 hours a month at $70 an hour. The hours would otherwise be idle. What does the work add to monthly profit?
   a) &minus;$1,200
   b) $2,800
   c) $400
   d) $2,400
9. Which best describes the price ceiling?
   a) The highest price a customer would pay, given the product's value and the alternatives
   b) The highest price any competitor charges
   c) The full cost of the product plus a fair profit
   d) The price at which the business earns the most revenue
::end

### Short-Answer Questions

1. Rosa is thinking of raising the sourdough price from $8.00 to $8.50. Using the figures in the Business in Practice case, calculate how many loaves a month she could lose and keep the line's profit at $3,170. If she loses 40 loaves a month, what is the line's new profit?
2. A friend opening a coffee cart plans to charge 2% less than Sam and expects to win 2% more customers as a result. Using Sam's budget in Table 1.1, show what happens to profit, and explain the result in two or three plain sentences.
3. Two businesses each raise their prices by 3%, and neither loses any sales. One has an operating margin of 10%, the other 30%. Calculate the increase in operating profit for each, in percent, and explain why they differ.

```

_[Claude used Bash]_

Now the two figures.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Checking the introduction's three legal statements against official FTC sources.

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

All three legal points match the FTC and eCFR sources. Writing the facts file, then building.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Layout tight now. Running the fresh-reader test.

_[Claude used Bash]_

_[Claude used Agent]_

The reader found no arithmetic errors. It flagged wording, undefined terms, a repeating answer pattern and a few unsupported claims. Fixing all of them.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude shared: Pricing-and-Profit-Made-Clear-round1.pdf, Margin-and-Model-backup.zip**

Round 1 of Book 2 is done. `Pricing-and-Profit-Made-Clear-round1.pdf` is 25 pages: the cover, front matter, the Unit 1 opener, Chapter 1 "How Price Drives Profit" (17 pages) and the closing page.

- **Checks:** every number in Chapter 1 is confirmed by its check script. The three legal points in the introduction (price claims, price fixing, price discrimination) match FTC and federal regulation sources. The chapter has no em dashes, and nothing in it is dated.
- **Reader test:** a fresh reader found no maths errors. I fixed everything else it flagged: unclear wording, terms used before they were explained, two vague questions, a few claims stated without support, and an answer key that ran in a repeating pattern.
- **Layout:** I looked at every page and closed the gaps where a table had jumped to the next page.
- **Length:** at about 17 pages a chapter, the whole book should come to roughly 240 to 260 pages, with nothing added just for length.
- **Setup:** Book 1 still rebuilds to exactly its published PDF, and all 21 of its checks pass. Book 2 uses the cover and closing page from your design canvas.
- **Backup:** `Margin-and-Model-backup.zip` holds both books.

**One gap:** the backup you sent didn't include `site/mockup/mock.html`, the source for the 3D book mockup image. If you have an older zip that does, please attach it before we make Book 2's product image.

The next round is Chapters 2 and 3: true cost, then markup and margin.

## Human

did you use the font i have assigned?

## Assistant

_[Claude used Bash]_

Yes. I checked the fonts embedded in the PDF, and they match the spec for Book 1:

- **Body text:** TeX Gyre Schola (regular, bold, italic), 11 pt.
- **Chapter and unit titles, cover title:** Archivo Black.
- **Section headings, subheadings, tables, captions, running headers, page numbers:** Liberation Sans (regular, bold, italic, bold italic).

No other fonts are in the file, and none of the banned ones (Inter, Geist, Space Grotesk). The PDF uses exactly the same fonts as the published Book 1.

## Human

ok  next

## Assistant

Round 2: Chapters 2 and 3. Checking the numbers first.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

Verified facts on payroll taxes and import duties. Writing Chapter 2.

**Claude created `ch02.md`**

```markdown
@chapter 2 | Knowing Your True Cost
@unit 1
@intro
A price can only be judged against a cost, and the cost most owners use is too low. They count the ingredients and the packaging, or the supplier's invoice, or an employee's hourly wage, and stop there. The costs they leave out are real. They are paid every month, and if prices do not cover them, profit does not exist.

This chapter builds the full cost of a product step by step. It starts with the costs that are easy to see, then adds the costs of getting goods to the shelf, the real cost of an hour of an employee's time, a fair share of the costs that keep the whole business running, and finally the owner's own time. By the end, you will be able to say what one unit really costs and how far the price sits above it.
@endintro

By the end of this chapter you will be able to:

- build the full cost of one unit from its direct costs and a share of overhead;
- calculate the landed cost of goods bought from a supplier;
- work out the true cost of an employee's productive hour;
- spread overhead across products using a sensible base, and explain why the choice of base matters;
- include the owner's time in the cost of a product.

## 2.1 What a Unit Really Costs

::: box kq
Which costs belong in the cost of one unit, and how are they added up?
:::

Book 1, chapter 5, sorts costs two ways. By behavior, costs are variable or fixed. By how closely they can be traced to a product, they are **direct costs**, which can be traced to one product, such as its ingredients or the hours of the person who makes it, or **overhead**, the shared costs of running the whole business, such as rent, insurance and accounting. Both sortings matter for pricing.

The **full cost** of one unit adds up four layers:

1. **Variable cost per unit**: materials, packaging and any other cost that rises with each unit.
2. **Direct fixed costs per unit**: fixed costs that belong to this product alone, such as a machine used only for it or a worker who makes only it, divided by the units made.
3. **Share of overhead per unit**: a fair share of the costs the product shares with others, divided by its units.
4. **Owner's time per unit**, if the owner works in the business and is not paid a wage.

The first layer is easy to measure. Each later layer needs more judgment, and each is more often left out.

### Hearth's Sourdough, Layers 1 and 2

Chapter 1 started building the cost of Hearth Bakery's sourdough loaf. Each loaf uses $1.40 of ingredients, a $0.12 bag and an average card fee of $0.18, for a variable cost of $1.70. The sourdough line also has $2,500 a month of direct fixed costs: a baker's shift of $2,400 and $100 of depreciation on a mixer used only for sourdough. At 900 loaves a month, that is $2.78 a loaf.

So far the loaf costs $4.48. Section 2.4 adds its share of the bakery's overhead, and section 2.5 adds the owner's time.

### Cost Per Unit Depends on Volume

Fixed costs per unit fall as volume rises. At 900 loaves, the line's fixed costs are $2.78 a loaf; at 600 loaves they would be $4.17; at 1,200 they would be $2.08. A unit cost is only true at the volume it was worked out for. When you quote a full cost, also say what volume it assumes, and use a volume you expect to sell, not the most you could sell.

::: box cyu
1. A soap maker spends $1.10 on oils and scents and $0.35 on a box for each bar. She rents a small workshop for $600 a month, used only for soap, and makes 800 bars a month. What are her variable cost and her direct fixed cost per bar?
2. If the soap maker's sales fall to 500 bars a month, what happens to her cost per bar? What does this mean for a price set when she sold 800?
3. Give one example of a direct cost and one example of overhead in a business you know.
:::

::: box terms
<dl><dt>Direct cost</dt> <dd>A cost that can be traced to one product or service, such as its materials or the hours of the person who makes it.</dd>
<dt>Overhead</dt> <dd>The shared costs of running the whole business, such as rent, utilities and administration, that are not tied to one product.</dd>
<dt>Full cost</dt> <dd>The variable cost of a unit plus its direct fixed costs and its share of overhead, and the owner's time where the owner is not paid a wage.</dd>
<dt>Direct fixed cost</dt> <dd>A fixed cost that belongs to one product alone, such as equipment or staff used only for it.</dd></dl>
:::

## 2.2 Landed Cost

::: box kq
What does a product bought from a supplier really cost by the time it is ready to sell?
:::

A business that buys goods to resell, a shop or a distributor, often treats the supplier's invoice price as the product's cost. The invoice is only the start. Before the goods are on the shelf, the business may also pay for:

- **freight**: shipping from the supplier to the business;
- **duties and customs fees** on imported goods, which U.S. Customs and Border Protection collects and which differ by product and country of origin;
- **broker or agent fees** for handling paperwork;
- **insurance** while the goods are moving;
- **handling**: unpacking, checking, labeling and putting away;
- **losses**: items that arrive damaged or cannot be sold.

The total of the invoice price and all of these is the **landed cost**. It is the right starting cost for pricing goods bought for resale.

### Cobalt & Thread's Scarves

Priya owns Cobalt & Thread, a clothing store from Book 1. She orders 200 wool scarves from an overseas maker at $14 each.

::table Table 2.1 | Cobalt & Thread: landed cost of 200 scarves
cols: l | n | n
head: | Total | Per scarf
row: Supplier invoice (200 &times; $14) | $2,800 | $14.00
row: Freight | $360 | $1.80
row: Import duty and customs broker | $310 | $1.55
row: Insurance in transit | $90 | $0.45
row: Unpacking, tagging and putting away | $40 | $0.20
total: Landed cost | $3,600 | $18.00
src: Source: Cobalt & Thread, a fictional business. Amounts are made up for teaching; real duties and fees depend on the product, its origin and the rules in force at the time.
::end

The scarves cost $18.00 each, not $14.00. The extra costs add 28.6% to the invoice. Four scarves arrive with flaws and cannot be sold, so the $3,600 is spread over 196 scarves: $18.37 each.

If Priya priced the scarves by adding her usual markup to the $14 invoice price, she would give away most of the extra $4.37 a scarf, on every scarf, without seeing it. Section 3.4 shows how large that mistake can grow.

### Keeping Landed Cost Current

Freight, duties and supplier prices all change, sometimes quickly. A landed cost worked out last year can be wrong this year. Recalculate it whenever a new shipment arrives with different costs, and keep a record of each shipment's landed cost per unit.

::: box cyu
1. A hardware store buys 50 ladders at $62 each. Freight is $275, and unloading and checking take two hours of staff time at $30 an hour. What is the landed cost per ladder?
2. Why should a business spread the cost of damaged items over the good items instead of ignoring them?
3. A supplier offers free shipping if Priya orders 400 scarves instead of 200. What would she need to know before deciding?
:::

::: box terms
<dl><dt>Landed cost</dt> <dd>The full cost of goods bought for resale once they are ready to sell: the invoice price plus freight, duties, fees, insurance, handling and losses.</dd>
<dt>Freight</dt> <dd>The cost of shipping goods from the supplier to the business.</dd>
<dt>Import duty</dt> <dd>A tax charged by a government on goods brought into the country.</dd></dl>
:::

## 2.3 The True Cost of an Hour of Staff Time

::: box kq
What does an hour of an employee's work really cost, once everything that comes with the wage is counted?
:::

An employee's hourly wage is the smallest part of what the employee costs. On top of the wage, an employer usually pays:

- **payroll taxes**: in the United States, the IRS requires employers to pay their own share of Social Security and Medicare taxes and a federal unemployment tax, and most states add their own;
- **insurance** required for employees, such as workers' compensation;
- **benefits** the business chooses to offer, such as health insurance or retirement contributions;
- **equipment and supplies** the employee uses: tools, a vehicle, a computer.

These costs vary by state, by industry and from year to year, so this book uses made-up amounts. Ask an accountant or a payroll provider for the real figures for your business.

### Paid Hours and Productive Hours

The second step is to divide by the right number of hours. A full-time employee is paid for about 2,080 hours a year (40 hours &times; 52 weeks). Some of those hours are paid time off: holidays and vacation. Of the hours actually worked, some are spent on travel, cleanup, training and meetings rather than on the work customers pay for. The hours spent on paid work are **productive hours**. The cost that matters for pricing is the **cost per productive hour**.

### Cedar Joinery's Carpenter

Cedar Joinery, a cabinet maker from Book 1, hires a carpenter at $28 an hour.

::table Table 2.2 | Cedar Joinery: the true cost of a carpenter's hour
cols: l | n
head: | Per year
row: Wages ($28 &times; 2,080 paid hours) | $58,240
row: Payroll taxes and workers' compensation insurance | $7,000
row: Health insurance and other benefits | $7,200
row: Tools and share of the van | $2,400
total: Total cost | $74,840
sub: Paid hours | 2,080
row: Less paid holidays and vacation | &minus;160
sub: Hours worked | 1,920
total: Productive hours (85% of hours worked) | 1,632
total: Cost per productive hour | $45.86
src: Source: Cedar Joinery, a fictional business. Tax, insurance and benefit amounts are made up for teaching.
::end

The carpenter earns $28 an hour, but each hour spent building a customer's cabinets costs Cedar Joinery $45.86, 1.64 times the wage. Even dividing by all 2,080 paid hours would give $35.98, which still leaves out the hours that customers do not pay for.

If Cedar Joinery quoted jobs using $28 an hour for labor, every quote would be about $18 an hour too low before any overhead or profit.

::: box cyu
1. An employee earns $22 an hour for 2,080 paid hours. Payroll taxes, insurance and benefits add $9,500 a year. She takes 120 hours of paid time off and spends 80% of her working hours on work customers pay for. What is her cost per productive hour?
2. Why is cost per productive hour more useful for pricing than cost per paid hour?
3. Cedar Joinery's carpenter spends more time driving between jobs, and productive hours fall to 75% of hours worked. What is the new cost per productive hour?
:::

::: box terms
<dl><dt>Payroll taxes</dt> <dd>Taxes an employer pays on the wages of its employees, in addition to the wages themselves.</dd>
<dt>Productive hours</dt> <dd>The hours an employee spends on work that customers pay for.</dd>
<dt>Cost per productive hour</dt> <dd>The total yearly cost of an employee divided by the employee's productive hours.</dd></dl>
:::

## 2.4 Spreading Overhead Across Products

::: box kq
How should a business share its overhead among its products, and does the method matter?
:::

Overhead cannot be traced to one product, but every product has to help pay it. Giving each product a share is called **allocating** overhead. The business picks an **allocation base**, a measure that each product uses some of, and shares out the overhead in proportion to it. Common bases are:

- **sales dollars**: a product with 10% of sales carries 10% of overhead;
- **units**: each unit carries the same amount;
- **labor hours**: a product that takes more staff time carries more;
- **machine hours**: a product that uses more oven, press or machine time carries more.

The best base is the one that most closely drives the cost being shared. Oven and kitchen costs rise with oven hours, not with sales dollars. Counter staff, rent on the shop front and marketing rise roughly with how much is sold. Using one base for everything is simple, but it can shift cost from one product to another.

### Hearth's Overhead

In March, Hearth Bakery had net sales of $61,000 and ran its ovens for 650 hours. Its costs that are not direct to one product fall into three groups:

::table Table 2.3 | Hearth Bakery: March overhead and how it is shared
cols: l | n | l
head: Pool | Monthly cost | Shared by
row: Kitchen: utilities $2,100, oven and equipment depreciation $1,150, repairs $450 | $3,700 | Oven hours
row: Shop and office: counter staff $9,600, rent $6,500, marketing $900, insurance $650, accounting and software $600 | $18,250 | Sales dollars
row: Delivery driver | $3,200 | Wholesale only
total: Total overhead | $25,150 |
src: Source: Hearth Bakery, a fictional business; costs from Book 1, chapter 5. Sourdough is sold only in the shop, so it carries no delivery cost.
::end

Sourdough uses 104 of the 650 oven hours, 16%, and its $7,200 of sales (900 loaves at $8.00) are 11.8% of all sales.

- Kitchen share: 16% of $3,700 = $592, or $0.66 a loaf.
- Shop and office share: 11.8% of $18,250 = $2,154, or $2.39 a loaf.

::table Table 2.4 | Hearth's sourdough loaf: full cost before the owner's time
cols: l | n
head: | Per loaf
row: Variable cost | $1.70
row: Direct fixed costs (baker's shift and mixer) | $2.78
row: Share of kitchen overhead | $0.66
row: Share of shop and office overhead | $2.39
total: Full cost | $7.53
row: Price | $8.00
total: Profit per loaf | $0.47
src: Source: Tables 2.3 and section 2.1. Hearth Bakery, a fictional business. Figures rounded to the nearest cent.
::end

::figure fig2_1

The loaf that looked so profitable in chapter 1, with $6.30 of contribution, earns only 47 cents once it carries its share of the bakery's costs: a profit margin of 5.9%. The sourdough line earns about $424 a month after overhead, not $3,170.

### The Method Changes the Answer

If Rosa had shared all $25,150 of overhead by sales dollars, sourdough would carry $2,969, or $3.30 a loaf. Its full cost would be $7.78, and the line would earn only about $201 a month, because sourdough would be charged for delivery it never uses. Neither answer is exactly right; allocation always involves judgment. But a base that follows what drives each cost gives an answer closer to the truth, and the gap between methods shows how much the answer depends on them.

Two rules keep allocation honest. First, allocation is for pricing and for judging products over time. It does not tell you what happens if you drop a product next month, because most overhead would stay. Book 1, chapter 5, shows that test, and chapter 14 returns to it. Second, use the same method every time, so that changes in a product's full cost come from real changes, not from changes in the method.

::: box cyu
1. A print shop has $12,000 a month of overhead. Posters use 300 of its 1,000 press hours and bring in 20% of its sales. How much overhead would posters carry under each base, and which base would you choose?
2. Why does sharing delivery costs by sales dollars make Hearth's sourdough look worse than it is?
3. Rosa's accountant says, "Sourdough only earns $424 a month after overhead, so drop it." What is wrong with this reasoning?
:::

::: box terms
<dl><dt>Allocation</dt> <dd>Giving each product a share of overhead in proportion to an allocation base.</dd>
<dt>Allocation base</dt> <dd>The measure used to share overhead among products, such as sales dollars, units, labor hours or machine hours.</dd>
<dt>Cost pool</dt> <dd>A group of overhead costs that are shared out using the same allocation base.</dd></dl>
:::

## 2.5 Counting the Owner's Time

::: box kq
How should an owner who works in the business, but takes no wage, include that work in the cost of a product?
:::

Many owners of small businesses take no salary. They draw money from profit when cash allows. Their time then never appears as a cost, so every product looks more profitable than it is. A business whose prices only work because the owner works for free has a problem that will surface when the owner wants to hire help, take time off or sell the business.

The fix is to give the owner's time a cost: what it would cost to pay someone else to do the owner's work. This is an opportunity cost, the idea from chapter 1. It does not change the accounts, but it belongs in the full cost used for pricing.

### Sam's Coffee Cart

Sam's budget showed a profit of $38,400 on 24,000 drinks, before any pay for Sam. Suppose it would cost $30,000 a year to pay a manager to run the cart in Sam's place.

::table Table 2.5 | Sam's coffee cart: full cost per drink with and without Sam's time
cols: l | n | n
head: | Without Sam's time | With Sam's time
row: Variable cost | $1.65 | $1.65
row: Fixed costs ($42,000 &divide; 24,000 drinks) | $1.75 | $1.75
row: Sam's time ($30,000 &divide; 24,000 drinks) | | $1.25
total: Full cost per drink | $3.40 | $4.65
row: Price | $5.00 | $5.00
total: Profit per drink | $1.60 | $0.35
src: Source: Table 1.1. Sam's coffee cart, a fictional business. The $30,000 is a made-up cost for a replacement manager.
::end

With Sam's time counted, each drink earns 35 cents, $8,400 a year. That is the true return for owning the cart and taking the risk, as opposed to working in it. It is still positive, which means the $5.00 price covers a fair wage for Sam's work and something more. If it had been negative, Sam would have been better off working for someone else.

Owners who sell services, such as Maria, can do the same thing with an hourly figure. Chapter 8 shows how an owner's target pay becomes part of an hourly rate.

::: box cyu
1. A bakery owner works 50 hours a week in the business and takes no salary. A manager would cost $48,000 a year. The bakery sells 60,000 items a year. How much should each item carry for the owner's time?
2. Sam's cart sells only 20,000 drinks. Using the same costs, what is the full cost per drink with Sam's time, and does the $5.00 price still cover it?
3. Why is it useful to know a product's full cost including the owner's time even if the owner never plans to hire a manager?
:::

::: box terms
<dl><dt>Owner's time cost</dt> <dd>The cost of paying someone else to do the work the owner does, used in pricing when the owner takes no wage.</dd></dl>
:::

::: box bip long "What Does a New Designer Really Cost?"
Maria's design studio is busy, and she plans to hire a junior designer. The designer will be paid $25 an hour for 2,080 paid hours a year, $52,000 in all. Maria's accountant estimates $5,200 a year for payroll taxes and insurance, and Maria will offer health insurance worth $6,000 a year. The designer will have 120 hours of paid holidays and vacation. Maria also spends about $10 on software and supplies for each hour billed to a client.

Maria expects the designer to bill 75% of the hours worked. Some time will go to training, internal work and finding new clients.

::table Table 2.6 | Maria's studio: the cost of a junior designer's billable hour
cols: l | n
head: | Per year
row: Wages | $52,000
row: Payroll taxes and insurance | $5,200
row: Health insurance | $6,000
total: Total employment cost | $63,200
sub: Hours worked (2,080 &minus; 120) | 1,960
total: Billable hours (75%) | 1,470
row: Employment cost per billable hour | $42.99
row: Software and supplies per billable hour | $10.00
total: Cost per billable hour | $52.99
src: Source: Maria's design studio, a fictional business. Tax and insurance amounts are made up for teaching.
::end

Maria plans to bill the designer's time at $75 an hour, three-quarters of her own $100 rate. At 1,470 billable hours, that brings in $110,250 a year against $63,200 of employment costs and $14,700 of software and supplies, adding $32,350 a year to the studio's profit.

The risk is in the 75%. If the designer billed only 60% of hours worked, 1,176 hours, the employment cost per billable hour would rise to $53.74, and the designer would add only $13,240 a year. Each billable hour contributes $65 after software and supplies, so the designer covers the $63,200 of employment cost at 973 billable hours, 49.6% of hours worked. Below that, the hire loses money.

Maria decides to hire, but she sets two conditions. She will line up enough client work to keep the designer at least 65% billable before the start date, and she will review billable hours every month for the first six months.

**Questions**

1. Show how Maria worked out the $42.99 and the 973-hour break-even point.
2. What would the designer add to profit at 70% billable hours?
3. Maria's own time is not in Table 2.6. Should some of it be, if she spends four hours a week training and checking the designer's work? How would you include it?
4. A friend suggests billing the designer at $55 an hour to win more work. Using the table, explain what that price would mean.
:::

::: box tla long "Build a Full Unit Cost"
Choose one product or service from a business you know.

1. List every variable cost of one unit. If the product is bought for resale, build its landed cost from the last order, including freight, fees and any losses.
2. List the fixed costs that belong only to this product, and divide them by the units you expect to sell in a normal month.
3. If staff time goes into the product, work out the cost per productive hour of the people involved and multiply by the hours per unit.
4. Group the business's overhead into one or more pools. For each pool, choose an allocation base and work out this product's share per unit.
5. If the owner works in the business without a wage, estimate what a replacement would cost and add a share per unit.
6. Total the layers. How far is the price above full cost? Which layer surprised you most?
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Full cost per unit adds variable cost, direct fixed costs, a share of overhead and, where the owner takes no wage, the owner's time. Fixed costs per unit depend on volume, so a unit cost is true only at the volume it assumes. (2.1)
- For goods bought for resale, the starting cost is landed cost: the invoice plus freight, duties, fees, insurance, handling and losses. (2.2)
- An employee costs much more than the wage. Add payroll taxes, insurance, benefits and equipment, then divide by productive hours, not paid hours. (2.3)
- Overhead is shared among products with an allocation base. A base that follows what drives each cost pool gives a truer answer, and the choice of base can change a product's full cost a great deal. (2.4)
- An owner's unpaid time is a real cost for pricing. Count it at what a replacement would cost. (2.5)

</div>

### Multiple-Choice Questions

::mcq
1. A product has a variable cost of $3.00 and direct fixed costs of $1,800 a month. The business sells 600 a month. What is the cost per unit before overhead?
   a) $3.00
   b) $6.00
   c) $4.80
   d) $3.33
2. A shop buys 100 lamps at $40 each. Freight is $300, insurance $50 and handling $150. Five lamps arrive broken and cannot be sold. What is the landed cost per sellable lamp?
   a) $47.37
   b) $45.00
   c) $40.00
   d) $42.11
3. An employee costs $60,000 a year in total. She works 1,900 hours, of which 1,520 are productive. What is the cost per productive hour?
   a) $28.85
   b) $31.58
   c) $39.47
   d) $35.00
4. Which allocation base best fits the cost of running a bakery's ovens?
   a) Sales dollars
   b) Number of employees
   c) Floor space
   d) Oven hours
5. A business has $20,000 of overhead a month. Product A uses 25% of machine hours and brings in 40% of sales. How much more overhead does A carry if overhead is shared by sales instead of machine hours?
   a) $3,000
   b) $5,000
   c) $8,000
   d) $13,000
6. A product's full cost including overhead is $12.40, and it sells for $13.00. The business is thinking of dropping it to save money. What is the main flaw in that plan?
   a) Most of the overhead would remain after the product is dropped.
   b) The product's full cost is below its price.
   c) Full cost should never include overhead.
   d) Variable costs are always fixed in the short run.
7. An owner takes no salary. A manager to replace the owner would cost $36,000 a year, and the business sells 18,000 units. How much should each unit carry for the owner's time?
   a) $0.50
   b) $1.00
   c) $2.00
   d) $3.60
8. A carpenter is paid $30 an hour. Which figure should a contractor use for labor when quoting a job?
   a) $30, the hourly wage
   b) The wage plus payroll taxes only
   c) The total yearly cost of the carpenter divided by productive hours
   d) The total yearly cost of the carpenter divided by 2,080 paid hours
::end

### Short-Answer Questions

1. Using Table 2.3, Rosa's bookkeeper suggests sharing all overhead by units, counting every item the bakery sells as one unit. Hearth sells about 9,000 items a month, including the 900 sourdough loaves. Calculate sourdough's overhead per loaf under this method and compare it with Table 2.4. Which method would you defend to Rosa, and why?
2. A contractor bills a painter's time at $50 an hour. The painter costs $62,000 a year in total and works 1,880 hours, 70% of them on customers' jobs. Is the $50 rate covering the painter's cost? What would need to change for it to do so?
3. Explain to an owner who takes no salary why her product costs are understated, and how to fix the figure without changing her accounts.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Writing Chapter 3: checking the numbers first.

_[Claude used Bash]_

**Claude created `ch03.md`**

```markdown
@chapter 3 | Markup and Margin
@unit 1
@intro
The gap between what a product costs and what it sells for can be described in two ways. **Markup** measures the gap as a percentage of cost. **Margin** measures the same gap as a percentage of price. A product that costs $50 and sells for $100 has a markup of 100% and a margin of 50%. Both numbers are correct, and they describe the same product.

The trouble starts when people mix them up. Suppliers quote one, accountants report the other, and a business that adds a markup when it meant a margin prices every product too low. This chapter defines both, shows how to convert between them, sets prices from a target margin, lists the mistakes that cost the most money, and works out how much margin a business needs to cover its costs and earn a profit.
@endintro

By the end of this chapter you will be able to:

- calculate markup and margin from a cost and a price;
- convert a markup to a margin and a margin to a markup;
- set a price that delivers a target margin;
- recognize the common markup and margin mistakes and what each one costs;
- calculate the average margin a business needs to cover its operating costs and reach a profit target.

## 3.1 Two Ways to Describe the Same Gap

::: box kq
What are markup and margin, and why do they give different numbers for the same product?
:::

Both measures start from the same dollar amount: price minus cost. For goods bought for resale, the cost is the landed cost from chapter 2, and price minus cost is **gross profit**. The two measures divide that amount by different numbers:

::formula Markup = (Price &minus; Cost) &divide; Cost

::formula Margin = (Price &minus; Cost) &divide; Price

Because cost is always smaller than price when a product makes money, markup is always the larger of the two numbers.

### Priya's Scarves

Chapter 2 worked out that Cobalt & Thread's wool scarves have a landed cost of $18.00. Priya sells them for $45.00.

::table Table 3.1 | Cobalt & Thread: one scarf, two measures
cols: l | n
head: | Per scarf
row: Price | $45.00
row: Landed cost | $18.00
sub: Gross profit | $27.00
row: Markup ($27.00 &divide; $18.00) | 150%
total: Margin ($27.00 &divide; $45.00) | 60%
src: Source: Cobalt & Thread, a fictional business; landed cost from Table 2.1, before the four flawed scarves.
::end

Priya's scarf has a 150% markup and a 60% margin. Neither is better; each answers a different question. Markup answers "How much do I add to cost?" and is handy when setting a price from a cost. Margin answers "How much of each sales dollar do I keep?" and matches how income statements and most businesses report profitability. Gross margin on an income statement (Book 1, chapter 6) is a margin, never a markup.

### Margin Can Never Reach 100%

Markup has no ceiling: a product that costs $5 and sells for $50 has a 900% markup. Margin can approach 100% but never reach it, because the cost would have to be zero. When someone quotes a "120% margin," they almost certainly mean a markup.

::: box cyu
1. A bike shop buys a helmet for $80 and sells it for $100. What are the markup and the margin?
2. A supplier tells a shop owner, "This line gives you a 70% markup." The owner's target is a 45% margin. Does the line meet the target?
3. Why does an income statement report gross margin rather than markup?
:::

::: box terms
<dl><dt>Markup</dt> <dd>Price minus cost, divided by cost; the amount added to cost, as a percentage of cost.</dd>
<dt>Margin</dt> <dd>Price minus cost, divided by price; the share of the price that is left after cost.</dd>
<dt>Gross profit</dt> <dd>Sales minus the cost of the goods sold.</dd></dl>
:::

## 3.2 Converting Between Markup and Margin

::: box kq
How do you turn a markup into a margin, and a margin into a markup?
:::

Because markup and margin come from the same gross profit, each can be worked out from the other without knowing the cost or price:

::formula Margin = Markup &divide; (1 + Markup)

::formula Markup = Margin &divide; (1 &minus; Margin)

Write the percentages as decimals. A 150% markup is 1.5, so the margin is 1.5 &divide; 2.5 = 0.60, or 60%. A 60% margin is 0.60, so the markup is 0.60 &divide; 0.40 = 1.5, or 150%.

### Conversion Tables

Tables 3.2 and 3.3 give the common conversions. Many owners keep a copy beside the till or the price list.

::table Table 3.2 | From markup to margin
cols: l | n | l | n
head: Markup | Margin | Markup | Margin
row: 10% | 9.1% | 75% | 42.9%
row: 20% | 16.7% | 100% | 50.0%
row: 25% | 20.0% | 150% | 60.0%
row: 33.3% | 25.0% | 200% | 66.7%
row: 50% | 33.3% | 300% | 75.0%
row: 60% | 37.5% | |
src: Source: Margin = Markup &divide; (1 + Markup). Rounded to one decimal place.
::end

::table Table 3.3 | From margin to markup
cols: l | n | l | n
head: Margin | Markup | Margin | Markup
row: 20% | 25.0% | 50% | 100.0%
row: 25% | 33.3% | 55% | 122.2%
row: 30% | 42.9% | 60% | 150.0%
row: 35% | 53.8% | 65% | 185.7%
row: 40% | 66.7% | 70% | 233.3%
row: 45% | 81.8% | |
src: Source: Markup = Margin &divide; (1 &minus; Margin). Rounded to one decimal place.
::end

::figure fig3_1

Two patterns stand out. At low percentages the two numbers are close: a 10% markup is a 9.1% margin. As they rise, they pull apart quickly: a 50% margin needs a 100% markup, and a 70% margin needs a markup of more than 233%. The gap between them is therefore largest in exactly the businesses, such as clothing, gifts and services, where both numbers are high and the confusion costs the most.

Retailers call a 100% markup, which doubles the cost and gives a 50% margin, **keystone** pricing.

::: box cyu
1. Convert a 40% markup to a margin, and a 40% margin to a markup.
2. A restaurant's food cost is 30% of its menu prices. What are its margin and its markup on food?
3. Why do the two numbers pull apart as they get larger?
:::

::: box terms
<dl><dt>Keystone pricing</dt> <dd>Setting the price at twice the cost: a 100% markup and a 50% margin.</dd></dl>
:::

## 3.3 Setting a Price From a Target Margin

::: box kq
Given a cost and a target margin, what price should a business charge?
:::

Many businesses set a target margin, such as 50% or 60%, and want each product priced to meet it. The price that delivers a target margin is:

::formula Price = Cost &divide; (1 &minus; Target margin)

For Priya's scarves, a 60% target gives $18.00 &divide; 0.40 = $45.00. Using a markup gives the same answer: a 150% markup on $18.00 is $18.00 &times; 2.5 = $45.00. Both routes are correct as long as the markup matches the margin.

### Dividing, Not Multiplying

The formula divides. A common shortcut multiplies the cost by the target margin and adds it on, which gives a markup equal to the target margin instead. A candle that costs $6.00, priced for a 50% margin:

- Correct: $6.00 &divide; (1 &minus; 0.50) = $12.00. Margin: $6.00 &divide; $12.00 = 50%.
- Wrong: $6.00 + 50% of $6.00 = $9.00. Margin: $3.00 &divide; $9.00 = 33.3%.

The wrong method gives a 50% markup, which is a 33.3% margin. On every candle, the business keeps $3.00 instead of $6.00.

### Margins on Full Cost

A target margin can be set on any cost. Retailers usually use landed cost, and the margin must then cover all overhead and profit. A business that knows the full cost of each unit, as Hearth does after chapter 2, can also calculate a margin on full cost. Hearth's sourdough loaf, with a full cost of $7.53 and a price of $8.00, has a margin on full cost of only 5.9%, a markup of 6.2%. Always say which cost a markup or margin is measured on.

::: box cyu
1. A product costs $24. What price gives a 55% margin?
2. A store owner prices everything by adding 40% to cost and believes her margin is 40%. What is her real margin?
3. A shop uses a 60% target margin on landed cost. What markup should its staff use when pricing new stock?
:::

::: box terms
<dl><dt>Target margin</dt> <dd>The margin a business aims to earn on a product or across all its products.</dd></dl>
:::

## 3.4 Markup and Margin Mistakes That Lose Money

::: box kq
Which mistakes with markup and margin cost businesses the most, and how can they be avoided?
:::

Each mistake below looks small on one sale. Repeated across a year of sales, each can wipe out much of a business's profit.

### Treating a Markup as a Margin

An owner wants a 40% margin on a product that costs $50. She adds 40% to cost and charges $70. Her margin is $20 &divide; $70 = 28.6%. To get 40%, she needed $50 &divide; 0.60 = $83.33. She leaves $13.33 on the table with every sale. The fix is to use the formula in section 3.3, or Table 3.3, every time.

### Marking Up the Wrong Cost

If Priya applied her 150% markup to the $14.00 invoice price of the scarves, she would charge $35.00. On the true landed cost of $18.00, her margin would be 48.6%, not 60%, and she would earn $10.00 less on every scarf than at $45.00. Always mark up landed cost, or full cost where the business uses it.

### Forgetting That Discounts Come Off the Price

A product that costs $20 sells for $40 at keystone, a 50% margin. A sale takes 30% off the price, so it sells for $28. The margin falls to $8 &divide; $28 = 28.6%, and gross profit falls from $20 to $8, a drop of 60%. A 30% discount took away 60% of the gross profit, because the discount comes out of the price while the cost stays the same. Chapter 11 shows how many extra sales a discount needs to make up for this.

### Averaging Margins the Wrong Way

A shop sells two lines. One has a 60% margin and $10,000 of sales; the other has a 30% margin and $40,000 of sales. The average margin is not 45%. Gross profit is $6,000 + $12,000 = $18,000 on $50,000 of sales, a margin of 36%. The overall margin is weighted by sales. A business that adds a few high-margin products to a large low-margin range will see its overall margin barely move. Chapter 14 returns to this.

### Quoting a Margin Without Its Cost

"A 40% margin" means different things on invoice price, landed cost and full cost. When a supplier, a manager or an accountant quotes a markup or margin, ask which cost it is measured on.

::: box cyu
1. A shop's products all cost $30 and are priced with a 40% markup. The owner thinks she earns a 40% margin. What does she actually earn, and what price would give 40%?
2. A product costs $20 and sells for $30. During a sale it is 20% off. What is its margin during the sale?
3. A café earns a 70% margin on drinks, which are 40% of sales, and a 45% margin on food, which is 60% of sales. What is its overall margin?
:::

::: box terms
<dl><dt>Weighted average margin</dt> <dd>The overall margin of several products: total gross profit divided by total sales.</dd></dl>
:::

## 3.5 How Much Margin Does a Business Need?

::: box kq
What average margin does a business need to cover its operating costs and reach its profit target?
:::

A target margin should not be a number picked because others use it. Gross profit has to pay for everything below it on the income statement: rent, wages, marketing and the rest of the operating expenses. What is left is operating profit. So the margin a business needs follows from its own costs and goals:

::formula Required gross margin = (Operating expenses + Target operating profit) &divide; Sales

### Cobalt & Thread

Cobalt & Thread sells $720,000 a year. Its cost of goods sold is $360,000, a 50% gross margin, and its operating expenses, including Priya's own salary, are $300,000. Operating profit is $60,000, an operating margin of 8.3%. Priya wants an operating margin of 10%, $72,000 a year, without raising sales.

::table Table 3.4 | Cobalt & Thread: the gross margin needed for a 10% operating margin
cols: l | n | n
head: | Today | Target
row: Sales | $720,000 | $720,000
row: Operating expenses | $300,000 | $300,000
row: Operating profit | $60,000 | $72,000
sub: Gross profit needed | $360,000 | $372,000
total: Gross margin needed | 50.0% | 51.7%
src: Source: Cobalt & Thread, a fictional business. Sales and cost of goods sold from Book 1, chapter 12; operating expenses are made up for this example.
::end

Priya needs an average gross margin of 51.7%, up from 50%. In markup terms, that is 0.517 &divide; 0.483 = 106.9% on landed cost. If her average markup today is 100%, keystone, a rise of about 7 points in average markup would reach her goal, provided customers keep buying at the higher prices.

### Using the Required Margin

The required margin is an average across all products. Some products will earn more and some less, and that is fine as long as the weighted average reaches the target. It gives every pricing decision a test: does this price help or hurt the average? A product priced well below the required margin needs a reason, such as bringing in customers who then buy other things. Chapter 6 discusses such products.

::: box cyu
1. A business has sales of $600,000, operating expenses of $250,000 and a target operating profit of $50,000. What gross margin does it need?
2. If Cobalt & Thread's operating expenses rose to $315,000, what gross margin would Priya need for a 10% operating margin?
3. Why is the required margin an average, not a rule every product must meet?
:::

::: box terms
<dl><dt>Required gross margin</dt> <dd>The average gross margin a business needs to cover its operating expenses and reach its target operating profit.</dd>
<dt>Operating expenses</dt> <dd>The costs of running a business other than the cost of the goods it sells, such as rent, wages, marketing and administration.</dd></dl>
:::

::: box bip long "A Supplier's \"40% Margin\""
A supplier offers Cobalt & Thread a new waxed-cotton jacket at $55. Its sales sheet says: "Suggested retail price $92: a 40% margin for you." Other shops in town are expected to sell the jacket at $92. Priya would pay $5 a jacket in freight and handling, so her landed cost is $60.

Priya checks the claim. The supplier's 40% is measured on the $55 invoice: ($92 &minus; $55) &divide; $92 = 40.2%. On her landed cost, the margin at $92 is ($92 &minus; $60) &divide; $92 = 34.8%, well below the 51.7% she needs on average. To reach 51.7% on a $60 landed cost, she would have to charge $60 &divide; 0.483 = about $124, a third more than the other shops.

::table Table 3.5 | Cobalt & Thread: three ways to handle the jacket
cols: l | n | n | n
head: | Landed cost | Price | Margin on landed cost
row: Accept the terms, sell at $92 | $60 | $92 | 34.8%
row: Accept the terms, sell at $124 | $60 | $124 | 51.6%
row: Negotiate the invoice to $50, sell at $92 | $55 | $92 | 40.2%
src: Source: Cobalt & Thread, a fictional business. Margins on landed cost.
::end

Priya expects to sell about 40 jackets a month at $92. At $124 she would stand out as the most expensive shop for the same jacket, and she doubts she could sell even 24, the number she would need to match the gross profit she could earn at $92 with a better invoice price.

She negotiates. The supplier agrees to $50 for an order of 120 jackets, which brings her landed cost to $55 and her margin at $92 to 40.2%. That is still below her 51.7% average, but the jacket brings new customers into the shop in autumn. She limits it to a small share of her stock, so her average margin stays on target, and tracks what jacket buyers spend on other items.

**Questions**

1. Show the markup that the supplier's "40% margin" represents on the $55 invoice, and the markup Priya would need on her $60 landed cost to reach 51.7%.
2. At 40 jackets a month, how much more gross profit does Priya earn each month after negotiating the invoice down to $50?
3. Show why she would need to sell 24 jackets a month at $124 to match the gross profit from 40 jackets at $92 after negotiation.
4. What should Priya track over the autumn to judge whether the lower-margin jacket was worth stocking?
:::

::: box tla long "Build a Markup and Margin Converter"
Use a spreadsheet, or a sheet of paper with a calculator.

1. Make a column of costs and a column of prices for ten products from a business you know. Use landed cost for goods bought for resale.
2. Add columns for gross profit, markup and margin. Check two rows by hand.
3. Add a column for the price that would give the business's target margin, using Price = Cost &divide; (1 &minus; Target margin).
4. Work out the weighted average margin across the ten products, using expected sales of each.
5. Using the business's operating expenses and a profit target, calculate its required gross margin. Is the weighted average above or below it?
6. Mark any product priced well below the required margin, and write one line on whether it has a good reason to be there.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Markup is gross profit divided by cost; margin is gross profit divided by price. Markup is always the larger number, and margin can never reach 100%. (3.1)
- Margin = Markup &divide; (1 + Markup), and Markup = Margin &divide; (1 &minus; Margin). The two pull apart as they rise. A 100% markup, keystone, is a 50% margin. (3.2)
- The price for a target margin is Cost &divide; (1 &minus; Target margin). Adding the target margin to cost gives a much lower margin than intended. (3.3)
- The costly mistakes are treating a markup as a margin, marking up the wrong cost, forgetting that discounts come off the price, averaging margins without weighting by sales, and quoting a margin without its cost. (3.4)
- The required gross margin is operating expenses plus target operating profit, divided by sales. It is an average that every pricing decision can be tested against. (3.5)

</div>

### Multiple-Choice Questions

::mcq
1. A product costs $25 and sells for $40. What are its markup and margin?
   a) Markup 37.5%, margin 60%
   b) Markup 60%, margin 37.5%
   c) Markup 60%, margin 62.5%
   d) Markup 15%, margin 15%
2. What markup gives a 40% margin?
   a) 40%
   b) 28.6%
   c) 60%
   d) 66.7%
3. A product has a 25% markup. What is its margin?
   a) 20%
   b) 25%
   c) 33.3%
   d) 75%
4. A product costs $30. What price gives a 40% margin?
   a) $42.00
   b) $50.00
   c) $75.00
   d) $45.00
5. An owner wants a 40% margin on a product that costs $30. She adds 40% to cost. What margin does she actually earn?
   a) 40%
   b) 33.3%
   c) 28.6%
   d) 25%
6. A product costs $20 and normally sells for $30. It is offered at 20% off. What is the margin during the sale?
   a) 13.3%
   b) 33.3%
   c) 20%
   d) 16.7%
7. A business has two lines: $20,000 of sales at a 50% margin and $60,000 at a 25% margin. What is its overall margin?
   a) 37.5%
   b) 33.3%
   c) 31.25%
   d) 35%
8. A business has sales of $600,000 and operating expenses of $250,000, and wants an operating profit of $50,000. What gross margin does it need?
   a) 41.7%
   b) 50%
   c) 8.3%
   d) 58.3%
9. A supplier says a product "gives a 60% markup." The product costs $10 and the suggested price is $16. What margin does the shop earn on the invoice cost?
   a) 60%
   b) 40%
   c) 62.5%
   d) 37.5%
::end

### Short-Answer Questions

1. Hearth sells a cake for $36. Its full cost, including its share of overhead, is $22. Calculate the markup and margin on full cost. If Rosa wants a 45% margin on full cost for cakes, what price should she charge?
2. A gift shop owner prices everything at a 50% markup on the supplier's invoice. Freight and handling add 10% to each invoice. What margin is she really earning on landed cost? What markup on the invoice price would give her a 40% margin on landed cost?
3. Using Table 3.4, explain to Priya in plain language why raising her average gross margin from 50% to 51.7% would raise her operating profit by 20%.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Now the Unit 1 Review. Checking its numbers.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Blank page removed. Running the fresh-reader test on Chapters 2 and 3 and the Unit 1 Review.

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Pricing-and-Profit-Made-Clear-round2.pdf, Margin-and-Model-backup.zip**

Round 2 is done, and Unit 1 is complete. `Pricing-and-Profit-Made-Clear-round2.pdf` is now 58 pages.

**New in this round:**
- **Chapter 2, Knowing Your True Cost:** it covers full cost per unit, landed cost, the true cost of a staff hour, spreading overhead across products, and counting the owner's time. The main finding is that Hearth's $8.00 sourdough earns only 47 cents a loaf once overhead is counted.
- **Chapter 3, Markup and Margin:** it covers the two measures, conversion tables, pricing from a target margin, the five mistakes that cost the most money, and how much margin a business needs.
- **Unit 1 Review:** it includes a worked pricing case for a new rye loaf at Hearth.

**Checks:**
- Every number passes its check script.
- The new facts on payroll taxes and import duties match official IRS and U.S. Customs and Border Protection pages.
- The fresh reader found two real errors, and I fixed both. One sentence called the wage "the smallest part" of an employee's cost, when it is actually the largest. One short-answer question about a painter's rate assumed the wrong outcome.
- I also fixed everything else it flagged: the scarf cost now matches across chapters, a few terms are defined before they're used, three repeated questions are replaced, and some AI-sounding phrasing is rewritten.

**Wasted space, as you asked:**
- Chapter Reviews no longer force a new page.
- Short Think Like an Analyst boxes stay in one piece.
- The build now drops empty pages automatically.
- One review heading had been left alone at the bottom of a page; that's fixed.

Chapters 2 and 3 are 16 to 17 pages each, which keeps the book on course for about 240 to 260 pages.

`Margin-and-Model-backup.zip` is updated with both books. Next is Unit 2: Chapter 4 (cost-plus pricing) and Chapter 5 (value-based pricing).

## Human

next

## Assistant

Round 3: Chapters 4 and 5, which open Unit 2. Checking the numbers first.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch04.md`**

```markdown
@chapter 4 | Cost-Plus Pricing
@unit 2
@intro
The most common way to set a price is to work out what the product costs and add something on top. This is **cost-plus pricing**. Contractors quote jobs this way, many manufacturers and wholesalers price their catalogs this way, and most small businesses start this way. It is simple, it is easy to explain to a customer, and if the cost is right it makes sure every sale covers its costs.

It also has real weaknesses. It ignores what the product is worth to the customer, so it can price too high for some customers and far too low for others. And because full cost depends on volume, it can push a business into raising prices just when customers are drifting away. This chapter shows how to build a cost-plus price, how to choose the markup, where the method works, where it fails, and how to use it well.
@endintro

By the end of this chapter you will be able to:

- build a cost-plus quote from materials, labor and overhead;
- choose a markup that delivers a target profit, and restate it on a different cost base;
- identify the situations where cost-plus pricing works well;
- explain how cost-plus pricing can leave money on the table or drive volume down;
- use cost-plus pricing as a floor and test it against the market and customer value.

## 4.1 How Cost-Plus Pricing Works

::: box kq
How does a business build a price from its costs?
:::

A cost-plus price has two parts: a cost base and a markup. Chapter 3 gave the formula for each way of stating the markup:

::formula Price = Cost &times; (1 + Markup)

The cost base can be the full cost from chapter 2 or only part of it. Section 4.2 shows how the choice changes the markup. This section uses full cost, so the markup is the profit.

### Cedar Joinery Quotes a Job

Cedar Joinery builds kitchens and other fitted woodwork. A customer asks for built-in shelving and a desk for a home office. Cedar's quote has three cost parts.

**Materials.** Wood, hardware and finishes come to $3,200, at landed cost.

**Labor.** Cedar estimates 90 carpenter hours. Chapter 2 found that a productive carpenter hour costs Cedar $45.86, including payroll taxes, insurance, benefits and tools, so labor costs 90 &times; $45.86 = $4,127.40.

**Overhead.** Cedar's workshop overhead, rent, machinery, the office and the owner's salary, is $150,000 a year. Its four carpenters work 1,632 productive hours each, 6,528 hours in all. Cedar shares overhead by carpenter hours, the main thing its jobs use, at $150,000 &divide; 6,528 = $22.98 an hour. The job carries 90 &times; $22.98 = $2,068.20.

::table Table 4.1 | Cedar Joinery: cost-plus quote for a home office
cols: l | n
head: | Amount
row: Materials | $3,200.00
row: Labor (90 hours &times; $45.86) | $4,127.40
row: Overhead (90 hours &times; $22.98) | $2,068.20
sub: Full cost | $9,395.60
row: Markup at 15% | $1,409.34
sub: Calculated price | $10,804.94
total: Quoted price | $10,800
src: Source: Cedar Joinery, a fictional business; labor cost from Table 2.2.
::end

Cedar rounds to $10,800, a markup of 14.9% on full cost. The quote states what is included, how long the job will take and how long the price holds.

### The Overhead Rate

The $22.98 is an **overhead rate**: overhead per unit of the allocation base, here per carpenter hour. Once a business knows its rate, every quote can carry a fair share of overhead without a new calculation. Work the rate out from a normal year's overhead and a normal year's hours, and update it when either changes.

::: box cyu
1. A sign maker's job needs $40 of materials and an hour of a worker's time, which costs $25 per productive hour including overhead. What is the price at a 30% markup on full cost?
2. Cedar's overhead rises to $160,000 a year with the same productive hours. What is the new overhead rate, and how much would the home office quote change at a 15% markup?
3. Why should Cedar's quote state how long the price holds?
:::

::: box terms
<dl><dt>Cost-plus pricing</dt> <dd>Setting a price by adding a markup to a cost base.</dd>
<dt>Cost base</dt> <dd>The cost a markup is added to: full cost, or part of it such as materials and labor.</dd>
<dt>Overhead rate</dt> <dd>Overhead per unit of the allocation base, such as per labor hour or per machine hour, used to add overhead to each job or product.</dd></dl>
:::

## 4.2 Choosing the Markup

::: box kq
Where does the markup come from, and how does it change when the cost base changes?
:::

A markup on full cost is the business's profit on each job. It should come from what the business needs to earn, not from habit. A simple way to set it is:

::formula Markup on full cost = Target operating profit &divide; Expected full cost for the year

In Book 1, Cedar's budget aimed for $90,000 of operating profit on $800,000 of sales, so its costs were $710,000. That is a markup of 12.7% on full cost. Cedar's actual year earned less than planned, so the owner now uses 15%, which allows for jobs that run over their estimates.

### The Same Price on Different Bases

Many businesses do not use full cost as their base. Some mark up materials and labor and expect the markup to cover overhead too. Others mark up materials only. Each gives a different markup for the same price. The home office quote at $10,800 is:

::table Table 4.2 | Cedar's $10,800 quote stated on four cost bases
cols: l | n | n
head: Cost base | Cost | Markup that gives $10,800
row: Full cost | $9,395.60 | 14.9%
row: Materials and full labor cost | $7,327.40 | 47.4%
row: Materials and wages only ($28 an hour) | $5,720.00 | 88.8%
row: Materials only | $3,200.00 | 237.5%
src: Source: Table 4.1. Markup = Price &divide; Cost &minus; 1.
::end

::figure fig4_1

All four are the same price. The smaller the cost base, the larger the markup must be, because it has to cover everything left out of the base. A business that marks up materials and wages by 30% because "30% is normal" would quote $7,436 for this job and lose money on it. A markup only has meaning next to its cost base.

### One Markup or Several

A single markup on full cost gives every job the same percentage profit. Some businesses use different markups for different work: more on small or rush jobs, which disrupt the schedule, and less on large repeat jobs. That is a first step toward the value-based thinking of chapter 5.

::: box cyu
1. A business expects $700,000 of full cost next year and wants $105,000 of operating profit. What markup on full cost should it use?
2. A contractor's rule is "materials and wages plus 40%." Its wages are 60% of its full labor cost, and overhead is about 30% of full cost. Will the rule cover full cost on a typical job? What would you check?
3. Why might a business use a higher markup on small jobs?
:::

::: box terms
<dl><dt>Target markup</dt> <dd>The markup on full cost that, applied to the year's work, delivers the target operating profit.</dd></dl>
:::

## 4.3 Where Cost-Plus Pricing Works

::: box kq
In which situations is cost-plus pricing a good choice?
:::

Cost-plus is the right starting point in several common situations.

- **Custom work.** When every job is different, as for a builder, a print shop or a machine shop, there is no list price to start from. Cost is the one thing the business can estimate before it quotes.
- **Customers who expect to see costs.** Some contracts, such as many government contracts and some large business contracts, pay the seller's allowable costs plus an agreed fee. The customer checks the costs, and cost-plus is the agreed method.
- **Products sold on thin margins in a crowded market.** A wholesaler selling standard goods that customers can buy elsewhere at similar prices may have little room to charge for value. Its main pricing question is whether each price covers its costs.
- **A first price for something new.** When a business has no idea what customers will pay, cost-plus gives a sensible first price, which the business then tests (chapter 7).

In each case, cost-plus has three strengths. It is simple, so staff can apply it consistently. It is easy to explain, so a customer who questions a price can be shown how it was built. And it makes sure that, if volume and costs turn out as expected, every sale covers its costs and earns a profit.

::: box cyu
1. A plumbing contractor charges customers for parts at landed cost plus 25% and for labor at a set hourly rate. Why is cost-plus a reasonable starting point for this business?
2. Give one example of a product you buy where the price is almost certainly set by cost-plus, and one where it is not. What is the difference?
3. A software firm sells subscriptions that cost it very little per extra customer. Why would cost-plus be a poor way to price them?
:::

::: box terms
<dl><dt>Cost-plus contract</dt> <dd>A contract in which the customer pays the seller's allowable costs plus an agreed fee or percentage.</dd></dl>
:::

## 4.4 Where Cost-Plus Pricing Fails

::: box kq
How can cost-plus pricing leave money on the table, or even push sales down?
:::

### It Ignores What the Customer Would Pay

A cost-plus price is the same whether the product saves the customer $50 or $50,000. Cedar's home office quote is $10,800 whether the customer is a student who wants a desk or a lawyer who will see clients in that room every day. When the product is worth much more to the customer than it costs to make, cost-plus leaves money on the table. When it is worth less, as when a rival sells something similar more cheaply, cost-plus prices the business out of the sale. Either way, the customer's view never enters the calculation.

### It Rewards High Costs

If every cost is passed on with a markup, a business that lets costs rise earns more dollars of profit, not fewer. A job that runs 10 hours over its estimate earns 15% on the extra hours too, if the customer pays for them. Cost-plus gives little reason to work more efficiently, which is one reason buyers of cost-plus contracts check costs so carefully.

### It Can Spiral Downward

Full cost includes fixed costs spread over the expected volume. If volume falls, fixed cost per unit rises, so the cost-plus price rises. A higher price usually loses more sales, so volume falls again, cost per unit rises again, and the price rises again.

Consider a product with a variable cost of $5.00, fixed costs of $30,000 a year and a markup of 25% on full cost.

::table Table 4.3 | A cost-plus spiral
cols: l | n | n | n
head: Units sold | Full cost per unit | Cost-plus price | Change in price
row: 6,000 | $10.00 | $12.50 |
row: 5,000 | $11.00 | $13.75 | +10%
row: 4,000 | $12.50 | $15.63 | +14%
src: Source: Margin & Model illustration. Variable cost $5.00; fixed costs $30,000; markup 25% on full cost.
::end

Each turn of the spiral makes the product less attractive. Owners who see sales falling are often told the price must rise "to cover costs", when the cause of the higher unit cost was the lost volume. The way out is to treat fixed cost per unit as something set at normal volume, not recalculated each time sales dip, and to ask what customers will pay before raising the price.

::: box cyu
1. A product has a variable cost of $6 and fixed costs of $20,000 a month. At 2,500 units its full cost is $14. What is its full cost at 2,000 units? What would a cost-plus price at a 20% markup become?
2. Why does cost-plus pricing make little sense for a business with high fixed costs and low variable costs?
3. A customer is willing to pay $25,000 for a job that costs Cedar $9,000. What does cost-plus at 15% charge, and what is left on the table?
:::

::: box terms
<dl><dt>Cost-plus spiral</dt> <dd>The cycle in which falling volume raises full cost per unit, a cost-plus price rises to match, and the higher price lowers volume further.</dd>
<dt>Normal volume</dt> <dd>The level of sales a business expects in an ordinary period, used to spread fixed costs when working out unit costs.</dd></dl>
:::

## 4.5 Using Cost-Plus Pricing Well

::: box kq
How can a business keep the strengths of cost-plus pricing while avoiding its weaknesses?
:::

Cost-plus does not have to be the final word on price. Used well, it is one of three inputs, with customer value and competitors.

- **Use full cost at normal volume.** Spread fixed costs over the volume the business expects in an ordinary period, not the volume of a bad month. This keeps the spiral from starting.
- **Treat the cost-plus price as a floor.** It tells you the lowest price that earns the target profit at normal volume. Charging above it, when the customer's value allows, is not greed; it pays for the jobs that run over.
- **Check the price against the market.** Before quoting, ask what similar work sells for and what the customer's alternatives cost. If the cost-plus price is far above the market, the problem may be cost, not price.
- **Show the parts.** Quotes that separate materials, labor and any fixed fee are easier for customers to accept, and make changes to the job easier to price.
- **Protect long jobs.** If a job will take months and material costs can change, the contract can say how the price adjusts, or the quote can hold for a set time only.
- **Review the cost base.** Recalculate the overhead rate and labor cost whenever wages, rent or hours change. A cost-plus price built on last year's costs is a discount nobody chose.

::: box cyu
1. Cedar's cost-plus quote for a job is $18,000. Similar work in the area sells for $15,000 to $16,000. List three things Cedar should look at before deciding what to quote.
2. Why can a quote that shows materials and labor separately make it easier to agree a price change when the customer adds work?
3. A caterer quotes events six months ahead. What could go wrong with a cost-plus quote, and how could the contract deal with it?
:::

::: box terms
<dl><dt>Price adjustment clause</dt> <dd>A term in a contract that says how the price will change if specified costs change before the work is done.</dd></dl>
:::

::: box bip long "Should the Print Shop Raise Prices Because Sales Fell?"
Ridgeway Print, a small print shop from Book 1, sets its standard price by cost-plus. For the coming quarter it plans 400 jobs. Paper and ink cost about $80 a job, and its fixed costs, wages, rent and other costs, are $48,000 a quarter. Full cost at 400 jobs is $80 + $48,000 &divide; 400 = $200 a job. Its standard price is $260, a markup of 30% on full cost.

The quarter goes badly. A new online printer is taking some of the simple jobs, and Ridgeway expects only 350 jobs. Its bookkeeper reworks the cost: $80 + $48,000 &divide; 350 = $217.14 a job. "At our usual 30%," she says, "we should charge about $282."

The owner looks at it another way. At 350 jobs and $260, each job contributes $180, and the shop earns 350 &times; $180 &minus; $48,000 = $15,000 for the quarter. At $282, each job would contribute $202. To earn the same $15,000, the shop would need ($15,000 + $48,000) &divide; $202 = 311.9, or 312 jobs.

::table Table 4.4 | Ridgeway Print: quarterly operating profit at two prices
cols: l | n | n | n
head: Jobs | At $260 | At $282 | At $270
row: 375 | $19,500 | $27,750 | $23,250
row: 350 | $15,000 | $22,700 | $18,500
row: 320 | $9,600 | $16,640 | $13,600
row: 300 | $6,000 | $12,600 | $9,600
src: Source: Ridgeway Print, a fictional business. Paper and ink $80 a job; fixed costs $48,000 a quarter.
::end

The table shows the price rise pays if Ridgeway loses fewer than 38 of the 350 jobs. The bookkeeper's reason is wrong: a higher unit cost caused by lost volume is no reason in itself to charge more. The real question is how customers will respond, and the jobs being lost are the simple ones where the online printer is cheaper. A higher price on those would lose them faster.

The owner splits the work. Simple jobs stay at $260 to compete. Design-heavy and rush jobs, where customers value Ridgeway's advice and speed, go to $300. Ridgeway tracks the two kinds of job separately for the next two quarters.

**Questions**

1. Show the calculation that gives 312 jobs at $282, and explain what it means in plain words.
2. Using Table 4.4, how much better off is Ridgeway at $270 than at $260 if it keeps all 350 jobs? How many jobs could it lose at $270 and still earn $15,000?
3. Explain why the bookkeeper's reasoning could start a cost-plus spiral.
4. What information should the owner collect in the next two quarters to judge whether splitting the prices worked?
:::

::: box tla long "Build and Test a Cost-Plus Quote"
Choose a job or product a business you know prices by quote or by a standard markup.

1. List the materials or goods at landed cost.
2. Estimate the labor hours and multiply by the cost per productive hour from chapter 2.
3. Work out an overhead rate from a normal year's overhead and hours, and add overhead to the job.
4. Set a target markup from the business's yearly profit goal and expected full cost. Calculate the cost-plus price.
5. Restate the same price as a markup on materials only. Does it match the markup the business uses today?
6. Find out what similar work or products sell for. Is the cost-plus price above, within or below that range, and what would you change?
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Cost-plus pricing adds a markup to a cost base. A full-cost quote adds materials, labor at cost per productive hour and overhead at an overhead rate, then the markup. (4.1)
- A markup on full cost can be set from target operating profit divided by expected full cost. The same price needs a larger markup on a smaller cost base, so a markup has meaning only next to its base. (4.2)
- Cost-plus works well for custom work, contracts where customers check costs, standard goods in crowded markets and first prices for new products. It is simple, easy to explain and covers costs at expected volume. (4.3)
- Cost-plus ignores what customers would pay, rewards high costs and can spiral: falling volume raises unit cost, which raises price and lowers volume again. (4.4)
- Use cost-plus at normal volume as a floor, check it against the market and customer value, show the parts of a quote, protect long jobs and keep the cost base current. (4.5)

</div>

### Multiple-Choice Questions

::mcq
1. A product's full cost is $50. What is the cost-plus price at a 20% markup?
   a) $62.50
   b) $60.00
   c) $70.00
   d) $55.00
2. A job needs $400 of materials and 3 labor hours. Labor costs $60 per productive hour and overhead is $20 an hour. What is the price at a 25% markup on full cost?
   a) $640
   b) $725
   c) $800
   d) $875
3. A product's full cost is $90. What price gives a 25% margin?
   a) $112.50
   b) $120.00
   c) $115.00
   d) $135.00
4. A product has a variable cost of $8 and fixed costs of $40,000. It is priced at full cost plus 50%. If volume falls from 10,000 to 8,000 units and the business recalculates, what happens to the price?
   a) It stays at $18.00.
   b) It falls to $16.50.
   c) It rises to $21.00.
   d) It rises to $19.50.
5. A job's full cost is $120 and its materials cost $60. It is priced at $150. What is the markup on full cost?
   a) 25%
   b) 20%
   c) 150%
   d) 30%
6. A business expects $400,000 of full cost and wants $50,000 of operating profit. What markup on full cost should it use?
   a) 11.1%
   b) 8.0%
   c) 20.0%
   d) 12.5%
7. Which is the strongest reason a wholesaler of standard goods might rely on cost-plus pricing?
   a) Its customers can buy similar goods elsewhere at similar prices.
   b) Its products save customers large amounts of money.
   c) Its fixed costs are high and its variable costs are low.
   d) It never needs to check competitors' prices.
8. Why is the cost-plus spiral hard to see from inside a business?
   a) Fixed costs never change.
   b) Each price rise looks justified by a higher cost per unit, when the higher cost came from lost volume.
   c) Variable costs fall as volume falls.
   d) Markups are always stated on materials only.
::end

### Short-Answer Questions

1. Cedar Joinery is asked to quote a small job: $2,400 of materials and 18 carpenter hours. Using the rates in section 4.1 and a 15% markup, build the quote. The customer says a one-person workshop quoted $3,600. What should Cedar consider before responding?
2. A bakery prices its wedding cakes at full cost plus 15%. A wedding planner says couples regularly pay twice that at other bakeries. Explain, using this chapter, what the bakery may be missing and what it should test.
3. Explain the cost-plus spiral to a business owner whose sales have fallen 15% this year, using a short example with made-up numbers.

```

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch05.md`**

```markdown
@chapter 5 | Value-Based Pricing
@unit 2
@intro
Customers do not care what a product costs to make. They care what it does for them and what else they could buy instead. **Value-based pricing** starts there. It asks what the product is worth to the customer and sets the price from that, using cost only to check that the price is high enough to be worth selling at.

This chapter shows how to measure what a product is worth to a customer in dollars, how to find out what customers are willing to pay, how reference prices shape what seems fair, and how to capture part of the value without driving customers away. It uses Harbor Lighting's commercial light fixtures, Sam's coffee cart and Maria's design studio.
@endintro

By the end of this chapter you will be able to:

- describe the economic and personal value a product gives a customer;
- calculate a product's economic value to the customer from the next best alternative and the product's differences;
- explain willingness to pay and the main ways to estimate it;
- explain how reference prices affect what customers think is a fair price;
- set a price that shares value between the business and the customer.

## 5.1 What Customers Are Really Buying

::: box kq
What does a customer get from a product, and how does that differ from what it costs to make?
:::

A customer buys a result, not a product. A restaurant buys light fixtures to light its dining room at low running cost. A couple buys a wedding cake to make a day feel special. A business buys a new logo to look more established to the customers it wants. The value of each purchase lies in that result.

Value comes in two broad kinds.

**Economic value** is money the customer saves or earns: lower running costs, fewer repairs, less staff time, more sales. Business customers judge most purchases this way, and the value can often be measured.

**Personal value** is how the product makes the customer feel or what it says about them: comfort, convenience, enjoyment, status, peace of mind. Consumers buy largely for personal value, and it is real even though it is hard to measure. A customer who pays $5.00 for Sam's coffee is buying a good drink made quickly on the way to work, and perhaps a friendly face.

### Value Is Not Cost

The cost of a product and its value to a customer are set by different things. Cost depends on materials, labor and overhead. Value depends on the customer's situation and alternatives. A product that costs $95 to buy in can be worth $300 to one customer and $100 to another. Cost-plus pricing sees only the first number. Value-based pricing starts with the second.

::: box cyu
1. A dog groomer offers home visits for $20 more than a visit to its shop. Name two kinds of value a customer might get from the home visit, one economic and one personal.
2. Why do business customers usually judge purchases on economic value more than consumers do?
3. A product costs the same to make for every customer. Why might its value differ from one customer to another?
:::

::: box terms
<dl><dt>Value-based pricing</dt> <dd>Setting a price from what the product is worth to the customer, using cost as a check rather than the starting point.</dd>
<dt>Economic value</dt> <dd>The money a product saves or earns for the customer.</dd>
<dt>Personal value</dt> <dd>The benefit a customer gets from how a product makes them feel or what it says about them, such as comfort, convenience or status.</dd></dl>
:::

## 5.2 Economic Value to the Customer

::: box kq
How much is a product worth to a customer in dollars, compared with the next best choice?
:::

The most useful way to put a number on value is **economic value to the customer** (EVC). It starts from what the customer would do if your product did not exist.

1. **Find the next best alternative.** This is the product the customer would buy instead. Its price is the **reference value**.
2. **Add the value of what is better.** Money your product saves or earns compared with the alternative: lower running costs, longer life, less labor.
3. **Subtract the cost of what is worse.** Anything that costs the customer more than the alternative: slower delivery, extra training, a longer setup.

The extra value in steps 2 and 3 together is the **differentiation value**:

::formula EVC = Reference value + Positive differentiation value &minus; Negative differentiation value

EVC is the most a fully informed customer should pay. Above it, the customer is better off with the alternative.

### Harbor Lighting's Fixtures

Harbor Lighting, a lighting wholesaler from Book 1 owned by Dev, sells a commercial light fixture to restaurants. A restaurant's next best choice is a standard fixture at $120. Harbor's fixture uses less electricity, saving the restaurant about $30 a year over its five-year life, $150 in all. Its parts also last longer, saving one $40 service visit. Harbor's landed cost is $95.

::table Table 5.1 | Harbor Lighting: economic value of one fixture to a restaurant
cols: l | n
head: | Per fixture
row: Reference value: standard fixture | $120
row: Electricity saved over five years ($30 &times; 5) | $150
row: Service visit avoided | $40
sub: Differentiation value | $190
total: Economic value to the customer | $310
src: Source: Harbor Lighting, a fictional business. Savings are made up for teaching and, for simplicity, not adjusted for when they occur; money received later is worth less than money today, a topic for Book 3.
::end

::figure fig5_1

The fixture is worth up to $310 to a restaurant and costs Harbor $95. Every price between those two numbers creates a gain for both sides. The full gap of $215 is the total value created by the sale; the price decides how it is shared.

### Sharing the Value

Dev's usual rule was cost-plus at a 40% margin: $95 &divide; 0.60 = $158.33, about $158. That gives the restaurant $152 of the $215 gap and Harbor $63. Dev instead prices at $180. The restaurant still gains $310 &minus; $180 = $130 compared with the standard fixture, and Harbor earns $85 a fixture, a 47.2% margin. On a typical order of 400 fixtures for a restaurant group, that is $8,668 more gross profit than pricing at cost-plus.

Dev does not price at $310. A customer at EVC gains nothing by switching and has every reason to stay with what is familiar. The customer must also believe the savings, which takes evidence. Leaving a clear gain for the customer is what makes the sale.

::: box cyu
1. A machine sells for $300 less than a rival but needs $50 more maintenance a year over a four-year life. If the rival costs $1,000, what is the machine's EVC?
2. If Harbor's fixtures took six weeks longer to deliver, and the delay cost a restaurant about $25 per fixture in staff time, what would the EVC become?
3. Why is EVC a ceiling rather than a target price?
:::

::: box terms
<dl><dt>Economic value to the customer (EVC)</dt> <dd>The most a fully informed customer should pay: the price of the next best alternative plus the value of the product's advantages, minus the cost of its disadvantages.</dd>
<dt>Next best alternative</dt> <dd>The product or course of action the customer would choose if your product were not available.</dd>
<dt>Reference value</dt> <dd>The price of the next best alternative.</dd>
<dt>Differentiation value</dt> <dd>The value of a product's differences from the next best alternative, positive or negative.</dd></dl>
:::

## 5.3 Willingness to Pay

::: box kq
How can a business find out what customers are willing to pay?
:::

**Willingness to pay** is the highest price a particular customer will actually pay. It is often below EVC, because customers do not know all the savings, do not trust them, or simply do not think in those terms. It also varies widely from one customer to another, which is why chapter 9 shows ways to offer different customers different options.

### Ways to Estimate It

- **Ask customers.** Ask what they would expect to pay, or which of several prices would seem too low, fair, getting expensive and too expensive. Answers are a useful guide but tend to be too high, because saying yes costs nothing.
- **Watch what customers do.** Look at which options sell, how sales change when prices change, and what customers pay for similar products elsewhere.
- **Test.** Offer a price to some customers and measure the response. Chapter 7 shows how to do this safely.
- **Ask the sales team.** People who talk to customers every day hear which prices get objections and which get accepted without a pause.

### Sam's Cold Brew

Sam plans to add cold brew in summer. The drink would cost $1.20 in coffee, ice and cup. Sam asks 100 regular customers the most they would pay for a cold brew and counts how many would buy at each price.

::table Table 5.2 | Sam's coffee cart: survey of 100 regulars on cold brew
cols: l | n | n | n
head: Price | Would buy | Contribution per drink | Contribution per 100 customers
row: $4.00 | 90 | $2.80 | $252
row: $5.00 | 75 | $3.80 | $285
row: $6.00 | 50 | $4.80 | $240
row: $7.00 | 30 | $5.80 | $174
row: $8.00 | 10 | $6.80 | $68
src: Source: Sam's coffee cart, a fictional business. Variable cost $1.20 a drink.
::end

On these answers, $5.00 earns the most contribution. Sam treats the survey as a starting point, not a result, because real customers are likely to buy less than they said. Sam launches at $5.00 and watches how many regulars buy in the first few weeks.

::: box cyu
1. Using Table 5.2, which price brings in the most revenue? Why is that not the same as the best price?
2. Why do survey answers about willingness to pay tend to be too high?
3. Name one way Sam could watch customer behavior to check the survey.
:::

::: box terms
<dl><dt>Willingness to pay</dt> <dd>The highest price a particular customer will actually pay for a product.</dd></dl>
:::

## 5.4 Reference Prices

::: box kq
What do customers compare a price with, and how does that comparison shape what seems fair?
:::

Customers rarely judge a price on its own. They compare it with a **reference price**, a price they have in mind as normal for that kind of product. A price above the reference feels expensive; a price below it feels like a good deal.

Reference prices come from two places.

- **Internal reference prices** come from memory: what the customer paid last time, or what they believe such things usually cost. A regular who has paid $5.00 for Sam's latte for a year has a strong internal reference.
- **External reference prices** come from what the customer sees at the time of buying: a competitor's price, a list price, the other options on a menu, a "regular price" shown next to a sale price.

### How Reference Prices Affect Pricing

**New products have weak references.** Sam's cold brew has no history at the cart, so customers will compare it with what they have seen elsewhere. The first price sets the reference for the future.

**The other options are references too.** A menu with a $9.00 specialty drink makes $6.00 look moderate. Chapter 9 shows how a top option can make the middle one more attractive.

**Framing changes the comparison.** A $360 yearly plan can be shown as "under a dollar a day." Both are true; the second invites comparison with daily costs rather than with other yearly bills.

**Fairness matters.** Customers accept price rises that follow visible cost increases more readily than rises that seem to take advantage of them. Chapter 12 covers how to explain a price rise.

### Reference Prices Must Be Real

A business that shows a former price or a "regular price" next to its own price is offering an external reference. In the United States, the Federal Trade Commission's Guides Against Deceptive Pricing (16 CFR Part 233) say such comparisons must be genuine: a former price should be one the product was actually offered at, openly and in good faith, for a reasonably substantial period. Chapter 13 covers this. This is not legal advice; check how the rules apply to you.

::: box cyu
1. A customer who has bought the same shampoo for $8 for years sees it at $10. Another customer, buying it for the first time, sees the same $10. Who is more likely to think it is expensive, and why?
2. Why does the first price of a new product matter more than later ones?
3. A shop shows "Was $80, now $60" on a jacket it has never sold at $80. What is wrong with this?
:::

::: box terms
<dl><dt>Reference price</dt> <dd>The price a customer has in mind as normal for a product, used to judge whether an actual price is high or low.</dd>
<dt>Internal reference price</dt> <dd>A reference price drawn from the customer's memory and past purchases.</dd>
<dt>External reference price</dt> <dd>A reference price the customer sees when buying, such as a competitor's price or a stated former price.</dd></dl>
:::

## 5.5 Capturing Value Without Losing Customers

::: box kq
How can a business charge for the value it creates and still keep customers willing to buy?
:::

Value-based pricing works only if customers see the value and believe it. Five practices help.

- **Share the gain.** Price well below EVC so the customer has a clear reason to switch. Harbor's $180 left each restaurant $130 better off.
- **Show the value in the customer's terms.** Dev gives restaurants a one-page sheet showing the electricity saved per fixture over five years. A value the customer can see is a value the customer will pay for.
- **Charge by what the customer values.** The unit of the price, the **value metric**, should match what grows with the customer's benefit: per fixture, per person served, per project, per user. A price that grows with the customer's benefit feels fair.
- **Treat different customers differently, openly.** Customers who get more value can be offered a premium option; price-sensitive customers a simpler one. Chapter 9 shows how.
- **Reduce the risk of trying.** A guarantee, a trial period or a small first order lowers the cost of being wrong and makes a value claim easier to believe.

### Cost Still Matters

Value-based pricing does not ignore cost. Cost sets the floor: a product worth less to customers than it costs to make should be redesigned or dropped, not discounted. And a business that can sell above cost-plus should still know its full cost, so it knows how much room it has.

::: box cyu
1. A gym charges a flat monthly fee. What value metric might better match what some members value? What are the risks of changing?
2. Why might a guarantee raise the price customers are willing to pay?
3. A product's EVC to most customers is below its full cost. What should the business do?
:::

::: box terms
<dl><dt>Value metric</dt> <dd>The unit a price is charged by, such as per item, per user or per project, chosen to grow with the customer's benefit.</dd></dl>
:::

::: box bip long "Pricing a Rebrand by Value"
Brightside Dental, a group of three dental clinics, asks Maria to design a new name style, logo, signs and patient leaflets. Maria estimates 60 hours of work. At her usual $100 an hour, she would quote $6,000.

Before quoting, she asks the clinic manager what else the group has looked at. A large agency has quoted $18,000 for similar work, and the group does not have the staff to do it in-house. The manager says the clinics want to attract more families and look as modern as the new clinic that opened nearby.

Maria sets out what she knows. The next best alternative costs $18,000. Her work is likely to be at least as good for this client, and she can start sooner. Her cost is her time and about $10 an hour of software and supplies.

She quotes a fixed price of $12,000 for a defined set of work: the logo with two rounds of changes, sign designs for three clinics and three leaflets. Extra work is priced separately. The clinic group saves $6,000 against the agency and gets a fixed price, with no surprises.

::table Table 5.3 | Maria's studio: two ways to price the rebrand
cols: l | n | n
head: | Hourly ($100) | Fixed price
row: Price | $6,000 | $12,000
row: Software and supplies (60 hours &times; $10) | &minus;$600 | &minus;$600
sub: Contribution | $5,400 | $11,400
total: Contribution per hour worked | $90 | $190
src: Source: Maria's design studio, a fictional business. Assumes the work takes 60 hours.
::end

The fixed price carries a risk that hourly billing does not: if the work takes longer, Maria bears the cost. If it took 90 hours, her contribution per hour would fall to $123.33, still above her usual $90. Only at 120 hours would the fixed price pay no more than hourly billing. A tightly defined scope is what keeps the risk small.

The manager asks why the price is double Maria's hourly rate. Maria explains that the price reflects the work's value to the clinics and the agency's quote, not her hours. The group accepts.

**Questions**

1. Identify the next best alternative, its price and the value Maria's offer gives the client compared with it.
2. Show how Maria worked out $123.33 an hour at 90 hours, and why 120 hours is the point where hourly billing would have paid as much.
3. Why does a fixed price for defined work suit value-based pricing better than an hourly rate?
4. What could go wrong with this approach, and what in Maria's quote protects her?
:::

::: box tla long "Estimate Economic Value to the Customer"
Choose a product or service that a business you know sells to other businesses, or one whose benefits can be put in dollars.

1. Name the customer's next best alternative and its price.
2. List each way your product is better: time saved, costs avoided, sales gained. Put a dollar figure on each, and write where each figure came from.
3. List each way it is worse, and put a cost on each.
4. Calculate the EVC.
5. Compare the EVC with the full cost and with the current price. How is the value shared today between the business and the customer?
6. Write a short value statement a salesperson could show a customer, in the customer's own terms.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Customers buy a result. Value can be economic (money saved or earned) or personal (feelings, convenience, status). Value depends on the customer and the alternatives, not on cost. (5.1)
- Economic value to the customer is the price of the next best alternative plus the value of the product's advantages, minus the cost of its disadvantages. Any price between full cost and EVC creates a gain for both sides; the price decides how it is shared. (5.2)
- Willingness to pay is what a customer will actually pay. Estimate it by asking, watching, testing and listening to the sales team, remembering that stated answers tend to be too high. (5.3)
- Customers judge prices against internal and external reference prices. First prices set references; framing changes them; stated former prices must be genuine. (5.4)
- To capture value, share the gain, show it in the customer's terms, charge by a value metric, offer different options openly and lower the risk of trying. Cost still sets the floor. (5.5)

</div>

### Multiple-Choice Questions

::mcq
1. A rival's product costs $80. Yours saves the customer $30 in labor and $20 in materials, but needs $10 more training. What is its EVC?
   a) $130
   b) $110
   c) $120
   d) $140
2. A software tool saves a customer $100 a year for three years compared with doing the work by hand, which costs nothing to buy. Setup costs $500 of staff time either way. What is the most the customer should pay, ignoring timing?
   a) $500
   b) $300
   c) $100
   d) $800
3. A product has a variable cost of $3. A survey of 400 customers gives: 300 would buy at $8; 200 at $12; 120 at $14; 360 at $5. Which price earns the most contribution if the survey is right?
   a) $5
   b) $8
   c) $12
   d) $14
4. Why is EVC usually higher than a customer's willingness to pay?
   a) Customers may not know about or believe all the savings.
   b) EVC includes the seller's profit.
   c) EVC is based on the seller's cost.
   d) Willingness to pay includes personal value.
5. Which is an external reference price?
   a) The price a customer remembers paying last month
   b) A competitor's price shown on a shelf nearby
   c) The customer's belief about what such products usually cost
   d) The seller's full cost
6. A fixture costs Harbor $95 and has an EVC of $310. Harbor sells it for $250. How much of the total value created does the customer keep?
   a) $215
   b) $155
   c) $95
   d) $60
7. Which value metric best fits a cleaning service for offices of very different sizes?
   a) A flat fee per office
   b) A fee per visit regardless of size
   c) A fee per square foot cleaned
   d) A fee per employee hired by the cleaning company
8. Under the FTC's Guides Against Deceptive Pricing, a "former price" shown in an advertisement should be:
   a) any price the seller once considered
   b) the manufacturer's cost
   c) a price used for at least one day
   d) a price at which the product was genuinely offered, openly and in good faith, for a reasonably substantial period
::end

### Short-Answer Questions

1. A plumbing supplier sells a water heater for $900 that uses less energy than a $700 standard model, saving a household about $60 a year over a ten-year life. Installation costs the same. Calculate its EVC, ignoring timing, and suggest a price. Explain why you would not charge the full EVC.
2. Sam's cold brew launches at $5.00. In the first month, 40 of the 75 regulars who said they would buy at $5.00 actually buy it regularly. What does this tell Sam, and what should Sam do next?
3. Explain to Dev why pricing his fixtures at cost-plus with a 40% margin left money on the table, using the figures in section 5.2.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Chapter 4's last three lines spill onto their own page. Trimming a few lines to pull them back.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Pricing-and-Profit-Made-Clear-round3.pdf, Margin-and-Model-backup.zip**

Round 3 is done. `Pricing-and-Profit-Made-Clear-round3.pdf` is now 84 pages.

**New in this round:**
- **Unit 2 opener:** a one-page overview of the four chapters on setting a price.
- **Chapter 4, Cost-Plus Pricing:** it walks through a Cedar Joinery job quote and shows the same price as four very different markups. It covers where the method works and where it fails, including the spiral where falling sales push the price up and lose more sales. The case study is Ridgeway Print deciding whether to raise prices after sales fell.
- **Chapter 5, Value-Based Pricing:** it covers what a product is worth to the customer in dollars, using Harbor Lighting's $310 fixture that costs Harbor $95. It also covers Sam's cold brew survey, how customers judge a price against what they expect to pay, and how to capture value. The case study is Maria pricing a $12,000 rebrand by value instead of $6,000 by the hour.

**Checks:**
- Every number passes its check script.
- The legal points match official sources. The federal rules on cost-reimbursement contracts were checked on acquisition.gov.
- The fresh reader found two errors in Chapter 4, and I fixed both. Table 4.4's title said "two prices" when it shows three, and the number of jobs Ridgeway can lose was off by one.
- It also flagged a legal sentence that made the FTC's pricing Guides sound like binding law. It now describes them as the FTC's view and notes that some states have their own rules.
- I fixed the unclear phrases and AI-sounding lines it found too.

**Layout:** Chapter 4's last three lines had spilled onto their own page. I tightened the wording and the chapter now ends cleanly. The book has no near-empty pages left.

`Margin-and-Model-backup.zip` is updated. Next is Chapter 6 (pricing against competitors) and Chapter 7 (how customers respond to price), which finish Unit 2.

## Human

how much more rounds?

## Assistant

Six more rounds:

| Round | Content |
| --- | --- |
| 4 | Ch 6–7 + Unit 2 Review |
| 5 | Ch 8–9 |
| 6 | Ch 10–11 + Unit 3 Review |
| 7 | Ch 12–13 + Unit 4 Review |
| 8 | Ch 14–15 + Unit 5 Review |
| 9 | Back matter (sample data sets, worksheets, answer key, glossary, sources, index) + final accuracy pass on the whole book |

Rounds 6 to 8 each cover chapters from two different units. Each round still gets the full routine: number checks, fact checks against official sources, the humanizer pass, the fresh-reader test and a page-by-page look. The book is on course for about 240 to 260 pages.

## Human

if you can get on course to 275 thatd be awesome next round

## Assistant

At the current pace the book is heading for about 290 pages: ten chapters left at about 16 pages each, plus the unit reviews and about 45 pages of back matter. That is above your 275, so I won't need any filler to reach it. I'll keep going on Round 4.

_[Claude used Bash]_

**Claude created `ch06.md`**

```markdown
@chapter 6 | Pricing Against Competitors
@unit 2
@intro
Few businesses set prices in isolation. Customers compare, and the prices they compare with most often are those of rivals. A business that ignores competitors can price itself out of the market or leave money on the table because it charges far less than others for the same thing. A business that simply copies them hands its pricing to people who know nothing about its costs or its customers.

This chapter shows how to place a price against rivals, how to compare prices fairly, how to decide whether to match, beat or ignore a rival's price, how to avoid a price war, and when a low-priced product can earn its place by bringing customers in. It also sets out the one legal line that every business must respect: competitors may not agree on prices.
@endintro

By the end of this chapter you will be able to:

- describe premium, parity and economy price positions and choose one that fits a business;
- compare a rival's price with yours on a like-for-like basis;
- calculate what it costs to match a rival's price and how much volume a business can lose by not matching;
- explain why price wars hurt every business in them and how to respond to a rival's cut without starting one;
- judge whether a low-margin product pays for itself through the other purchases it brings;
- state the principle that competitors may not agree on prices.

## 6.1 Price Positioning

::: box kq
Where should a business place its prices compared with its rivals?
:::

Every business that sells in a competitive market takes a **price position**, whether it chooses one or not. There are three broad positions.

- **Premium.** Prices above most rivals, matched by something customers value more: better quality, faster service, a stronger brand, more expertise. A premium position needs that difference to be real and visible.
- **Parity.** Prices close to rivals, competing on other things: location, convenience, service, range. Most small businesses sit here.
- **Economy.** Prices below most rivals, matched by a lower cost to serve: fewer services, simpler products, self-service, high volume. An economy position only works with costs low enough to earn a profit at the low price.

The position should follow from what the business offers and what it costs to deliver. A business with high costs cannot hold an economy position for long, and a business with nothing special to offer cannot hold a premium one.

### A Positioning Map

A simple way to see positions is to plot rivals on two axes: price, and the benefit customers care about most. Figure 6.1 places coffee near Sam's cart on price per ounce against convenience for commuters.

::figure fig6_1

Each seller has picked a place. The gas station is cheap but offers ordinary coffee. The chain café charges more per drink but less per ounce, with seating. Sam charges the most per ounce but is fastest for people on their way to work. A position is sound if the customers it aims at value what it offers enough to pay its price.

::: box cyu
1. A hair salon charges 30% more than others nearby. What must be true for that premium position to hold?
2. Why does an economy position require low costs, not just low prices?
3. Name one business you know in each of the three positions, and the main thing each competes on.
:::

::: box terms
<dl><dt>Price position</dt> <dd>Where a business places its prices compared with rivals: premium, parity or economy.</dd>
<dt>Premium position</dt> <dd>Prices above most rivals, matched by a benefit customers value more.</dd>
<dt>Parity position</dt> <dd>Prices close to rivals', with competition on factors other than price.</dd>
<dt>Economy position</dt> <dd>Prices below most rivals', matched by a lower cost to serve.</dd></dl>
:::

## 6.2 Comparing Prices Fairly

::: box kq
How can a business compare its prices with a rival's on a like-for-like basis?
:::

A rival's price means little until it is compared with what the customer actually gets. Before reacting to a lower price, check:

- **Size and quantity.** Is the rival selling the same amount? Compare price per unit of what the customer uses: per ounce, per pound, per hour, per user.
- **What is included.** Delivery, setup, warranty, support and service can be in one price and charged extra in another.
- **Extra fees.** Booking fees, service fees and charges at checkout change the real price.
- **Terms.** Payment terms, minimum orders and contract length all have a value.
- **Quality and reliability.** A cheaper product that fails sooner, or a service that arrives late, costs the customer more.

### Finding Rivals' Prices

Public prices are on shelves, menus and websites. For quoted work, ask customers what they were offered elsewhere, note why lost bids were lost, and keep a simple record over time. Collecting rivals' public prices on your own is normal business practice. Asking a rival what it plans to charge is not; section 6.4 explains why.

### Sam's Comparison

::table Table 6.1 | Coffee near Sam's cart: price per drink and per ounce
cols: l | n | n | n | l
head: Seller | Size | Price | Per ounce | Notes
row: Gas station | 16 oz | $2.50 | $0.156 | Self-serve drip coffee
row: Chain café, small | 12 oz | $4.50 | $0.375 | Seating; queue at peak times
row: Chain café, large | 16 oz | $5.75 | $0.359 | Seating; queue at peak times
row: Sam's cart | 12 oz | $5.00 | $0.417 | Fastest service; one size
src: Source: Sam's coffee cart and its rivals, fictional businesses. Lattes, except the gas station.
::end

Per drink, Sam sits between the chain's two sizes. Per ounce, Sam is the most expensive. Commuters in a hurry compare per drink and value speed, so Sam's position holds for them. Customers who want a larger drink and have time to queue compare per ounce, and the chain wins them.

::: box cyu
1. A lawn service charges $45 a visit; a rival charges $40 but adds a $6 "fuel fee" to each visit. Which is cheaper for the customer?
2. A software firm charges $20 per user a month; a rival charges a flat $150 a month. At what number of users do they cost the same?
3. Why should a business record why it lost a bid, not only that it lost?
:::

::: box terms
<dl><dt>Unit price</dt> <dd>Price per unit of what the customer uses, such as per ounce or per user, used to compare offers of different sizes.</dd></dl>
:::

## 6.3 Match, Beat or Ignore

::: box kq
When a rival cuts its price, how should a business decide whether to follow?
:::

A rival's price cut forces a choice. Matching keeps customers but costs margin on every sale, including sales to customers who would never have left. Not matching keeps the margin but risks losing some customers. Beating the rival's price costs more margin still and invites the rival to cut again. The choice turns on numbers the business can estimate.

### The Cost of Matching

Northgate Supply, the distributor from Book 1, sells fasteners to building contractors. The line brings in $400,000 a year at a 30% gross margin, $120,000 of gross profit. A rival cuts its fastener prices by 5%.

If Northgate matches across the board, it gives up 5% of $400,000, which is $20,000, on the same sales. Gross profit falls to $100,000, and the line's gross margin falls from 30% to 26.3%.

If Northgate does not match, it keeps its margin but may lose sales. It is no worse off than matching as long as gross profit stays at $100,000 or more. At a 30% margin, that needs $100,000 &divide; 0.30 = $333,333 of sales. Northgate could lose 16.7% of its fastener sales before ignoring the cut became worse than matching.

The same rule as chapter 1 gives this quickly: a rival's cut of 5% on a product with a 30% margin can cost up to 5% &divide; 30% = 16.7% of sales before matching is the better choice.

### A Partial Match

Northgate's sales team knows its customers. Its ten largest contractors buy $160,000 of fasteners a year and compare prices closely; the rest buy small amounts and value Northgate's delivery and stock. Northgate offers the 5% only to the ten largest, at a cost of $8,000. Even if it then lost 10% of its other fastener sales, gross profit would be $104,800, better than a full match.

::table Table 6.2 | Northgate's fastener line: three responses to a 5% rival cut
cols: l | n
head: Response | Gross profit
row: Before the cut | $120,000
row: Ignore the cut and lose 12% of sales | $105,600
row: Match the cut for all customers | $100,000
row: Match for the ten largest; lose 10% of other sales | $104,800
src: Source: Northgate Supply, a fictional business. Line sales $400,000 a year at a 30% gross margin; the 12% and 10% losses are estimates for illustration.
::end

### Questions to Ask Before Reacting

- **Which customers overlap?** A rival selling to a different kind of customer may not affect you.
- **Can the rival keep it up?** A cut that loses the rival money will not last.
- **How do customers compare?** If they compare closely and often, as large buyers do, a gap matters more.
- **What else do you offer?** Service, speed and reliability can justify a gap.
- **What will the rival do next?** Matching may prompt another cut.

::: box cyu
1. A product line sells $250,000 a year at a 40% margin. A rival cuts 10%. What would a full match cost, and how much of its sales could the business lose before not matching became worse?
2. Why does a low-margin product leave less room to ignore a rival's cut?
3. Why might a partial match, aimed at the customers most likely to switch, beat both a full match and no match?
:::

::: box terms
<dl><dt>Price matching</dt> <dd>Lowering a price to equal a rival's.</dd>
<dt>Partial match</dt> <dd>Matching a rival's price only for the customers or products most at risk.</dd></dl>
:::

## 6.4 Price Wars and the Law

::: box kq
Why do price wars hurt every business in them, and what must competitors never do about prices?
:::

A **price war** is a series of price cuts in which rivals keep undercutting one another. Each cut looks small, but the arithmetic of chapter 1 applies to every seller: a few points off the price take a large share of profit, and customers learn to wait for the next cut. When the war ends, prices are often lower than before, and customers resist any return to the old ones.

### Avoiding a Price War

- **Do not start one.** A cut that rivals can easily match wins no lasting customers.
- **Respond with value where you can.** Better service, a guarantee or a bundle can answer a rival's cut without lowering the headline price.
- **Respond in a limited way.** A partial match, a time-limited offer or a simpler, lower-priced option for price-focused customers limits the damage.
- **Signal clearly.** A business that matches promptly and openly, without going lower, shows rivals that further cuts will not win share.

### The Legal Line

Competitors may set their prices independently, watch each other's public prices and react to them. They may not agree with each other on prices. The Federal Trade Commission describes **price fixing** as an agreement among competitors to raise, lower, maintain or stabilize prices, and it can be written, spoken or inferred from conduct. It is one of the most serious violations of U.S. antitrust law and can be prosecuted as a crime. So business owners should not discuss future prices, discounts or terms with rivals, even informally, even to "end the price war." Prices that move together are not by themselves proof of an agreement, but conversations about prices can be. Ask a lawyer if you are unsure. This is not legal advice.

::: box cyu
1. Two cafés on the same street have cut prices three times in two months. One owner suggests to the other that they "both go back to normal." Why is this dangerous?
2. Name two ways to answer a rival's price cut without lowering your main price.
3. Why do price wars often leave prices lower after they end?
:::

::: box terms
<dl><dt>Price war</dt> <dd>A series of price cuts in which rivals keep undercutting each other, lowering profits for all of them.</dd>
<dt>Price fixing</dt> <dd>An agreement among competitors, written, spoken or inferred from conduct, to raise, lower, maintain or stabilize prices; illegal under U.S. antitrust law.</dd></dl>
:::

## 6.5 Low-Price Products That Bring Customers In

::: box kq
When does a product priced below the business's usual margin earn its place?
:::

Chapter 3 noted that some products are priced below the required margin on purpose. A **loss leader** is priced at or below cost to draw customers who then buy other things. More often, a product is simply priced at a low margin, competitive with rivals, because it is what customers compare and it brings them in.

### Counting the Whole Basket

A low-margin product earns its place if the extra gross profit from what its buyers also purchase makes up the gap. Chapter 3 ended with Priya at Cobalt & Thread selling a jacket at $92 on a landed cost of $55, a 40.2% margin and $37 of gross profit, below her 51.7% target. Over the autumn, she finds that 30% of jacket buyers also buy something else, spending $60 on average at a 52% margin.

::table Table 6.3 | Cobalt & Thread: the jacket and what its buyers also buy
cols: l | n
head: | Per jacket sold
row: Jacket gross profit ($92 &minus; $55) | $37.00
row: Extra purchases (30% &times; $60 &times; 52%) | $9.36
total: Gross profit per jacket buyer | $46.36
src: Source: Cobalt & Thread, a fictional business. Averages over the autumn.
::end

Across the jacket and the extra items, each jacket buyer brings $46.36 of gross profit on $110 of sales, a 42.1% margin. That is still below 51.7%, but closer, and some of the jacket buyers are new to the shop and may return.

### The Tests

Before pricing a product low to draw customers, check:

- **Do its buyers buy other things?** If they come only for the deal, it brings costs, not customers.
- **Would they have come anyway?** Extra purchases by regular customers who would have visited regardless are not new profit.
- **Is it something customers compare?** A low price on an item customers know the price of builds a reputation for value; a low price on an obscure item does little.
- **Is it sustainable?** Stock limits and time limits keep the cost under control.

::: box cyu
1. A grocer sells bread at $3.00 that costs $3.40. Half of bread buyers also buy $12 of other goods at a 55% margin. Ignoring customers who would have come anyway, what is the gross profit per bread buyer?
2. Why should Priya count only the extra purchases of customers who came for the jacket?
3. Why is a well-known item a better choice for a low price than an unusual one?
:::

::: box terms
<dl><dt>Loss leader</dt> <dd>A product priced at or below cost to bring in customers who then buy other things.</dd></dl>
:::

::: box bip long "Sam's Answer to the Chain"
A chain café has opened across the street from Sam's cart. Its small latte is $4.50 for 12 ounces and its large $5.75 for 16. Sam sells one size, 12 ounces at $5.00. Several regulars have mentioned the chain's large size.

Sam considers three responses, using the budget figures from chapter 1: 24,000 drinks a year, $3.35 of contribution a drink and $42,000 of fixed costs.

**Cut to $4.50 to match the chain's small latte.** Contribution falls to $2.85 a drink. If Sam kept every customer, profit would be 24,000 &times; $2.85 &minus; $42,000 = $26,400, which is $12,000 below budget.

**Hold at $5.00.** If the chain took 10% of Sam's drinks, profit would be 21,600 &times; $3.35 &minus; $42,000 = $30,360. Holding beats cutting unless Sam loses more than 3,582 drinks, 14.9%.

**Hold at $5.00 and add a 16-ounce size at $5.75.** The large drink uses 40 cents more milk and coffee, so its variable cost is $2.05 and it contributes $3.70. Sam expects about 30% of customers to choose it.

::table Table 6.4 | Sam's coffee cart: three responses to the chain café
cols: l | n | n
head: | Drinks a year | Profit
row: Budget, before the chain opened | 24,000 | $38,400
row: Cut to $4.50, keep every customer | 24,000 | $26,400
row: Hold at $5.00, lose 10% of drinks | 21,600 | $30,360
row: Hold at $5.00 and add large at $5.75, lose 10% of drinks | 21,600 | $32,628
src: Source: Sam's coffee cart, a fictional business. In the last row, 30% of drinks are large.
::end

::figure fig6_2

Matching the chain is the worst choice even if it saved every customer. Adding the large size matches the chain's per-ounce price for the customers who want more coffee, and each large drink earns more than a regular. Sam keeps the $5.00 regular, adds the large and tells regulars the cart is still the fastest coffee on the street.

**Questions**

1. Show how Sam calculated the 3,582-drink loss at which holding at $5.00 would become worse than cutting to $4.50.
2. If no customers were lost and 30% chose the large size, what would profit be?
3. Using Figure 6.1, explain why Sam's position can survive next to the chain.
4. What should Sam track in the first two months to know whether the response worked?
:::

::: box tla long "Map Your Competitors"
Choose a business you know and its three or four closest rivals.

1. Collect each rival's public prices for two or three comparable products. Convert them to a unit price.
2. List what each price includes and any extra fees.
3. Draw a positioning map: price on one axis, the benefit customers care most about on the other.
4. Decide which position, premium, parity or economy, the business holds. Does its cost structure support it?
5. Pick one rival and suppose it cuts its price 10%. Calculate the cost of matching and how much of its sales the business could lose before not matching became worse.
6. Write two ways the business could respond without lowering its main price.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A business takes a premium, parity or economy price position. The position must match what it offers and what it costs to deliver. A positioning map shows where rivals sit. (6.1)
- Compare prices like for like: unit price, what is included, fees, terms and quality. Collecting rivals' public prices is normal; discussing future prices with them is not. (6.2)
- Matching a rival's cut costs margin on every sale. Not matching is no worse unless lost sales exceed the cut divided by the margin. A partial match aimed at customers most likely to switch often beats both. (6.3)
- Price wars lower profits for everyone. Respond with value or a limited response. Competitors may never agree on prices; price fixing is a serious violation of U.S. antitrust law. (6.4)
- A low-margin product earns its place if the extra purchases of customers it brings in make up the margin it gives away. Count only new purchases. (6.5)

</div>

### Multiple-Choice Questions

::mcq
1. A business with average quality and high costs wants an economy price position. What is the main problem?
   a) Economy positions need costs low enough to earn a profit at low prices.
   b) Economy positions are illegal in some markets.
   c) Customers never buy on price.
   d) Economy positions always lead to price wars.
2. A product line sells $500,000 a year. A rival cuts its prices by 4%. What does a full match cost in a year, on the same sales?
   a) $4,000
   b) $12,500
   c) $20,000
   d) $40,000
3. The line in question 2 has a 25% gross margin. How much of its sales could the business lose by not matching before it would be worse off than matching?
   a) 4%
   b) 16%
   c) 21%
   d) 25%
4. A cleaning firm charges $120 a visit. A rival charges $105 plus a $20 supply fee each visit. Which is true?
   a) The rival is $15 cheaper.
   b) The rival is $5 more expensive.
   c) They cost the same.
   d) The rival is $20 more expensive.
5. Which of these is lawful for a business owner?
   a) Agreeing with a rival to stop cutting prices
   b) Telling a rival at a trade event what discount you plan to offer next month
   c) Agreeing with rivals on a common delivery charge
   d) Checking rivals' public prices and setting your own independently
6. A shop sells a product at $1 below cost. Of the customers it brings in, 60% buy other items worth $10 at a 50% margin, and none of them would have come otherwise. What does each customer for the product add to gross profit?
   a) &minus;$1.00
   b) $4.00
   c) $2.00
   d) $5.00
7. Which situation best suits a premium price position?
   a) A product identical to rivals' with no extra service
   b) A service customers see as clearly faster and more reliable than rivals'
   c) A business whose costs are the lowest in its market
   d) A market where customers compare only on price
8. Why can a price war leave prices lower even after it ends?
   a) Costs always fall during a price war.
   b) The law requires prices to stay at the lowest level reached.
   c) Customers' reference prices fall, and they resist a return to the old prices.
   d) Price wars always end with one business leaving the market.
::end

### Short-Answer Questions

1. A rival cuts the price of a product that brings Hearth $8,000 a month in sales at a 60% gross margin by 10%. Calculate the cost of a full match and the share of sales Hearth could lose before not matching became worse. Then explain why the answer differs from Northgate's in section 6.3.
2. Using Table 6.1, explain to Sam why a customer might call the cart "expensive" while another calls it "good value," and what that means for Sam's price position.
3. A local bookstore sells new bestsellers at cost to draw customers. Describe how the owner could test whether this low price earns its place, and what figures to collect.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Now Chapter 7. Checking the numbers first.

_[Claude used Bash]_

**Claude created `ch07.md`**

```markdown
@chapter 7 | How Customers Respond to Price
@unit 2
@intro
Every price decision rests on a guess about how customers will respond. Raise the price and some customers buy less or leave; cut it and some buy more. Chapter 1 showed how much volume a price change can lose, or must gain, before profit changes. This chapter is about the other half of the question: how much volume a price change is actually likely to lose or gain.

It explains demand and the demand curve, measures how sensitive customers are to price, sets out what makes some customers more sensitive than others, and shows how to test a new price on a small scale and read the results honestly. It ends with Ledgerly, a small software firm, testing a higher subscription price.
@endintro

By the end of this chapter you will be able to:

- read a demand schedule and a demand curve;
- calculate price elasticity of demand and say whether demand is elastic or inelastic;
- explain why the price that brings in the most revenue is rarely the price that earns the most profit;
- name the factors that make customers more or less sensitive to price;
- design a safe price test and judge its results.

## 7.1 Demand and the Demand Curve

::: box kq
How does the amount customers buy change as the price changes?
:::

**Demand** is the amount customers will buy at each price. For almost every product, customers buy less as the price rises and more as it falls. A table of prices and the quantities customers would buy at each is a **demand schedule**. Drawn as a chart, it is a **demand curve**, which slopes down from left to right.

### Hearth's Sourdough

Rosa sells 900 sourdough loaves a month at $8.00. From her records of past price changes, a few weeks when she ran out early, and what she sees at the rival bakery, she estimates how many loaves she would sell at other prices.

::table Table 7.1 | Hearth's sourdough: estimated monthly demand, revenue and profit
cols: n | n | n | n | n
head: Price | Loaves | Revenue | Contribution | Line profit
row: $7.00 | 1,050 | $7,350 | $5,565 | $3,065
row: $7.50 | 980 | $7,350 | $5,684 | $3,184
row: $8.00 | 900 | $7,200 | $5,670 | $3,170
row: $8.50 | 830 | $7,055 | $5,644 | $3,144
row: $9.00 | 750 | $6,750 | $5,475 | $2,975
src: Source: Hearth Bakery, a fictional business; loaves at prices other than $8.00 are Rosa's estimates. Variable cost $1.70 a loaf; line fixed costs $2,500 a month; line profit is before shared overhead.
::end

::figure fig7_1

Three things stand out. Revenue is highest at the lowest prices, because Rosa sells so many more loaves. Contribution and line profit are highest at $7.50 and almost as high at $8.00 and $8.50: across that range, the loaves gained or lost roughly balance the change in price. And at $9.00, profit falls clearly. Rosa's current price is close to the best, and the estimates are not precise enough to say that $7.50 would really do better.

### Revenue Is Not Profit

The price that brings in the most revenue is usually lower than the price that earns the most profit, because each extra sale at a lower price also brings its own variable cost. A business that judges prices by revenue will tend to price too low. Always judge a price by contribution or profit.

::: box cyu
1. Using Table 7.1, by how much does revenue fall, and by how much does contribution change, if Rosa moves from $8.00 to $8.50?
2. Why does a demand curve slope down?
3. A manager says, "Our best price is the one that maximizes sales revenue." Using Table 7.1, explain what is wrong.
:::

::: box terms
<dl><dt>Demand schedule</dt> <dd>A table of prices and the quantities customers would buy at each.</dd>
<dt>Demand curve</dt> <dd>A chart of a demand schedule, showing the quantity customers would buy at each price.</dd></dl>
:::

## 7.2 Price Sensitivity: Elasticity

::: box kq
How can a business measure how strongly customers respond to a price change?
:::

**Price elasticity of demand** measures how much the quantity sold changes, in percent, for each percent change in price:

::formula Price elasticity = Percentage change in quantity &divide; Percentage change in price

Because quantity moves the opposite way to price, elasticity is a negative number. People often drop the minus sign and talk about its size.

### The Midpoint Method

A percentage change depends on the starting point: going from $8.00 to $8.50 is a 6.25% rise, but going back from $8.50 to $8.00 is a 5.9% fall. To get the same answer in both directions, the **midpoint method** measures each change against the average of the two values.

For Rosa's move from $8.00 to $8.50:

- Change in quantity: (830 &minus; 900) &divide; 865 = &minus;8.09%
- Change in price: ($8.50 &minus; $8.00) &divide; $8.25 = +6.06%
- Elasticity: &minus;8.09% &divide; 6.06% = &minus;1.34

### Elastic and Inelastic Demand

- **Elastic demand** (elasticity larger than 1 in size): quantity changes by a larger percentage than price. A price rise lowers revenue.
- **Inelastic demand** (smaller than 1): quantity changes by a smaller percentage than price. A price rise raises revenue.
- **Unit elastic** (exactly 1): revenue does not change. Rosa's move from $7.00 to $7.50 has an elasticity of about &minus;1.0, and her revenue is $7,350 at both prices.

Rosa's sourdough demand is elastic around $8.00: a 6% rise loses 8% of loaves, and revenue falls. That does not settle whether the rise pays, because each remaining loaf earns more.

### Elasticity and Profit

Chapter 1 gave the test that matters for profit: a price rise pays if the share of units lost is smaller than the price increase divided by the new contribution margin per unit. For sourdough at $8.50, that is $0.50 &divide; $6.80 = 7.35%. Rosa expects to lose 70 of 900 loaves, 7.78%, a little more than that, so the rise would lower profit slightly, as Table 7.1 shows.

The lesson is that demand can be elastic and a price rise still pay, or demand inelastic and a price cut still lose money. The deciding numbers are the contribution margin and the volume change, not elasticity alone. Elasticity is useful mainly for describing how sensitive customers are, and for comparing products, customer groups and times of year.

::: box cyu
1. Sam raises the latte price from $5.00 to $5.50, and drinks fall from 24,000 to 22,800 a year. Using the midpoint method, what is the elasticity? Is demand elastic or inelastic?
2. Does Sam's revenue rise or fall? Does profit rise or fall? (Variable cost $1.65 a drink; fixed costs $42,000.)
3. Why do business owners often find their products less elastic than they feared?
:::

::: box terms
<dl><dt>Price elasticity of demand</dt> <dd>The percentage change in quantity sold divided by the percentage change in price.</dd>
<dt>Midpoint method</dt> <dd>Measuring percentage changes against the average of the starting and ending values, so the answer is the same in both directions.</dd>
<dt>Elastic demand</dt> <dd>Demand that changes by a larger percentage than price; elasticity larger than 1 in size.</dd>
<dt>Inelastic demand</dt> <dd>Demand that changes by a smaller percentage than price; elasticity smaller than 1 in size.</dd></dl>
:::

## 7.3 What Makes Customers Price-Sensitive

::: box kq
Why are some customers far more sensitive to price than others?
:::

The same product can face elastic demand from one customer and inelastic demand from another. The main factors are well established.

- **Substitutes.** The more alternatives customers know of, and the more alike they are, the more sensitive customers are. A unique product faces less sensitive buyers.
- **Ease of comparison.** When prices are easy to compare, as for standard goods sold online, sensitivity is high. When comparison is hard, as for custom work, it is lower.
- **Share of spending.** Customers watch the price of large or frequent purchases more closely than small, occasional ones. A rise of 10% on a pack of pens draws less attention than 10% on rent.
- **Who pays.** Customers spending someone else's money, such as an employer's, are less sensitive.
- **Importance and risk.** When failure would be costly, as for a wedding, a safety part or medical care, customers focus on quality more than price.
- **Switching costs.** Customers who would need to retrain, move data or rebuild a relationship to switch are less sensitive.
- **Urgency.** Customers who need something now, such as a same-day repair, care less about price than those who can wait.

These factors explain why the same business can price differently for different situations. Ridgeway Print in chapter 4 charged more for rush jobs and design-heavy work, where customers were less sensitive, and held its price on simple jobs, where the online printer made comparison easy.

::: box cyu
1. Rank these from least to most price-sensitive, and explain: a family buying a refrigerator; a company buying printer paper; a bride buying a wedding dress.
2. Why might a business customer be less sensitive to a price rise on a software tool it has used for three years than on one it bought last month?
3. A plumber charges more for weekend emergency call-outs. Which factor explains why customers accept it?
:::

::: box terms
<dl><dt>Substitute</dt> <dd>A different product that meets the same need, which customers can switch to if the price rises.</dd>
<dt>Switching cost</dt> <dd>The time, money or effort a customer must spend to change from one supplier or product to another.</dd></dl>
:::

## 7.4 Testing a Price Safely

::: box kq
How can a business find out how customers will respond to a new price without risking the whole business?
:::

Estimates, surveys and elasticity figures are guides. A **price test**, in which some customers see a different price and the business measures what they do, is the best evidence. Done carefully, it limits the risk to a small part of sales.

### Ways to Test

- **New customers only.** Offer the new price to new customers while existing customers keep theirs. This protects relationships and suits subscriptions and services.
- **One location or channel.** A business with several shops, or that sells both in a shop and online, can change the price in one and compare with the others.
- **Alternate periods.** Change the price in alternate weeks and compare. This suits small businesses with steady demand but is affected by weather, holidays and events.
- **One product.** Change the price of one product in a range and watch both its sales and those of similar products.
- **Quotes.** For custom work, raise the rate on some new quotes and track how many are accepted.

### Rules for a Fair Test

1. **Change one thing.** If the price and the packaging change together, the result cannot be explained.
2. **Keep a comparison.** Measure the same thing for customers who did not see the new price, in the same period.
3. **Decide in advance what counts as success.** Write down the profit test from chapter 1 before the test starts.
4. **Run it long enough.** Include several weeks and enough sales that a few unusual days do not decide the result.
5. **Measure profit, not just sales.** Use contribution, as in section 7.1.
6. **Be honest with customers.** Every price shown must be a real price the customer can pay. Do not invent former prices or fake discounts (chapter 13).

When selling goods to business customers who compete with one another, U.S. law limits charging them different prices for the same goods where this harms competition, with exceptions such as differences in the cost of serving them or meeting a rival's price in good faith. The FTC explains this in its guidance on price discrimination. A test on business buyers of goods should be checked with a lawyer. This is not legal advice.

::: box cyu
1. A gym wants to test raising its monthly fee from $45 to $50. Design a test that protects its current members.
2. Why is testing a new price in alternate weeks riskier in December than in March?
3. Before a test, a shop writes down: "The price rise succeeds if we lose fewer than 12% of units." Why is writing this down in advance useful?
:::

::: box terms
<dl><dt>Price test</dt> <dd>Showing some customers a different price and comparing what they do with customers who saw the usual price.</dd>
<dt>Control group</dt> <dd>The customers, places or periods in a test that keep the usual price, used for comparison.</dd></dl>
:::

## 7.5 Reading the Results

::: box kq
How should a business read the results of a price test, and what can mislead it?
:::

### Sam's Cold Brew Test

Chapter 5 left Sam selling cold brew at $5.00. To test a higher price, Sam alternates $5.00 and $5.50 by week over eight summer weeks, with similar weather in each pair of weeks.

::table Table 7.2 | Sam's coffee cart: cold brew test, average daily cups
cols: l | n | n
head: | $5.00 weeks | $5.50 weeks
row: Pair 1 | 38 | 37
row: Pair 2 | 42 | 39
row: Pair 3 | 40 | 41
row: Pair 4 | 44 | 39
total: Total | 164 | 156
row: Contribution per cup | $3.80 | $4.30
total: Contribution (total of daily averages) | $623.20 | $670.80
src: Source: Sam's coffee cart, a fictional business. Variable cost $1.20 a cup.
::end

At $5.50, Sam sold 4.9% fewer cups, well under the 11.6% that the profit test allows ($0.50 &divide; $4.30). Contribution was 7.6% higher. Sam moves cold brew to $5.50.

### What Can Mislead

- **Too little data.** With small numbers, chance alone can produce a difference. In Sam's test, one pair of weeks went the other way. Run tests long enough that a single odd week cannot decide the result.
- **Other changes at the same time.** Weather, holidays, a rival's sale or a local event can swamp the effect of price. Compare like periods.
- **Short-run effects.** Customers may react strongly at first and settle down, or tolerate a rise at first and drift away later. For repeat purchases and subscriptions, keep watching after the test ends.
- **Only the first purchase.** A higher price may win as many first sales but lose more customers later. The Business in Practice case shows this.

::: box cyu
1. Using Table 7.2, check that cups fell by 4.9% and contribution rose by 7.6% at $5.50.
2. If the $5.50 weeks had sold only 140 cups in total, would the rise still pay? Show the test.
3. Name one event that could have made Sam's test misleading, and how Sam could check for it.
:::

::: box terms
<dl><dt>Sample size</dt> <dd>The number of sales, customers or periods a test is based on; larger samples make chance differences less likely to mislead.</dd></dl>
:::

::: box bip long "Ledgerly Tests a Higher Price"
Ledgerly, the small software firm from Book 1, sells a bookkeeping subscription for $30 a month. Running the service for each customer, hosting and support, costs about $5.40 a month, so each subscriber contributes $24.60. New customers start with a free trial, and about 18% of trial users go on to pay.

Ledgerly's team believes the product is underpriced and runs a test. For eight weeks, half of new trial users see $36 a month and half see $30. Existing customers keep their price. Each half has 1,000 trial users.

::table Table 7.3 | Ledgerly: results of the eight-week test
cols: l | n | n
head: | $30 a month | $36 a month
row: Trial users | 1,000 | 1,000
row: Became paying customers | 180 (18%) | 160 (16%)
row: Contribution per customer per month | $24.60 | $30.60
total: Monthly contribution from new customers | $4,428 | $4,896
src: Source: Ledgerly, a fictional business.
::end

At first the higher price looks like a clear win: 10.6% more monthly contribution from each group of trial users. The team almost moves every new customer to $36.

The finance manager asks one more question: do customers at $36 stay as long? Ledgerly keeps watching both groups for six more months. Customers at $30 cancel at about 4% a month, so on average they stay about 25 months and contribute about $24.60 &times; 25 = $615 over their lifetime. Customers at $36 cancel at about 5% a month, staying about 20 months and contributing about $612.

::table Table 7.4 | Ledgerly: value of each trial user, counting how long customers stay
cols: l | n | n
head: | $30 a month | $36 a month
row: Share of trial users who pay | 18% | 16%
row: Lifetime contribution per paying customer | $615 | $612
total: Lifetime contribution per trial user | $110.70 | $97.92
src: Source: Ledgerly, a fictional business. Average lifetime is estimated as 1 &divide; monthly cancellation rate; money received in later months is not adjusted for timing.
::end

Counting how long customers stay, the higher price earns less per trial user. Ledgerly keeps $30 for now and plans a new test at $33, along with work on why the higher-priced customers cancelled sooner.

**Questions**

1. Show how Ledgerly calculated $4,428 and $4,896, and the 10.6% difference.
2. Show how the lifetime figures of $615 and $612 were estimated.
3. If customers at $36 had cancelled at 4.5% a month instead of 5%, would the higher price have won? Show your working.
4. Why did the first eight weeks of results mislead, and what does this suggest about testing subscription prices?
:::

::: box tla long "Plan a Price Test"
Choose one product or service from a business you know.

1. State the current price, variable cost and contribution per unit, and the test price.
2. Using chapter 1, write down the most volume the business could lose (or must gain) for the new price to pay.
3. Choose a test method from section 7.4 and say why it suits this business.
4. Define the control group, the length of the test and the number of sales you expect in each group.
5. List anything else that could change during the test, and how you will allow for it.
6. Describe what you will measure after the test ends to check that customers stay.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A demand schedule lists the quantity customers would buy at each price; the demand curve slopes down. The price that maximizes revenue is usually lower than the one that maximizes profit. (7.1)
- Price elasticity is the percentage change in quantity divided by the percentage change in price, best measured by the midpoint method. Demand is elastic above 1 and inelastic below 1, but whether a price change pays depends on contribution margin and the volume change. (7.2)
- Customers are more price-sensitive when substitutes are many and easy to compare, the purchase is large or frequent, and they pay themselves. They are less sensitive when the purchase matters greatly, switching is costly or the need is urgent. (7.3)
- A price test shows some customers a different price and compares them with a control group. Change one thing, set the success test in advance, run long enough, measure profit and keep every price real. (7.4)
- Read results with care: small samples, other events and short-run reactions can mislead. For repeat purchases, measure how long customers stay. (7.5)

</div>

### Multiple-Choice Questions

::mcq
1. A price rises from $10 to $11, and units sold fall from 100 to 90. Using the midpoint method, what is the price elasticity of demand?
   a) &minus;0.90
   b) &minus;1.11
   c) &minus;1.00
   d) &minus;0.10
2. Demand for a product is inelastic. What happens to revenue if the price rises?
   a) It falls.
   b) It stays the same.
   c) It rises.
   d) It cannot be known without costs.
3. A product's price rises by $0.10 to a new contribution margin of $0.50. What is the most volume it can lose, in percent, for the rise to pay?
   a) 10%
   b) 25%
   c) 16.7%
   d) 20%
4. Which customer is likely to be least price-sensitive?
   a) A household buying standard light bulbs online
   b) A business whose machine has broken and needs a part today
   c) A student comparing textbook prices
   d) A restaurant buying cooking oil by the case
5. Which is the best control group for a test of a new price shown to new customers of a subscription service?
   a) Existing customers who signed up years ago
   b) New customers in the same period who see the usual price
   c) New customers from last year
   d) Customers of a rival
6. A test shows sales fell 5% after a 10% price rise, but a major local event happened during the test weeks. What is the main risk?
   a) The event may have changed sales, so the 5% may not be caused by the price.
   b) Elasticity cannot be measured in percent.
   c) The test was too long.
   d) The price was not real.
7. Rosa's estimates show the most revenue at $7.00 and $7.50 but the most contribution at $7.50. What does this show?
   a) Revenue and profit always peak at the same price.
   b) Elasticity is always 1.
   c) Revenue is the right measure for pricing.
   d) Profit can peak at a different price from revenue, so price should be judged by contribution.
8. A subscription test at a higher price brings slightly fewer sign-ups but more monthly contribution. What should be checked before adopting it?
   a) Whether customers at the higher price stay as long
   b) Whether revenue is higher in the first week
   c) Whether the price is a round number
   d) Whether rivals have the same price
::end

### Short-Answer Questions

1. Using Table 7.1, calculate the midpoint elasticity for a move from $7.50 to $8.00. Is demand elastic in that range? Explain why Rosa might still keep $8.00.
2. A consultant raises her rate on new quotes from $120 to $135 an hour. Before the change, 60% of quotes were accepted; after, 52%. Her variable cost is $15 an hour. Is she better off per quote sent, assuming each quote is for 20 hours? Show your working.
3. Explain to a business owner who wants to "just raise prices and see what happens" why a planned test is better, and what the plan should include.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

The fresh-reader test for Chapters 6 and 7 is running. Meanwhile, checking the page layout.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude shared: Pricing-and-Profit-Made-Clear-round4.pdf, Margin-and-Model-backup.zip**

Round 4 is done, and Unit 2 is complete. `Pricing-and-Profit-Made-Clear-round4.pdf` is now 115 pages.

**New in this round:**
- **Chapter 6, Pricing Against Competitors:** it covers premium, parity and economy price positions, with a map of where Sam sits against nearby rivals. It shows how to compare prices fairly, and how to decide whether to match, beat or ignore a rival's cut, using a quick rule for how many sales you can lose. It also covers price wars, the price-fixing line, and when a low-margin product earns its place. The case study is Sam's answer to a chain café that opens across the street.
- **Chapter 7, How Customers Respond to Price:** it covers demand, price sensitivity (elasticity) and what makes customers more or less sensitive. It shows how to test a price safely and read the results, using Sam's cold brew test. The case study is Ledgerly testing a higher subscription price: the higher price looks like a win until you count how long customers stay.
- **Unit 2 Review:** it includes a case where Harbor prices a new wall fixture from its cost, its value to customers, its rivals and its estimated demand.

**Checks:**
- Every number passes its check script.
- The price-fixing definition matches the FTC's own wording.
- The fresh reader found no arithmetic errors. I fixed what it did flag: places where the text contradicted itself, unclear examples, and two absolute claims ("price wars hurt everyone") that I softened.
- On its advice, I cut a sentence about "signalling" to rivals, because it sat too close to price fixing. I added a note that the partial-match example needs the price-discrimination check from Chapter 7.

**Length:** the book is on course for about 290 pages, above your 275, with nothing added for length.

There are no near-empty pages and no headings left alone at the bottom of a page. `Margin-and-Model-backup.zip` is updated. Next is Unit 3: Chapter 8 (pricing services and your time) and Chapter 9 (tiers, bundles and subscriptions).

## Human

mext

## Assistant

Round 5: Chapters 8 and 9, which open Unit 3. Checking the numbers first.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch08.md`**

```markdown
@chapter 8 | Pricing Services and Your Time
@unit 3
@intro
A service business sells time and skill. It has no product on a shelf, so its prices cannot start from the cost of goods. Its main cost is the time of the people who do the work, and the hardest part of pricing is that much of that time can never be billed. A consultant who charges $100 an hour does not earn $100 for every hour worked, because some hours go to selling, admin, learning and waiting between jobs.

This chapter shows how to build an hourly rate from the income and costs it must cover, why the share of time that can be billed matters as much as the rate, and how to price by the project and by monthly retainer. It ends by comparing the models, so a service business can choose the one that fits each kind of work. Maria's design studio runs through the chapter.
@endintro

By the end of this chapter you will be able to:

- build an hourly rate from target pay, business costs and billable hours;
- calculate utilization and show how it changes the rate a business needs;
- price a fixed-fee project with an estimate, a contingency and clear scope;
- set up a retainer and calculate its effective hourly rate;
- compare hourly, project, retainer and value pricing and choose between them.

## 8.1 Building an Hourly Rate

::: box kq
What hourly rate does a service business need to cover its costs and pay its owner?
:::

An hourly rate has to pay for three things: the owner's or staff's pay, the costs of running the business, and the variable costs of doing each hour of work. It is earned only on **billable hours**, the hours a client pays for. So the rate is built from the bottom up:

::formula Hourly rate = (Target pay + Yearly fixed costs) &divide; Billable hours a year + Variable cost per billable hour

The target pay is what the owner needs to earn, or what staff cost (chapter 2). It is set before profit; a business that wants profit on top adds it to the target.

### Maria's Rate

Maria runs her design studio alone. Book 1 gave her costs: $3,400 a month of fixed costs, $40,800 a year, for software, a shared office, insurance and the rest, and about $10 of software and supplies for each billable hour. She wants to pay herself $60,000 a year, $5,000 a month.

She works 48 weeks a year, 40 hours a week: 1,920 hours. About 60% of those hours are billable; the rest go to finding clients, quoting, invoicing and learning.

::table Table 8.1 | Maria's design studio: building an hourly rate
cols: l | n
head: | Per year
row: Target pay | $60,000
row: Fixed costs ($3,400 &times; 12) | $40,800
sub: Amount to cover | $100,800
row: Hours worked (48 weeks &times; 40) | 1,920
row: Billable hours (60%) | 1,152
row: Amount to cover per billable hour | $87.50
row: Variable cost per billable hour | $10.00
total: Hourly rate needed | $97.50
src: Source: Maria's design studio, a fictional business; costs from Book 1, chapter 7.
::end

Maria charges $100 an hour, a little above the $97.50 she needs. At 1,152 billable hours, she earns 1,152 &times; $90 &minus; $40,800 = $62,880 a year, slightly above her target.

### Rates Built From the Market

Many service providers set their rate by looking at what others charge. That is a useful check, as chapter 6 showed, but not a starting point. Two designers charging the same $100 can have very different costs and billable hours. The built-up rate shows whether a market rate will actually pay the bills.

::: box cyu
1. A bookkeeper wants to earn $45,000 a year, has $18,000 of yearly fixed costs, works 1,800 hours and bills 65% of them. Her variable cost is $8 per billable hour. What hourly rate does she need?
2. Why does Maria divide by billable hours and not by hours worked?
3. Maria wants $10,000 a year of profit on top of her pay. How does the rate change?
:::

::: box terms
<dl><dt>Billable hours</dt> <dd>The hours of work a client pays for.</dd>
<dt>Target pay</dt> <dd>The yearly pay an owner or staff member needs, used as a cost when building a rate.</dd></dl>
:::

## 8.2 Billable Hours and Utilization

::: box kq
Why does the share of time that can be billed matter as much as the hourly rate?
:::

**Utilization** is the share of available hours that are billed:

::formula Utilization = Billable hours &divide; Hours worked

Maria's utilization is 60%. For people who sell their time, it is one of the most important numbers in the business, because every hour that is not billed has to be paid for by the hours that are.

### The Rate Depends on Utilization

Table 8.2 shows the rate Maria would need at three levels of utilization, and the income she would earn at $100 an hour.

::table Table 8.2 | Maria's design studio: utilization, rate and income
cols: l | n | n | n
head: | 50% | 60% | 70%
row: Billable hours a year | 960 | 1,152 | 1,344
row: Rate needed for $60,000 of pay | $115.00 | $97.50 | $85.00
total: Income at $100 an hour | $45,600 | $62,880 | $80,160
src: Source: Table 8.1. Income is billable hours &times; ($100 &minus; $10) &minus; $40,800.
::end

::figure fig8_1

A ten-point fall in utilization costs Maria more than $17,000 a year at the same rate. To earn the same income at 50% as at 60%, she would need to charge $115, 18% more. Raising utilization is often easier than raising the rate.

### Raising Utilization

- **Cut non-billable work.** Templates for quotes, simple invoicing and fewer meetings free hours.
- **Bill for all the work.** Revisions, calls and travel that clients ask for are work; many providers forget to bill them.
- **Fill gaps.** A steady base of repeat clients and retainers (section 8.4) fills the quiet weeks.
- **Do not aim for 100%.** Every service business needs time to find clients, learn and rest. Owners who work alone rarely bill more than about two-thirds of their hours for long.

::: box cyu
1. A consultant works 1,900 hours a year and bills 1,140. What is her utilization?
2. Using Table 8.2, how much more would Maria earn a year if she raised utilization from 60% to 70% at $100 an hour?
3. Why is utilization of 100% neither possible nor desirable for an owner who works alone?
:::

::: box terms
<dl><dt>Utilization</dt> <dd>Billable hours divided by hours worked; the share of working time that clients pay for.</dd></dl>
:::

## 8.3 Project Pricing

::: box kq
How should a service business set a fixed price for a whole project?
:::

Many clients prefer a fixed price for a defined piece of work, a **project price**, because they know the cost in advance. The provider takes on the risk that the work takes longer than expected, and keeps the gain if it takes less.

### Building a Project Price

1. **Define the scope.** List what is included, how many rounds of changes, and what is not included.
2. **Estimate the hours** for each part, using records of similar past jobs.
3. **Price the hours** at the business's hourly rate.
4. **Add a contingency**, an allowance for the hours that always run over. The less certain the work, the larger it should be.
5. **Check the value.** If the work is worth much more to the client, the price can reflect it (chapter 5).

### Maria's Website Builds

In Book 1, Maria charged $6,750 to build a client's website. Her estimate was 60 hours, $6,000 at $100 an hour, plus a contingency of 12.5%, $750.

How well the price works depends on the hours the build really takes. Each billable hour costs Maria $10 in software and supplies.

::table Table 8.3 | Maria's design studio: one $6,750 website build at different actual hours
cols: n | n | n
head: Actual hours | Contribution | Contribution per hour
row: 50 | $6,250 | $125.00
row: 60 | $6,150 | $102.50
row: 70 | $6,050 | $86.43
row: 80 | $5,950 | $74.38
src: Source: Maria's design studio, a fictional business. Contribution is $6,750 minus $10 per hour worked.
::end

If the build takes up to 67.5 hours, Maria earns at least the $90 an hour that hourly billing would give her. Beyond that, the fixed price pays her less than her hourly rate would have. Keeping records of actual hours on every project is what makes the next estimate better.

### Managing Scope

The biggest risk in project pricing is **scope creep**: the client asks for more as the work goes on. The quote's list of what is included protects the provider. When the client asks for something outside it, the provider prices it as a **change order**. If a client adds eight extra pages, each about three hours of work, the change order is 8 &times; 3 &times; $100 = $2,400, agreed before the work starts.

::: box cyu
1. A project is estimated at 40 hours at $90 an hour. The provider adds a 15% contingency. What is the project price?
2. Using Table 8.3, why does Maria earn more per hour on a build that goes well than she would by billing hourly?
3. A client asks Maria for "a few small extra changes" after the second round of revisions. What should Maria do?
:::

::: box terms
<dl><dt>Project price</dt> <dd>A fixed price for a defined piece of work, set before the work starts.</dd>
<dt>Contingency</dt> <dd>An allowance added to an estimate for work or costs that are likely but cannot be predicted exactly.</dd>
<dt>Scope creep</dt> <dd>The gradual growth of a project beyond what was agreed, often without extra pay.</dd>
<dt>Change order</dt> <dd>An agreed addition to a project's scope, with its own price, made before the extra work starts.</dd></dl>
:::

## 8.4 Retainers

::: box kq
How does a monthly retainer work, and when does it suit the provider and the client?
:::

A **retainer** is a fixed monthly fee for ongoing work or availability. A common form buys a set number of hours each month, with extra hours charged separately. Clients get priority and a predictable bill. Providers get steady income that fills their calendar and makes the business easier to plan.

### The Effective Rate

A retainer's **effective hourly rate** is the fee divided by the hours actually worked. A retainer of $2,000 a month for up to 20 hours gives an effective rate of:

- $125 an hour if the client uses 16 hours;
- $100 an hour if the client uses all 20;
- $83.33 an hour if the provider gives 24 hours without charging the extra 4.

The last line is the common mistake. A retainer only works if the provider tracks hours and charges for extra work as agreed.

### Unused Hours

Retainers must say what happens to hours the client does not use. The usual choices are that unused hours expire at month end, or that a limited number roll over to the next month. Expiring hours protect the provider's calendar; rolling hours feel fairer to clients. Either is fine if it is written down.

::: box cyu
1. A client pays a $1,500 retainer and uses 12 hours in a month. What is the effective hourly rate?
2. Why should a retainer contract say what happens to unused hours?
3. Give one reason a client might prefer a retainer to paying by the hour, even if it costs slightly more on average.
:::

::: box terms
<dl><dt>Retainer</dt> <dd>A fixed monthly fee for ongoing work or availability, often covering a set number of hours.</dd>
<dt>Effective hourly rate</dt> <dd>The total fee for a piece of work divided by the hours actually spent on it.</dd></dl>
:::

## 8.5 Choosing a Pricing Model

::: box kq
Which pricing model suits which kind of service work?
:::

Each model shares risk differently between provider and client and rewards different behavior.

::table Table 8.4 | Four ways to price service work
cols: l | l | l | l
head: Model | Who carries the risk of overruns | Rewards | Suits
row: Hourly | Client | More hours, not faster work | Unclear or changing work; advice by the hour
row: Project | Provider | Working efficiently | Defined work the provider has done before
row: Retainer | Shared, within the hours set | Steady, ongoing work | Regular clients with ongoing needs
row: Value | Provider | Results the client values | Work with a large, clear benefit (chapter 5)
src: Source: Margin & Model summary.
::end

Most service businesses use more than one. Maria bills new clients with unclear needs by the hour, quotes project prices for website builds she knows well, keeps two regular clients on retainers and prices large brand projects by value, as she did for Brightside Dental in chapter 5. The choice for each client depends on how well the work can be defined, how often it recurs and how much it is worth.

### The Trouble With Hourly Pricing

Hourly billing is the simplest model, but it pays more for slower work. A provider who gets faster with experience earns less for the same job, unless the rate rises. Clients also dislike open-ended bills. Moving well-understood work to project prices, and ongoing work to retainers, lets an experienced provider keep the gains from working efficiently.

::: box cyu
1. A plumber prices emergency repairs by the hour and bathroom fittings by the project. Why does each model suit its work?
2. Why does hourly billing reward slower work?
3. Which model would you suggest for a bookkeeper who does the same monthly accounts for a client every month? Why?
:::

::: box terms
<dl><dt>Pricing model</dt> <dd>The way a business charges for its work, such as by the hour, by the project, by monthly retainer or by value.</dd></dl>
:::

::: box bip long "Moving a Client to a Retainer"
Maria's longest-standing client, a property management firm, pays by the hour. Over the past year it used 216 hours, an average of 18 a month, but the hours swung from 8 in a quiet month to 30 in a busy one. The swings make Maria's calendar hard to plan, and in busy months other clients wait.

::table Table 8.5 | Maria's property management client: hours over the past year
cols: l | n | n | n | n | n | n
head: | Jan | Feb | Mar | Apr | May | Jun
row: Hours | 12 | 18 | 25 | 8 | 20 | 30
head: | Jul | Aug | Sep | Oct | Nov | Dec
row: Hours | 15 | 22 | 10 | 18 | 16 | 22
src: Source: Maria's design studio, a fictional business. Total 216 hours.
::end

At $100 an hour, the client paid $21,600 last year. Maria proposes a retainer: $1,800 a month for up to 20 hours, with priority scheduling, and extra hours at $95. Unused hours expire at month end.

On last year's pattern, the client would pay 12 &times; $1,800 = $21,600 in retainer fees plus 19 extra hours in the four months above 20 hours, 19 &times; $95 = $1,805, a total of $23,405. Maria's effective rate would be $23,405 &divide; 216 = $108.36 an hour. The client would pay 8.4% more than last year.

The firm's manager hesitates at the higher total. Maria points out what the firm gains: a fixed monthly bill that is easy to budget, priority in busy months, and a lower rate on extra hours. In quiet months, she says, the firm would pay for hours it did not use, 43 hours over last year.

They agree on $1,700 a month for up to 20 hours. On last year's pattern, that comes to $22,205 a year, about $105 an hour. Maria gets steadier income and a calendar she can plan around; the client gets predictability and priority.

**Questions**

1. Show how the 19 extra hours and the $23,405 total were calculated from Table 8.5.
2. Calculate Maria's effective hourly rate under the agreed $1,700 retainer, on last year's hours.
3. If next year the client used 20 hours every month, what would the $1,700 retainer pay Maria per hour?
4. What risk does Maria take on with the retainer, and what in the agreement limits it?
:::

::: box tla long "Build a Service Rate and Test It"
Choose a service business you know, or your own work if you sell your time.

1. Set a target pay and list the business's yearly fixed costs.
2. Count the hours worked in a year and estimate the share that is billed.
3. Calculate the hourly rate needed, as in Table 8.1, including any variable cost per hour.
4. Recalculate at utilization 10 points higher and 10 points lower. How sensitive is the rate?
5. Pick one regular piece of work and price it as a project, with an estimate and a contingency. Pick one regular client and design a retainer.
6. Compare the effective hourly rate under each model with the rate in step 3.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- An hourly rate must cover target pay and fixed costs, spread over billable hours, plus the variable cost of each billable hour. Check market rates, but build the rate from the business's own costs. (8.1)
- Utilization, billable hours divided by hours worked, matters as much as the rate. A lower utilization needs a higher rate for the same income. (8.2)
- A project price is an estimate of hours at the hourly rate plus a contingency, for a defined scope. The provider carries the risk of overruns; extra work is priced as a change order. (8.3)
- A retainer is a monthly fee, often for a set number of hours. Its effective rate depends on hours actually used, so track hours and charge extra work as agreed. (8.4)
- Hourly, project, retainer and value pricing share risk and reward differently. Most service businesses use several, matched to how well defined, how regular and how valuable each piece of work is. (8.5)

</div>

### Multiple-Choice Questions

::mcq
1. A designer wants $50,000 of pay, has $30,000 of yearly fixed costs and bills 1,000 hours a year. Ignoring variable costs, what hourly rate does she need?
   a) $50
   b) $65
   c) $80
   d) $100
2. A consultant works 1,600 hours and bills 1,200. What is her utilization?
   a) 133%
   b) 25%
   c) 60%
   d) 75%
3. A project is estimated at $4,000 of hours. The provider adds a 15% contingency. What is the project price?
   a) $4,150
   b) $4,600
   c) $4,000
   d) $4,700
4. A retainer costs $3,000 a month. The client uses 25 hours. What is the effective hourly rate?
   a) $75
   b) $100
   c) $120
   d) $150
5. Which pricing model puts the risk of a job running over mainly on the client?
   a) Hourly
   b) Project
   c) Value
   d) A retainer with unlimited hours
6. What usually happens to the hourly rate a business needs when its utilization falls?
   a) It falls.
   b) It stays the same.
   c) It rises.
   d) It depends only on market rates.
7. A client asks for work outside a project's agreed scope. What should the provider do?
   a) Do the work free to keep the client happy.
   b) Add it to the next invoice without telling the client.
   c) Refuse all extra work.
   d) Agree a change order with its own price before starting.
8. Which work best suits a project price?
   a) A first meeting to explore a client's unclear problem
   b) A type of website the provider has built many times
   c) Emergency repairs of unknown size
   d) Advice by phone whenever the client calls
::end

### Short-Answer Questions

1. A photographer charges $150 an hour and thinks she earns $150 for every hour she works. She works 2,000 hours a year, bills 900, has $36,000 of fixed costs and $15 of costs per billable hour. Calculate her yearly income and her income per hour worked.
2. Maria is asked to quote a website build like those in Table 8.3, but for a client who changes their mind often. How should she change her quote?
3. Explain to a new freelancer why raising utilization from 50% to 60% may do more for her income than raising her rate by 10%. Use made-up numbers.

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch09.md`**

```markdown
@chapter 9 | Tiers, Bundles and Subscriptions
@unit 3
@intro
A single price fits no one exactly. Some customers would happily pay more for extra features or service; others walk away because the price is a little too high for what they need. Offering several versions at different prices lets each customer choose the one that fits, and lets the business earn more from those who value it most without losing those who value it less.

This chapter covers three ways of doing that. **Tiers** offer good, better and best versions of a product. **Bundles** sell two or more products together for one price. **Subscriptions** charge a regular fee for continuing access. Each can raise profit, and each can lower it if the numbers are not checked. The chapter uses Ledgerly's software plans, Sam's coffee and pastries, and a bread club at Hearth Bakery.
@endintro

By the end of this chapter you will be able to:

- design a good-better-best set of tiers and calculate average revenue and contribution per customer;
- explain how the top tier makes the middle one look reasonable, and how a weak tier design causes customers to trade down;
- decide whether a bundle discount pays, allowing for customers who would have bought both anyway;
- calculate monthly recurring revenue, cancellation rate, customer lifetime value and payback on the cost of winning a customer;
- judge whether a discount for paying a year in advance is worth offering.

## 9.1 Good, Better, Best

::: box kq
Why offer several versions of a product at different prices, and how is the result measured?
:::

Customers differ in what they need and what they will pay. **Tiered pricing** offers a small number of versions, usually three, each with more features or service than the one below and a higher price. Each customer picks the tier that fits, so the business earns more from customers who value more and still sells to customers who value less.

### Ledgerly's Plans

Ledgerly, the bookkeeping software firm from chapter 7, sold one plan at $30 a month. It replaces that plan with three:

::table Table 9.1 | Ledgerly: three plans
cols: l | n | n | n | n
head: Plan | Price a month | Cost to serve | Contribution | Share of customers
row: Basic: one user, core bookkeeping | $15 | $3.00 | $12.00 | 30%
row: Standard: three users, payroll and reports | $30 | $5.40 | $24.60 | 55%
row: Plus: unlimited users, priority support, advisor access | $60 | $9.00 | $51.00 | 15%
src: Source: Ledgerly, a fictional business. Shares of customers are from the first six months after launch.
::end

Two averages measure the result. **Average revenue per customer** is 30% &times; $15 + 55% &times; $30 + 15% &times; $60 = $30.00 a month, the same as before. Average contribution per customer is 30% &times; $12.00 + 55% &times; $24.60 + 15% &times; $51.00 = $24.78, slightly more than the old $24.60.

The gain is not mainly in the averages. The $15 plan brings in small businesses that would not pay $30, and the $60 plan earns more from firms that need more. Before the change, Ledgerly had 1,000 customers contributing $24,600 a month. Six months later it has 1,200, contributing 1,200 &times; $24.78 = $29,736.

::: box cyu
1. A firm's plans are $10, $20 and $40 a month, chosen by 20%, 50% and 30% of customers. What is its average revenue per customer?
2. Why does Ledgerly's average revenue per customer stay at $30 even though it now has a $60 plan?
3. Name a product you buy that is offered in tiers. What separates the tiers?
:::

::: box terms
<dl><dt>Tiered pricing</dt> <dd>Offering a small number of versions of a product, each with more features or service and a higher price than the one below.</dd>
<dt>Average revenue per customer</dt> <dd>Total revenue in a period divided by the number of customers; for tiers, each tier's price weighted by its share of customers.</dd></dl>
:::

## 9.2 Designing Tiers

::: box kq
How should a business decide what goes in each tier and how far apart to set the prices?
:::

### What Separates the Tiers

The differences between tiers, sometimes called **fences**, must matter to the customers they are meant to separate. A small business with one bookkeeper does not need three users, so the user limit is a good fence between Basic and Standard. A growing firm with several staff does, so it moves up. Good fences are features that customers with higher willingness to pay value much more than others: more users, faster service, more capacity, extra support.

### The Top Tier as a Reference

Chapter 5 showed that customers judge prices against references. A top tier does two jobs: it earns more from the customers who choose it, and it makes the middle tier look moderate. With a $60 plan on the page, $30 seems a sensible middle choice. Many buyers pick the middle option because it looks neither cheap nor extravagant.

### The Risk of Trading Down

If the bottom tier is too good, customers who would have bought the middle one trade down. At Ledgerly, each Standard customer who moves to Basic cuts contribution by $24.60 &minus; $12.00 = $12.60 a month. If 10% of its 660 Standard customers moved, 66 customers, Ledgerly would lose $831.60 a month. That is why Basic allows only one user and leaves out payroll: the features most Standard customers need are kept above the fence.

### How Many Tiers

Three tiers are common because customers can compare them easily. More tiers make choosing harder and invite customers to put off the decision. A business can always offer extras, such as add-on features or extra users, on top of three tiers instead of adding a fourth.

::: box cyu
1. A cleaning company offers Basic, Standard and Deep Clean services. What fence might separate Standard from Deep Clean?
2. If Ledgerly's Basic plan added payroll, what would you expect to happen to its average contribution per customer? Why?
3. Why might adding a very expensive top tier increase sales of the middle tier?
:::

::: box terms
<dl><dt>Fence</dt> <dd>A feature or condition that separates one tier or price from another, chosen so that customers sort themselves by what they value.</dd>
<dt>Trading down</dt> <dd>Customers moving to a cheaper tier or version than the one they would otherwise have bought.</dd></dl>
:::

## 9.3 Bundles

::: box kq
When does selling products together for one price earn more than selling them separately?
:::

A **bundle** sells two or more products together for one price, usually less than the total of their separate prices. In **pure bundling**, the products are sold only together. In **mixed bundling**, the most common form, customers can buy the bundle or the products separately.

### Why Bundles Can Work

Bundles work best when customers value the products differently. Suppose Sam sells a latte for $5.00 and a pastry, bought from Hearth Bakery for $2.00, for $3.50. Two customers come by:

- Customer A would pay up to $5.50 for a latte and $2.00 for a pastry, $7.50 for both.
- Customer B would pay up to $5.00 for a latte and $3.00 for a pastry, $8.00 for both.

At separate prices, each buys only a latte: neither values the pastry at $3.50. Sam earns $3.35 contribution from each, $6.70 in all. With a bundle at $7.50, both buy it, and each contributes $7.50 &minus; $1.65 &minus; $2.00 = $3.85, $7.70 in all. The bundle captures willingness to pay that separate prices missed.

### The Hidden Cost: Customers Who Would Buy Both Anyway

Real customers are not so tidy. Some would have bought both at full price, and the bundle gives them a $1.00 discount for nothing. Sam tracks 100 latte customers. Before the bundle, 20 also bought a pastry, so contribution was 100 &times; $3.35 + 20 &times; $1.50 = $365.

With the bundle, every customer who takes it contributes $3.85 and every customer who does not contributes $3.35. The bundle beats separate prices only if more than 60 of the 100 take it.

::table Table 9.2 | Sam's coffee cart: contribution per 100 latte customers
cols: l | n
head: | Contribution
row: Separate prices; 20 also buy a pastry | $365.00
row: Bundle at $7.50; 35 take it | $352.50
row: Bundle at $7.50; 45 take it | $357.50
row: Bundle at $7.50; 60 take it | $365.00
row: Bundle at $7.50; 70 take it | $370.00
src: Source: Sam's coffee cart, a fictional business. Latte $5.00 (variable cost $1.65); pastry $3.50 (cost $2.00); bundle $7.50.
::end

::figure fig9_1

A smaller discount lowers the bar. At $7.75, each bundle contributes $4.10, and the bundle pays once more than 40 of 100 customers take it. Sam tries the $7.75 bundle for a month and counts.

::: box cyu
1. Show how the 60-customer break-even point for Sam's $7.50 bundle is calculated.
2. A hotel sells rooms at $150 and breakfast at $20. It offers both for $160. What must it know before deciding whether the offer pays?
3. Why are bundles of products that customers value very differently more likely to pay?
:::

::: box terms
<dl><dt>Bundle</dt> <dd>Two or more products sold together for one price.</dd>
<dt>Pure bundling</dt> <dd>Selling products only as a bundle.</dd>
<dt>Mixed bundling</dt> <dd>Offering products both as a bundle and separately.</dd></dl>
:::

## 9.4 Subscriptions and Recurring Revenue

::: box kq
How do subscription businesses measure their revenue and the value of each customer?
:::

A **subscription** charges a regular fee, usually monthly or yearly, for continuing access to a product or service. Its revenue repeats without a new sale each time, which makes the business easier to plan and often more valuable. It also needs its own measures.

- **Monthly recurring revenue (MRR)** is the total of all subscription fees for one month. Ledgerly's 1,000 customers at $30 had MRR of $30,000.
- **Cancellation rate**, often called **churn**, is the share of customers who cancel each month. At 4%, Ledgerly loses about 40 of 1,000 customers a month, $1,200 of MRR, which it must replace just to stand still.
- **Customer lifetime value** is the total contribution a customer brings over the whole time they stay. A simple estimate is monthly contribution divided by the monthly cancellation rate: $24.60 &divide; 0.04 = $615.
- **Acquisition cost** is what it costs to win one new customer: marketing, sales time and free trials. If Ledgerly spends $200 to win a customer, it takes $200 &divide; $24.60 = 8.1 months of contribution to earn it back, the **payback period**.

The measures connect. A customer worth $615 over their lifetime is worth spending up to a few hundred dollars to win. Cutting churn from 4% to 3% raises lifetime value to $820, which is often worth more than a price rise.

### Annual Plans

Many subscriptions offer a discount for paying a year in advance. Ledgerly offers Standard at $300 a year instead of 12 &times; $30 = $360, a 16.7% discount.

The discount looks costly, but an annual customer cannot cancel for a year. An annual customer contributes $300 &minus; 12 &times; $5.40 = $235.20 in the first year. A monthly customer contributes $24.60 a month only while they stay; with 4% cancelling each month, the expected contribution over the first year is about $238.20. The two are almost equal, and the annual plan brings the cash in at the start and keeps the customer for at least a year. For Ledgerly, the discount is worth offering. For a business with very low churn, it would cost more than it gains.

::: box cyu
1. A subscription earns $18 a month of contribution per customer and loses 3% of customers a month. What is customer lifetime value? If winning a customer costs $150, what is the payback period?
2. Why must a subscription business keep winning new customers even when it is not growing?
3. When would a discount for paying a year in advance cost a business more than it gains?
:::

::: box terms
<dl><dt>Subscription</dt> <dd>A regular fee, usually monthly or yearly, for continuing access to a product or service.</dd>
<dt>Monthly recurring revenue (MRR)</dt> <dd>The total of all subscription fees for one month.</dd>
<dt>Churn</dt> <dd>The share of subscribers who cancel in a period; also called the cancellation rate.</dd>
<dt>Customer lifetime value</dt> <dd>The total contribution a customer brings over the whole time they remain a customer.</dd>
<dt>Acquisition cost</dt> <dd>The cost of winning one new customer, including marketing, sales time and free trials.</dd>
<dt>Payback period</dt> <dd>The time it takes for a customer's contribution to repay the cost of winning them.</dd></dl>
:::

## 9.5 Pricing Subscriptions Over Time

::: box kq
How should a subscription business handle price changes, trials and usage?
:::

Subscription prices last. Customers come to expect the price they signed up at, so each change needs more care than a change to a one-off price.

- **Raising prices for existing subscribers.** Give clear notice, explain what has improved, and consider keeping current customers at the old price for a set time. Keeping a group of customers at their old price indefinitely, called **grandfathering**, rewards loyalty but leaves the business with many prices to manage. Chapter 12 covers price rises in more detail.
- **Free trials.** A trial lowers the risk of trying, as chapter 5 noted, but costs money to serve and attracts people who never intended to pay. Measure the share of trial users who become paying customers, as Ledgerly did in chapter 7.
- **Flat or usage-based fees.** A flat fee is simple; a fee that rises with use, per user, per transaction or per item, grows with the customer's benefit (the value metric from chapter 5). Many subscriptions combine the two: a base fee covering a set amount, with extra use charged separately.
- **Make cancelling straightforward.** Customers who feel trapped complain and leave a bad name. Rules on cancelling subscriptions also exist, and the FTC treats making it unreasonably hard to cancel as a consumer protection concern; check the rules that apply to you.

::: box cyu
1. Ledgerly raises Standard from $30 to $33 for new customers. Give one reason to keep existing customers at $30 for six months, and one reason not to keep them there for good.
2. Why can a free trial lower profit even when many trial users become customers?
3. Name a subscription that charges by use. What does the customer gain from that design?
:::

::: box terms
<dl><dt>Grandfathering</dt> <dd>Keeping existing customers at an old price after the price for new customers changes.</dd>
<dt>Usage-based pricing</dt> <dd>Charging according to how much of a product or service the customer uses.</dd></dl>
:::

::: box bip long "Starting a Bread Club"
Rosa wants a steadier sourdough trade at Hearth. She plans a **Bread Club**: members pay $30 a month, by card in advance, for one sourdough loaf a week, four a month. That is $7.50 a loaf against $8.00 in the shop. Each club loaf has the usual $1.70 of variable cost, so a member contributes $30 &minus; 4 &times; $1.70 = $23.20 a month.

The first question is who joins. A customer who already buys four loaves a month in the shop contributes 4 &times; $6.30 = $25.20 there. If that customer joins, Rosa loses $2.00 a month. A new customer, or one who bought sourdough only now and then, adds the full $23.20.

Rosa signs up 60 members in the first month. From her counter staff's knowledge of regulars, she estimates that 40 already bought sourdough weekly and 20 are new to buying it every week.

::table Table 9.3 | Hearth's Bread Club: effect of 60 members on monthly contribution
cols: l | n | n | n
head: | Members | Change per member | Change in contribution
row: Already bought weekly | 40 | &minus;$2.00 | &minus;$80
row: New weekly buyers | 20 | +$23.20 | +$464
total: Total | 60 | | +$384
src: Source: Hearth Bakery, a fictional business. Contribution only; the club needs no extra fixed costs.
::end

::figure fig9_2

The club adds $384 a month, and two things it does not show in the table. The club's 240 loaves a month are paid for in advance and baked to order, so none are wasted; Rosa normally bakes about 5% more sourdough than she sells, and avoiding that on the club loaves saves about $18 a month in ingredients and bags. And the $1,800 of fees arrives at the start of each month.

The club price of $7.50 sits just below the loaf's full cost of $7.53 from chapter 2. That is acceptable here only because most of the club's loaves are extra sales that use spare oven time and add contribution. If nearly all members were existing weekly buyers, the club would lower profit: with all 60 existing, contribution would fall by $120 a month. Rosa will ask each new member how often they bought sourdough before joining, and review the club after three months.

**Questions**

1. Show how the $23.20 and the $2.00 figures are calculated.
2. How many of the 60 members would need to be new weekly buyers for the club to break even on contribution?
3. If 5% of members cancel each month, how long does an average member stay, and what is a member's lifetime contribution, using the blended $384 &divide; 60 = $6.40 a month?
4. Name one risk of the club that does not appear in the numbers, and how Rosa could manage it.
:::

::: box tla long "Design Tiers or a Bundle"
Choose a business you know that sells one main product or service at one price.

1. List three groups of customers who value the product differently, and what each values most.
2. Design three tiers. Name the fence between each pair and set the prices.
3. Estimate the share of customers in each tier and calculate average revenue and contribution per customer.
4. Identify the customers most likely to trade down, and what the lowest tier must leave out to prevent it.
5. Alternatively, design a bundle of two products. Estimate how many customers already buy both, and calculate the take-up needed for the bundle to pay.
6. If the business could sell by subscription, estimate a monthly fee, churn and lifetime value.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Tiered pricing offers good, better and best versions so customers sort themselves by what they value. Measure it by average revenue and contribution per customer, and by the new customers the lower tier brings in. (9.1)
- Tiers need fences that matter to the customers they separate. A top tier makes the middle look moderate; a bottom tier that is too good causes trading down. Three tiers are usually enough. (9.2)
- A bundle can capture willingness to pay that separate prices miss, especially when customers value the products differently. It pays only if take-up is high enough to outweigh the discount given to customers who would have bought both anyway. (9.3)
- Subscriptions are measured by monthly recurring revenue, churn, customer lifetime value (monthly contribution &divide; churn), acquisition cost and payback period. A discount for paying a year ahead can pay when churn is high enough. (9.4)
- Subscription price changes need notice and care. Measure trial conversion, consider usage-based fees and make cancelling straightforward. (9.5)

</div>

### Multiple-Choice Questions

::mcq
1. A firm's plans cost $20, $40 and $80 a month and are chosen by 50%, 40% and 10% of customers. What is the average revenue per customer?
   a) $46.67
   b) $40.00
   c) $34.00
   d) $28.00
2. What is the main purpose of a fence between tiers?
   a) To make the top tier impossible to buy
   b) To separate customers by what they value, so each chooses the right tier
   c) To lower the cost to serve
   d) To prevent customers from comparing prices
3. A subscription contributes $40 a month per customer, and 5% of customers cancel each month. What is the customer lifetime value?
   a) $200
   b) $480
   c) $2,000
   d) $800
4. It costs $400 to win a customer who contributes $40 a month. What is the payback period?
   a) 4 months
   b) 10 months
   c) 12 months
   d) 40 months
5. A shop sells two products separately and as a discounted bundle. What is the main risk of the bundle?
   a) Customers who would have bought both at full price get a discount they did not need.
   b) No customers will buy the products separately.
   c) The bundle always lowers revenue.
   d) Bundles are illegal for consumer goods.
6. A café's bundle beats separate prices only if more than half of customers take it. In the first month, 40% do. What should the café do?
   a) Keep the bundle, since revenue per bundle is higher.
   b) Raise the separate prices.
   c) Reduce the bundle discount, which lowers the take-up needed, and test again.
   d) Make the bundle the only option.
7. Which change most directly raises customer lifetime value?
   a) A larger free trial
   b) Lowering the price for all customers
   c) Adding a fourth tier
   d) Lowering the monthly cancellation rate
8. Why does a very good bottom tier risk lowering profit?
   a) It raises the cost to serve every customer.
   b) It makes the top tier look cheaper.
   c) Customers who would have bought a higher tier trade down to it.
   d) It stops new customers from joining.
::end

### Short-Answer Questions

1. Sam is thinking of a "coffee pass": $90 a month for one drink every working day, about 22 drinks. Each drink has a variable cost of $1.65. Calculate the contribution from a pass holder, and compare it with a regular who already buys 20 drinks a month at $5.00 and with one who buys 10. What should Sam conclude?
2. Ledgerly's acquisition cost rises from $200 to $350. Using its figures in section 9.4, calculate the new payback period and say what Ledgerly might do about it.
3. Explain to a business owner who sells a product at one price why offering three tiers might raise profit even if average revenue per customer stays the same.

```

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude shared: Pricing-and-Profit-Made-Clear-round5.pdf, Margin-and-Model-backup.zip**

Round 5 is done. `Pricing-and-Profit-Made-Clear-round5.pdf` is now 142 pages.

**New in this round:**
- **Unit 3 opener.**
- **Chapter 8, Pricing Services and Your Time:** it builds Maria's $100 rate from her target pay, costs and billable hours. It shows that 10 points of billable time are worth about $17,000 a year to her, then covers project pricing with a contingency and change orders, retainers, and choosing between the pricing models. The case study moves a client from hourly billing to a retainer.
- **Chapter 9, Tiers, Bundles and Subscriptions:** it covers Ledgerly's three plans, how to design tiers without customers trading down, and Sam's coffee-and-pastry bundle, which pays only if more than 60% of customers take it. It also covers subscription measures (recurring revenue, cancellations, lifetime value, payback) and annual plans. The case study is Hearth's Bread Club.

**Checks:**
- Every number passes its check script.
- The subscription-law line matches the federal law on online subscriptions (the Restore Online Shoppers' Confidence Act). It stays general, because the federal "click to cancel" rule was struck down in 2025 and the rules are still changing.
- The reader found two errors in the Bread Club case, and I fixed both. The text said most club loaves were extra sales, but two-thirds actually go to existing buyers. The waste saving now shows which costs it counts.
- I also removed an overstated claim that annual subscribers "cannot cancel".
- I added an honest catch to the annual plan: the discount may go to customers who would have stayed anyway.

**Layout:** no near-empty pages and no stranded headings.

`Margin-and-Model-backup.zip` is updated. The book is still on course for about 290 pages. Next is Chapter 10 (pricing through channels) with the Unit 3 Review, and Chapter 11 (the true cost of a discount).

## Human

make a learn.md and give me the zip and PDF so I can go to a new chat where you write it because this string is too long

## Assistant

_[Claude used Bash]_

**Claude created `learn.md`**

```markdown
# Margin & Model: Project Summary (as of Dec 5, 2026, night)

## 0) START HERE: the next chat continues Book 2

**Job for the next chat: finish Book 2, "Pricing & Profit Made Clear".** Chapters 1 to 9 are written, checked and built (142-page PDF). Start with Round 6. Do not re-ask about the topic, outline, fonts, layout, cover, length or price. Start writing.

**First steps:**
1. Load the caveman and humanizer skills with the Skill tool (owner preference, every chat). Both stay on for all book writing: every sentence earns its place, no filler, no em dashes, no not-X-but-Y, no staged openers or aphoristic closers. Book prose stays in full, plain sentences for beginners.
2. The owner attaches the backup zip (Margin-and-Model-backup.zip). Unzip it to /home/claude. It holds two folders: `book` (Book 1, finished) and `book2` (Book 2 in progress).
3. Copy the fonts: `mkdir -p /root/.fonts/mm && cp /home/claude/book2/fonts/Schola-*.ttf /root/.fonts/mm/ && fc-cache -f`.
4. Rebuild Book 2 to check it: `cd /home/claude/book2/build && python3 figs.py && python3 build.py`. Expect 142 pages ("front 9 body 131"). Run every `checks/*_check.py` (all must print ALL PASS). The PDF is written to /home/claude/book2/out/Pricing-and-Profit-Made-Clear.pdf.
5. Read `book2/checks/book_facts.md` (all running facts for Book 2) and `book2/checks/book1_facts.md` (Book 1 facts) before writing. Never contradict them.
6. Write the next round. After each round: send the full PDF and the updated backup zip (zip both `book` and `book2`, excluding build/tmp, out and __pycache__), plus a short report. Then continue with the next round unless the owner says stop.
7. The owner watches usage limits. Keep chat replies brief.

### Remaining rounds
| Round | Content |
| --- | --- |
| 6 | Ch 10 Pricing Through Channels + Unit 3 Review (src/unit3_review.md, answers/unit3.md) + Ch 11 The True Cost of a Discount + src/unit4_overview.md |
| 7 | Ch 12 Raising Prices + Ch 13 Promotions, Coupons and Payment Terms + Unit 4 Review |
| 8 | Ch 14 Product Mix and Customer Profitability + Ch 15 Building and Reviewing a Pricing Plan + src/unit5_overview.md + Unit 5 Review |
| 9 | Back matter: Appendix A Sample Data Sets, Appendix B Worksheets (B.1 Unit cost, B.2 Markup/margin converter, B.3 Discount break-even, B.4 Price-increase check, B.5 Product-mix margin), Appendix C Answer Key (`python3 backmatter.py answers`), Glossary (`glossary`), Official Sources (src/sources.md), Index (`index`, rebuild whenever pages move; update the EXTRA list in backmatter.py for Book 2 terms), then a final accuracy pass on the whole book |

### Length (owner, Dec 5)
- Length comes from content only. Never pad. Minimum 200 pages. Owner would like about **275 or more**; the current pace (about 16 pages a chapter plus about 45 pages of back matter) projects about 290, so no padding is needed.
- No wasted space: no near-empty pages, no stranded headings or kickers, no blank pages.

### Per-chapter routine (owner's rules)
1. Plan the numbers first in `checks/chNN_check.py` (every number in text, tables, CYU, BIP, MCQ, short answers; must print ALL PASS).
2. Write `src/chNN.md` in the same format as ch01 to ch09 (see section 10).
3. Write `src/answers/chNN.md` (MCQ answers spread across a to d, no repeating pattern; short-answer model answers).
4. Check every real-world fact against an official source (FTC, SBA, Census, SEC, IRS, CBP, eCFR, acquisition.gov, Investor.gov, FASB). Legal points: lasting principle only, cite the source, add the not-legal-advice line. Add each source to the "Official sources" list in book_facts.md.
5. Humanizer pass (no em dashes: `grep -c "—\|–" src/*.md` must be 0).
6. Add figures to build/figs.py as a `chNN()` function appended to CHAPTERS (helpers: hbars, grouped_bars, line_chart, waterfall_sub, seg_bar, price_scale, pos_map). Render with rsvg-convert and look at them.
7. Build, then extract the chapter text with pdfplumber to `checks/rN_reader.txt` and run a fresh-reader subagent (general-purpose, foreground) that checks confusion, arithmetic (recompute everything, solve every MCQ), undefined terms, contradictions with earlier facts, AI-sounding writing, dated or overstated legal claims. Fix everything real it finds.
8. Rebuild. Scan for thin pages (fewer than 90 words, not counting front matter and closing page) and stranded headings with pdfplumber; look at a contact sheet of the new pages (pdftoppm -r 40). Trim wording if a chapter's last few lines spill onto a page of their own.
9. Append new running facts to checks/book_facts.md.

### Content rule for Book 2: evergreen only
Teach timeless concepts. Never include tax brackets or rates, yearly limits, current interest or inflation figures, minimum wage, real card or platform fees, ad prices, named apps or software, "this year" statistics or current market data. Use round, clearly fictional numbers and label businesses fictional. Card fees are treated as a set amount per item "to keep the arithmetic simple". For laws, state only the lasting principle.

### Other rules that still apply
- Precision over speed. Owner's original instruction: "I want you to know it's a book, so I need page numbers at the bottom and stuff, and it needs to be organized good with subheadings and stuff. Please don't rush it when building the book. I want it precise, precision."
- **Do NOT write or update learn.md, book1-progress.md or the project progress doc unless the owner asks.** Only at the end of a chat, on request.
- Owner is on a Chromebook. Do not upload images into Claude Docs artifacts without asking.
- **Missing from the backup:** site/mockup/mock.html (the 3D book mockup source used for product images). It was not in the Book 1 zip the owner sent. Ask the owner for an older zip that has it before making Book 2's product image, or rebuild it (headless Chrome CSS 3D, 2000 x 2000 JPG, angled book, spine with title on the left, page edges at the bottom, soft shadow, #F3F1EC background).

## 1) Book 2 status (Dec 5, night)

Built: cover, title page, copyright page, contents, Preface, Introduction, Unit 1 (Ch 1 to 3 + Unit 1 Review), Unit 2 (Ch 4 to 7 + Unit 2 Review), Unit 3 opener and overview, Ch 8, Ch 9, closing page. 142 pages. Every chapter passed its check script, an official-source fact check, the humanizer pass, a fresh-reader test and a page-by-page layout check.

Official sources cited so far (for src/sources.md): FTC Guides Against Deceptive Pricing (16 CFR Part 233); FTC Guide to Antitrust Laws: Price Fixing; FTC price discrimination / Robinson-Patman guidance; IRS employment taxes (employer share of Social Security and Medicare, FUTA); U.S. Customs and Border Protection (duty on imports); Federal Acquisition Regulation Part 16 (cost-reimbursement contracts); Restore Online Shoppers' Confidence Act, 15 U.S.C. 8401-8405.

Build changes made for Book 2 (in book2/build only):
- build.py: BOOK_TITLE "Pricing & Profit Made Clear", output Pricing-and-Profit-Made-Clear.pdf, and trailing empty pages from the renderer are dropped automatically.
- style.css: --accent #2F5D50 (green). Chapter Review heading no longer forces a new page (keeps with its summary; no stranded kicker). Think Like an Analyst boxes stay in one piece.
- backmatter.py: ORDER updated to Book 2's unit layout (3/4/3/3/2 chapters); output name updated. EXTRA index list still holds Book 1 terms: replace before building the Book 2 index.
- figs.py: Book 1 figure functions removed; Book 2 helpers and ch1() to ch9() added.
- src/cover.html and src/endpage.html: rebuilt from the canvas artboards Book2-Pricing.dc.html and End2-Pricing.dc.html (mustard #E9C46A ground, ink text, green #2F5D50 accent, #C2410C logo arrow, three bars with an ink cost part and a growing green profit part).
- Fonts checked in the PDF: TeX Gyre Schola, Archivo Black and Liberation Sans only.

Chapter promises still to keep in later chapters: ch 11 discount tools (extra volume needed), ch 12 price rises and telling customers (incl. subscription price rises), ch 13 FTC former-price principle and "2/10 net 30" terms, ch 14 product mix and dropping products (overhead stays), customer profitability; Ch 3 said weighted margins return in ch 14.

## 2) Business
- **Margin & Model**, digital ebook store at **marginandmodel.com**. Online only, no business address, based in **New York**.
- In-depth PDF ebooks on business and finance. No physical shipping.
- **Model:** follow the volume model of business-explained.com with our own brand, more care and full fact checking. Publish in **batches of 3 to 5 books**. Launch batch = **3 books** ("the money set"). No "___ Explained" titles, no covers that look like theirs.
- **Reader:** everyday people who want to understand business, from students to working professionals.
- **Images in ebooks:** charts and diagrams where they explain faster than words.

### The money set (launch batch)
Title pattern: topic + "Made Clear". Sold together as one bundle. Each book builds on the one before.

| # | Title | Status | Cover colours |
| --- | --- | --- | --- |
| 1 | Business Finance & Cash Flow Made Clear | **Finished and published** (product 81), 400 pages | Green ground, mustard accent |
| 2 | Pricing & Profit Made Clear | **Ch 1 to 9 written (142 pages); Round 6 next** | Mustard ground, ink text, green accent, #C2410C logo arrow |
| 3 | Funding & Investment Decisions Made Clear | Cover done | Vermilion ground, ink text, cream accent, cream logo arrow |

- Book 2 subtitle: "How to set prices, read your margins and see how every price change affects profit." Topic line: Costs · Margins · Pricing · Discounts.
- Book 3 scope: loans and repayment, owner money vs outside investors, return on investment, payback period. Subtitle: "How to raise money for a business and decide which spending will pay for itself." Topic line: Loans · Investors · Returns · Payback. (Book 2 points to Book 3 for the time value of money.)
- Next batch (later): Team Leadership & Management, Sales Strategy & Closing, Marketing Positioning & Messaging, Competitive Strategy & Advantage Made Clear. Their old covers need new colours.
- Later topic ideas: negotiation, decision-making, project management, productivity, business communication, change management, customer service.

### Prices
- Single ebook **$40**. Money set bundle (Books 1 to 3) **$90** (saves $30). Bundle name not chosen yet.
- Never call any book "best-selling". Prices only shown by WooCommerce, never typed into page text.

### Dropped (do not use)
Old 5-book lineup and its bundles ($75, $95). Old personal-finance Book 1 draft. Title styles "___, Broken Down", one-word titles, "___ Explained".

## 3) Competitor: business-explained.com
About 70 "___ Explained" ebooks at $39 (crossed-out $49), $99 all-products deal, fake countdowns. Copy the model only. Never copy their brand, title word, cover look, fake countdowns or fake "was" prices. Never name or attack competitors on the site.

## 4) Key decisions
- **Platform:** WordPress + WooCommerce + Twenty Twenty-Four (block theme). Kadence installed but inactive.
- **Hosting:** SiteGround GrowBig, paid 12 months ($47.88), renews $29.99/mo Nov 2027. Max upload 256 MB. Domain at Spaceship, nameservers ns1/ns2.siteground.net.
- **Payments:** WooPayments only, no PayPal. Don't list payment methods on the site until verified.
- **Refunds:** within 7 days, only if not downloaded, must include feedback, reply in 2 to 3 business days.
- **Downloads:** 5 per purchase, never expire, printing for personal use allowed, emailed as a link (never the PDF).
- **Forms:** Contact Form 7. Launch list stored with Flamingo; send one launch email by hand from hello@.
- **Sales tax:** WooCommerce taxes off for now. Have an accountant confirm before launch.
- **Cloudflare:** add before launch (free), then test email.
- **Launch plan:** launch with the 3-book money set plus the $90 bundle, then add books in batches of 3 to 5. Ads after launch at about $10 to $20 a day, mostly Facebook. Ad budget about $1,020, keep $100 to $200 as buffer.
- **Marketing skills** (github.com/coreyhaines31/marketingskills): not added. When adding products, use only copywriting, copy-editing, product-marketing, offers, pricing, launch, ads, ad-creative, seo-audit, schema, emails. Our rules win.
- **AI disclosure:** no US law requires it on our store. Nothing in the books or site mentions AI. Never claim the books are written by hand or by a human author. Caveats (not legal advice): Amazon KDP asks about AI text at upload; copyright registration needs AI parts disclosed.

## 5) Email
- SiteGround email. **hello@marginandmodel.com** public (support, contact and refund forms). **admin@marginandmodel.com** private (WordPress notices, launch list).
- Owner's Gmail (sultansaliu06@gmail.com) is the WordPress login, not a store address.
- IMAP: mail.marginandmodel.com, in 993 SSL, out 465 SSL, full address as username. Mail lives on the server: archive, don't delete in Gmail.
- Later: Google Workspace once the store makes money.

## 6) Website design (approved)
- "Ledger" look: warm light background, heavy wide headlines, flat coloured covers.
- Colours: background #F3F1EC, ink #16181B, vermilion #E4572E, green #2F5D50, mustard #E9C46A, sand #E8E4DB, body #2B2E33, grey #6B6E73, darker orange #C2410C for links.
- Fonts: Archivo (width 112%) headings; Source Serif 4 body.
- Tagline: "Business and finance, broken down."
- Logo: open book with an orange rising chart arrow on the right page, beside "Margin & Model". Favicon on a dark rounded square.
- **Wording rules:** no author names on covers; no "Look inside"; say "Browse our ebooks" and "Our newest release"; never "Explained"; no invented reviews, stats or "As featured in"; countdowns only for a real sale with a real end date; testimonials from free early readers keep "These readers received a free copy before launch"; always "we/our", never state team size or claim experts; never mention AI; we may say every fact is checked and every book is reviewed.
- **Page-count rule:** site shows real page count minus 50, rounded down to a round number, never the exact count. Pick a wording at random per book ("350+ pages", "over 350 pages", "more than 350 pages", "350-plus pages") and use it everywhere for that book. Book 1 uses "350+ pages".
- **Batches wording:** Home and About say "We publish our books in batches of three to five, so each one gets the attention it needs."

## 7) Site status (Dec 5)
- Whole site still in **Coming soon** mode (only logged-in admins see it). Watch WooCommerce option woocommerce_store_pages_only: must be "no". Check in incognito after WooCommerce setting changes.
- Pages live: Home, Shop, Cart, Checkout, My account, About, Contact, FAQ, Bundles, Request a refund, Privacy, Refund policy, Terms, Disclaimer.
- **Book 1 product (ID 81): PUBLISHED Dec 5.** $40, simple, virtual, downloadable, sold individually, featured, category Finance (27), 5 downloads, never expires. Reviews off. Five empty outline stars under the price (CSS, not ratings; fill only from real verified ratings).
  - Product image: media 103, a 3D book mockup (2000 x 2000 JPG). Source should be site/mockup/mock.html (missing from the current zip; see section 0).
  - Download: media 104, the Dec 5 PDF (3,685,818 bytes) in woocommerce_uploads.
  - Afterpay/Klarna message under the price shows correctly ("4 interest-free payments of $10.00"); kept.
  - Long description source in the zip: book/site/product1-description.html and book/site/product1.css.
  - Payment branding still old in WooPayments/Stripe. Owner to ask WooPayments support to set icon to media 56 and colours #16181B / #E4572E.
- **Homepage:** hero shows Book 1. "Our newest release" shows Book 1 ("PDF ebook · 350+ pages · 15 chapters · 5 worksheets"). "Browse our ebooks" shows 3 covers: Book 1 (links to product), Pricing & Profit (mustard) and Funding & Investment Decisions (vermilion), both "Coming soon". Shelf is 3 columns, max-width 780px (2 columns on phones).
- Cleanup: media 91 (previous PDF) unused, can be deleted. Old test order #89 still exists.
- Store emails from "Margin & Model" <hello@marginandmodel.com>; completed-order email: "Your Margin & Model ebook is ready to download".
- Google Search Console connected. Plugins: Contact Form 7, Flamingo.

## 8) Where things live
- **Site CSS:** Appearance > Editor > Styles > Additional CSS (global styles post 35).
- **Pages:** one Custom HTML block each, "Page No Title" template. IDs: Home 23, About 16, Contact 17, FAQ 45, Bundles 50, Request a refund 46, Terms 47, Disclaimer 48, Refund policy 11, Shop 7, Cart 8, Checkout 9, My account 10.
- **Editing by Claude:** Claude in Chrome on the owner's Chromebook, logged into wp-admin. REST nonce: `await (await fetch('/wp-admin/admin-ajax.php?action=rest-nonce')).text()`. Pages `/wp-json/wp/v2/pages/<id>`, products `/wp-json/wc/v3/products/<id>`, media `/wp-json/wp/v2/media/<id>`. Edit page HTML by parsing content.raw with DOMParser and swapping a section's outerHTML. Then click "Purge SG Cache" in the admin bar.
- **Browser-tool limits:** JS output cut after about 1,100 characters; replace `?`, `&`, `=`, `%` before returning text. Screenshots of product pages can come back grey; use zoom on a region.
- **Uploads:** images via media-new.php?browser-uploader + file_upload tool (file must be in /home/claude, max 3.8 MB per call). **Product PDF:** product edit page → Downloadable files → click the "Choose file" link via JS (`.downloadable_files a.upload_file_button`) → file_upload on the modal's file input → "Insert file URL" → Update.
- **Publishing a product:** the safety classifier blocked a REST status change; clicking the Publish button on the edit page with the owner's explicit OK worked.
- **Design canvases:**
  - Covers and closing pages: https://claude.ai/artifact/Rn9pZjgjjC8nVrxjQVCivc (slug c8a93ba9-79df-436d-ba69-3b67da7a92c1). Covers 800 x 1280; closing pages 8.5 x 11 in. Files under project/: Main.dc.html, Book2-Pricing.dc.html, Book3-Funding.dc.html, End1.dc.html, End2-Pricing.dc.html, End3-Funding.dc.html; Book2-5 and End2-5 are the old next-batch designs.
  - Website design: https://claude.ai/artifact/2WVJeqhpkHXtYs3b8Z93tb. Clickable preview: https://claude.ai/artifact/GcYpQDov1VPF7XZEZVXuFZ.
- Screen recordings: owner can attach .webm; read frames with ffmpeg.

## 9) Constraints & voice
- Owner is a complete beginner: simple, step-by-step, no jargon. Ask all open questions together in one message.
- Tone professional. Brand voice plain, practical, no hype.
- Avoid paid tools; flag any cost.
- Customer quotes: real ones only.
- **Design bans:** purple/blue gradients, gradient text, grain, glassmorphism, glowing borders, emojis in headings, coloured left-border cards, low-contrast dark mode, rows of three icon boxes, badges above headlines, Lucide icons everywhere, untouched shadcn, fade-in on scroll, cursor effects, buttons that fade on hover, em dashes, buzzword copy, serif italics for accent words, Space Grotesk + Instrument Serif, Inter everywhere. Charts: no pastel defaults, no rounded dashboard bars.
- Design skills (taste, impeccable, img2threejs) only when the owner asks. Never DESIGN.md / design-SKILL.md.
- Book graphics: vector SVG so nothing blurs.

## 10) Book format spec (Books 1 and 2)
- One PDF, US Letter 8.5 x 11 in. Markdown + directives → HTML/CSS → headless Chrome → pypdf/pdfplumber for TOC page numbers (two passes). build.py ends with a lossless shrink (pypdf + qpdf); keep the PDF under 3.8 MB.
- Chapter file format: `@chapter N | Title`, `@unit N`, `@intro ... @endintro`, objectives list, `## N.1 Topic` sections each with `::: box kq` (Key Question), body, `::: box cyu` (Check Your Understanding, 3 questions), `::: box terms` (dl of key terms; these feed the Glossary); one `::: box bip long "Title"` (Business in Practice, with **Questions**) and one `::: box tla long "Title"` (Think Like an Analyst) per chapter; `## Chapter Review` with `### Summary` (div class summary), `### Multiple-Choice Questions` (`::mcq ... ::end`, 8 to 9 questions), `### Short-Answer Questions` (3). Tables: `::table Table N.x | Title` / `cols:` / `head:` / `row:` / `sub:` / `total:` / `src:` / `::end`. Figures: `::figure figN_x`. Formulas: `::formula ...`. Use HTML entities (&minus; &times; &divide;).
- Unit files: unitN_overview.md (opener), unitN_review.md (Part A MCQ, Part B case, Part C explain), answers/unitN.md.
- Page 1 is the full-bleed cover; last page is the "Thanks for reading" closing page.
- Page numbers bottom outer edge, roman in front matter; running headers (book title left, chapter title right); chapters and units start on new pages; no blank pages; white pages.
- Feature boxes on sand #E8E4DB with ink label.
- Figures and tables numbered by chapter, with captions and source lines; figures are SVG from build/figs.py.
- Fonts: body TeX Gyre Schola ("BookSerif") 11 pt, #1A1A1A, 1.3 line spacing; headings Liberation Sans Bold; chapter and unit titles Archivo Black; tables, captions, headers, page numbers Liberation Sans. No Inter, Geist or Space Grotesk.
- Chart style: white background, ink for totals and text, green for increases, vermilion for decreases, grey for context, small caps "FIGURE N.x" label in vermilion, bold headline stating the finding, one-line subtitle, values on bars, square bars, small key, source line.
- Questions: adult level, applied, multi-step; correct MCQ answers spread across a to d; answers in src/answers/ feed Appendix C.

## 11) Book 1 contents (finished, for reference)
Front matter, Units 1 to 5 (Ch 1 How Money Moves Through a Business; Ch 2 The Three Financial Statements; Ch 3 Income Statement; Ch 4 Cash vs Accrual; Ch 5 Costs; Ch 6 Gross, Operating and Net Profit; Ch 7 Break-Even; Ch 8 to 9 Balance Sheet; Ch 10 Cash Flow Statement; Ch 11 Why Profitable Businesses Run Out of Cash; Ch 12 Managing Cash Day to Day; Ch 13 Budgets; Ch 14 Key Ratios; Ch 15 Reading a Real Annual Report), Appendices A to C, Glossary (270 terms), Official Sources, Index (299 entries). Book 2 must not reteach Book 1 topics (costs Ch5, margins Ch6, break-even Ch7, cash timing Ch11, ratios Ch14); a short reminder plus a pointer is fine.

## 12) Book 2 outline (APPROVED Dec 5; remaining chapters)
**Unit 3: Pricing Models** (Ch 8 and 9 done) 10. Pricing Through Channels: wholesale, retail and distributor margins; how each layer adds its markup.
**Unit 4: Discounts and Price Changes** 11. The True Cost of a Discount: extra volume needed just to stay even. 12. Raising Prices: how many sales you can lose and still come out ahead; telling customers. 13. Promotions, Coupons and Payment Terms: the real cost of early-payment terms such as "2/10 net 30"; the lasting FTC principles on former-price ("was") and sale claims (16 CFR Part 233), principle only.
**Unit 5: Managing Profit** 14. Product Mix and Customer Profitability: which products and customers really make money. 15. Building and Reviewing a Pricing Plan: tracking margins; explaining a profit change by price, volume and mix.
Running examples: Sam's coffee cart, Maria's design studio, Rosa's Hearth Bakery, Ledgerly, Cobalt & Thread (Priya), Cedar Joinery, Ridgeway Print, Harbor Lighting (Dev), Northgate Supply. All fictional, numbers in checks/book_facts.md.

## 13) Covers and closing pages
- Series layout: flat background; top bar with logo, wordmark and "Book N"; thin rule; huge title with "Made Clear" in the accent colour on its own line; serif subtitle; one flat picture; base rule; footer with four topic words and marginandmodel.com. No author name.
- Closing pages: "Thanks for **reading.**" (accent), "Find more books on business and money at our store.", marginandmodel.com, "Questions or feedback: hello@marginandmodel.com", footer with title and book number.
- An ebook needs no back cover.

## 14) Next steps
1. **Finish Book 2** (Rounds 6 to 9 above).
2. When Book 2 is done: create its product ($40, same settings as product 81, category to choose), make its 3D mockup image, set its page-count wording (section 6), switch its homepage card from "Coming soon" to a link.
3. Then outline and write Book 3. Then create the $90 money set bundle and fill the "[Bundle name]" brackets on Home and Bundles.
4. Early readers: free copies, real quotes with the free-copy line. If none at launch, hide the testimonials section.
5. Money and tax: confirm WooPayments verification and payouts; accountant to confirm sales tax; WooPayments support for branding.
6. Before launch: a real test purchase, Cloudflare (then test hello@ and admin@), every page on a phone, Google showing the new icon. Optional cleanup: media 91, order #89.
7. Launch: switch Coming soon to Live, email launch-list signups by hand, start ads at $10 to $20 a day.

```

_[Claude used Bash]_

**Claude shared: learn.md, Margin-and-Model-backup.zip, Pricing-and-Profit-Made-Clear-ch1-9.pdf**

Here are the three files for the new chat:

- **`learn.md`:** the handoff notes. The top section tells the next chat exactly where to start (Round 6: Chapter 10, the Unit 3 Review and Chapter 11). It sets out the remaining rounds and the setup steps, and it now includes your new rules: no padding, a 200-page minimum and a target of 275 or more, caveman and humanizer on while writing, and no wasted space. It also records the step-by-step check routine for each chapter and everything from the old notes that still applies.
- **`Margin-and-Model-backup.zip`:** both books, with all their sources, check scripts and facts files. A copy of `learn.md` is inside too.
- **`Pricing-and-Profit-Made-Clear-ch1-9.pdf`:** Book 2 so far, 142 pages.

To start, attach `learn.md` and the zip in the new chat and say "continue Book 2".

One reminder from the notes: the 3D mockup source used for the product images (`site/mockup/mock.html`) still isn't in any backup. If you have an older zip that includes it, bring that too before we make Book 2's store image.

[attachment: learn.md]
