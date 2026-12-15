# Book outline preferences

## Human



[attachment: learn.md]

[attachment: Margin-and-Model-backup.zip]

## Assistant

_[Claude used Skill]_

_[Claude used Skill]_

Setting up the folders, then checking that Book 2 still builds.

_[Claude used Bash]_

_[Claude used Bash]_

Book 2 still builds at 272 pages (front 11, body 259), and every check prints ALL PASS. The `book`, `book2` and `book3` folders are in /home/claude, and the fonts are installed.

You haven't answered on the Book 3 outline yet, so here it is again. I won't write anything until you approve it.

**Book 3: Funding & Investment Decisions Made Clear.** It has 5 units and 15 chapters, about 275 pages, in the same format as Book 2.

- **Unit 1, Money Today and Later**
  1. Why Money Has a Time Value
  2. Interest and Compounding (the Hearth oven loan at 7.5%)
  3. Present and Future Value (reuses the Hearth lease from Book 1)
- **Unit 2, Borrowing**
  4. Business Loans and How They Are Repaid (Sam's $20,000 cart loan)
  5. The True Cost of Borrowing (Cedar Joinery: lease or buy a machine)
  6. How Lenders Judge a Business (Harbor asks for a bigger line of credit)
- **Unit 3, Owner Money and Investors**
  7. Owner Money and Self-Funding (Dev gets $30,000 from a relative)
  8. Selling a Share to Investors (Ledgerly raises a round; the securities rules stay at principle level, with a "see a lawyer" note)
  9. Debt or Equity: Choosing the Mix
- **Unit 4, Judging an Investment**
  10. Payback and Return on Investment (Hearth's second oven)
  11. Net Present Value (same project)
  12. Internal Rate of Return and Comparing Projects (Northgate: buy its warehouse or keep renting)
- **Unit 5, Funding Plans**
  13. Matching Funding to the Need (Harbor's Brightway gap from Book 1)
  14. Forecasting and Writing a Funding Request (Hearth opens a second shop)
  15. Reviewing Results After the Money Is Spent
- Back matter is the same as in Books 1 and 2.

Please answer these four questions:

1. Do you approve this outline, or would you like changes?
2. Should the book reuse only the existing cast (Sam, Rosa's Hearth Bakery, Maria, Dev's Harbor Lighting, Ledgerly, Cedar Joinery, Northgate), or should it add one new business, such as a first-time startup raising money from investors?
3. Which accent colour should the inside of the book use?
   - (a) Darker vermilion #B83A1E. It matches the cover and stays distinct from the colour the charts use for decreases.
   - (b) Book 1's vermilion #E4572E. It's proven, but the charts use the same colour for decreases.
   - (c) Ink #16181B.
4. Is about 275 pages still the right length?

## Human

i approve of the outline as long as it goes over core concepts and timeless ideas not things that can change at anytime 2.should be unique but clean and minimal  don't understadn for nuymber 3 number 4 300 pages is ideal but I want all the ideas not wasting slop and just witritng to reach 300 if 300 is not reachable its okay

## Assistant

Plan noted: evergreen ideas only, one new business with a small cast, about 300 pages if the material supports it, and no padding. For the colour I'll go with darker vermilion #B83A1E, and I'll explain it in plain words in the report. Next: set up the Book 3 pipeline, then write Unit 1.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Now the Book 3 cover designs from the canvas.

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__list_files]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used Bash]_

Pipeline set. Writing Chapter 1 now.

**Claude created `ch01.md`**

```markdown
@chapter 1 | Why Money Has a Time Value
@unit 1
@intro
Most money decisions in a business mix today and later. A loan brings cash now and asks for payments for years. A new oven costs money this month and pays back over a decade. An investor hands over cash today in return for a share of profits that may come much later. To judge any of these, an owner has to compare dollars that arrive at different times.

A dollar today and a dollar later are not the same thing. This chapter explains why: money in hand can earn a return, a promise of money can fail, and rising prices shrink what a future dollar will buy. It then shows how a business turns those three reasons into one number, the rate it uses to compare money across time. Chapters 2 and 3 build the tools that use that rate, and the rest of the book applies them to loans, investors and spending decisions.
@endintro

By the end of this chapter you will be able to:

- explain why a dollar received today is worth more than a dollar received later;
- name the three reasons for the time value of money: earning power, risk and inflation;
- use an opportunity cost to compare money now with money later;
- adjust a promised payment for the chance that it will not arrive;
- separate a nominal return from a real return after inflation;
- explain what a discount rate is and how a business chooses one.

## 1.1 A Dollar Today and a Dollar Later

::: box kq
If you could have $10,000 today or the same $10,000 in three years, which should you take, and why is the answer not always so easy?
:::

Suppose someone offers Sam, who runs the coffee cart from Books 1 and 2, a choice: $10,000 today or $10,000 three years from today. Sam should take the money today. Nothing is lost by taking it now, and a lot can be gained. Sam could use it at once, keep it safe, or wait and spend it in three years anyway.

That simple choice holds the main idea of this book. Money has a **time value**: a dollar available today is worth more than a dollar promised for later. The difference is not about the dollar itself. It is about what the person holding it can do with it while the other person waits.

### Three Reasons Money Now Is Worth More

There are three reasons, and each gets its own topic in this chapter.

- **Earning power.** Money in hand can be put to work. It can pay off a loan, earn interest in a bank account, or buy equipment that makes more money. Money that has not arrived yet can do none of these things (section 1.2).
- **Risk.** A promise to pay later may not be kept. The person who owes the money may go out of business, change their mind or simply pay late. Cash in hand carries no such risk (section 1.3).
- **Inflation.** Prices tend to rise over time. A dollar received in three years will usually buy less than a dollar today (section 1.4).

A fourth reason is sometimes given: people and businesses simply prefer to have money sooner, because it gives them choices. A business with cash can take an opportunity when it appears, or survive a bad month. This preference is real, but in practice it is captured by the first three. Earning power measures what the choices are worth, and risk measures what can go wrong while you wait.

### When the Choice Is Harder

The real decisions an owner faces are rarely $10,000 now or $10,000 later. They are $10,000 now or $11,500 later, or a loan of $50,000 now repaid at $1,002 a month for five years. In each case the later amount is larger. The question is whether it is large enough to make up for the wait.

Answering that question takes three steps, which this chapter and the next two follow:

1. Decide what the money could earn in the meantime, and how risky the later payment is. Together these give a rate of return.
2. Use that rate to move every amount to the same point in time, either forward to the future or back to today.
3. Compare the amounts once they stand at the same point in time.

The rest of this chapter covers step 1. Chapter 2 shows how money grows at a given rate, and chapter 3 shows how to move any amount backward and forward in time.

### A Picture of Time

Money decisions are easier to read when they are drawn on a **timeline**, a line marked with the points in time when money comes in or goes out. Today is time 0. The end of the first year is time 1, the end of the second year is time 2, and so on. Money received is written above the line and money paid out below it, or with a minus sign.

::figure fig1_1

Figure 1.1 shows Sam's choice. Both offers can be drawn on one timeline, and the question becomes plain: what is $10,000 at time 0 worth at time 3, or what is $11,500 at time 3 worth at time 0? Either comparison gives the same answer, as long as the same rate is used for both.

::: box cyu
1. Give one reason, other than earning interest, why a café owner might prefer $5,000 today to $5,000 in a year.
2. Draw a timeline for a loan of $8,000 received today and repaid with a single payment of $8,800 in two years. Mark which amounts come in and which go out.
3. A friend says, "A dollar is a dollar, whenever you get it." Using the three reasons in this topic, explain in two sentences why this is wrong for a business.
:::

::: box terms
<dl><dt>Time value of money</dt> <dd>The idea that a dollar available today is worth more than a dollar promised for later, because money in hand can earn a return, carries no risk of non-payment and is not yet worn down by inflation.</dd>
<dt>Timeline</dt> <dd>A line marked with points in time, used to show when each amount of money comes in or goes out. Today is time 0.</dd></dl>
:::

## 1.2 Earning Power and Opportunity Cost

::: box kq
What could the money earn while you wait, and how do you put a number on it?
:::

The strongest reason to prefer money now is that it can be put to work. Book 2, chapter 1 described **opportunity cost**: the value given up by choosing one use of money, time or capacity instead of the next best use. When a business waits for money, the opportunity cost is the return the money could have earned in the meantime.

### Sam's Three Choices

Suppose Sam did have $10,000 today. Book 1 described the loan Sam took out at the start of the cart's second year to buy a second cart: $20,000 at 6.5% interest a year. Sam has three ordinary uses for spare cash:

- leave it in the cart's checking account, where it earns nothing;
- move it to a business savings account that, for this example, pays 4% a year;
- pay off part of the cart loan early, if the loan allows that without a penalty.

The third choice is the least obvious, but it is often the best. Every dollar of the loan that Sam pays off early stops costing 6.5% a year in interest. Saving 6.5% on a debt is as good as earning 6.5% on a deposit, and it carries no risk at all, because the saving does not depend on any market or customer. For a business that owes money, repaying debt is usually the best safe return it can find.

Table 1.1 shows what $10,000 grows to in three years under each choice. Chapter 2 explains the arithmetic; for now, notice that each year's growth is added to the amount, and the next year's growth is earned on the larger total.

::table Table 1.1 | What Sam's $10,000 could become in three years
cols: l | n | n | n | n
head: Use of the money | Yearly return | After 1 year | After 2 years | After 3 years
row: Leave in checking | 0% | $10,000 | $10,000 | $10,000
row: Business savings account | 4% | $10,400 | $10,816 | $11,249
row: Pay off part of the cart loan | 6.5% | $10,650 | $11,342 | $12,079
src: Source: Sam's coffee cart, a fictional business. Loan rate from Book 1, chapter 9. The 4% savings rate is an assumption for this example, not a current rate. Figures rounded to the nearest dollar.
::end

### Back to the Offer

Return to the harder choice from section 1.1: $10,000 today or $11,500 in three years. The answer depends on what Sam would do with the money in between.

If the money would sit in checking, $11,500 later is better: $10,000 today would still be $10,000 in three years. If it would go into a 4% savings account, $11,500 later is still slightly better than $11,249. But if Sam would use it to pay down the 6.5% loan, the $10,000 today is better by about $580, because it would be worth $12,079 by the time the $11,500 arrived.

The same offer is good for one owner and poor for another. What decides it is the next best use of the money, which is why that use has to be named before any offer can be judged.

### The Return You Could Earn Elsewhere

The return given up by waiting is the opportunity cost of the money, sometimes called its **opportunity cost of capital**. In this book, **capital** means money used to run and grow a business, whether it comes from the owner, a lender or an investor. A business should compare each use of its capital with the best return it could earn elsewhere at a similar level of risk.

That last condition matters. Sam's loan repayment earns a safe 6.5%. An investment in a new product line might hope to earn 20%, but it might also earn nothing. The two are not fair comparisons for each other, because one is certain and the other is not. The next topic shows how risk changes the rate.

::: box cyu
1. A business has $25,000 of spare cash and a bank loan at 8%. It is offered a savings account at 5%. Which is the better safe use of the cash, and by how much a year, roughly, on the first year?
2. Using Table 1.1, at what yearly return would $10,000 today and $11,500 in three years be roughly equal: below 4%, between 4% and 6.5%, or above 6.5%? Explain how you can tell from the table.
3. Why does paying off debt early count as a safe return, while buying more stock to sell does not?
:::

::: box terms
<dl><dt>Opportunity cost</dt> <dd>The value given up by choosing one use of time, money or capacity instead of the next best use.</dd>
<dt>Capital</dt> <dd>Money used to run and grow a business, whether it comes from the owner, a lender or an investor.</dd>
<dt>Opportunity cost of capital</dt> <dd>The return a business gives up by using money one way instead of in its best alternative use of similar risk.</dd></dl>
:::

## 1.3 Risk: A Promise Is Not Cash

::: box kq
How should a business value a payment that might not arrive?
:::

Money promised for later comes with a question: will it actually arrive? Cash in the bank does not have this problem. A customer's promise, a buyer's IOU or an investment's expected profit all do. The less certain a future payment, the less it is worth today.

### Expected Value

One way to put a number on risk is to ask how likely the payment is. Maria, who runs the design studio from Books 1 and 2, finishes a $6,000 job for a new client. The client offers her a choice: $6,000 now or $6,600 in a year. The extra $600 looks generous.

But the client is a young business, and Maria knows that young businesses sometimes close before they pay their bills. Suppose she judges that there is a 1 in 10 chance the $6,600 will never arrive. The **expected value** of a risky payment is its amount multiplied by the chance that it will be paid, summed over every possible outcome. Here:

::formula Expected value = 90% &times; $6,600 + 10% &times; $0 = $5,940

On average, the later payment is worth $5,940, which is less than the $6,000 on offer today, before Maria even counts what the money could earn in the year. She should take the $6,000. If the client were a large, long-established firm with a near-certain chance of paying, the same $6,600 would be worth close to its full amount, and the choice would turn on earning power alone.

Expected value needs a probability, and in business the probability is usually a judgment, not a fact. A judgment is still better than ignoring the risk. An owner who writes down "I think 1 in 10" can test that guess later against what happened.

### The Risk Premium

Most businesses handle risk a simpler way. Instead of estimating a probability for every payment, they ask for a higher rate of return when the money is less certain. The extra return demanded for taking a risk is the **risk premium**. The rate a business demands from a particular use of its money is then:

::formula Required rate of return = Safe rate + Risk premium

The **safe rate** is the return on a use of money where payment is almost certain, such as paying down existing debt or holding a government-backed savings product. The risk premium is added on top, and it grows with the risk.

::table Table 1.2 | How the required return rises with risk
cols: l | l | l
head: Use of money | Risk of not getting paid back | Required return
row: Paying down the cart loan | Almost none | The loan rate
row: Lending to a large, long-established customer | Low | A little above the safe rate
row: A new product line in an existing business | Medium | Well above the safe rate
row: Investing in a brand-new business | High | Far above the safe rate
src: Source: General principle. The size of each premium is a judgment that differs from one business and one decision to another.
::end

The table has no numbers in its last column on purpose. Risk premiums depend on the business, the people involved and the times. What does not change is the order: the riskier the use of money, the higher the return it must offer before it is worth choosing. Investors in a new business, covered in Unit 3, demand far more than a bank lending against equipment, because many new businesses fail.

::: box cyu
1. A customer offers to pay $12,000 in six months for work you finish today, instead of $11,500 now. You think there is a 5% chance the customer will not pay at all. What is the expected value of the later payment? Which offer is better before counting earning power?
2. Why would a lender charge a new business a higher interest rate than an established one, even for a loan of the same size?
3. Put these in order of required return, lowest first: a supplier's IOU from a firm that pays every bill on time; money owed by a customer who is three months late; paying off a credit card balance.
:::

::: box terms
<dl><dt>Expected value</dt> <dd>The average result of an uncertain event: each possible amount multiplied by its chance of happening, then added together.</dd>
<dt>Risk premium</dt> <dd>The extra return demanded for accepting the risk that money may not be paid back in full or on time.</dd>
<dt>Safe rate</dt> <dd>The return on a use of money where payment is almost certain, such as paying down existing debt.</dd>
<dt>Required rate of return</dt> <dd>The lowest return a business will accept from a use of its money: the safe rate plus a premium for the risk involved.</dd></dl>
:::

## 1.4 Inflation and Buying Power

::: box kq
If prices keep rising, what will a future dollar actually buy?
:::

**Inflation** is a general rise in prices over time. When prices rise, each dollar buys less. In the United States, the Bureau of Labor Statistics measures inflation for households with the **Consumer Price Index (CPI)**, which tracks the average change in prices that urban consumers pay for a fixed basket of goods and services. A business can use it as a rough guide, but its own costs may rise faster or slower than the index. Rosa's flour and Sam's milk may follow a path of their own.

### Buying Power Shrinks

Suppose prices rise 3% a year. This rate is an assumption for teaching, not a forecast. Something that costs $100 today will cost $103 in a year, about $106.09 in two years and about $109.27 in three. Turned the other way, $10,000 received in three years will buy only what about $9,151 buys today:

::formula Buying power in today's dollars = $10,000 &divide; (1.03 &times; 1.03 &times; 1.03) = $9,151

Even if the $10,000 is paid in full and on time, nearly $850 of its value has gone. Inflation does nothing to the number written on a check. It changes what the number will buy.

### Nominal and Real Returns

A return stated in ordinary dollars, the kind written on a bank statement, is a **nominal return**. A return after allowing for inflation is a **real return**. The real return says how much more the money will actually buy.

If Sam's money earns 6.5% a year by paying down the loan, and prices rise 3% a year, the real return is roughly the difference: about 3.5%. The exact figure is a little lower:

::formula Real return = (1 + Nominal return) &divide; (1 + Inflation rate) &minus; 1

For Sam, 1.065 &divide; 1.03 &minus; 1 = 3.4%. The quick subtraction is close enough for most decisions when inflation is low. When inflation is high, the gap between the quick answer and the exact one grows.

::table Table 1.3 | Nominal and real returns with 3% inflation
cols: l | n | n | n
head: Use of the money | Nominal return | Quick real return | Exact real return
row: Leave in checking | 0% | &minus;3.0% | &minus;2.9%
row: Business savings account | 4% | 1.0% | 1.0%
row: Pay off part of the cart loan | 6.5% | 3.5% | 3.4%
src: Source: Table 1.1. Inflation of 3% a year is an assumption for this example.
::end

Cash left idle loses buying power every year that prices rise. Holding some cash is still sensible, because a business needs a buffer for bad weeks (Book 1, chapter 12). The point is that idle cash beyond that buffer has a cost, even though no bill ever arrives for it.

### Inflation Is Usually Already in the Rate

Lenders know about inflation. When a bank sets an interest rate, it expects to be paid back in dollars that buy less, so the rate it charges already includes its view of future inflation. The same is true of the savings rate a bank pays and the returns investors expect. For this reason, most business decisions are made in nominal terms: nominal cash flows, compared using a nominal rate. The mistake to avoid is mixing the two, such as forecasting sales with no price rises at all and then comparing them using a rate that expects inflation. Chapter 11 returns to this when it values a project over many years.

::: box cyu
1. With inflation of 3% a year, about what will $5,000 received in two years buy in today's dollars?
2. A savings account pays 2% while prices rise 3% a year. What is the approximate real return? What is happening to the buying power of the money in it?
3. A bakery forecasts the next five years of sales at today's prices, with no allowance for price rises. Its bank loan rate is 7.5%. What is wrong with comparing the forecast using that rate?
:::

::: box terms
<dl><dt>Inflation</dt> <dd>A general rise in prices over time, which reduces what each dollar will buy.</dd>
<dt>Consumer Price Index (CPI)</dt> <dd>A measure, published in the United States by the Bureau of Labor Statistics, of the average change over time in the prices urban consumers pay for a basket of goods and services.</dd>
<dt>Nominal return</dt> <dd>A return stated in ordinary dollars, with no adjustment for inflation.</dd>
<dt>Real return</dt> <dd>A return after allowing for inflation; it measures the change in what the money will buy.</dd></dl>
:::

## 1.5 The Discount Rate: One Number for Time

::: box kq
How does a business turn earning power, risk and inflation into a single rate it can use?
:::

The three reasons in this chapter all point the same way: money later must be larger than money now to be worth as much. A business needs one rate that captures all three, so that it can compare any two amounts at different times. Used to bring a future amount back to its value today, that rate is called the **discount rate**.

A discount rate is the required rate of return from section 1.3 under another name. It is made of the same parts:

- a safe return that the business could earn with little risk, which already includes the market's view of inflation;
- a risk premium that fits the use of money being judged.

### Choosing a Rate

Small businesses usually start from what money costs them. Three starting points are common:

- **The rate on the business's own debt.** If Sam would otherwise pay down a 6.5% loan, 6.5% is a sound rate for safe decisions, such as whether to accept a payment later.
- **The return the owner could earn elsewhere.** An owner with no debt might use the rate on savings or a similar safe product, plus a premium for any risk.
- **A target return for risky projects.** For a new product, a new location or a stake in another business, owners often set a higher rate, such as 12% or 15%, to make up for the chance of failure.

Larger businesses work out a figure called the cost of capital, which blends the cost of their debt with the return their owners expect. Chapter 9 explains it in plain terms. Whatever the method, the rate is a judgment, and a careful owner tests a decision at more than one rate (chapter 12).

### Using the Rate

Once a rate is chosen, money can be moved through time on the timeline:

- **Compounding** carries an amount forward to a later date by adding the return it would earn (chapter 2).
- **Discounting** brings a future amount back to today by taking out the return it would have earned (chapter 3).

The value of a future amount brought back to today is its **present value**. The value an amount today will grow to by a later date is its **future value**. Chapter 3 gives the formulas. For now, Table 1.4 shows how Sam's offer looks when both amounts stand at the same point, time 3.

::table Table 1.4 | Sam's offer compared at three rates
cols: l | n | n | l
head: Discount rate | $10,000 today, moved to year 3 | $11,500 in year 3 | Better choice
row: 0% | $10,000 | $11,500 | Wait
row: 4% | $11,249 | $11,500 | Wait
row: 6.5% | $12,079 | $11,500 | Take it now
src: Source: Table 1.1. Figures rounded to the nearest dollar.
::end

Between 4% and 6.5% lies a rate at which the two offers are worth exactly the same. That rate is about 4.77% a year: at that rate, $10,000 grows to $11,500 in three years. It is the return the offer itself pays for waiting. Sam should wait only if no other use of the money, at similar risk, earns more than 4.77%. Paying down the loan earns 6.5%, so Sam should take the $10,000 now.

This idea, the rate that an offer pays for itself, returns in chapter 12 as the internal rate of return. It is one of the most useful numbers in finance, because it lets an owner compare a deal with any other use of money without choosing a discount rate first.

::figure fig1_2

::: box cyu
1. Two businesses are offered the same deal: $20,000 today or $23,000 in two years. One business owes money at 9%; the other has no debt and keeps spare cash in a 3% savings account. Which business should wait, and which should take the money now? Show your reasoning without exact calculations.
2. Why would a business use a higher discount rate to judge a new product line than to judge whether to accept a customer's offer to pay later?
3. In your own words, what does the 4.77% in this topic tell Sam about the offer?
:::

::: box terms
<dl><dt>Discount rate</dt> <dd>The rate used to bring future amounts back to their value today; the required rate of return for the use of money being judged.</dd>
<dt>Compounding</dt> <dd>Carrying an amount forward in time by adding the return it earns, with each period's return earned on the growing total.</dd>
<dt>Discounting</dt> <dd>Bringing a future amount back to its value today by removing the return it would have earned in the meantime.</dd>
<dt>Present value</dt> <dd>The value today of an amount to be received or paid in the future, found by discounting at a chosen rate.</dd>
<dt>Future value</dt> <dd>The amount a sum of money today will grow to by a later date at a given rate of return.</dd></dl>
:::

::: box bip long "Harbor Lighting: Paid Now or Paid More Later?"
Dev runs Harbor Lighting, the lighting supplier from Books 1 and 2. A hotel group has ordered light fixtures for a renovation, worth $50,000 at Harbor's normal price. The hotel group's finance manager offers Dev two ways to be paid: $50,000 when the fixtures are delivered, or $56,000 in two years. "That's $6,000 extra for being patient," she says.

Dev knows from Book 1 how cash can run short when customers pay slowly. He borrows on a line of credit to cover gaps, and for this case its rate is assumed to be 9% a year. Any cash he receives early goes toward reducing what he owes on the line. So his opportunity cost is 9%.

Dev compares the two offers at the same point in time, two years from delivery. If he takes $50,000 now and uses it to pay down the line of credit, it saves 9% a year. After one year that is worth $54,500, and after two years $59,405. The later offer of $56,000 is $3,405 less.

He then works out the rate the offer pays for waiting. At 5.83% a year, $50,000 grows to $56,000 in two years: $50,000 &times; 1.0583 &times; 1.0583 = $56,000. The offer pays 5.83% for waiting. Dev's money costs him 9%, so waiting would cost him money.

Risk points the same way. The hotel group is spending heavily on renovations, and Dev has no way to know what its finances will look like in two years. A promise of $56,000 is worth less to him than its face amount even before counting what his money costs. Inflation would also shrink the buying power of the later payment.

::table Table 1.5 | Harbor Lighting: two ways to be paid for the hotel order
cols: l | n | n
head: | Paid on delivery | Paid in two years
row: Amount received | $50,000 | $56,000
row: Value at year 2, at 9% | $59,405 | $56,000
row: Rate the offer pays for waiting | | 5.83% a year
total: Advantage of payment on delivery, at year 2 | $3,405 |
src: Source: Harbor Lighting, a fictional business. The 9% line-of-credit rate is an assumption for this case.
::end

Dev asks for payment on delivery. The finance manager agrees, and Dev records the reason for his choice: the later offer paid less for waiting than his own borrowing cost, and it added a risk he could not measure.

**Questions**

1. Show how Dev calculated the $59,405. Then show that 5.83% a year turns $50,000 into $56,000 over two years.
2. If Dev had no debt and kept spare cash in a savings account at 4%, which offer would be better on earning power alone? Calculate the value of $50,000 at year 2.
3. In that case, how would the risk that the hotel group might not pay change your answer? What would you want to know about the hotel group?
4. The finance manager then offers $58,000 in two years. Is this enough for Dev, given his 9% borrowing cost? What rate does the new offer pay?
:::

::: box tla long "What Is Waiting Worth to You?"
Use your own business, an employer's business or your household finances.

1. List every place spare money could go today: accounts that pay interest, debts you could pay down early, bills you could pay ahead. Write the yearly rate for each.
2. Which of these is the best safe use of money? That rate is your safe rate.
3. Find one payment you expect to receive later, such as money a customer owes, a refund or a deposit you will get back. How sure are you that it will arrive in full and on time? Write a rough chance in percent.
4. Work out the expected value of that payment. Then use your safe rate to estimate what the same amount, if you had it today, would grow to by the date the payment is due.
5. Suppose a customer offered you a choice between payment now and a larger payment in a year. How much larger would the later payment need to be before you would wait? Write the reasons for your answer.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A dollar today is worth more than a dollar later, because money in hand can earn a return, carries no risk of non-payment and is not yet worn down by inflation. A timeline shows when each amount arrives. (1.1)
- The return given up by waiting is the opportunity cost of the money. For a business with debt, paying the debt down early is usually the best safe return. The same offer can suit one owner and not another. (1.2)
- A promised payment is worth less when it might not arrive. Expected value adjusts for the chance of non-payment; a risk premium raises the required return as risk rises. (1.3)
- Inflation reduces what future dollars will buy. A real return is roughly the nominal return minus inflation. Most decisions use nominal amounts and a nominal rate, without mixing the two. (1.4)
- A discount rate combines a safe return and a risk premium into one rate used to move money through time. The rate an offer pays for waiting can be compared with the business's own rate. (1.5)

</div>

### Multiple-Choice Questions

::mcq
1. Which is NOT one of the three main reasons a dollar today is worth more than a dollar later?
   a) Money in hand can earn a return
   b) A promise to pay later may not be kept
   c) Rising prices reduce what a future dollar will buy
   d) Money received later is taxed at a higher rate
2. A business owes $40,000 at 8% a year and could also place spare cash in a savings account at 3%. What is the best safe return available on its spare cash?
   a) 3%
   b) 5%
   c) 8%
   d) 11%
3. $10,000 grows at 5% a year, with each year's return added to the total. What is it worth after two years?
   a) $11,000.00
   b) $11,025.00
   c) $10,500.00
   d) $11,576.25
4. A customer will pay $8,000 in a year. You judge there is a 15% chance it will not pay at all. What is the expected value of the payment?
   a) $6,800
   b) $1,200
   c) $8,000
   d) $7,200
5. A savings account pays 2% while prices rise 4% a year. What is the approximate real return?
   a) 6%
   b) 2%
   c) &minus;2%
   d) 0.5%
6. A business's money earns 6% nominal, and inflation is 2%. Using the exact formula, what is the real return?
   a) 3.92%
   b) 4.00%
   c) 8.12%
   d) 3.00%
7. Which use of money should carry the highest required rate of return?
   a) Paying down an existing bank loan
   b) Lending to a long-established customer
   c) Buying a share in a brand-new business
   d) Adding a new product line to an existing business
8. An offer pays $20,000 today or $22,050 in two years. At what yearly rate are the two worth the same?
   a) 5%
   b) 10.25%
   c) 2.5%
   d) 4.88%
9. A business uses a discount rate of 9% and is offered the deal in question 8. What should it do?
   a) Wait for $22,050, because it is the larger amount
   b) Take $20,000 now, because its own rate is higher than the rate the offer pays for waiting
   c) Wait, because the offer's rate is higher than 9%
   d) It makes no difference
::end

### Short-Answer Questions

1. Rosa, who owns Hearth Bakery, is offered $15,000 today or $16,800 in two years by a buyer for some old equipment. Hearth's oven loan from Book 1 charges 7.5% a year, and Rosa can repay it early without a penalty. Which offer should she take on earning power alone? Show the value of $15,000 at year 2, and the rate the later offer pays for waiting.
2. Maria is owed $4,000 by a client who has paid late before. The client offers either $3,800 today or the full $4,000 in three months. Explain, in three or four sentences, the reasons Maria might take $3,800, using the ideas of earning power and risk.
3. A business forecasts that a new delivery van will save $6,000 a year in courier fees for five years. Explain why the owner should not simply add up the savings to $30,000 and compare that with the van's price, and name the rate the owner would need to choose.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Chapter 1 done. Writing Chapter 2.

**Claude created `ch02.md`**

```markdown
@chapter 2 | Interest and Compounding
@unit 1
@intro
Interest is the price of using someone else's money. Every loan a business takes, every savings account it holds and every unpaid supplier bill that carries a late charge has an interest rate behind it. Chapter 1 explained why that price exists: the lender gives up earning power, takes a risk and is repaid in dollars that may buy less.

This chapter shows how interest is worked out. It starts with simple interest, which is charged only on the amount first borrowed, then moves to compound interest, where interest is charged on earlier interest too. It shows how much difference the timing of interest makes, and how to turn rates quoted in different ways into one rate that can be compared fairly. By the end, an owner can look at two loan offers and say which one really costs more.
@endintro

By the end of this chapter you will be able to:

- name the parts of a loan: principal, interest rate and term;
- calculate simple interest for any period;
- calculate how a sum grows with compound interest;
- estimate how long money takes to double with the rule of 72;
- convert a rate compounded monthly, quarterly or daily into an effective annual rate;
- explain what an APR shows and what it can leave out.

## 2.1 What Interest Is

::: box kq
What are the parts of a loan, and what does the interest rate actually measure?
:::

When a business borrows, it receives an amount of money now and agrees to pay more back later. The amount borrowed is the **principal**. The extra paid for the use of the money is **interest**. The **interest rate** is interest stated as a percentage of the principal for a period of time, usually a year. The length of time over which the loan is repaid is its **term**.

Book 1 described the first loan Sam took out for the coffee cart: $10,000 at 7% a year. In the cart's first year, Sam paid $700 of interest, which is 7% of $10,000, plus $2,000 of principal. The interest was the cost of having the bank's $10,000 to buy the cart a year earlier than Sam's own savings would have allowed.

### Two Sides of Every Rate

Every interest rate has a borrower and a lender. For the borrower, it is a cost. For the lender, it is a return. The same arithmetic serves both. A savings account is simply a loan from the business to the bank, and the bank pays interest for the use of the money.

The rate a lender charges follows the reasons in chapter 1. It must pay the lender for the earning power it gives up, cover the chance that it will not be repaid and keep up with inflation. That is why rates differ between borrowers. A long-established business with steady profits, valuable equipment the lender could take if payments stop and years of paying on time pays a lower rate than a new business with none of these. Chapter 6 shows how lenders judge a business.

### Rates Are Stated per Year

Unless a lender says otherwise, an interest rate is stated per year. A loan "at 7%" costs 7% of the amount owed for each full year it is outstanding. For a shorter time, the business pays a share of that. For a longer time, it pays more, and how much more depends on whether interest is simple or compound, the subject of the next two topics.

Rates in this book are round assumptions chosen to teach the method. Real rates change often, with the economy and with each lender's view of each borrower, so no rate in these pages should be read as a guide to what a business can borrow at today.

::: box cyu
1. A business borrows $12,000 for one year and repays $12,960 at the end of the year. What are the principal, the interest and the interest rate?
2. Why is a savings account described as a loan from the depositor to the bank?
3. Two businesses ask the same bank for a $30,000 loan. One has traded for eight years and owns its building; the other opened six months ago. Which is likely to be offered the lower rate, and why?
:::

::: box terms
<dl><dt>Principal</dt> <dd>The amount of money borrowed or deposited, on which interest is calculated.</dd>
<dt>Interest</dt> <dd>The amount paid for the use of borrowed money, on top of the principal.</dd>
<dt>Interest rate</dt> <dd>Interest stated as a percentage of the principal for a period of time, usually one year.</dd>
<dt>Term</dt> <dd>The length of time over which a loan is to be repaid.</dd></dl>
:::

## 2.2 Simple Interest

::: box kq
How is interest worked out when it is charged only on the amount first borrowed?
:::

**Simple interest** is charged only on the principal. It does not grow from one period to the next, because interest is never added to the amount owed. The formula is:

::formula Simple interest = Principal &times; Annual interest rate &times; Time in years

For Sam's first loan, one year of simple interest is $10,000 &times; 7% &times; 1 = $700. Two years would be $1,400, three years $2,100, and so on: the same $700 each year, as long as the principal stays at $10,000.

### Interest for Part of a Year

Many business loans last less than a year. To charge interest for part of a year, the time is written as a fraction: months divided by 12, or days divided by the number of days the lender counts in a year. Lenders differ on that last point. Some divide by 365, some by 360, and the choice changes the cost slightly. A careful borrower reads the loan agreement to see which one is used.

Suppose Harbor Lighting borrows $20,000 on its line of credit for 90 days, at an assumed 9% a year, to buy stock for a large order. Counting a 365-day year:

::formula Interest = $20,000 &times; 9% &times; 90 &divide; 365 = $443.84

With a 360-day year, the same loan would cost $20,000 &times; 9% &times; 90 &divide; 360 = $450.00. The $6.16 difference is small here, but on a large balance held all year, a 360-day count adds about 1.4% to the interest bill.

::table Table 2.1 | Simple interest on Harbor's $20,000 at 9% a year
cols: l | n | n
head: Time borrowed | Interest, 365-day year | Interest, 360-day year
row: 30 days | $147.95 | $150.00
row: 90 days | $443.84 | $450.00
row: 180 days | $887.67 | $900.00
row: 365 days | $1,800.00 | $1,825.00
src: Source: Harbor Lighting, a fictional business. The 9% rate is an assumption for this example.
::end

### Where Simple Interest Appears

Simple interest is used for short loans and for any loan where interest is paid as it falls due. A line of credit usually charges interest each month on the balance used, and the business pays it each month. Because the interest is paid rather than added to the balance, the balance does not grow, and the effect is simple interest. The same is true of most term loans: each payment covers the interest for the period, so interest never builds on interest. Chapter 4 shows how this works in a loan schedule.

Simple interest stops being the right model when interest is not paid but left to build up. That is when compounding begins.

::: box cyu
1. Calculate the simple interest on $15,000 borrowed for 120 days at 8% a year, using a 365-day year. Then repeat with a 360-day year.
2. A business borrows $50,000 for three years at 6% simple interest and pays nothing until the end. How much does it repay in total?
3. Why does a line of credit on which interest is paid every month behave like simple interest, even over several years?
:::

::: box terms
<dl><dt>Simple interest</dt> <dd>Interest charged only on the original principal, never on earlier interest: principal &times; rate &times; time in years.</dd></dl>
:::

## 2.3 Compound Interest

::: box kq
What happens when interest is added to the balance and then earns interest itself?
:::

With **compound interest**, the interest for each period is added to the balance, and the next period's interest is charged on the larger total. Interest earns interest. Each **compounding period** is the length of time after which interest is added: a year, a quarter, a month or a day.

### Year by Year

Suppose Sam's $10,000 were left in an account paying 7% a year, compounded once a year, and nothing was taken out. After one year, interest is $700 and the balance is $10,700. In the second year, interest is 7% of $10,700, which is $749, and the balance is $11,449. The extra $49 is interest on the first year's interest. In the third year, interest is 7% of $11,449, or $801.43, and the balance reaches $12,250.43.

The pattern is the same every year: multiply the balance by 1.07. After any number of years, the balance is:

::formula Future value = Principal &times; (1 + Rate per period)<sup>Number of periods</sup>

The small raised number is a power: (1.07)<sup>3</sup> means 1.07 &times; 1.07 &times; 1.07. For Sam's $10,000 after three years, $10,000 &times; 1.07<sup>3</sup> = $12,250.43. Any calculator with a power key (often marked x<sup>y</sup> or ^) or a spreadsheet will work this out. In a spreadsheet, the formula is =10000*1.07^3.

::table Table 2.2 | $10,000 at 7% a year: simple interest and compound interest
cols: l | n | n | n
head: After | Simple interest | Compound interest | Difference
row: 1 year | $10,700.00 | $10,700.00 | $0.00
row: 2 years | $11,400.00 | $11,449.00 | $49.00
row: 3 years | $12,100.00 | $12,250.43 | $150.43
row: 5 years | $13,500.00 | $14,025.52 | $525.52
row: 10 years | $17,000.00 | $19,671.51 | $2,671.51
row: 20 years | $24,000.00 | $38,696.84 | $14,696.84
src: Source: Illustration. Compound interest is added once a year.
::end

::figure fig2_1

Over a year or two, the two methods barely differ. Over ten years, compound interest earns $9,671.51 against simple interest's $7,000. Over twenty years, compound interest earns more than twice as much. Compound growth starts slowly and speeds up, because every year's growth is earned on a larger base.

### The Rule of 72

A quick way to sense compound growth is the **rule of 72**: divide 72 by the yearly rate, in percent, to estimate how many years money takes to double.

::formula Years to double &asymp; 72 &divide; Yearly rate in percent

At 7%, money doubles in about 72 &divide; 7 = 10.3 years. The exact answer is 10.2 years, so the rule is close. At 9%, it gives 8 years, against an exact 8.04. At 12%, it gives 6 years, against 6.12. The rule works best for rates between about 4% and 15%. It is for quick estimates, not for contracts.

### Compounding Works Against Borrowers Too

Compounding is good news for a saver and bad news for a borrower who lets interest build up. A debt on which nothing is paid grows exactly like Sam's savings in Table 2.2. At 18% a year, a $5,000 unpaid balance doubles in about 72 &divide; 18 = 4 years. This is why debts with interest added to the balance, such as unpaid card balances or loans where payments are paused, can grow quickly out of reach. Chapter 4 shows how a loan's payments are set so that this never happens on a normal loan.

::: box cyu
1. Calculate what $8,000 grows to in four years at 5% a year, compounded once a year. How much of the growth is interest on earlier interest?
2. Use the rule of 72 to estimate how long $25,000 takes to grow to $50,000 at 6% a year. About how long to reach $100,000?
3. A business leaves a supplier's overdue $3,000 bill unpaid. The supplier adds a late charge of 2% a month to the balance. Use the rule of 72 to estimate how long the bill takes to double.
:::

::: box terms
<dl><dt>Compound interest</dt> <dd>Interest calculated on the principal plus all interest added in earlier periods, so that interest earns interest.</dd>
<dt>Compounding period</dt> <dd>The length of time after which interest is added to the balance, such as a year, a quarter, a month or a day.</dd>
<dt>Rule of 72</dt> <dd>A quick estimate of the years needed for money to double at compound interest: 72 divided by the yearly rate in percent.</dd></dl>
:::

## 2.4 How Often Interest Is Added

::: box kq
If two rates are both called 12% a year, can one cost more than the other?
:::

A rate quoted "per year" does not always mean interest is added once a year. Many loans and accounts add interest monthly, some quarterly and some daily. The rate quoted for the year is then the **nominal annual rate**: the rate per period multiplied by the number of periods in a year. A loan at 12% a year compounded monthly charges 12% &divide; 12 = 1% a month. That monthly rate is the **periodic rate**.

### The Effect of Adding Interest More Often

Because each month's interest is added to the balance, the next month's interest is charged on a slightly larger amount. Over a year, the total is more than 12%. A borrower who owes $10,000 and pays nothing for a year at 1% a month owes $10,000 &times; 1.01<sup>12</sup> = $11,268.25 at the end of it: 12.68%, not 12%.

The true yearly cost, once compounding is counted, is the **effective annual rate (EAR)**:

::formula Effective annual rate = (1 + Nominal annual rate &divide; Periods per year)<sup>Periods per year</sup> &minus; 1

::table Table 2.3 | A nominal rate of 12% a year, compounded at different intervals
cols: l | n | n | n
head: Interest added | Periodic rate | Balance after 1 year, on $10,000 | Effective annual rate
row: Once a year | 12% | $11,200.00 | 12.00%
row: Every quarter | 3% | $11,255.09 | 12.55%
row: Every month | 1% | $11,268.25 | 12.68%
row: Every day (365) | 0.0329% | $11,274.75 | 12.75%
src: Source: Illustration. Daily rate shown rounded; calculations use 12% &divide; 365.
::end

::figure fig2_2

The gain from more frequent compounding shrinks as the periods get shorter. Moving from yearly to quarterly adds more than half a point. Moving from monthly to daily adds less than a tenth. However often interest is added, a 12% nominal rate never reaches 12.75% by much; there is a ceiling.

### Two Rates That Look the Same

Rosa's equipment loan from Book 1 is $50,000 at 7.5% a year, repaid in 60 monthly payments. Its periodic rate is 7.5% &divide; 12 = 0.625% a month. Its effective annual rate is:

::formula (1 + 0.075 &divide; 12)<sup>12</sup> &minus; 1 = 7.76%

Suppose another lender had offered 7.7% a year with interest added once a year. The second rate looks higher, and on the nominal figure it is. But its effective rate is 7.7%, while Rosa's monthly loan costs 7.76% once compounding is counted. Rates can be compared fairly only when they are stated the same way, and the effective annual rate is the common measure.

### Going the Other Way

Sometimes a business knows the effective rate it wants and needs the monthly rate. The formula runs in reverse:

::formula Periodic rate = (1 + Effective annual rate)<sup>1 &divide; Periods per year</sup> &minus; 1

For an effective rate of 7.76%, the monthly rate is 1.0776<sup>1/12</sup> &minus; 1 = 0.625%. In a spreadsheet, =1.0776^(1/12)-1 does the work.

::: box cyu
1. A loan charges 9% a year, compounded monthly. What is the monthly rate, and what is the effective annual rate?
2. Which costs more: 8% a year compounded quarterly, or 8.2% a year compounded once a year? Show the effective rate of each.
3. A savings account advertises 5% a year with interest added daily. Without exact calculation, will the effective rate be just over 5%, around 5.5% or over 6%? Explain.
:::

::: box terms
<dl><dt>Nominal annual rate</dt> <dd>The rate per period multiplied by the number of periods in a year, without allowing for compounding within the year.</dd>
<dt>Periodic rate</dt> <dd>The interest rate for one compounding period, such as one month: the nominal annual rate divided by the number of periods in a year.</dd>
<dt>Effective annual rate (EAR)</dt> <dd>The true yearly rate once compounding within the year is counted; the fair basis for comparing rates quoted in different ways.</dd></dl>
:::

## 2.5 APR and Comparing Loan Offers

::: box kq
What does an APR tell a borrower, and what should a business borrower check for itself?
:::

Lenders quote rates in many ways: a yearly rate, a monthly rate, a rate with fees on top, or a total charge with no rate at all. To make these comparable for consumers, United States law uses the **annual percentage rate (APR)**. Under the federal Truth in Lending Act and the Consumer Financial Protection Bureau's rule that carries it out, known as Regulation Z, lenders must disclose the APR on most loans to individuals for personal, family or household use.

### What an APR Includes

An APR expresses the cost of credit as a yearly rate. It includes the interest and certain other charges for the credit, such as some loan fees, spread over the life of the loan. That is its main strength: two loans with the same interest rate but different fees will show different APRs.

An APR is calculated as a nominal rate, though. For a loan with monthly payments, the APR is the monthly cost multiplied by 12. It does not show the extra cost of compounding within the year. A loan with an APR of 12% and monthly payments has an effective annual rate of about 12.68%, as Table 2.3 showed. For comparing two loans that both have monthly payments, this does not matter, because both APRs are stated the same way. It matters when comparing a monthly loan with one that charges in a different pattern.

### Business Loans Are Different

Regulation Z exempts credit given mainly for business, commercial or agricultural purposes. A loan to expand a business falls outside it, even if the owner signs for it personally. A few states have passed their own rules requiring some disclosures on business financing, but there is no single national rule.

So a business borrower may be offered a monthly rate, a "factor rate" (a fixed multiple of the amount borrowed, covered in chapter 5), a rate with fees listed separately, or simply a payment amount. The protection a consumer gets from a required APR is not guaranteed. The business must do the comparison itself, or ask each lender in writing for the APR and the total cost of the loan.

### A Checklist for Comparing Rates

Before comparing any two borrowing offers, a business owner can ask:

- **How often is interest charged or added?** Convert every rate to an effective annual rate.
- **Is the rate charged on the full amount or on the balance still owed?** A rate charged on the full amount for the whole term, even as the loan is repaid, costs far more than it sounds (chapter 5).
- **What fees are charged, and when?** Fees paid up front raise the true cost, especially on short loans.
- **Is the rate fixed or variable?** A **fixed rate** stays the same for the term. A **variable rate** moves up or down with a published benchmark, so the payments can change.
- **How is a year counted?** A 360-day year costs slightly more than a 365-day year at the same quoted rate.

Chapter 5 turns this checklist into a full method for finding the true cost of borrowing, including fees, leases and the short-term finance products that hide their cost in a payment amount.

::: box cyu
1. A loan with monthly payments has an APR of 9%. What is its effective annual rate?
2. Why might two loans with the same interest rate show different APRs?
3. A business owner is offered a loan with a stated "monthly rate of 1.25%". The lender says the loan is for business use and gives no APR. What two figures should the owner work out before comparing it with a bank loan quoted at 13% a year compounded once a year?
:::

::: box terms
<dl><dt>Annual percentage rate (APR)</dt> <dd>The cost of credit expressed as a yearly rate, including interest and certain fees; in the United States it must be disclosed on most consumer loans. It is a nominal rate and does not show compounding within the year.</dd>
<dt>Regulation Z</dt> <dd>The federal rule, administered by the Consumer Financial Protection Bureau, that carries out the Truth in Lending Act, including the duty to disclose the APR on most consumer credit.</dd>
<dt>Fixed rate</dt> <dd>An interest rate that stays the same for the whole term of a loan.</dd>
<dt>Variable rate</dt> <dd>An interest rate that changes during a loan's term, following a published benchmark rate.</dd></dl>
:::

::: box bip long "Cobalt & Thread: Card or Line of Credit?"
Priya runs Cobalt & Thread, the clothing shop from Books 1 and 2. In late summer she places a $30,000 order with a supplier for autumn coats and sweaters. The supplier wants payment on delivery. Priya expects to sell enough of the stock to repay the money in three months.

She has two ways to pay. Her business credit card charges 1.5% a month on any balance not paid by the due date and pays 1% cash back on purchases. Her bank line of credit, from Book 1, charges 9% a year on the amount used, with interest paid each month. The line has room for the order.

Priya first puts both rates on the same footing. The card's 1.5% a month is a nominal 18% a year. Because unpaid interest is added to the card balance each month, its effective annual rate is 1.015<sup>12</sup> &minus; 1 = 19.56%. The line of credit's interest is paid monthly, so it does not compound: 9% a year is close to its true cost.

Then she works out the cost of carrying $30,000 for three months each way. On the card, with nothing paid until the end, the balance grows to $30,000 &times; 1.015<sup>3</sup> = $31,370.10, so interest is $1,370.10. The 1% cash back is worth $300, leaving a net cost of $1,070.10. On the line of credit, interest is $30,000 &times; 9% &times; 3 &divide; 12 = $675.

::table Table 2.4 | Cobalt & Thread: carrying a $30,000 order for three months
cols: l | n | n
head: | Business credit card | Line of credit
row: Quoted rate | 1.5% a month | 9% a year
row: Effective annual rate | 19.56% | 9.00%
row: Interest over three months | $1,370.10 | $675.00
row: Cash back | &minus;$300.00 |
total: Net cost | $1,070.10 | $675.00
src: Source: Cobalt & Thread, a fictional business. Card terms and line-of-credit rate are assumptions for this case. Line-of-credit interest is paid monthly.
::end

The line of credit saves $395.10. The card has one advantage, though. If Priya could pay the whole card balance by its first due date, she would pay no interest and keep the $300 cash back. The card is cheap for money she can repay within a few weeks, and expensive for money she cannot.

Priya pays the supplier from the line of credit. She keeps the card for small purchases that she pays off in full each month.

**Questions**

1. Show the calculation of the card's effective annual rate and its interest over three months.
2. Suppose the stock sells faster and Priya can repay after two months. Recalculate both costs. Which is cheaper now?
3. The card's cash back is 1%. How high would the cash back rate need to be for the card to cost the same as the line of credit over three months?
4. Why is it a mistake to compare the card's "1.5%" with the line of credit's "9%" without converting them first?
:::

::: box tla long "Read Your Own Rates"
Use the loans, cards and accounts of a business you know, or your own household.

1. List every account that charges or pays interest: loans, lines of credit, cards, savings accounts. For each, find the quoted rate and how often interest is added or charged. Statements and loan agreements usually show both.
2. Convert each rate to an effective annual rate.
3. Rank the debts from most to least expensive by effective rate. Is the order the same as the order of quoted rates?
4. For any loan, check whether the agreement says how many days it counts in a year. If it uses 360, work out how much more that costs on the current balance than a 365-day count.
5. Using the rule of 72, estimate how long the most expensive debt would take to double if nothing were paid on it.
6. Write two sentences on which debt you would repay first with spare cash, and why.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A loan has a principal, an interest rate and a term. The rate pays the lender for earning power, risk and inflation, so it differs between borrowers. Rates are stated per year unless the lender says otherwise. (2.1)
- Simple interest is charged on the principal only: principal &times; rate &times; time. It applies to short loans and to any loan where interest is paid as it falls due. The day count used affects the cost. (2.2)
- Compound interest adds each period's interest to the balance, so interest earns interest. Future value = principal &times; (1 + rate)<sup>periods</sup>. The rule of 72 estimates the years to double. (2.3)
- A nominal rate compounded more than once a year costs more than its quoted figure. The effective annual rate counts the compounding and is the fair way to compare rates. (2.4)
- An APR includes interest and certain fees and must be disclosed on most consumer loans, but it is a nominal rate. Business credit is generally exempt, so a business borrower should convert offers to effective rates itself. (2.5)

</div>

### Multiple-Choice Questions

::mcq
1. A business borrows $18,000 for 73 days at 10% a year, simple interest, with a 365-day year. What is the interest?
   a) $1,800.00
   b) $360.00
   c) $365.00
   d) $240.00
2. Which loan is most likely to behave like simple interest over its whole life?
   a) A loan on which nothing is paid until the end, with interest added each month
   b) An unpaid card balance
   c) A line of credit on which interest is paid each month
   d) An overdue bill that adds a monthly late charge to the balance
3. $5,000 is invested at 8% a year, compounded once a year. What is it worth after three years?
   a) $6,298.56
   b) $6,200.00
   c) $5,400.00
   d) $6,802.44
4. Using the rule of 72, about how long does money take to double at 8% a year?
   a) 8 years
   b) 7.2 years
   c) 12 years
   d) 9 years
5. A loan charges 6% a year, compounded monthly. What is the effective annual rate?
   a) 6.00%
   b) 6.17%
   c) 6.09%
   d) 0.50%
6. Which offer has the lowest effective annual rate?
   a) 10% a year, compounded monthly
   b) 10.4% a year, compounded once a year
   c) 10% a year, compounded quarterly
   d) 10% a year, compounded daily
7. What does an APR leave out that an effective annual rate includes?
   a) Certain loan fees
   b) The interest rate
   c) The effect of compounding within the year
   d) The length of the loan
8. A card charges 2% a month on unpaid balances. What is its effective annual rate?
   a) 26.82%
   b) 24.00%
   c) 2.00%
   d) 22.00%
9. A business borrows $40,000 for 180 days at 7% a year. How much more interest does it pay if the lender counts a 360-day year rather than a 365-day year?
   a) $0.00
   b) $280.00
   c) $19.18
   d) $1,400.00
::end

### Short-Answer Questions

1. Rosa's equipment loan is quoted at 7.5% a year with monthly payments. A second lender offers 7.7% a year with interest added once a year, and a third offers 7.4% a year with interest added daily on a 365-day year. Calculate the effective annual rate of each and rank them from cheapest to most expensive.
2. Sam leaves $12,000 in an account at 5% a year, compounded once a year, for six years. Calculate the balance at the end, the total interest, and how much of that interest would not have been earned with simple interest. Then check your answer against the rule of 72.
3. Explain to a new business owner, in four or five plain sentences, why a lender's "1.5% a month" and a bank's "15% a year" cannot be compared directly, and what the owner should do before deciding.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude created `ch03.md`**

```markdown
@chapter 3 | Present and Future Value
@unit 1
@intro
Chapter 2 showed how money grows when interest is added. This chapter turns that idea into a set of tools for moving any amount of money to any point in time. Carried forward, an amount has a future value. Brought back to today, it has a present value. With these two ideas, an owner can compare a payment now with a payment later, a lump sum with a stream of monthly payments, and an uneven set of future amounts with a single price today.

The same tools sit behind almost every number in the rest of this book. A loan payment is the present value of the loan spread over its term. A lease has a present value that can be compared with buying. A project is worth doing when the present value of what it brings in is greater than what it costs. Learn these tools well here, and every later chapter will be easier.
@endintro

By the end of this chapter you will be able to:

- calculate the future value of an amount today, with interest added yearly or monthly;
- calculate the present value of an amount to be received later;
- find the present and future value of a series of equal payments;
- work out a loan payment, and the interest rate hidden in a payment plan;
- value a set of uneven future amounts by discounting each one;
- use spreadsheet functions for these calculations and avoid their common traps.

## 3.1 Future Value

::: box kq
What will an amount of money today be worth at a later date?
:::

Chapter 2 gave the formula for compound growth. In this chapter it is written in the form used throughout the book:

::formula Future value (FV) = Present value (PV) &times; (1 + r)<sup>n</sup>

Here *r* is the rate for one period and *n* is the number of periods. If interest is added once a year, *r* is the yearly rate and *n* the number of years. If interest is added monthly, *r* is the monthly rate and *n* the number of months.

### Rosa's Equipment Reserve

Rosa wants to replace Hearth's second oven in about three years. She decides to set aside $20,000 now in a business savings account that, for this example, pays 4% a year with interest added monthly. The monthly rate is 4% &divide; 12 = 0.3333%, and three years is 36 months:

::formula FV = $20,000 &times; (1 + 0.04 &divide; 12)<sup>36</sup> = $22,545.44

The reserve will have earned $2,545.44 by the time she needs it. If interest were added only once a year, it would be $20,000 &times; 1.04<sup>3</sup> = $22,497.28, about $48 less.

### Future Value Factors

The part of the formula in brackets, (1 + r)<sup>n</sup>, is the **future value factor**. It shows what $1 grows to. Multiply any amount by the factor to find its future value. Table 3.1 shows factors for yearly compounding.

::table Table 3.1 | What $1 grows to: future value factors, interest added once a year
cols: l | n | n | n | n
head: Years | 4% | 7% | 10% | 15%
row: 1 | 1.0400 | 1.0700 | 1.1000 | 1.1500
row: 3 | 1.1249 | 1.2250 | 1.3310 | 1.5209
row: 5 | 1.2167 | 1.4026 | 1.6105 | 2.0114
row: 10 | 1.4802 | 1.9672 | 2.5937 | 4.0456
src: Source: Calculated as (1 + rate)<sup>years</sup>, rounded to four decimal places.
::end

Two patterns stand out. Higher rates grow money faster, and the gap widens with time. At 15%, a dollar doubles in five years and quadruples in ten. Rates that look close in the first year lead far apart over a decade.

::: box cyu
1. Using Table 3.1, what does $15,000 grow to in five years at 7%, with interest added once a year?
2. Sam puts $8,000 into an account at 6% a year with interest added monthly. What is it worth in two years?
3. Why is the factor for 10 years at 15% more than twice the factor for 5 years at 15%? Hint: multiply the five-year factor by itself.
:::

::: box terms
<dl><dt>Future value factor</dt> <dd>The amount that $1 grows to at a given rate over a given number of periods: (1 + rate)<sup>periods</sup>.</dd></dl>
:::

## 3.2 Present Value and Discounting

::: box kq
What is a payment due in the future worth today?
:::

Turn the future value formula around, and it gives the value today of an amount to be received later:

::formula Present value (PV) = Future value &divide; (1 + r)<sup>n</sup>

This is **discounting**: removing the return the money would have earned between today and the date it arrives. The rate used is the discount rate from chapter 1, the required return for that use of money.

### Sam's Offer, Brought Back to Today

In chapter 1, Sam was offered $10,000 today or $11,500 in three years, and paying down a 6.5% loan was the best safe use of the money. Chapter 1 compared the offers at year 3. Discounting compares them today:

::formula PV of $11,500 in three years = $11,500 &divide; 1.065<sup>3</sup> = $9,520.26

The later offer is worth $9,520.26 today, about $480 less than the $10,000 on the table. The answer agrees with chapter 1, where the $10,000 was worth $12,079 at year 3 against the $11,500 offer. Moving both amounts to the same date always gives the same choice, whichever date is used.

### Discount Factors

The number 1 &divide; (1 + r)<sup>n</sup> is the **discount factor**: what $1 received in the future is worth today. Multiply a future amount by its discount factor to find its present value.

::table Table 3.2 | What $10,000 received later is worth today
cols: l | n | n | n
head: Received in | At 4% | At 7% | At 10%
row: 1 year | $9,615.38 | $9,345.79 | $9,090.91
row: 3 years | $8,889.96 | $8,162.98 | $7,513.15
row: 5 years | $8,219.27 | $7,129.86 | $6,209.21
row: 10 years | $6,755.64 | $5,083.49 | $3,855.43
src: Source: Calculated as $10,000 &divide; (1 + rate)<sup>years</sup>.
::end

::figure fig3_1

Table 3.2 and Figure 3.1 show the two forces that shrink a future amount. The longer the wait, the less it is worth today. The higher the rate, the faster the value falls. At 10%, $10,000 due in ten years is worth less than $3,900 today. This is why businesses that use high discount rates, such as investors in young companies, care so much about money arriving soon: distant profits count for little at a high rate.

### Present Value as a Price

Present value answers a practical question: what is the most you should pay today for a future amount? If a customer will pay Rosa $10,000 in three years, and her required return is 7%, the right to that payment is worth $8,162.98 to her today. If someone offered to buy that right from her for $8,500, she would come out ahead by selling. If they offered $7,800, she would do better to wait. Chapter 11 uses this same idea to value whole projects.

::: box cyu
1. What is $25,000 received in four years worth today at 8% a year?
2. Using Table 3.2, what is $40,000 received in five years worth today at 7%?
3. Two customers owe you $5,000 each. One will pay in one year, the other in three. At a 10% rate, how much more is the first debt worth today than the second?
:::

::: box terms
<dl><dt>Discounting</dt> <dd>Bringing a future amount back to its value today by removing the return it would have earned in the meantime: future value &divide; (1 + rate)<sup>periods</sup>.</dd>
<dt>Discount factor</dt> <dd>What $1 received at a future date is worth today at a given rate: 1 &divide; (1 + rate)<sup>periods</sup>.</dd></dl>
:::

## 3.3 Annuities: A Series of Equal Payments

::: box kq
How do you value a stream of equal payments, such as rent, loan payments or monthly savings?
:::

Many business cash flows come as a series of equal amounts at regular intervals: rent, loan payments, lease payments, subscription fees, monthly savings. A series of equal payments made at regular intervals is an **annuity**. When each payment is made at the end of its period, it is an **ordinary annuity**. When each payment is made at the start of its period, as rent usually is, it is an **annuity due**.

An annuity could be valued one payment at a time, discounting each and adding them up. For 60 monthly payments that is 60 calculations. Two formulas do the same work in one step.

### Future Value of an Annuity

Suppose Sam saves $500 at the end of every month for three years in an account paying 4% a year, with interest added monthly. The monthly rate is 0.3333% and there are 36 payments. The **future value of an annuity** is:

::formula FV of an annuity = Payment &times; [(1 + r)<sup>n</sup> &minus; 1] &divide; r

For Sam: $500 &times; [(1.003333)<sup>36</sup> &minus; 1] &divide; 0.003333 = $19,090.78. Sam pays in $18,000, and the account adds $1,090.78 of interest. The interest is smaller than on a single deposit of $18,000 made at the start, because most of the money goes in later and has less time to grow.

### Present Value of an Annuity

The **present value of an annuity** is the value today of all the payments, each discounted:

::formula PV of an annuity = Payment &times; [1 &minus; (1 + r)<sup>&minus;n</sup>] &divide; r

The small minus sign in the power means "divide by": (1 + r)<sup>&minus;n</sup> is the same as 1 &divide; (1 + r)<sup>n</sup>.

Book 1, chapter 9 used this formula to value Hearth's shop lease: five years at $6,500 a month, at 7% a year. The monthly rate is 7% &divide; 12 = 0.5833%, and there are 60 payments:

::formula PV = $6,500 &times; [1 &minus; (1.005833)<sup>&minus;60</sup>] &divide; 0.005833 = $328,263

Rosa will pay $390,000 in rent over the five years, but the promise to pay it is equivalent to owing $328,263 today. Later payments count for less because they are further away.

### Payments at the Start of Each Period

Book 1 treated each rent payment as made at the end of its month to keep the arithmetic simple. Rent is usually paid at the start of the month, which makes the lease an annuity due. Each payment arrives one month sooner, so each is worth one month's interest more. To value an annuity due, multiply the ordinary annuity value by (1 + r):

::formula PV of an annuity due = PV of an ordinary annuity &times; (1 + r)

For the lease, $328,262.96 &times; 1.005833 = $330,177.83. Paying at the start of each month adds about $1,915 to the value of the obligation. The difference is small here, but on large or long contracts the timing of each payment is worth getting right.

### A Payment That Never Stops

An annuity that goes on forever is a **perpetuity**. Its present value has a very simple formula:

::formula PV of a perpetuity = Payment per period &divide; r

A perpetuity of $6,000 a year at 8% is worth $6,000 &divide; 8% = $75,000 today. That may look strange: an endless stream worth a fixed amount. It makes sense because $75,000 invested at 8% would pay $6,000 a year forever without ever being used up. Few business payments last forever, but the formula is useful for rough values of long-lasting income, such as the rent from a building, and it returns in chapter 11.

::: box cyu
1. A business saves $1,000 at the end of each month for two years at 6% a year, with interest added monthly. How much will it have, and how much of that is interest?
2. What is the present value of $2,000 a month for three years, paid at the end of each month, at 9% a year?
3. A landlord offers a business the choice of paying $3,000 at the start of each month for a year or $3,000 at the end of each month. At a 6% yearly rate, how much more is the start-of-month arrangement worth to the landlord?
:::

::: box terms
<dl><dt>Annuity</dt> <dd>A series of equal payments made at regular intervals for a set number of periods.</dd>
<dt>Ordinary annuity</dt> <dd>An annuity in which each payment is made at the end of its period.</dd>
<dt>Annuity due</dt> <dd>An annuity in which each payment is made at the start of its period, as rent usually is.</dd>
<dt>Future value of an annuity</dt> <dd>What a series of equal payments will have grown to by the end of the last period: payment &times; [(1 + r)<sup>n</sup> &minus; 1] &divide; r.</dd>
<dt>Present value of an annuity</dt> <dd>The value today of a series of equal future payments: payment &times; [1 &minus; (1 + r)<sup>&minus;n</sup>] &divide; r.</dd>
<dt>Perpetuity</dt> <dd>A series of equal payments that continues forever; its present value is the payment divided by the rate per period.</dd></dl>
:::

## 3.4 Loan Payments and Hidden Rates

::: box kq
How is a loan payment set, and how can a business find the rate inside a payment plan?
:::

A loan is an annuity seen from the other side. The lender hands over the principal today, and the borrower repays it with a series of equal payments. The payment is set so that the present value of all the payments, at the loan's rate, exactly equals the principal. Turning the annuity formula around gives the payment:

::formula Loan payment = Principal &times; r &divide; [1 &minus; (1 + r)<sup>&minus;n</sup>]

Rosa's equipment loan from Book 1 is $50,000 at 7.5% a year, repaid in 60 monthly payments. The monthly rate is 0.625%:

::formula Payment = $50,000 &times; 0.00625 &divide; [1 &minus; (1.00625)<sup>&minus;60</sup>] = $1,001.90

Over five years Rosa pays about $60,114, of which about $10,114 is interest. (Book 1, chapter 9 builds the full monthly schedule, which comes to $10,113.82 of interest because the last payment is adjusted by a few cents.) Chapter 4 of this book shows how each payment splits between interest and principal.

### Spreadsheet Functions

Every spreadsheet program has functions for these formulas. The four most useful are:

- **PMT**(rate, periods, present value) gives the payment. For Rosa's loan, =PMT(0.075/12, 60, -50000) returns $1,001.90.
- **PV**(rate, periods, payment) gives the present value of an annuity. =PV(0.07/12, 60, -6500) returns $328,263 for Hearth's lease.
- **FV**(rate, periods, payment, present value) gives a future value. =FV(0.04/12, 36, -500) returns $19,090.78 for Sam's savings.
- **RATE**(periods, payment, present value) finds the rate per period that links them.

Two habits prevent most mistakes. First, match the rate to the period: a monthly payment needs a monthly rate and a number of months. Second, mind the signs. The functions treat money received and money paid as opposite signs, which is why the examples above enter the loan or payment as a negative number. If an answer comes out negative, the signs are reversed, not the arithmetic.

### Finding the Rate in a Payment Plan

Sellers of equipment often quote a monthly payment with no rate at all. Suppose an equipment dealer offered Rosa the same $50,000 oven for "just $1,050 a month for 60 months." Is that a good deal compared with the bank's 7.5%?

The question is: at what rate is the present value of 60 payments of $1,050 equal to $50,000? There is no simple formula for the rate, but the RATE function finds it in a moment:

::formula =RATE(60, -1050, 50000) = 0.7913% a month

That is a nominal 9.50% a year, or an effective annual rate of 9.92%. The dealer's plan costs much more than the bank loan, even though $1,050 sounds close to $1,001.90. Over 60 months the difference is $48.10 a month, $2,886 in all.

::table Table 3.3 | Rosa's $50,000 oven: bank loan or dealer's payment plan
cols: l | n | n
head: | Bank loan | Dealer's plan
row: Monthly payment | $1,001.90 | $1,050.00
row: Number of payments | 60 | 60
row: Total paid | $60,114 | $63,000
row: Nominal annual rate | 7.50% | 9.50%
total: Effective annual rate | 7.76% | 9.92%
src: Source: Hearth Bakery, a fictional business; bank loan from Book 1, chapter 9. The dealer's plan is invented for this example. Total for the bank loan rounded; the exact schedule pays $60,113.82.
::end

The same method finds the rate in any offer that swaps money now for payments later: a customer's request to pay in installments, a supplier's financing, or a lease. Chapter 5 adds fees to the picture.

::: box cyu
1. Calculate the monthly payment on a $30,000 loan at 9% a year for four years.
2. A van costs $36,000. The dealer offers 48 monthly payments of $850 with nothing down. Use a spreadsheet's RATE function to find the monthly rate and the effective annual rate.
3. A student enters =PMT(7.5%, 60, -50000) to check Rosa's payment and gets $3,782. What mistake has the student made?
:::

::: box terms
<dl><dt>Loan payment</dt> <dd>The equal payment that repays a loan's principal and interest over its term: principal &times; r &divide; [1 &minus; (1 + r)<sup>&minus;n</sup>].</dd></dl>
:::

## 3.5 Valuing Uneven Amounts

::: box kq
How do you value a set of future amounts that are not equal?
:::

Many real cash flows are uneven: a customer pays in parts, a project's savings grow each year, an investment pays nothing for a while and then a lump sum. Annuity formulas do not apply. The method is simpler than it sounds: discount each amount separately, then add the results.

::formula PV of uneven amounts = Amount<sub>1</sub> &divide; (1 + r)<sup>1</sup> + Amount<sub>2</sub> &divide; (1 + r)<sup>2</sup> + &hellip;

An amount received today (time 0) is not discounted at all.

### Cedar Joinery's Payment Plan

Cedar Joinery, the custom carpentry business from Books 1 and 2, has finished a large fit-out of a restaurant's bar and dining room. Its price is $90,000. The restaurant's owner asks to pay over time instead: $30,000 now, $30,000 in a year and $35,000 in two years, $95,000 in all.

Cedar Joinery borrows from its bank at, for this example, 8% a year, so 8% is its opportunity cost. Table 3.4 discounts each payment.

::table Table 3.4 | Cedar Joinery: value today of the restaurant's payment plan
cols: l | n | n | n
head: When paid | Amount | Discount factor at 8% | Value today
row: Now (time 0) | $30,000 | 1.0000 | $30,000.00
row: In 1 year | $30,000 | 0.9259 | $27,777.78
row: In 2 years | $35,000 | 0.8573 | $30,006.86
total: Total | $95,000 | | $87,784.64
src: Source: Cedar Joinery, a fictional business. The 8% rate is an assumption. Values calculated with unrounded factors.
::end

::figure fig3_2

The plan pays $5,000 more than the price, but in today's money it is worth $87,784.64, which is $2,215.36 less than $90,000 paid now. The extra $5,000 does not make up for the wait at Cedar's 8%. And this is before counting the risk that a restaurant, a business that often has tight cash, might not make the later payments.

Cedar's owner can use the same table to make a counteroffer. To make the plan worth $90,000 today, the final payment would need to rise by $2,215.36 &times; 1.08<sup>2</sup> = $2,584, to about $37,584. Or the owner could ask for more now and less later.

### A Spreadsheet Trap

Spreadsheets have an **NPV** function that adds up discounted amounts. It assumes the first amount in the list arrives at the end of period 1, not today. For Cedar's plan, =NPV(8%, 30000, 30000, 35000) treats the first $30,000 as paid in a year and returns $81,282.07, which is wrong. The correct way is to leave the amount paid today outside the function: =30000 + NPV(8%, 30000, 35000), which returns $87,784.64. Chapter 11 returns to this when it values projects.

::: box cyu
1. A customer offers to pay $10,000 now, $8,000 in one year and $6,000 in two years, instead of $23,000 now. At 10%, which is worth more today, and by how much?
2. Write the correct spreadsheet formula for question 1, using the NPV function.
3. In the Cedar Joinery case, why does a higher discount rate make the payment plan less attractive?
:::

::: box terms
<dl><dt>NPV function</dt> <dd>A spreadsheet function that adds the present values of a list of amounts, treating the first amount as arriving at the end of period 1; amounts paid today must be added outside it.</dd></dl>
:::

::: box bip long "Maria's Retainer: Paid a Year Up Front?"
Maria's design studio has one retainer client, a property management firm, which pays $1,870 at the start of each month for up to 20 hours of work (Book 2, chapter 12). The firm's finance director writes with an offer: "We'd like to pay the whole year up front, if you'll take $21,000 instead of $22,440."

Paying up front has clear benefits for Maria. She gets the cash at once, and the client is committed for the year. But $1,440 is a large discount, and she wants to know whether it is fair.

Maria keeps her spare cash in a business savings account that, for this case, pays 4% a year with interest added monthly. She has no debt to pay down, so 4% is her safe rate. The twelve monthly payments are an annuity due: the first is paid today and the other eleven at the start of each following month. At 0.3333% a month, their present value is the first $1,870 plus the present value of eleven more:

::formula PV = $1,870 + $1,870 &times; [1 &minus; (1.003333)<sup>&minus;11</sup>] &divide; 0.003333 = $22,034.47

At Maria's 4%, the year of payments is worth $22,034.47 today. The client's offer of $21,000 is $1,034.47 less. She then uses RATE to find the rate built into the offer: the monthly rate at which twelve start-of-month payments of $1,870 are worth $21,000. It is 1.23% a month, an effective annual rate of about 15.8%. Accepting would be like paying 15.8% a year for early money that she could otherwise earn only 4% on.

::table Table 3.5 | Maria's retainer: monthly payments or a year up front
cols: l | n
head: | Amount
row: Twelve monthly payments of $1,870, in total | $22,440.00
row: Value today of the twelve payments, at 4% | $22,034.47
row: Client's up-front offer | $21,000.00
total: Shortfall of the offer, in today's money | $1,034.47
row: Rate built into the offer, effective annual | 15.8%
src: Source: Maria's design studio, a fictional business. The 4% savings rate is an assumption for this case.
::end

Maria does not dismiss the offer. A year paid in advance removes the risk that the client cuts back or pays late, and that certainty is worth something to a one-person studio. She replies with $22,000 for the year, which is close to the present value at her safe rate, and explains that this is about 2% off. The client accepts.

**Questions**

1. Explain why the twelve payments are an annuity due, and what would change in the calculation if the client paid at the end of each month.
2. Confirm that $22,000 is close to the present value of the payments at 4%. What discount, in dollars and as a percent of $22,440, did Maria give?
3. Suppose Maria owed money on a credit card at 18% a year. How would that change the rate she should use, and would $21,000 then be acceptable?
4. Apart from the rate, what risks does an up-front payment remove for Maria? Are there any risks it adds, for her or for the client?
:::

::: box tla long "Value a Stream of Payments"
Choose a real stream of payments you know: a lease, a loan, a subscription you could pay monthly or yearly, or a customer's installment plan.

1. Write down the amount of each payment, how often it is paid, whether it is paid at the start or the end of each period, and how many payments there are.
2. Choose a discount rate using chapter 1: your safe rate, or a higher rate if the payments are uncertain. Convert it to a rate per period.
3. Calculate the present value of the stream, using the annuity formula or a spreadsheet's PV function. If the payments are uneven, discount each one.
4. Compare the present value with the total of the payments. How much of the total is the cost of time?
5. If there is a lump-sum alternative, such as paying a year in advance or buying instead of leasing, compare it with the present value. Which is better at your rate?
6. Use RATE to find the rate at which the two options are worth the same. Write one sentence on what that rate tells you.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Future value = present value &times; (1 + r)<sup>n</sup>, with r and n matched to the compounding period. Future value factors show what $1 grows to. (3.1)
- Present value = future value &divide; (1 + r)<sup>n</sup>. The longer the wait and the higher the rate, the less a future amount is worth today. Present value is the most worth paying today for a future amount. (3.2)
- An annuity is a series of equal payments. Formulas give its future and present value in one step. An annuity due, paid at the start of each period, is worth (1 + r) times an ordinary annuity. A perpetuity is worth the payment divided by the rate. (3.3)
- A loan payment is set so that the present value of the payments equals the principal. The RATE function finds the rate hidden in any payment plan. Match the rate to the period and mind the signs. (3.4)
- Uneven amounts are valued by discounting each one and adding them. The spreadsheet NPV function treats its first amount as arriving in one period, so amounts paid today go outside it. (3.5)

</div>

### Multiple-Choice Questions

::mcq
1. What is $12,000 worth after five years at 6% a year, with interest added once a year?
   a) $15,600.00
   b) $16,058.71
   c) $15,149.75
   d) $16,808.52
2. What is $20,000 received in three years worth today at 9% a year?
   a) $15,443.67
   b) $14,600.00
   c) $18,348.62
   d) $16,743.98
3. A business saves $2,500 at the end of every quarter for three years at 8% a year, with interest added quarterly. What will it have at the end?
   a) $30,000.00
   b) $33,530.15
   c) $32,400.00
   d) $35,600.80
4. What is the present value of $1,500 a month for two years, paid at the end of each month, at 12% a year compounded monthly?
   a) $36,000.00
   b) $31,865.06
   c) $32,343.34
   d) $28,440.00
5. Which arrangement of the payments in question 4 is worth more to the person receiving them?
   a) Payments at the end of each month
   b) Payments at the start of each month
   c) Neither; they are worth the same
   d) It depends on the number of payments
6. A perpetuity pays $9,000 a year. At 6%, what is it worth today?
   a) $54,000
   b) $90,000
   c) $9,540
   d) $150,000
7. What is the monthly payment on a $40,000 loan at 6% a year for five years?
   a) $666.67
   b) $773.31
   c) $866.67
   d) $746.85
8. A spreadsheet user enters =NPV(10%, 5000, 5000, 5000) to value $5,000 now and $5,000 at the end of each of the next two years. What is wrong?
   a) The rate should be entered as 0.1
   b) The NPV function cannot handle equal amounts
   c) The function discounts the first $5,000 as if it arrives in one year
   d) Nothing; the formula is correct
9. A seller offers equipment worth $24,000 for 36 monthly payments of $800. Which spreadsheet formula finds the monthly rate built into the plan?
   a) =RATE(36, -800, 24000)
   b) =PMT(36, 800, 24000)
   c) =PV(800, 36, 24000)
   d) =RATE(24000, 36, 800)
::end

### Short-Answer Questions

1. Sam is thinking of putting $600 at the end of every month into a reserve for a new espresso machine, at 4.8% a year with interest added monthly. Calculate how much the reserve will hold after 30 months, and how much of that is interest. If the machine is expected to cost $19,000, will the reserve be enough?
2. Northgate Supply is offered a three-year contract by a customer that will pay $50,000 at the end of year 1, $60,000 at the end of year 2 and $70,000 at the end of year 3 for the use of some spare warehouse space. Northgate uses a 10% discount rate. Calculate the present value of the contract. The customer also offers $150,000 paid today instead. Which should Northgate prefer, and by how much?
3. A business owner says: "The lease costs $390,000 over five years, but my accountant says it is worth $328,263 today. One of those numbers must be wrong." Explain in four or five sentences why both are right and what each one is useful for.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Agent]_

A separate reviewer is now checking Unit 1's arithmetic, its consistency with Books 1 and 2, and its wording. Meanwhile I'm fixing the title page and recording the Book 3 facts.

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Waiting for the reviewer's report before fixing and sending round 1.

## Assistant

Fixing everything the reviewer found.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

Good. Packing the PDF and backup.

_[Claude used Bash]_

**Claude shared: Funding-and-Investment-Decisions-Made-Clear.pdf, Margin-and-Model-backup.zip**

_[Claude used TaskUpdate]_

Unit 1 of Book 3 is written: chapters 1 to 3 plus the Unit 1 Review, 64 pages so far. The new PDF and the updated backup zip are in the chat.

- **Contents:**
  - **Chapter 1, Why Money Has a Time Value.** Why money now beats money later: it can earn, a promise can fail, and rising prices cut what money buys.
  - **Chapter 2, Interest and Compounding.** Simple and compound interest, the true yearly rate, and what an APR shows.
  - **Chapter 3, Present and Future Value.** Today's value of later money, loan payments, and finding the rate hidden in a payment plan.
- **Evergreen:** the book uses no current rates. Every rate is a round number marked as an example, and the law is explained as lasting principles with the official source named.
- **Checks:** every number was recalculated by script and all checks pass. A separate fresh reader then checked the maths, the links to Books 1 and 2, and the wording, and I fixed everything it found. The main fix was the oven price, which now matches Book 1 ($45,000 oven on a $50,000 loan).
- **Pages:** this pace points to about 300 pages, with no padding.
- **Your colour question:** "accent colour" means the colour of small details inside the book, such as chapter numbers, the short lines under titles and table labels. I used a darker version of the cover's orange-red. If you'd prefer the brighter orange-red from Book 1 or plain black, I can switch it in one step.
- **New business:** a small startup that raises money from investors joins in Unit 3. I'll name it when that unit starts.

Next round is Unit 2 (chapters 4 to 6: business loans, the true cost of borrowing, how lenders decide). Tell me if you'd like me to stop instead.

[attachment: Funding-and-Investment-Decisions-Made-Clear.pdf]

[attachment: Margin-and-Model-backup.zip]

## Human

next

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Writing Chapter 4.

**Claude created `ch04.md`**

```markdown
@chapter 4 | Business Loans and How They Are Repaid
@unit 2
@intro
Most businesses borrow at some point: to buy equipment, to carry stock through a busy season or to cover the gap between paying suppliers and being paid by customers. Book 1, chapter 9 showed how a loan appears on the balance sheet and how Rosa's equipment loan splits each payment between interest and principal. This chapter steps back and looks at borrowing from the owner's side of the desk.

It describes the main kinds of business credit and what each is for. It compares three ways of repaying the same loan, and shows how the length of a loan changes both the monthly payment and the total interest. It explains how a line of credit works day to day, and when paying a loan off early or replacing it with a new one saves money. The tools from Unit 1 do most of the work.
@endintro

By the end of this chapter you will be able to:

- describe the main kinds of business credit and match each to a purpose;
- compare level payments, equal principal payments and interest-only loans;
- explain why a longer loan lowers the payment but raises the total interest;
- work out the interest and fees on a line of credit for a month;
- calculate what an extra payment saves on an existing loan;
- judge whether refinancing a loan is worth its cost.

## 4.1 The Main Kinds of Business Credit

::: box kq
What kinds of borrowing are open to a small business, and what is each one for?
:::

Business credit comes in a handful of standard forms. They differ in how long the money is lent for, how it is repaid and what the lender holds as security. Choosing the right one starts with the purpose of the money.

- A **term loan** provides a fixed amount once, repaid over a set number of months or years, usually in equal payments. It suits a one-time need, such as fitting out a shop or buying another business.
- An **equipment loan** is a term loan used to buy a specific machine or vehicle, which serves as the lender's security. Its term usually matches the equipment's working life. Rosa's oven loan from Book 1 is one.
- A **commercial real estate loan**, often called a commercial mortgage, pays for land or a building. Terms are long because buildings last, and the property secures the loan.
- A **line of credit** lets a business borrow, repay and borrow again up to a set limit, paying interest only on the amount it uses. It suits needs that come and go, such as stock for a busy season or a wait for a large customer to pay (section 4.4).
- A **business credit card** works like a small line of credit with a higher rate. It is convenient for small purchases that are paid off each month (chapter 2).
- **Trade credit** is time to pay that a supplier gives, such as 30 days. It carries no interest if paid on time, but missing an early-payment discount has a cost (Book 1, chapter 12).

### Government-Backed Loans

In the United States, the Small Business Administration (SBA) supports lending to small businesses. For its main loan programs, the SBA does not lend the money itself. A bank or other approved lender makes the loan, and the SBA guarantees part of it, which means the government will repay that part to the lender if the borrower does not. Because the lender's risk is lower, a business that might not qualify for an ordinary loan, or might get only a short term, can sometimes borrow for longer or with less collateral.

The business applies through the lender and must still meet the lender's own standards, and the guarantee protects the lender, not the borrower: the business still owes the full amount. Program names, loan limits, fees and rates are set by the SBA and change from time to time, so this book gives none of them. The SBA's website, sba.gov, lists the current programs and the lenders that offer them.

::table Table 4.1 | The main kinds of business credit
cols: l | l | l | l
head: Kind | Typical use | How it is repaid | Usual security
row: Term loan | One-time need: fit-out, purchase of a business | Regular payments over a set term | Business assets, often a personal guarantee
row: Equipment loan | A machine or vehicle | Regular payments over the equipment's life | The equipment itself
row: Commercial real estate loan | Land or a building | Regular payments over many years | The property
row: Line of credit | Needs that rise and fall: stock, slow-paying customers | Borrow and repay as needed; interest monthly | Receivables and stock
row: Business credit card | Small, short purchases | Pay in full monthly, or interest on the balance | Usually none; often a personal guarantee
row: Trade credit | Stock and supplies | Pay the supplier by the due date | None
src: Source: General description. Terms vary by lender and borrower.
::end

### Matching the Loan to the Need

A simple rule runs through the whole table: the length of the borrowing should match how long the money is tied up. Money used to buy an oven that will work for six years should be repaid over a few years, out of the profits the oven helps to earn. Money used to buy stock that will sell within three months should be repaid within three months, out of the sales. Using a line of credit to buy equipment leaves a business owing money that its stock sales were meant to repay. Using a five-year loan to pay for a busy season means paying interest long after the season's sales have come in. Chapter 13 develops this rule into a full funding plan.

::: box cyu
1. Which kind of credit would best suit each need: (a) a florist's extra stock for the week before a holiday; (b) a delivery van expected to last seven years; (c) buying the building a business already rents?
2. In your own words, what does an SBA guarantee do for the lender, and what does it not do for the borrower?
3. Why is it risky to pay for a long-lasting machine from a line of credit?
:::

::: box terms
<dl><dt>Term loan</dt> <dd>A fixed amount lent once and repaid over a set number of months or years, usually in equal payments.</dd>
<dt>Equipment loan</dt> <dd>A term loan used to buy a specific machine or vehicle, which serves as the lender's security.</dd>
<dt>Commercial real estate loan</dt> <dd>A long-term loan to buy land or a business building, secured by the property; also called a commercial mortgage.</dd>
<dt>Line of credit</dt> <dd>An arrangement that lets a business borrow, repay and borrow again up to a set limit, paying interest only on the amount used.</dd>
<dt>Trade credit</dt> <dd>Time to pay that a supplier allows on purchases, such as 30 days.</dd>
<dt>Loan guarantee</dt> <dd>A promise by a third party, such as a government agency, to repay part of a loan to the lender if the borrower does not.</dd></dl>
:::

## 4.2 Three Ways to Repay the Same Loan

::: box kq
How does the pattern of repayment change what a loan costs?
:::

A loan's rate tells you what it costs per dollar per year. How many dollars stay borrowed, and for how long, depends on how the loan is repaid. There are three common patterns.

- **Level payments.** Every payment is the same. Early payments are mostly interest, later ones mostly principal. This is the **amortizing loan** described in Book 1, chapter 9, and the most common pattern for term loans.
- **Equal principal payments.** The same amount of principal is repaid each month, plus interest on the balance. The payment starts high and falls as the balance shrinks.
- **Interest only, then a balloon.** Each payment covers only the interest. The whole principal is repaid at the end in one **balloon payment**.

### One Loan, Three Patterns

Take Rosa's $50,000 at 7.5% a year for five years, with monthly payments, and repay it each way.

With **level payments**, every payment is $1,001.90, and total interest is $10,113.82 (Book 1, Table 9.5).

With **equal principal payments**, Rosa repays $50,000 &divide; 60 = $833.33 of principal each month. In month 1 she also pays interest of $50,000 &times; 0.625% = $312.50, so the payment is $1,145.83. By the last month the balance is only $833.33 and its interest is $5.21, so the payment is about $838.54. Total interest is $9,531.25.

With **interest only**, each payment is $312.50 for 60 months, and the $50,000 is due in full at the end. Total interest is $50,000 &times; 7.5% &times; 5 = $18,750.

::table Table 4.2 | Rosa's $50,000 at 7.5% for five years, repaid three ways
cols: l | n | n | n
head: | Level payments | Equal principal | Interest only, then balloon
row: First monthly payment | $1,001.90 | $1,145.83 | $312.50
row: Last monthly payment | $1,001.72 | $838.54 | $50,312.50
row: Balance after 2 years | $32,208.84 | $30,000.00 | $50,000.00
row: Balance after 4 years | $11,548.12 | $10,000.00 | $50,000.00
total: Total interest | $10,113.82 | $9,531.25 | $18,750.00
src: Source: Hearth Bakery, a fictional business. Level-payment figures from Book 1, Table 9.5. Equal-principal payments rounded to the cent.
::end

::figure fig4_1

### Lower Interest Is Not the Same as a Cheaper Loan

The interest-only loan costs $8,636 more in interest than the level-payment loan. It is tempting to call it the expensive choice, but all three loans charge exactly the same 7.5%. The interest-only borrower simply keeps all $50,000 for the full five years and pays for that use. The equal-principal borrower repays fastest and pays least.

So total interest measures how much money was borrowed for how long, not how good the deal was. To compare the cost of two loans, compare their rates, stated the same way (chapter 2), and their fees (chapter 5). To choose a repayment pattern, ask what the business can afford each month and what it will do with the money it does not repay.

### When Each Pattern Fits

Level payments make budgeting easy, which is why they are the default. Equal principal payments suit a business with plenty of cash now, because they clear the debt fastest and the payments shrink over time. Interest-only loans keep payments low while a project gets going, such as a new shop that will take a year to reach full sales, but they need a clear plan for the balloon. A balloon can be paid from savings, from the sale of an asset or by refinancing, and if none of these is in place when it falls due, the business is in trouble.

::: box cyu
1. A business borrows $24,000 at 6% a year for two years, with equal principal payments each month. What is the first payment, and what is the total interest?
2. On an interest-only loan of $80,000 at 9% a year, what is the monthly payment? How much is due at the end of a three-year term?
3. A friend says, "The interest-only loan costs $18,750 and the level-payment loan costs $10,114, so the interest-only loan has a much higher rate." What is wrong with this?
:::

::: box terms
<dl><dt>Amortizing loan</dt> <dd>A loan repaid in level payments that each cover the interest due and part of the principal, so the balance reaches zero at the end of the term.</dd>
<dt>Equal principal payments</dt> <dd>A repayment pattern in which the same amount of principal is repaid each period plus interest on the balance, so payments fall over time.</dd>
<dt>Interest-only loan</dt> <dd>A loan whose regular payments cover only interest, with the whole principal due at the end.</dd>
<dt>Balloon payment</dt> <dd>A large final payment on a loan whose regular payments do not repay all the principal.</dd></dl>
:::

## 4.3 Choosing the Length of a Loan

::: box kq
Is a lower monthly payment worth the extra interest of a longer loan?
:::

When a lender offers a choice of terms, the trade-off is always the same. A longer term spreads the principal over more payments, so each payment is smaller. But the money stays borrowed longer, so total interest rises.

### Cedar Joinery's Router

Cedar Joinery, the carpentry business from Books 1 and 2, plans to buy a computer-controlled router, a machine that cuts cabinet parts automatically from a design. The router costs $60,000. The equipment lender will finance 80% of the price, $48,000, at an assumed 8% a year, and Cedar pays the other $12,000 from cash. Table 4.3 shows the payment for each term the lender offers.

::table Table 4.3 | Cedar Joinery: $48,000 at 8% a year over different terms
cols: l | n | n | n
head: Term | Monthly payment | Total of payments | Total interest
row: 3 years | $1,504.15 | $54,149.24 | $6,149.24
row: 4 years | $1,171.82 | $56,247.37 | $8,247.37
row: 5 years | $973.27 | $58,396.02 | $10,396.02
row: 6 years | $841.60 | $60,594.88 | $12,594.88
row: 7 years | $748.14 | $62,843.62 | $14,843.62
src: Source: Cedar Joinery, a fictional business. The 8% rate is an assumption. Totals use unrounded payments.
::end

Moving from three years to seven cuts the payment roughly in half, from $1,504 to $748 a month. It also more than doubles the interest, from about $6,100 to about $14,800.

### Questions That Decide the Term

**How long will the asset work?** The loan should be paid off well before the machine wears out. If the router will run for eight years, a seven-year loan is the longest that makes sense, and a shorter one is safer. A business still paying for a machine it has scrapped is paying for nothing.

**What can the business afford each month?** The payment comes out of cash every month, in slow months as well as busy ones. A payment that fits only in a good month is too large. Chapter 6 shows how lenders measure this with the debt service coverage ratio.

**What will the business do with the cash it keeps?** A longer term leaves more cash in the business each month. If that cash earns more than the loan's 8%, or protects the business through a slow season, the longer term can be worth its extra interest. If the cash would sit idle, the shorter term is cheaper.

**Can the loan be paid early?** If there is no penalty for paying early (section 4.5), a business can take a longer term for safety and pay extra when cash allows. It then pays the lower interest of a shorter loan in good years without being locked into the larger payment in bad ones.

::: box cyu
1. Using Table 4.3, how much more interest does Cedar pay with a six-year term than with a four-year term? How much lower is the monthly payment?
2. The router is expected to work for five years before it needs replacing. Which terms in the table should Cedar rule out, and why?
3. Explain how a business could get most of the interest saving of a short loan while keeping the low payment of a long one.
:::

## 4.4 How a Line of Credit Works

::: box kq
How is interest charged on a line of credit, and what else does the lender expect?
:::

A line of credit is an agreement that the lender will provide money up to a **credit limit** whenever the business asks for it. Taking money out of the line is a **draw**. The business repays when it can and borrows again when it needs to. Interest is charged only on the amount actually drawn, usually worked out daily on the balance and charged monthly. A line of credit that can be drawn and repaid repeatedly in this way is called **revolving credit**.

### Northgate's Line in Three Months

Northgate Supply, the building-supply distributor from Book 1, has a line of credit. For this example, its limit is $150,000 and its rate is 8% a year, the rate assumed in Book 1, chapter 12. The lender also charges an **unused line fee** of 0.25% a year on the part of the limit not drawn, because it must keep that money ready.

Suppose Northgate's balance is $60,000 through April, rises to $85,000 in May as it stocks up for the building season, and falls to $40,000 in June as contractors pay their bills. Treating each month's balance as steady for the month and each month as one twelfth of a year:

::table Table 4.4 | Northgate Supply: line of credit costs for three months
cols: l | n | n | n | n
head: Month | Balance drawn | Interest at 8% | Unused part of limit | Unused fee at 0.25%
row: April | $60,000 | $400.00 | $90,000 | $18.75
row: May | $85,000 | $566.67 | $65,000 | $13.54
row: June | $40,000 | $266.67 | $110,000 | $22.92
total: Total | | $1,233.34 | | $55.21
src: Source: Northgate Supply, a fictional business. The $150,000 limit, 8% rate and 0.25% unused fee are assumptions for this example. Each month counted as one twelfth of a year.
::end

The line cost Northgate about $1,289 for the quarter. A term loan of $85,000, large enough for May's peak, would have charged interest on $85,000 every month, about $1,700 for the quarter. That flexibility is what a line of credit is for.

### What Limits the Line

Lenders do not set the limit only by how much the business asks for. Many lines secured by receivables and stock have a **borrowing base**: the business may draw only up to a set share of the value of its eligible receivables and stock. A typical arrangement lends against a large share of receivables that are not overdue and a smaller share of stock, because stock is harder to turn into cash. The shares are set in the agreement and differ between lenders. As receivables and stock rise in a busy season, the borrowing base rises with them; when they fall, so does the amount the business may draw.

### What the Lender Expects

A line of credit usually comes with conditions:

- **Renewal.** Many lines run for a year and must be renewed. The lender reviews the business each time and can lower the limit or decline to renew.
- **Regular reports.** The business may have to send financial statements, and for a borrowing base, a monthly list of receivables and stock.
- **A clean-up period.** Some lenders require the balance to be paid down to zero, or close to it, for a stretch each year, often a month. This proves that the line funds short-term needs and has not become a long-term loan in disguise.

A line that is never paid down is a warning sign. If the balance only ever rises, the business is using short-term money for a long-term need, and it should talk to the lender about moving part of the balance to a term loan.

::: box cyu
1. A business has a $100,000 line at 9% a year with an unused fee of 0.5% a year. Its balance for a month is $70,000. What are the interest and the fee for the month, counting a month as one twelfth of a year?
2. A lender allows draws of up to 80% of receivables that are not overdue plus 50% of stock. A business has $120,000 of receivables, of which $20,000 are overdue, and $60,000 of stock. What is its borrowing base?
3. Why might a lender require a clean-up period each year?
:::

::: box terms
<dl><dt>Credit limit</dt> <dd>The most a business may owe at one time on a line of credit or card.</dd>
<dt>Draw</dt> <dd>An amount taken out of a line of credit.</dd>
<dt>Revolving credit</dt> <dd>Credit that can be drawn, repaid and drawn again up to a limit, such as a line of credit or credit card.</dd>
<dt>Unused line fee</dt> <dd>A fee charged on the part of a credit limit that is not drawn, paying the lender for keeping the money available.</dd>
<dt>Borrowing base</dt> <dd>The amount a business may draw on a secured line of credit, set as agreed shares of its eligible receivables and stock.</dd>
<dt>Clean-up period</dt> <dd>A stretch each year, set in some line-of-credit agreements, during which the balance must be paid down to zero or close to it.</dd></dl>
:::

## 4.5 Paying Early and Refinancing

::: box kq
When does paying off a loan early, or replacing it with a new one, save money?
:::

A loan does not have to run its full term. A business with spare cash can pay extra and finish sooner, and a business offered a lower rate can replace its loan with a new one. Both can save money, and both have costs to check first.

### Extra Payments

Chapter 1 showed that paying down a loan earns the loan's rate, with no risk. Here is what that looks like in dollars.

Book 1 described Sam's second cart loan: $20,000 at 6.5% a year, repaid in yearly payments of $4,500, with a smaller final payment. After the first payment, the balance is $16,800, and five more payments remain. Over those five years, Sam will pay $3,096.07 more in interest.

Suppose Sam pays an extra $5,000 at the start of the second year, bringing the balance down to $11,800. The yearly payment stays at $4,500, so more of each payment now goes to principal.

::table Table 4.5 | Sam's cart loan from year 2, with and without an extra $5,000
cols: l | n | n | n | n
head: Loan year | Interest, no extra | Balance after payment, no extra | Interest, with extra | Balance after payment, with extra
row: 2 | $1,092.00 | $13,392.00 | $767.00 | $8,067.00
row: 3 | $870.48 | $9,762.48 | $524.36 | $4,091.36
row: 4 | $634.56 | $5,897.04 | $265.94 | $0.00
row: 5 | $383.31 | $1,780.35 | |
row: 6 | $115.72 | $0.00 | |
total: Total interest | $3,096.07 | | $1,557.30 |
src: Source: Sam's coffee cart, a fictional business; loan terms from Book 1. Interest is 6.5% of the balance at the start of each year. With the extra payment, the final payment in year 4 is $4,357.30.
::end

The extra $5,000 saves $1,538.77 of interest, and the loan ends two years early. Sam also stops paying $4,500 a year two years sooner, which frees cash for the business. The saving is exactly what $5,000 earning 6.5% a year would have produced, spread across the years the money would otherwise have stayed borrowed.

Before paying extra, a business should check two things. First, the loan agreement: some loans charge a **prepayment penalty** for paying early, which can cancel the saving. Second, its cash buffer: money used to repay a loan usually cannot be borrowed back, so the business should keep enough on hand for a bad month first (Book 1, chapter 12).

### Refinancing

**Refinancing** means taking out a new loan to pay off an existing one, usually to get a lower rate, a lower payment or a different term. It saves money only if the interest saved is larger than the costs of switching: the new lender's fees, any prepayment penalty on the old loan, and the owner's time.

The simplest test is a break-even period:

::formula Months to break even = Costs of switching &divide; Monthly saving

If the business will keep the new loan well beyond the break-even point, refinancing is worth a closer look. If it would break even only near the end of the loan, it is not.

### Two Traps

**Stretching the term.** A refinancing offer that lowers the payment by adding years can cost more in total, even at a lower rate, because the money stays borrowed longer (section 4.3). Compare offers over the same remaining term.

**Late in the loan.** A rate cut is worth most when the balance is large and many years remain. Near the end of a loan, the balance is small and most of each payment is already principal, so even a large rate cut saves little. The case that follows shows this.

::: box cyu
1. Using Table 4.5, how much less does Sam pay in total, counting both interest and the extra $5,000, compared with keeping to the original schedule? (Hint: compare the total interest only; the principal is $16,800 either way.)
2. Refinancing a loan costs $1,200 in fees and lowers the monthly payment by $80, with the same number of months remaining. How many months until the switch breaks even?
3. Why does a lower rate save less on a loan that is nearly paid off than on a new one of the same original size?
:::

::: box terms
<dl><dt>Prepayment penalty</dt> <dd>A charge some lenders make when a loan is repaid earlier than its schedule.</dd>
<dt>Refinancing</dt> <dd>Taking out a new loan to pay off an existing one, usually to get a lower rate, a lower payment or a different term.</dd></dl>
:::

::: box bip long "Hearth Bakery: Is Refinancing Worth It?"
Two years into Rosa's equipment loan, a different bank contacts her. It is offering small businesses a new loan at an assumed 6% a year, below the 7.5% she is paying, and suggests she refinance.

Rosa starts from her loan schedule. After 24 payments, her balance is $32,208.84 (Book 1, Table 9.5), with 36 payments of $1,001.90 left. The new bank would lend that balance for 36 months at 6%, with an arrangement fee of $750 added to her costs. Her old loan has no prepayment penalty.

The new monthly payment is $32,208.84 &times; 0.5% &divide; [1 &minus; 1.005<sup>&minus;36</sup>] = $979.86. That is $22.04 a month less than she pays now. Over 36 months the saving is $793.44. Take away the $750 fee, and Rosa is about $43 better off, before counting the time she would spend on the new application and the new bank's checks.

::table Table 4.6 | Hearth Bakery: keeping the loan or refinancing for the last three years
cols: l | n | n
head: | Keep the 7.5% loan | Refinance at 6%
row: Balance to repay | $32,208.84 | $32,208.84
row: Monthly payment | $1,001.90 | $979.86
row: Monthly saving | | $22.04
row: Saving over 36 months | | $793.44
row: Arrangement fee | | &minus;$750.00
total: Net saving | | $43.44
row: Months to break even on the fee | | 34
src: Source: Hearth Bakery, a fictional business. The 6% rate and $750 fee are assumptions for this case. Saving counted in dollars, without discounting.
::end

The fee takes 34 months to earn back, and the loan has only 36 left. A rate cut of a point and a half sounds large, but on a balance that is shrinking fast it saves little. Rosa thanks the bank and keeps her loan. She makes a note to ask the same bank about rates when she next borrows, for a new loan with its full term ahead of it.

**Questions**

1. Show the calculation of the new payment, the 36-month saving and the break-even months.
2. Suppose the new bank waived the $750 fee. What would Rosa save? Would you then advise her to switch?
3. Suppose the offer had come just after Rosa took out the loan, with a $50,000 balance and 60 months remaining, at the same 6% and $750 fee. Calculate the new payment and the net saving over 60 months. How does this compare with the offer at two years?
4. The new bank also offers to stretch the remaining balance over 60 months at 6%. The payment would fall to $622.68. Why might this offer look attractive, and what would it cost Rosa in total interest compared with keeping her current loan?
:::

::: box tla long "Map Your Borrowing"
Use a business you know, or your own household.

1. List every debt: loans, lines of credit, cards, supplier accounts. For each, note the kind of credit (Table 4.1), the balance, the rate, the payment and the date it will be paid off.
2. For each loan, note its repayment pattern: level payments, equal principal or interest only. Does any have a balloon? If so, how will it be paid?
3. Check whether each debt matches the life of what it paid for. Is anything long-lasting being paid for with short-term money, or anything short-lived with long-term money?
4. Pick one loan and find out whether it has a prepayment penalty. Work out what an extra payment of a round amount would save, as in Table 4.5.
5. If you have a line of credit, chart its balance over the last twelve months. Was it ever paid down close to zero? What does the pattern tell you?
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- The main kinds of business credit are term loans, equipment loans, real estate loans, lines of credit, cards and trade credit. SBA programs guarantee part of loans made by approved lenders; the borrower still owes the full amount. Match the length of borrowing to how long the money is tied up. (4.1)
- Level payments, equal principal payments and interest-only loans at the same rate produce different totals of interest, because the money stays borrowed for different lengths of time. Compare rates and fees, not total interest. A balloon needs a plan. (4.2)
- A longer term lowers the payment and raises total interest. Choose a term shorter than the asset's life and a payment that fits slow months. (4.3)
- A line of credit charges interest only on the amount drawn, may charge a fee on the unused part, and is often limited by a borrowing base. Renewal, reporting and clean-up periods keep it for short-term needs. (4.4)
- An extra payment earns the loan's rate. Refinancing pays only if the saving beats the switching costs well before the loan ends; watch for stretched terms. (4.5)

</div>

### Multiple-Choice Questions

::mcq
1. Which kind of credit best suits a business that needs extra stock for six weeks every autumn?
   a) A seven-year term loan
   b) A commercial real estate loan
   c) A line of credit
   d) An equipment loan
2. Under the SBA's main loan programs, what does the SBA usually do?
   a) Lends the money directly to the business
   b) Guarantees part of a loan made by an approved lender
   c) Repays the loan for the business if sales fall
   d) Sets the interest rate on every business loan in the country
3. A business borrows $36,000 at 8% a year for three years with equal principal payments each month. What is its first payment?
   a) $1,000.00
   b) $1,128.11
   c) $1,240.00
   d) $1,288.00
4. On the same loan as question 3, what is the total interest?
   a) $8,640.00
   b) $4,440.00
   c) $4,612.48
   d) $4,320.00
5. An interest-only loan of $120,000 at 7.5% a year runs for four years. What is the monthly payment?
   a) $750.00
   b) $2,500.00
   c) $9,000.00
   d) $3,250.00
6. Why does a seven-year loan usually cost more in total interest than a three-year loan at the same rate?
   a) Lenders charge a higher rate for every extra year
   b) The money stays borrowed for longer
   c) The payments are larger
   d) It does not; total interest is the same
7. A line of credit has a $200,000 limit, an 8.4% rate and an unused fee of 0.3% a year. The balance is $150,000 for a month. Counting a month as one twelfth of a year, what are the total charges for the month?
   a) $1,050.00
   b) $1,100.00
   c) $1,062.50
   d) $1,037.50
8. Refinancing costs $900 and saves $45 a month. How many months until it breaks even?
   a) 15
   b) 18
   c) 45
   d) 20
9. Which refinancing offer is most likely to save a business money?
   a) A lower rate on a loan with three months left to run
   b) A lower payment achieved by adding five years to the term
   c) A lower rate, small fee and the same remaining term on a large, new loan
   d) A lower rate with a prepayment penalty on the old loan larger than the interest saved
::end

### Short-Answer Questions

1. Harbor Lighting is offered a $40,000 loan at 9% a year for three years. Calculate the monthly payment and total interest with level payments. Then calculate the first payment and total interest with equal principal payments. Which pattern would you suggest if Harbor's cash is tight now but expected to improve, and why?
2. Using Table 4.3, Cedar Joinery's owner says, "The seven-year term has the lowest payment, so it is the cheapest." Explain in three or four sentences why this is wrong, and what questions should decide the term.
3. Ridgeway Print has a line of credit with a $50,000 limit. Over the past year its balance has risen from $20,000 to $48,000 and has never fallen below $20,000. Explain what this pattern suggests and what Ridgeway's owner might do about it.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

Writing Chapter 5.

**Claude created `ch05.md`**

```markdown
@chapter 5 | The True Cost of Borrowing
@unit 2
@intro
The interest rate is the most visible part of a loan's price, but rarely the whole of it. Fees taken at the start, interest worked out on the original amount instead of the balance, short-term products priced with a multiplier, and leases priced as a monthly payment all make it hard to see what borrowing really costs. Two offers for the same amount can look alike and differ by thousands of dollars.

This chapter turns any borrowing offer into one comparable number: the rate the business really pays on the money it actually receives. It uses the RATE function from chapter 3 and the effective annual rate from chapter 2. It then compares leasing with buying, and ends with the costs that never appear in a rate at all.
@endintro

By the end of this chapter you will be able to:

- work out the true rate of a loan when fees are charged up front;
- recognize add-on interest and factor rates and find their true cost;
- compare loan offers on the money actually received, not the amount borrowed;
- compare leasing with buying using present values;
- weigh terms that carry no price tag, such as variable rates and guarantees;
- set out a full comparison of borrowing offers for an owner to decide.

## 5.1 Fees and the True Rate

::: box kq
How does a fee charged at the start change what a loan really costs?
:::

Many lenders charge a fee when a loan is made, often called an **origination fee** or arrangement fee. It may be paid in cash or taken out of the loan, so that the business receives less than it borrowed. Either way, the business pays interest and repays principal on the full amount, while having the use of less.

### Rosa's Loan With a Fee

Suppose Rosa's $50,000 equipment loan at 7.5% for five years had carried a 2% origination fee, $1,000, taken from the loan. She would still make 60 payments of $1,001.90, but she would receive only $49,000.

The true rate is the rate at which 60 payments of $1,001.90 are worth $49,000 today. The RATE function from chapter 3 finds it:

::formula =RATE(60, -1001.90, 49000) &times; 12 = 8.36% a year

The fee adds about 0.86 of a point to the nominal rate, which is about what an APR would show (chapter 2). The effective annual rate is 8.68%.

### Fees Hurt Short Loans Most

The same fee costs more on a short loan, because it is spread over fewer months. If Rosa had borrowed $50,000 at 7.5% for one year, with the same $1,000 fee, her 12 payments would be $4,337.87, and the true rate would be:

::formula =RATE(12, -4337.87, 49000) &times; 12 = 11.31% a year

::table Table 5.1 | A $50,000 loan at 7.5% with a 2% fee taken at the start
cols: l | n | n | n
head: Term | Monthly payment | True rate, nominal | True rate, effective annual
row: 5 years | $1,001.90 | 8.36% | 8.68%
row: 1 year | $4,337.87 | 11.31% | 11.92%
row: Any term, no fee | | 7.50% | 7.76%
src: Source: Illustration. True rate found with the RATE function on the $49,000 received.
::end

A fee that adds less than a point to a five-year loan adds nearly four points to a one-year loan. When comparing short-term offers, a fee matters as much as the quoted rate.

::: box cyu
1. A $20,000 loan at 9% for three years has 36 payments of $635.99. The lender takes a $600 fee from the loan. Write the RATE formula that finds the true monthly rate.
2. Why does the same percentage fee raise the true rate of a one-year loan more than that of a five-year loan?
3. A lender offers to add the fee to the loan instead of taking it out, so the business receives $50,000 but owes $51,000. Does this change the true rate much? Explain.
:::

::: box terms
<dl><dt>Origination fee</dt> <dd>A fee charged by a lender for making a loan, paid in cash or taken from the amount lent; also called an arrangement fee.</dd>
<dt>True rate</dt> <dd>The rate a borrower actually pays once fees and the timing of payments are counted, found from the money received and the payments made.</dd></dl>
:::

## 5.2 Add-On Interest and Factor Rates

::: box kq
How can a loan quoted at a low rate cost almost twice as much?
:::

Two ways of pricing credit hide their cost especially well. Both charge on the full amount borrowed for the whole term, even though the borrower repays it bit by bit.

### Add-On Interest

With **add-on interest**, the lender works out interest on the original amount for the full term, adds it to the principal, and divides the total into equal payments. Suppose an equipment dealer had offered Rosa her $50,000 at "6.9% add-on" for five years:

::formula Interest = $50,000 &times; 6.9% &times; 5 = $17,250

::formula Payment = ($50,000 + $17,250) &divide; 60 = $1,120.83

The quoted 6.9% is below the bank's 7.5%, yet the payment is about $119 a month higher. The reason is that Rosa pays interest on the full $50,000 for five years, even though she has repaid half of it by the middle of the loan. The true rate:

::formula =RATE(60, -1120.83, 50000) &times; 12 = 12.34% a year

An add-on rate of 6.9% is a true rate of about 12.3%, close to double. As a quick check, the true rate of an add-on loan repaid in equal monthly payments is usually a little under twice the add-on rate.

### Factor Rates

Some short-term business finance, such as a **merchant cash advance**, is priced with a **factor rate**: a multiplier applied to the amount advanced. Book 1, chapter 12 described a $20,000 advance with a factor rate of 1.3. The business repays $20,000 &times; 1.3 = $26,000, here at $1,000 a week for 26 weeks.

A factor of 1.3 sounds like 30%. But the $6,000 charge is paid over only half a year, and the balance falls every week. The true rate:

::formula =RATE(26, -1000, 20000) = 2.05% a week

That is a nominal 106.6% a year, or an effective annual rate of about 187%. Book 1 noted the rate was over 100% a year; RATE shows how far over. Products like this are sometimes called sales rather than loans, so they may come with no stated rate at all. The calculation works the same way whatever they are called.

::table Table 5.2 | Quoted figure and true rate
cols: l | l | n | n
head: Offer | Quoted as | True rate, nominal | Effective annual rate
row: Bank loan, $50,000, 5 years | 7.5% a year | 7.50% | 7.76%
row: Bank loan with 2% fee | 7.5% plus fee | 8.36% | 8.68%
row: Dealer add-on loan, $50,000, 5 years | 6.9% add-on | 12.34% | 13.06%
row: Cash advance, $20,000, 26 weeks | Factor 1.3 | 106.6% | 187%
src: Source: Sections 5.1 and 5.2. Rates found with the RATE function.
::end

::figure fig5_1

::: box cyu
1. A $12,000 loan is offered at 8% add-on for two years, repaid monthly. What are the total interest and the monthly payment? About what true rate would you expect?
2. A $10,000 advance has a factor rate of 1.2 and is repaid in 20 weekly payments. What is each payment? Write the RATE formula for the weekly rate.
3. Why does charging interest on the original amount, instead of the balance, raise the true rate?
:::

::: box terms
<dl><dt>Add-on interest</dt> <dd>Interest worked out on the original amount for the whole term and added to it before the payments are set, so the true rate is far above the quoted one.</dd>
<dt>Factor rate</dt> <dd>A multiplier applied to an amount advanced to give the total to be repaid, such as 1.3 times; it is not an interest rate.</dd>
<dt>Merchant cash advance</dt> <dd>Short-term finance repaid from a business's future sales, often daily or weekly, and usually priced with a factor rate.</dd></dl>
:::

## 5.3 Comparing Loan Offers

::: box kq
How should a business compare offers that are quoted in different ways?
:::

Comparing offers takes three steps. First, find what each offer really provides: the money received after fees. Second, list every payment it requires, with its timing. Third, find the true rate that links the two. The offer with the lowest true rate is the cheapest, as long as the term and the amount received are similar.

### Northgate's Three Offers

Northgate Supply needs $100,000 over five years to replace two delivery trucks. It receives three offers, all with monthly payments:

- **Offer A, its own bank:** 8.0% a year, with a $500 fee taken from the loan.
- **Offer B, another bank:** 7.25% a year, with a 2.5% fee, $2,500, taken from the loan.
- **Offer C, an online lender:** "just 5% a year" add-on, with no fee.

::table Table 5.3 | Northgate Supply: three offers for $100,000 over five years
cols: l | n | n | n
head: | Offer A | Offer B | Offer C
row: Quoted rate | 8.00% | 7.25% | 5% add-on
row: Fee | $500 | $2,500 | None
row: Money received | $99,500 | $97,500 | $100,000
row: Monthly payment | $2,027.64 | $1,991.94 | $2,083.33
row: Total of payments | $121,658 | $119,516 | $125,000
row: True rate, nominal | 8.21% | 8.32% | 9.15%
total: Effective annual rate | 8.53% | 8.65% | 9.55%
src: Source: Northgate Supply, a fictional business. All offers are assumptions for this example. True rates found with RATE on the money received.
::end

Offer C, the lowest quoted rate, is the most expensive. Offer B has the lowest payment and the lowest total of payments, but it is not the cheapest either, because Northgate receives $2,500 less. To end up with the $100,000 it needs, it would have to borrow more. Offer A, the highest quoted bank rate, is the cheapest per dollar received.

### Beyond the Rate

When true rates are close, other terms can matter more than the last tenth of a point:

- **Prepayment.** Can the loan be repaid early without a penalty?
- **Security and guarantees.** What can the lender take if payments stop, and is the owner personally liable?
- **Covenants.** What conditions must the business meet, and what happens if it misses one (chapter 6)?
- **Speed and certainty.** How quickly will the money arrive, and how sure is the approval?
- **The relationship.** A lender that knows the business may be more flexible in a bad year.

A business should put these in writing for each offer, next to the true rate, before choosing.

::: box cyu
1. Using Table 5.3, how much more does Northgate pay in total under Offer A than under Offer B? Why is Offer A still cheaper?
2. Offer B's bank agrees to cut its fee to $1,000. Its payment stays $1,991.94. Write the RATE formula for the new true monthly rate. Without calculating, would it now beat Offer A?
3. Name two terms, other than the rate, that might lead a business to choose a slightly more expensive offer.
:::

## 5.4 Leasing Versus Buying

::: box kq
Is it cheaper to lease equipment or to borrow and buy it?
:::

A **lease** lets a business use an asset in return for regular payments, without buying it. The owner of the asset, the lessor, keeps it at the end unless the lease includes an option to buy. Book 1, chapter 9 explained how leases appear in the accounts. Here the question is cost.

Leasing and borrowing to buy are two ways of paying for the same use of an asset. To compare them, find the present value of the cash each one costs, using the rate at which the business could borrow. The rate reflects that a lease is a commitment to fixed payments, just like a loan.

### Rosa's Oven: Lease or Buy?

Book 1, chapter 9 asked whether Rosa should buy her $45,000 oven with a loan or lease an identical one for $930 a month for five years, with no option to buy. Book 1 compared the total cash. Now the comparison can count time.

**Leasing.** Sixty payments of $930, made at the start of each month, an annuity due. At the 7.5% loan rate, 0.625% a month:

::formula PV of lease = $930 &times; [1 &minus; 1.00625<sup>&minus;60</sup>] &divide; 0.00625 &times; 1.00625 = $46,702.01

**Buying.** The oven costs $45,000 today. Rosa can borrow it at 7.5%, and because the loan is repaid at that same rate, its payments are worth exactly $45,000 today; the loan changes when she pays, not how much. After five years she owns the oven. Suppose it is then worth $8,000, an assumption for this example. That value comes back to her at the end, so it is subtracted in today's money:

::formula PV of buying = $45,000 &minus; $8,000 &divide; 1.00625<sup>60</sup> = $45,000 &minus; $5,504.73 = $39,495.27

::table Table 5.4 | Hearth Bakery: leasing or buying the oven, in today's money at 7.5%
cols: l | n | n
head: | Lease | Buy with a loan
row: Payments, in total | $55,800 | $45,000 price
row: Value today of payments | $46,702.01 | $45,000.00
row: Value of the oven after five years, today's money | | &minus;$5,504.73
total: Cost in today's money | $46,702.01 | $39,495.27
src: Source: Hearth Bakery, a fictional business. Lease terms from Book 1, chapter 9. The $8,000 end value is an assumption. Taxes and maintenance are assumed the same either way.
::end

Buying costs about $7,200 less in today's money. The lease payments alone are worth more than the oven's price, and buying also leaves Rosa with an oven worth something at the end.

### Why Lease, Then?

Leasing can still be the right choice when:

- the business cannot raise the down payment or qualify for a loan;
- the lease includes maintenance, repairs or upgrades the business would otherwise pay for;
- the equipment goes out of date quickly, so owning it at the end is worth little;
- the business needs the asset only for part of its life.

Each of these can be counted. Maintenance included in a lease is a cost the buyer must add. A short useful life lowers the end value. The comparison in Table 5.4 handles them all, as long as every cash difference is included.

Taxes also differ between leasing and owning, because lease payments and the costs of owning are deducted in different ways and at different times. This book does not cover taxes; an accountant can add them to the comparison.

::: box cyu
1. If Rosa's oven were worth nothing after five years, what would buying cost in today's money? Would buying still be cheaper than leasing?
2. A lease includes all servicing, which Rosa would otherwise pay $100 a month for. Describe how to add this to Table 5.4.
3. Why is the business's borrowing rate a sensible discount rate for comparing a lease with buying?
:::

::: box terms
<dl><dt>Lease</dt> <dd>An agreement to use an asset owned by someone else, the lessor, in return for regular payments.</dd>
<dt>Lessor</dt> <dd>The owner of a leased asset, who receives the lease payments.</dd></dl>
:::

## 5.5 Costs That Have No Rate

::: box kq
What else can borrowing cost, beyond what any rate shows?
:::

The true rate captures fees and interest. Some of the largest costs of borrowing do not appear in it at all.

### Variable Rates

A **variable rate** loan moves with a published benchmark rate. If the benchmark rises, so do the payments. On a $100,000 five-year loan with monthly payments, the payment is $2,003.79 at 7.5% and $2,100.19 at 9.5%: about $96 a month more if rates rise two points. A business with a variable rate loan should check that it could still meet the payments if rates rose, and some agreements put a cap on how high the rate can go.

### Personal Guarantees and Security

A personal guarantee makes the owner personally liable if the business cannot pay (Book 1, chapter 9). If the business fails, the owner's savings, and in some cases home, may be at risk. Security works the same way at the business level: a lender with a claim on all the business's assets can take more than the asset the loan paid for. Neither cost shows up in a rate, but both can be far larger than any interest saving. Chapter 6 explains why lenders ask for them.

### Rules You Have to Follow

Covenants, reporting duties and restrictions on further borrowing, selling assets or paying owners can limit what a business does for years. Breaking one can let the lender demand repayment. A slightly cheaper loan with tight covenants can cost more in lost flexibility than it saves.

### Prepayment Penalties and Late Fees

A penalty for paying early can block a later refinancing (chapter 4). Late fees and penalty rates on missed payments can be large. Both should be read in the agreement before signing.

### Putting It in Writing

A good habit is a one-page comparison of every serious offer, with the true rate at the top and the costs without a rate below it. Worksheet B.2 in Appendix B gives a layout.

::: box cyu
1. A $60,000 five-year loan has a variable rate of 8% today. What is the monthly payment at 8%, and what would it be if the rate were 10% from the start?
2. Why might an owner accept a slightly higher rate to avoid a personal guarantee?
3. Give an example of a covenant that could stop a business from doing something it plans to do.
:::

::: box terms
<dl><dt>Benchmark rate</dt> <dd>A published market interest rate that a variable-rate loan is tied to.</dd>
<dt>Rate cap</dt> <dd>A limit in a variable-rate loan agreement on how high the rate can rise.</dd></dl>
:::

::: box bip long "Cedar Joinery: Lease the Router or Buy It?"
In chapter 4, Cedar Joinery planned to buy a $60,000 computer-controlled router, borrowing $48,000 at 8% and paying $12,000 from cash. Before signing, the owner receives a lease offer from the router's maker: $1,050 a month, paid at the start of each month, for five years. The router goes back to the maker at the end. Cedar expects the router to be worth $15,000 after five years if it owns it.

The owner compares the two in today's money at 8%, Cedar's borrowing rate, which is 0.6667% a month.

**Buying.** The price is $60,000, and the router's $15,000 end value is worth $15,000 &divide; 1.006667<sup>60</sup> = $10,068.16 today. Buying costs $60,000 &minus; $10,068.16 = $49,931.84 in today's money.

**Leasing.** Sixty payments of $1,050 at the start of each month are worth $1,050 &times; [1 &minus; 1.006667<sup>&minus;60</sup>] &divide; 0.006667 &times; 1.006667 = $52,129.67 today.

On these figures, buying costs about $2,198 less. But the owner reads the lease again and notices that it includes all servicing and parts. Cedar's quote for a service contract on a router it owned is $100 a month, paid at the start of each month. Buying means paying that too: $100 a month for 60 months, worth $4,964.70 today.

::table Table 5.5 | Cedar Joinery: leasing or buying the router, in today's money at 8%
cols: l | n | n
head: | Lease | Buy
row: Price or lease payments | $52,129.67 | $60,000.00
row: Value of the router after five years | | &minus;$10,068.16
row: Servicing, $100 a month | Included | $4,964.70
total: Cost in today's money | $52,129.67 | $54,896.54
src: Source: Cedar Joinery, a fictional business. Lease terms, end value and servicing cost are assumptions for this case. Taxes not included.
::end

With servicing counted, the lease costs about $2,767 less in today's money. It also keeps $12,000 of cash in the business that buying would have used as a down payment, and it removes the risk that the router is worth less than $15,000 in five years.

The owner checks one more thing: whether the lease can be ended early, and at what cost, in case Cedar's work changes. The lease allows it with three months' notice and a charge equal to three payments. The owner signs the lease.

**Questions**

1. Show how the present values of the lease payments, the end value and the servicing were calculated.
2. Suppose the router would be worth $22,000 after five years instead of $15,000. Recalculate the cost of buying. Which option is cheaper now?
3. Before reading about the servicing, buying looked cheaper. What does this show about comparing leases with buying?
4. What else, apart from the costs in the table, should Cedar's owner weigh before choosing?
:::

::: box tla long "Find the True Rate"
Find a real offer of credit: a loan quote, an equipment finance offer, a store's payment plan or a lease. Many businesses advertise them.

1. Write down what you would receive, after any fees, and every payment you would make, with its timing.
2. Use RATE to find the rate per period, then convert it to a nominal annual rate and an effective annual rate.
3. Compare the true rate with the rate or figure quoted in the offer. How far apart are they? What explains the gap?
4. List every cost that has no rate: guarantees, security, covenants, penalties, late fees.
5. If you can find a second offer for a similar amount and term, set the two side by side as in Table 5.3. Which would you choose, and why?
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A fee taken at the start means the business pays for more money than it receives. The true rate comes from RATE on the money received. Fees raise the true rate of short loans most. (5.1)
- Add-on interest charges the full amount for the whole term, so its true rate is nearly double the quoted figure. A factor rate is a multiplier, not a rate; short-term advances priced this way can cost well over 100% a year. (5.2)
- Compare offers on the money received, the payments required and the true rate that links them. The lowest quoted rate or payment is not always the cheapest. (5.3)
- Compare leasing and buying in today's money at the borrowing rate, counting the asset's end value and every cost one option includes and the other does not. (5.4)
- Variable rates, guarantees, security, covenants and penalties carry real costs that no rate shows. Put them in writing beside the true rate. (5.5)

</div>

### Multiple-Choice Questions

::mcq
1. A lender takes a $1,500 fee from a $30,000 loan. What does the borrower receive?
   a) $31,500
   b) $30,000
   c) $28,500
   d) $29,850
2. Which statement about a fee charged at the start of a loan is true?
   a) It raises the true rate more on a short loan than on a long one
   b) It does not change the true rate
   c) It raises the true rate equally on every loan
   d) It lowers the monthly payment
3. A $30,000 loan is quoted at 7% add-on for three years, repaid monthly. What is the monthly payment?
   a) $926.32
   b) $833.33
   c) $1,008.33
   d) $1,108.33
4. Roughly what true rate would you expect for the loan in question 3?
   a) About 7%
   b) About 3.5%
   c) About 21%
   d) A little under 14%
5. A $15,000 cash advance has a factor rate of 1.25. How much must be repaid?
   a) $18,750
   b) $15,250
   c) $3,750
   d) $16,875
6. Using Table 5.3, why is Offer B more expensive than Offer A, even though its payments are lower?
   a) Its rate is higher
   b) It has a variable rate
   c) Its fee means Northgate receives $2,000 less
   d) It is repaid over a longer term
7. A business compares leasing with buying. Which rate should it use to bring the costs to today's money?
   a) The rate it could borrow at
   b) Zero
   c) The inflation rate
   d) The rate quoted in the lease advertisement
8. Which of these would make leasing more attractive compared with buying?
   a) The asset will be worth a lot at the end
   b) The lease includes maintenance the business would otherwise pay for
   c) The business has plenty of cash and a low borrowing rate
   d) The lease payments total more than the purchase price
9. What is the monthly payment on a $100,000 five-year loan at 9.5% a year?
   a) $2,003.79
   b) $2,083.33
   c) $2,191.67
   d) $2,100.19
::end

### Short-Answer Questions

1. Sam is offered $15,000 for a third cart by two lenders, both for three years with monthly payments. Lender X charges 8% a year with no fee. Lender Y charges 6.5% a year with a fee of $600 taken from the loan. Calculate each monthly payment and use RATE to find each true nominal rate. Which is cheaper?
2. Priya is offered a payment plan for $12,000 of shop fittings: "Only 4.5% interest! 24 monthly payments of $545." Show how to check whether 4.5% is the true rate, find the true rate, and explain what kind of interest the seller has probably used.
3. Explain to an owner, in four or five sentences, why the lease with the lowest monthly payment is not necessarily the cheapest way to get the use of a machine.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used WebSearch]_

_[Claude used Bash]_

**Claude created `ch06.md`**

```markdown
@chapter 6 | How Lenders Judge a Business
@unit 2
@intro
A loan application is a request for trust. The lender hands over money now and has to believe it will come back, with interest, over months or years. Lenders have learned what to look for, and most of them look at the same things in roughly the same way. An owner who knows what a lender will ask can prepare the answers, borrow on better terms and avoid applying for a loan the business cannot carry.

This chapter takes the lender's side of the desk. It explains why lenders are cautious, sets out the five Cs of credit, and shows how lenders measure a business's capacity to repay with the debt service coverage ratio from Book 1, chapter 14. It then covers collateral, personal guarantees and covenants, and ends with what to bring to the bank.
@endintro

By the end of this chapter you will be able to:

- explain why a lender cares more about losses than about the interest it earns;
- describe the five Cs of credit and what a lender checks for each;
- calculate debt service coverage before and after a new loan;
- explain how collateral, liens and personal guarantees protect a lender;
- read the main covenants in a loan agreement and test the headroom;
- prepare a business to apply for a loan.

## 6.1 How a Lender Thinks

::: box kq
Why are lenders so cautious, even with businesses that look healthy?
:::

A lender's reward and risk are badly matched. If a loan is repaid, the lender earns the interest and no more, however well the business does. If the loan is not repaid, the lender can lose the whole principal. A bank that pays its depositors and staff out of the gap between the rate it charges and its own costs might keep, say, 3 points a year as profit on a loan. On a $100,000 loan, that is $3,000 a year. A single loss of $100,000 wipes out the profit from about 33 years of lending that amount.

So a lender's first question is not "how much could this business earn?" but "what could go wrong, and how would we get our money back if it did?"

### Three Ways to Be Repaid

Lenders think of repayment in layers.

1. **Cash flow.** The business pays from the cash its normal operations produce. This is the first and main source. A loan that depends on anything else is a weak loan.
2. **Collateral.** If cash flow fails, the lender can take and sell the assets pledged as security. This is the second way out, and it is slow, costly and rarely brings in the full value.
3. **Guarantors.** If both fail, the lender can turn to whoever guaranteed the loan, usually the owner personally.

A sound loan is one where the first layer is strong and the other two would cover most of the loss if it failed. The rest of this chapter follows those layers.

### What This Means for the Borrower

Because lenders earn so little on each loan, they cannot afford to take large risks for a slightly higher rate. That is why a lender may say no to a business that an investor would happily back. Investors share in the upside and accept the risk of loss in return (Unit 3). Lenders do not share in the upside, so they guard against the downside. An owner who understands this can frame a request around what the lender most needs to see: steady cash flow, a clear plan to repay and a backup if things go wrong.

::: box cyu
1. A lender keeps 2.5 points a year as profit on its loans. How many years of profit on a $40,000 loan would one loss of $40,000 wipe out?
2. Put the three ways a lender gets repaid in the order a lender relies on them, and explain why collateral is not the first.
3. Why might an investor back a new business that a bank would refuse to lend to?
:::

::: box terms
<dl><dt>Primary source of repayment</dt> <dd>The cash flow from a business's normal operations, which a lender expects to repay a loan.</dd>
<dt>Secondary source of repayment</dt> <dd>The collateral, and then any guarantors, that a lender can turn to if cash flow fails to repay a loan.</dd></dl>
:::

## 6.2 The Five Cs of Credit

::: box kq
What does a lender look at before deciding?
:::

Lenders often sum up their checks as the **five Cs of credit**. The names vary slightly from lender to lender, but the ideas are the same everywhere.

::table Table 6.1 | The five Cs of credit
cols: l | l | l
head: C | The lender's question | What the lender checks
row: Character | Will the owner do what they promise? | Credit history of the business and owner, track record, honesty of the application, references
row: Capacity | Can the business afford the payments from its cash flow? | Profit and cash flow history, debt service coverage, forecasts (section 6.3)
row: Capital | How much has the owner put in, and what cushion is there? | Owner's equity, retained profits, debt compared with equity
row: Collateral | What can the lender take if payments stop? | Assets pledged and their realistic resale value (section 6.4)
row: Conditions | What could change outside the business? | The industry, the local economy, customer concentration, the purpose of the loan
src: Source: General lending practice. Each lender weighs the five Cs in its own way.
::end

### Character

Character is judged mostly from the record. Lenders pull credit reports on the business and, for small businesses, on the owner. They look at whether earlier loans, cards and bills were paid on time. They also judge the application itself: numbers that are complete, consistent and honest build trust, and gaps or surprises destroy it. A history of paying a small line of credit on time is one of the best things a business can bring to a larger request.

### Capacity

Capacity is the most important C, because it is the first way the lender is repaid. Section 6.3 shows how lenders measure it.

### Capital

Capital is the owner's own money in the business: the equity built from money invested and profits kept. It matters for two reasons. An owner with a large stake has a strong reason to make the business succeed. And equity is a cushion: a business with plenty of it can absorb a bad year and still repay its debts. Book 1, chapter 14 measured this with the debt-to-equity ratio.

### Collateral

Collateral is the backup. Section 6.4 covers how lenders value it.

### Conditions

Conditions cover everything outside the owner's control: the state of the industry, the local economy, the strength of the business's main customers, and the purpose of the loan. A loan for equipment that will cut costs looks better than a loan to cover losses. A business that depends on one large customer is riskier than one with many small ones, however strong that customer is.

### Fair Treatment

In the United States, the Equal Credit Opportunity Act applies to business credit as well as personal credit. It forbids lenders to discriminate against an applicant on grounds such as race, color, religion, national origin, sex, marital status or age. A business that is turned down is entitled to be told of its right to a written statement of the reasons. The Consumer Financial Protection Bureau's Regulation B sets out the details. This is general information, not legal advice.

::: box cyu
1. For each of these facts, say which of the five Cs it mainly affects: (a) the owner missed two card payments last year; (b) 70% of sales go to one customer; (c) the owner has left all profits in the business for five years.
2. Why is capacity usually the most important of the five Cs?
3. A business wants a loan to cover last year's losses. Which C does the purpose of the loan affect, and how is a lender likely to see it?
:::

::: box terms
<dl><dt>Five Cs of credit</dt> <dd>The five areas lenders check before lending: character, capacity, capital, collateral and conditions.</dd>
<dt>Credit report</dt> <dd>A record, kept by a credit reporting company, of how a person or business has borrowed and repaid.</dd>
<dt>Customer concentration</dt> <dd>Dependence on a small number of customers for a large share of sales, which raises risk if one is lost.</dd></dl>
:::

## 6.3 Measuring Capacity

::: box kq
How does a lender decide whether a business can afford a new loan?
:::

Book 1, chapter 14 introduced the **debt service coverage ratio (DSCR)**: the cash a business produces that is available to pay its debts, divided by the principal and interest due in the year. **Debt service** means those principal and interest payments together.

::formula Debt service coverage ratio = Cash available for debt service &divide; Principal and interest due in the year

A DSCR of 1.0 means the business produces exactly enough to make its payments, with nothing to spare. Lenders want a margin. Many look for at least about 1.25, meaning $1.25 of available cash for each $1.00 of payments, though each lender sets its own level and some ask for more.

### Northgate Before the New Loan

Book 1 measured Northgate Supply's DSCR using EBITDA, earnings before interest, taxes, depreciation and amortization, as a rough measure of cash available. Northgate's EBITDA was $154,000, and it had $57,000 of debt payments due: $40,000 of principal and $17,000 of interest. Its DSCR was $154,000 &divide; $57,000 = 2.70.

### Adding the Truck Loan

In chapter 5, Northgate chose Offer A to borrow $100,000 for new trucks: 60 payments of $2,027.64, which comes to $24,331.67 a year. A lender judging the application adds that to the existing payments:

::formula DSCR with the new loan = $154,000 &divide; ($57,000 + $24,331.67) = 1.89

Northgate still covers its payments nearly twice over. On this measure, the loan is affordable.

### A Stricter Measure

EBITDA overstates the cash really available, because the business also pays taxes and its owners, and it must keep replacing worn-out equipment. Many lenders subtract some of these. Book 1 showed that Northgate paid $23,630 of taxes and $11,370 of dividends in Year 3. Subtracting both leaves $119,000:

::formula Stricter DSCR = $119,000 &divide; $81,331.67 = 1.46

The stricter figure is still above 1.25, but the margin is thinner. If the lender also subtracted money for replacing equipment, it would be thinner still. An owner should work out both versions before applying, because the lender certainly will.

::table Table 6.2 | Northgate Supply: debt service coverage before and after the truck loan
cols: l | n | n
head: | Before | After
row: Cash available, EBITDA | $154,000 | $154,000
row: Existing principal and interest | $57,000 | $57,000
row: New truck loan payments | | $24,332
row: Total debt service | $57,000 | $81,332
row: DSCR on EBITDA | 2.70 | 1.89
total: DSCR after taxes and dividends ($119,000) | 2.09 | 1.46
src: Source: Northgate Supply, a fictional business; Year 3 figures from Book 1, chapters 10 and 14. Truck loan from Table 5.3, Offer A.
::end

### Other Capacity Measures

Lenders often check a second ratio: total interest-bearing debt compared with EBITDA. Book 1 found Northgate's debt at $260,000, or 1.69 times EBITDA. With the new $100,000 loan it rises to $360,000, or 2.34 times. The higher this ratio, the longer it would take the business to repay its debts from its earnings. Lenders set their own limits, and a business near one should expect harder questions.

Lenders also ask for a forecast, especially when the loan pays for something new. A forecast that shows how the loan will be repaid, under ordinary and bad conditions, answers the capacity question before it is asked. Chapter 14 shows how to build one.

::: box cyu
1. A business has EBITDA of $90,000 and debt payments of $40,000 a year. It asks for a loan that adds $20,000 a year of payments. What is its DSCR before and after?
2. Using Table 6.2, by how much could Northgate's EBITDA fall before its DSCR on EBITDA, with the new loan, dropped to 1.25?
3. Why might a lender subtract owner draws or dividends from EBITDA before working out the DSCR of a small business?
:::

::: box terms
<dl><dt>Debt service</dt> <dd>The principal and interest a business must pay on its debts in a period.</dd>
<dt>Debt service coverage ratio (DSCR)</dt> <dd>Cash available to pay debts, such as EBITDA, divided by the principal and interest due in the same period; lenders look for a margin above 1.0.</dd>
<dt>EBITDA</dt> <dd>Earnings before interest, taxes, depreciation and amortization; a rough measure of the cash a business's operations produce.</dd></dl>
:::

## 6.4 Collateral and Personal Guarantees

::: box kq
How does a lender protect itself if the business cannot pay?
:::

Collateral is an asset pledged to the lender as security. If the borrower does not repay, the lender can take the asset and sell it. A loan backed by collateral is a **secured loan**. A loan with no collateral is an **unsecured loan**, and it usually carries a higher rate or a lower limit.

### How Lenders Value Collateral

A lender does not value an asset at what the business paid for it or at its value on the balance sheet. It asks what the asset would fetch in a forced sale, after the costs of taking and selling it. It then lends only a share of that value. The share is often called the **advance rate**, and the loan compared with the asset's value is the **loan-to-value ratio**.

Advance rates depend on how easily the asset can be sold. Typical patterns:

- **Receivables** from customers that are not overdue are close to cash, so lenders lend a large share against them.
- **Stock** is harder to sell, especially if it is part-finished or made to order, so lenders lend a smaller share.
- **Equipment** depends on how standard it is. A delivery truck sells easily; a custom machine may sell for little.
- **Property** holds value well, so lenders lend a high share, over a long term.

Cedar Joinery's router loan in chapter 4 is an example: the lender financed 80% of the $60,000 price, a loan-to-value of 80%, and Cedar paid the other 20%. That gap protects the lender. If Cedar stopped paying in the first year, the router could probably be sold for enough to cover the loan, even at a discount.

### Liens

When a business pledges an asset, the lender takes a **lien**: a legal claim on the asset until the loan is repaid. In the United States, lenders usually make that claim public by filing a notice with the state, so other lenders can see that the asset is already pledged. Some lenders take a **blanket lien**, a claim on all of a business's assets rather than one machine. A business with a blanket lien may find it hard to borrow from anyone else, because the first lender has a claim on everything.

### Personal Guarantees

For most small businesses, lenders also ask the owner for a personal guarantee (Book 1, chapter 9). The guarantee makes the owner personally liable for the loan if the business cannot pay. Even when a business is set up as a company that limits the owner's liability, a personal guarantee sets that protection aside for the guaranteed loan.

Lenders ask for guarantees for two reasons. They add a third way to be repaid. And they keep the owner's interests tied to the lender's: an owner whose own savings are at risk will work hard to keep up the payments. For the owner, a guarantee is a serious commitment that should be read with care, and limits on it, such as a cap on the amount or a release once the loan is partly repaid, are sometimes possible to negotiate.

::: box cyu
1. A lender lends 80% against receivables that are not overdue and 40% against stock. A business has $50,000 of current receivables and $30,000 of stock. How much will the lender lend against them?
2. A $90,000 loan is secured by a building worth $150,000. What is the loan-to-value ratio?
3. Why would a business want to avoid a blanket lien if it expects to borrow from more than one lender?
:::

::: box terms
<dl><dt>Collateral</dt> <dd>An asset pledged to a lender as security, which the lender can take and sell if the loan is not repaid.</dd>
<dt>Secured loan</dt> <dd>A loan backed by collateral.</dd>
<dt>Unsecured loan</dt> <dd>A loan with no collateral, relying on the borrower's cash flow and any guarantees.</dd>
<dt>Advance rate</dt> <dd>The share of an asset's value that a lender will lend against it.</dd>
<dt>Loan-to-value ratio</dt> <dd>The amount of a loan divided by the value of the asset securing it.</dd>
<dt>Lien</dt> <dd>A legal claim on an asset held by a lender until a loan is repaid.</dd>
<dt>Blanket lien</dt> <dd>A lender's claim on all of a business's assets, not just one.</dd></dl>
:::

## 6.5 Covenants and Getting Ready to Borrow

::: box kq
What does a loan agreement ask of the business, and how should an owner prepare to apply?
:::

A loan agreement sets out more than the rate and payments. It includes **covenants**: promises the business makes for as long as the loan is outstanding (Book 1, chapter 9). Covenants let the lender spot trouble early and act before a loan goes bad.

### Kinds of Covenants

- **Financial covenants** set limits on ratios, tested at set times, often each quarter or year. Common examples are a minimum DSCR, a maximum debt-to-EBITDA ratio and a minimum current ratio. Book 1 described Rosa's bank offer, which set a minimum current ratio and a maximum debt-to-equity ratio.
- **Reporting covenants** require the business to send information, such as yearly financial statements, tax returns or, for a line of credit, a monthly list of receivables and stock.
- **Negative covenants** forbid certain actions without the lender's consent, such as taking on more debt, selling major assets or paying the owners more than a set amount.

### Testing the Headroom

Before signing, an owner should work out how far the business could slip before breaking each covenant. Suppose Northgate's truck loan requires a DSCR on EBITDA of at least 1.25. With the new loan, debt service is $81,331.67, so the covenant needs EBITDA of at least:

::formula 1.25 &times; $81,331.67 = $101,665

Northgate's EBITDA is $154,000, so it could fall by about $52,000, or 34%, before the covenant was broken. That is comfortable headroom. If the same calculation showed a fall of only 5% would break it, the owner should negotiate a lower limit or borrow less.

### When a Covenant Is Broken

Breaking a covenant is a **default**, even if every payment has been made. The agreement usually lets the lender demand repayment, raise the rate or add conditions. In practice, a lender that is told early and given a credible plan often agrees to a **waiver**, a written agreement to overlook a particular breach, sometimes for a fee. A lender that finds out late, from a missed report, is far less patient. Telling the lender first is almost always the better choice.

### Getting Ready to Apply

Lenders ask for much the same things. Having them ready speeds up the decision and shows good character.

- **Financial statements** for the last two or three years, and recent figures for the current year (Book 1, chapters 2 to 10).
- **Tax returns** for the business and, for a small business, often the owner.
- **A debt schedule** listing every loan, line and lease, with balances, rates, payments and end dates.
- **Receivables and payables aging**: lists of who owes the business and whom it owes, by how long.
- **A forecast** showing how the loan will be repaid (chapter 14).
- **The purpose of the loan** and how the money will be spent.
- **A personal financial statement** from the owner, listing personal assets and debts, if a guarantee is expected.

Chapter 14 brings these together in a written funding request.

::: box cyu
1. A loan requires a DSCR of at least 1.4. The business's debt service is $50,000 a year and its EBITDA is $85,000. What is its current DSCR, and by what percentage could EBITDA fall before the covenant is broken?
2. Give one example each of a financial, a reporting and a negative covenant.
3. A business expects to break a covenant at the next quarterly test. Why is it usually better to tell the lender before the test than after?
:::

::: box terms
<dl><dt>Covenant</dt> <dd>A promise in a loan agreement that the borrower must keep while the loan is outstanding, such as a minimum ratio or a duty to report.</dd>
<dt>Financial covenant</dt> <dd>A covenant that sets a limit on a financial ratio, such as a minimum DSCR.</dd>
<dt>Negative covenant</dt> <dd>A covenant that forbids certain actions without the lender's consent, such as taking on more debt.</dd>
<dt>Default</dt> <dd>A failure to meet the terms of a loan agreement, including a missed payment or a broken covenant.</dd>
<dt>Waiver</dt> <dd>A lender's written agreement to overlook a particular breach of a loan agreement.</dd></dl>
:::

::: box bip long "Harbor Lighting Asks for a Bigger Line"
Book 1, chapter 11 followed Harbor Lighting through its first year supplying Brightway Home, a chain of home stores. The contract was profitable, adding to a year's profit of $179,000, but Brightway paid in 90 days and Harbor had to hold two months of stock. Cash fell from $57,000 at the end of March to a low of $74,000 overdrawn at the end of June, and stayed short until November. Dev covered the gap with his existing $30,000 line of credit, $30,000 borrowed from a relative and the sale of some invoices, the costliest of the three (Book 1, chapter 12).

For the contract's second year, Dev wants one cheaper, simpler source. He asks his bank to raise Harbor's line of credit from $30,000 to $80,000. Before the meeting he works through the five Cs from the bank's side.

**Character.** Harbor has used its line for years and has always paid on time. Dev also brings the record of how he repaid the relative.

**Capacity.** The line would be drawn only during the gap. Book 1's month-end cash figures show the shortfall: $10,000 at the end of April, then $42,000, $74,000, $56,000, $38,000, $20,000 and $2,000 at the end of October. If the line covered those amounts, at an assumed 9% a year, interest would be roughly $242,000 &times; 9% &divide; 12 = $1,815 for the season. Against a year's profit of $179,000, that is easily affordable.

**Capital.** Dev has left most of Harbor's profits in the business, and the balance sheet shows more equity than debt.

**Collateral.** At the end of June, Harbor's receivables were $150,000, almost all owed by Brightway, and its stock was $70,000. Dev expects the bank to lend against both. Because one customer makes up nearly all the receivables, he expects a lower advance rate on them. Even at 60% of receivables and 50% of stock, the borrowing base would be $90,000 + $35,000 = $125,000, well above the $80,000 he is asking for.

**Conditions.** The bank's main concern will be Brightway. If Brightway delayed payments or ended the contract, Harbor's receivables would shrink and the gap would grow. Dev brings a copy of the contract and Brightway's payment record for the year: every invoice was paid within the 90 days.

::table Table 6.3 | Harbor Lighting: the case for an $80,000 line
cols: l | l
head: C | What Dev brings
row: Character | Years of on-time line payments; relative repaid in full
row: Capacity | Year's profit $179,000; season's interest about $1,815 at 9%
row: Capital | Profits kept in the business; more equity than debt
row: Collateral | June borrowing base about $125,000 at 60% of receivables and 50% of stock
row: Conditions | Brightway contract and a year of on-time payments
src: Source: Harbor Lighting, a fictional business; figures from Book 1, chapters 11 and 12. The 9% rate and advance rates are assumptions for this case.
::end

The bank approves an $80,000 line. In return it asks for a monthly borrowing base report, a personal guarantee from Dev, a 30-day clean-up period each year, when the balance must be brought to zero, and a limit on how much it will lend against Brightway's invoices. The clean-up suits Harbor: Book 1's figures show cash positive again from November to March.

**Questions**

1. Show the calculation of the season's interest and the borrowing base. What does the comparison of $125,000 with $80,000 tell the bank?
2. Which of the five Cs does Brightway's importance affect most, and why might the bank lend less against Brightway's invoices than against those of many small customers?
3. Why does the clean-up period fit Harbor's pattern of cash, and what would it mean if Harbor could not meet it?
4. Dev could refuse the personal guarantee. What might the bank do instead, and what would you advise him to weigh?
:::

::: box tla long "Apply to Yourself"
Use a business you know, or imagine one you would like to start.

1. Score the business from 1 (weak) to 5 (strong) on each of the five Cs, with one sentence of evidence for each.
2. Work out the business's DSCR, using EBITDA or a simple measure of cash from operations, with its current debts. Then add a new loan of a round amount and recalculate.
3. List the assets a lender might accept as collateral. For each, estimate what it would fetch in a quick sale and what share a lender might lend against it.
4. Check whether the owner has given any personal guarantees, and on what.
5. Draft the list of documents from section 6.5. Which could you produce today, and which would take work?
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A lender earns only the interest if all goes well and can lose the principal if it does not, so it guards against losses. It relies first on cash flow, then on collateral, then on guarantors. (6.1)
- Lenders check the five Cs: character, capacity, capital, collateral and conditions. The Equal Credit Opportunity Act applies to business credit, and a rejected applicant can ask for the reasons. (6.2)
- Capacity is measured with the debt service coverage ratio. Add new loan payments to existing ones before working it out, and test a stricter version that allows for taxes and owner payments. (6.3)
- Lenders lend only a share of an asset's forced-sale value, record a lien, and usually ask small-business owners for a personal guarantee. (6.4)
- Covenants set financial limits, reporting duties and restrictions. Test the headroom before signing, tell the lender early about any breach, and have the standard documents ready. (6.5)

</div>

### Multiple-Choice Questions

::mcq
1. Which is a lender's primary source of repayment?
   a) The collateral
   b) The owner's personal guarantee
   c) The business's cash flow from operations
   d) A government guarantee
2. A business has EBITDA of $120,000 and debt payments of $48,000 a year. What is its DSCR?
   a) 0.40
   b) 2.50
   c) 1.25
   d) 2.00
3. The business in question 2 asks for a loan with payments of $24,000 a year. What is its DSCR afterward?
   a) 5.00
   b) 2.50
   c) 1.25
   d) 1.67
4. Which of the five Cs does a business's record of paying its bills on time mainly show?
   a) Character
   b) Capacity
   c) Capital
   d) Conditions
5. A lender advances 75% against receivables that are not overdue and 50% against stock. A business has $80,000 of current receivables, $10,000 of overdue receivables and $40,000 of stock. What is the borrowing base?
   a) $87,500
   b) $95,000
   c) $80,000
   d) $67,500
6. A $120,000 loan is secured by equipment valued at $160,000. What is the loan-to-value ratio?
   a) 133%
   b) 25%
   c) 75%
   d) 40%
7. Which of these is a negative covenant?
   a) A minimum current ratio of 1.5
   b) No new borrowing without the lender's consent
   c) Yearly financial statements within 90 days of year end
   d) A minimum DSCR of 1.25
8. A business's debt service is $60,000 and a covenant requires a DSCR of at least 1.3. Its EBITDA is $96,000. By what percentage can EBITDA fall before the covenant is broken?
   a) About 19%
   b) 30%
   c) About 23%
   d) 13%
9. What is true of a personal guarantee given by the owner of a limited liability company?
   a) It has no effect because the company limits the owner's liability
   b) It applies only if the business is a sole proprietorship
   c) It makes the lender responsible for the business's debts
   d) It makes the owner personally liable for the guaranteed loan
::end

### Short-Answer Questions

1. Hearth Bakery has EBITDA of $96,000 a year. Its existing loans need $11,040 a year of payments, and Rosa is considering the $50,000 equipment loan at $1,001.90 a month. Calculate Hearth's DSCR before and after. Then subtract Rosa's yearly draws of $52,000 and calculate the stricter DSCR after the loan. What should Rosa take from the two figures?
2. A lender has refused Ridgeway Print a loan, saying only "insufficient capacity." Explain what this probably means, what Ridgeway is entitled to ask for, and two things the owner could do before applying again.
3. Explain, in four or five sentences, why a lender might lend a business 80% of the value of its receivables but only 40% of the value of its stock.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Read]_

A reviewer is now checking Unit 2 the same way: the maths, the links to Books 1 and 2, and the legal points. Meanwhile I'm updating the facts file.

_[Claude used Bash]_

Waiting for the Unit 2 review to come back.

## Assistant

Applying the Unit 2 fixes.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Funding-and-Investment-Decisions-Made-Clear.pdf, Margin-and-Model-backup.zip**

_[Claude used Bash]_

Unit 2 (chapters 4 to 6) is written, so the book is now 115 pages. The new PDF and the backup zip are in the chat.

- **Chapter 4, Business Loans and How They Are Repaid:** the main kinds of business loan, three ways to repay the same loan, how long a loan should run, how a line of credit works, and when paying early or replacing a loan saves money.
- **Chapter 5, The True Cost of Borrowing:** how fees, "add-on" interest and quick-cash advances hide the real rate, how to compare loan offers, and leasing versus buying.
- **Chapter 6, How Lenders Judge a Business:** the five checks lenders use, whether the business can afford the payments, what lenders take as security, the rules written into a loan, and what to bring to the bank.

Every number was rechecked by script, and all checks pass. A separate reviewer then checked the maths, the links to Books 1 and 2, and the legal points, and I fixed what it found. The main fixes:

- **Harbor Lighting's history** now matches Book 1. Its credit line had never been used before the big Brightway order, and the late supplier payments are mentioned openly.
- **The legal wording on loan refusals** is now precise. A business that is turned down can generally get the specific reasons, either in the refusal notice or by asking for them in writing.
- **The equipment loan** now says it should run for less time than the machine will last, which matches the rest of the chapter.

The backup was saved after one last edit to the facts notes, so the zip in the chat may lack that edit. The book text is the same either way.

Next round is Unit 3 (chapters 7 to 9: owner money, selling a share to investors, choosing between borrowing and investors). The new startup joins there.

[attachment: Funding-and-Investment-Decisions-Made-Clear.pdf]

[attachment: Margin-and-Model-backup.zip]

## Human

how much rounds left

## Assistant

Four rounds are left:

1. **Unit 3** (chapters 7 to 9): owner money, investors, and choosing between borrowing and selling a share.
2. **Unit 4** (chapters 10 to 12): payback, return on investment, and the other ways to judge an investment.
3. **Unit 5** (chapters 13 to 15): funding plans, writing a funding request, and checking results.
4. **Back matter and final check:** the appendices, glossary, sources and index, then a full-book accuracy pass.

The finished book should land at about 280 to 300 pages. Say "next" when you're ready for Unit 3.

## Human

next

## Assistant

_[Claude used Bash]_

_[Claude used WebSearch]_

Writing Chapter 7 and bringing in the new startup.

**Claude created `ch07.md`**

```markdown
@chapter 7 | Owner Money and Self-Funding
@unit 3
@intro
Before any lender or investor puts money into a business, the owner usually has. Savings start most small businesses, and profits kept in the business pay for most of their growth. This money has no interest rate and no payment schedule, so it is easy to treat it as free. It is not. Every dollar an owner puts in could have earned a return somewhere else, and every dollar of profit kept in the business is a dollar the owner does not take home.

This chapter covers the money that comes from the owner and the people close to them. It explains owner's equity, how far profits can fund growth, the risks of using personal savings and credit, and how to take money from friends and family without damaging the business or the relationship. It also introduces a new business, a young company that will raise money from outside investors in chapter 8.
@endintro

By the end of this chapter you will be able to:

- explain how owner's equity is built from money put in and profits kept;
- estimate how quickly kept profits can pay for growth;
- weigh the risks of funding a business with personal savings and personal credit;
- compare a loan from family with selling them a share of the business;
- list what a written agreement for a family loan should cover;
- work out how long a young business's cash will last.

## 7.1 The Owner's Stake

::: box kq
Where does owner's equity come from, and what does it cost?
:::

Book 1, chapter 8 described **owner's equity** as the owner's claim on the business: what would be left for the owner if every asset were sold at its value on the balance sheet and every debt paid. It grows in two ways.

- **Money put in.** The owner invests cash or other assets in the business. Sam started the coffee cart with $15,000 of savings (Book 1, chapter 2).
- **Profits kept.** Each year's profit belongs to the owner. The part not taken out as **owner's draws** (or paid as dividends in a corporation) stays in the business and adds to equity. These kept profits are often called **retained earnings**.

At the end of the cart's second year, Sam's equity was $48,440: the $15,000 first put in plus profits kept over two years. Sam had made $83,440 of profit and taken $50,000 out in draws.

### Equity Is Not Free

Owner's money has no interest rate, but it has an opportunity cost (chapter 1). Sam's $15,000 could have earned interest in a savings account, or paid down a loan. And it carries more risk than either: if the cart had failed, the savings could have been lost.

So an owner should expect a higher return on money in the business than on money in a safe account. If a business earns no more on the owner's money than a savings account would, the owner is taking risk and working hard for nothing extra. Book 1, chapter 14 measured this as **return on equity**: net income divided by owner's equity. It is the owner's own return, and it should beat what the owner could earn elsewhere at similar risk.

### First In, Last Out

Owner's equity sits behind every other claim on the business. If the business closes, its assets go first to pay lenders, suppliers and employees. The owner gets only what is left, which may be nothing. This is why lenders care about capital (chapter 6): the owner's equity is a cushion that absorbs losses before lenders are hurt. It is also why the owner, who takes the most risk, keeps all the profit once the debts are paid.

::: box cyu
1. A business started with $20,000 from its owner. Over three years it earned $90,000 of profit and the owner drew $70,000. What is owner's equity now, ignoring any other changes?
2. Why should an owner expect a higher return on money in the business than on money in a savings account?
3. In a business closure, who is paid before the owner, and what does this mean for the owner's risk?
:::

::: box terms
<dl><dt>Owner's equity</dt> <dd>The owner's claim on a business: total assets minus total liabilities, built from money put in and profits kept.</dd>
<dt>Owner's draws</dt> <dd>Money an owner of a sole proprietorship or partnership takes out of the business for personal use; it reduces equity and is not an expense.</dd>
<dt>Retained earnings</dt> <dd>The total profits a business has kept rather than paid out to its owners.</dd>
<dt>Return on equity</dt> <dd>Net income divided by owner's equity; the return the owners earn on the money they have in the business.</dd></dl>
:::

## 7.2 Growing From Profits

::: box kq
How much growth can a business pay for from the profits it keeps?
:::

Kept profits are the simplest way to fund growth. There is no lender to convince, no payment schedule and no share of the business to give away. The limit is speed: a business can grow from its own profits only as fast as it earns and keeps them.

### Sam's Third Cart

In the cart's second year, Sam earned $50,140 and drew $30,000, keeping $20,140 in the business. Suppose a third cart, like the second, would cost $24,000. At that rate, kept profits would pay for it in about 14 months:

::formula Time to fund = $24,000 &divide; $20,140 a year = 1.19 years

If Sam drew $20,000 instead of $30,000, the business would keep $30,140 a year, and the cart could be paid for in under ten months. The draw is the lever. An owner who wants to grow from profits has to decide how much to take home now and how much to leave to build the business.

::table Table 7.1 | Sam's cart: how the owner's draws change the time to pay for a third cart
cols: l | n | n | n
head: Draws in the year | Profit kept | Months to save $24,000 | Equity added in the year
row: $40,000 | $10,140 | 28.4 | $10,140
row: $30,000 | $20,140 | 14.3 | $20,140
row: $20,000 | $30,140 | 9.6 | $30,140
src: Source: Sam's coffee cart, a fictional business. Year 2 profit of $50,140 from Book 1. Assumes the same profit each year and ignores the cash needed for day-to-day running.
::end

### Growth Needs More Than Equipment

A new cart is easy to see. The money tied up in running a bigger business is not. A business that sells on credit or holds stock needs more receivables and more stock as it grows, and both use cash before any profit arrives (Book 1, chapter 11).

Book 1 worked this out for Northgate Supply. Each extra dollar of sales tied up about 26 cents in receivables, stock and payables, while each dollar of sales brought in only about 3 cents of profit. Even keeping every dollar of profit, Northgate could fund growth of only about 16.7% a year. After its loan payments and dividends, it could fund only about 5.3%. Any faster, and it would need outside money.

The lesson holds for any business. Growth that uses cash, through equipment, stock or slower-paying customers, can outrun the profits that pay for it. A business planning to grow quickly should work out how much cash the growth needs before it starts, and decide where the rest will come from. Chapter 13 covers this in full.

::: box cyu
1. A business earns $60,000 a year and the owner draws $45,000. A new machine costs $30,000. How long will kept profits take to pay for it, if nothing else changes?
2. Why might a business that keeps all its profits still run short of cash while it grows?
3. Book 1 found that Northgate could fund about 16.7% growth from profits, but only 5.3% after loan payments and dividends. Explain in your own words why the two figures differ.
:::

## 7.3 The Owner's Personal Money

::: box kq
What are the risks of putting personal savings and personal credit into a business?
:::

Most new businesses are paid for at first from the owner's own pocket. The sources are familiar: savings, the equity in a home, retirement savings and personal credit cards. Each one ties the owner's personal finances to the business, and each carries its own risk.

### Savings

Savings are the cleanest source. They create no debt and no payments. The risk is concentration: an owner who puts every dollar of savings into the business has nothing left if it fails, or if the household meets an emergency. A common rule among careful owners is to keep a personal safety reserve that the business never touches, and to decide in advance how much the business may use.

### Home Equity

Borrowing against a home can provide a large amount at a fairly low rate, because the home secures the loan. The risk is plain: if the business cannot pay, the home is at stake. A business owner should treat this as one of the most serious decisions in the whole funding plan, not a convenient source of cash.

### Retirement Savings

Taking money from retirement accounts to fund a business can bring taxes and penalties, depending on the kind of account and the owner's age, and it puts the owner's future security at risk. Some arrangements allow retirement money to be invested in a business without an early-withdrawal penalty, but they have strict rules and real costs. An owner considering any of these should get advice from an accountant first.

### Personal Credit Cards

Cards are quick and need no application beyond the card itself, which is why many small businesses lean on them. They are also among the most expensive sources (chapter 2), and the balance is the owner's personal debt whatever happens to the business. Cards suit small amounts that can be repaid within a month or two, not the long-term funding of a business.

### Lending to Your Own Business

An owner can put money in as equity or as a loan to the business. If the owner lends, the business records a liability and repays it on agreed terms, with interest if the owner chooses. A loan can be repaid without counting as a draw, which some owners prefer.

Lenders often ask an owner who has lent money to the business to agree that it will not be repaid until the lender's loan is paid. Such a loan is **subordinated**: it ranks behind the lender's claim. To a lender, a subordinated owner loan looks much like equity, because it absorbs losses first. Whichever form is used, the owner should record it properly in the books, with written terms. An accountant can advise on how each choice is taxed.

::: box cyu
1. Name two risks of funding a business by borrowing against the owner's home.
2. Why do many careful owners keep a personal safety reserve that the business may not use?
3. Why might a bank treat a loan from the owner to the business almost as if it were equity, if the owner agrees it will be repaid only after the bank's loan?
:::

::: box terms
<dl><dt>Owner loan</dt> <dd>Money an owner lends to their own business on recorded terms, shown as a liability rather than as equity.</dd>
<dt>Subordinated loan</dt> <dd>A loan that ranks behind another lender's claim, so it is repaid only after that lender is paid.</dd></dl>
:::

## 7.4 Money From Friends and Family

::: box kq
Should money from family come in as a loan or as a share of the business?
:::

After the owner, friends and family are the most common early source of money. They know the owner, they may accept more risk than a bank and they can move quickly. They can also lose money they cannot afford to lose, and a deal that goes badly can damage relationships that matter more than the business.

The first choice is the form: a loan or a share.

### A Loan

With a loan, the family member is repaid on agreed terms, with interest, and has no ownership. If the business does well, they get back their money and the agreed interest, no more. If it does badly, they may lose money, but the owner still owes it.

### A Share

With a share, the family member owns part of the business. There are no fixed payments. They receive a share of any profits paid out and of the proceeds if the business is ever sold. If the business does well, their share can be worth far more than they put in. If it fails, they lose their money and the owner owes nothing.

### Dev's $30,000

Book 1 described how Dev borrowed $30,000 from a relative to get Harbor Lighting through its first year of the Brightway contract. Suppose the loan was at 6% a year, an assumption for this example, and repaid in one payment after nine months:

::formula Interest = $30,000 &times; 6% &times; 9 &divide; 12 = $1,350

Suppose the relative had instead offered the $30,000 for a 10% share of Harbor. In that year, Harbor earned $179,000 of profit. A 10% share of the profit is $17,900, more than 13 times the interest, in the first year alone. And the share would go on: 10% of every later year's profit, and 10% of whatever Harbor might one day be sold for.

::table Table 7.2 | Harbor Lighting: the relative's $30,000 as a loan or as a 10% share
cols: l | n | n
head: | Loan at 6%, repaid in nine months | 10% share of Harbor
row: Paid back | $30,000 | Nothing fixed
row: Return in the first year | $1,350 interest | $17,900 share of profit
row: Return in later years | None | 10% of each year's profit
row: If Harbor is sold one day | Nothing | 10% of the price
row: If Harbor fails | Dev still owes the loan | The relative loses the $30,000
src: Source: Harbor Lighting, a fictional business. Year's profit of $179,000 from Book 1, chapter 11. The 6% rate and 10% share are assumptions for this example.
::end

For a business that expects to do well, a loan is far cheaper than a share. A share makes sense when the business cannot carry fixed payments, when the risk of failure is high, or when the investor brings something besides money. Chapter 9 compares the two more fully.

### Family Loans and Tax

In the United States, a loan between family members at no interest, or at a rate below a minimum the IRS publishes each month (the applicable federal rate), can have tax consequences for the lender under the rules on below-market loans. Charging at least that minimum, and writing the loan down, avoids most problems. This is general information; an accountant can confirm the position for a particular loan.

::: box cyu
1. A friend lends a business $20,000 at 5% a year for two years, with interest paid yearly and the principal repaid at the end. How much interest does the friend receive in total?
2. Instead, the friend could take a 5% share of a business that earns $150,000 a year. What would the friend receive from profits in the first year if all profit were paid out? Which form costs the owner more if the business keeps doing well?
3. When might a share be a better choice than a loan for money from family?
:::

::: box terms
<dl><dt>Applicable federal rate</dt> <dd>A set of minimum interest rates published monthly by the IRS; loans between related people that charge less can have tax consequences.</dd></dl>
:::

## 7.5 Putting It in Writing

::: box kq
How can an owner protect both the business and the relationship when family puts in money?
:::

Most disputes over family money come from expectations that were never spoken. The lender thought they would be repaid in a year; the owner thought "when the business can afford it." The investor thought they had a say in decisions; the owner thought the money was silent. Writing the terms down before any money changes hands prevents most of these misunderstandings.

### What a Family Loan Agreement Should Cover

A written loan agreement is usually called a **promissory note**: a signed promise to repay. It should state:

- the amount, and the date the money is provided;
- the interest rate, and how interest is worked out;
- the repayment schedule, including what happens if a payment is late;
- whether the loan can be repaid early;
- whether the loan is secured on any asset, and whether it ranks behind a bank;
- what happens if the business closes or is sold, or if the owner dies;
- who signs: the business, the owner personally or both.

### What a Family Share Agreement Should Cover

A share is more complex, because it lasts as long as the business. At a minimum, the terms should cover the percentage owned, what rights it carries (to profits, to information, to a vote), whether the owner can buy the share back and at what price, and what happens if more investors join later and every existing share becomes a smaller percentage of the business (chapter 8). Selling a share of a business, even to family, can count as offering a security under United States law (chapter 8). A lawyer should draw up the documents.

### Honest Expectations

The most useful protection costs nothing: telling the family member plainly that they could lose all the money. Many new businesses do not survive. A family member should put in only what they could afford to lose without hardship, and the owner should be comfortable with what would happen to the relationship if it were lost.

::: box cyu
1. List five things a written agreement for a family loan should cover.
2. Why can selling a share to a family member need a lawyer even when the amount is small?
3. A family member offers to lend money "whenever you can pay it back." What problems could this cause later, and how would you set the terms instead?
:::

::: box terms
<dl><dt>Promissory note</dt> <dd>A signed, written promise to repay a loan, setting out the amount, rate and repayment terms.</dd></dl>
:::

::: box bip long "Tidewell: How Far Will the First Money Go?"
Amara has designed a countertop water filter that she believes works better and costs less to run than the ones on the market. She founds **Tidewell** to make and sell it. She has never run a business before.

Amara puts in $40,000 of her savings, keeping a personal reserve of six months' living costs that Tidewell may not touch. Her brother lends Tidewell $25,000 on a written promissory note: 5% a year, interest only for the first two years, then repaid over three years, and ranking behind any bank loan. They chose 5% after an accountant confirmed it was above the IRS minimum at the time. Tidewell starts with $65,000.

Amara's plan for the first year: Tidewell spends $6,500 a month on design work, tooling for a small first batch, testing and her own modest pay. Sales start in month 6, bringing in gross profit of $1,500 that month and $500 more each month after.

The first question is **runway**: how long the cash lasts. With no sales at all, $65,000 &divide; $6,500 a month = 10 months. With the planned sales, cash falls more slowly:

::table Table 7.3 | Tidewell: cash in the first year
cols: l | n | n | n
head: Month | Spending | Gross profit from sales | Cash at month end
row: 1 to 5 | $6,500 a month | $0 | $32,500 after month 5
row: 6 | $6,500 | $1,500 | $27,500
row: 7 | $6,500 | $2,000 | $23,000
row: 8 | $6,500 | $2,500 | $19,000
row: 9 | $6,500 | $3,000 | $15,500
row: 10 | $6,500 | $3,500 | $12,500
row: 11 | $6,500 | $4,000 | $10,000
row: 12 | $6,500 | $4,500 | $8,000
src: Source: Tidewell, a fictional business. Interest on the brother's loan is included in spending. All figures are Amara's plan.
::end

If the plan holds, Tidewell ends the year with $8,000 and is close to covering its costs. But the margin is thin. If sales started three months late, the same pattern shifted back would leave Tidewell out of cash before month 12.

Amara writes down what Tidewell must prove before the money runs out: that the filter works in customers' homes, that customers buy again when the filter cartridges need replacing, and what it costs to win a customer. These **milestones** are what an outside investor will want to see. In chapter 8, Tidewell uses them to raise money for a full production run.

**Questions**

1. Check the cash figures in Table 7.3, month by month from month 6.
2. Suppose sales start in month 9 instead of month 6, with the same pattern ($1,500, then $500 more each month). In which month does Tidewell run out of cash?
3. Why did Amara keep a personal reserve, and why did she agree that her brother's loan would rank behind any bank loan?
4. Write the first three lines of the promissory note between Tidewell and Amara's brother.
:::

::: box tla long "Count the Owner's Money"
Use a business you know, or your own plans for one.

1. Find the owner's equity and work out how much came from money put in and how much from profits kept.
2. Work out the owner's return on equity for the last year. Compare it with what the same money could earn at lower risk.
3. Estimate how much the business keeps each year after draws, and how long it would take to pay for a planned purchase from kept profits alone.
4. If the owner has used personal savings, home equity, retirement money or cards, list each and the risk it carries.
5. If family or friends have put in money, check whether the terms are written down. If not, draft the points from section 7.5 that an agreement should cover.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Owner's equity is built from money put in and profits kept. It has an opportunity cost and the highest risk of any claim, since it is paid last; the owner's return on equity should beat safer uses of the money. (7.1)
- Kept profits fund growth without debt or partners, but only as fast as they are earned. Draws are the lever. Growth that ties up cash in receivables and stock can outrun profits. (7.2)
- Savings, home equity, retirement money and personal cards each tie the owner's finances to the business. An owner can put money in as equity or as a recorded loan, which a lender may ask to rank behind its own. (7.3)
- Family money can come as a loan, repaid with interest, or a share, which costs nothing fixed but takes part of every future profit. Below-market family loans can have tax consequences. (7.4)
- Put every family deal in writing: a promissory note for a loan, a lawyer-drafted agreement for a share. Tell family plainly they could lose the money. (7.5)

</div>

### Multiple-Choice Questions

::mcq
1. A business began with $25,000 from its owner. It has earned $120,000 of profit in total and the owner has drawn $95,000. What is owner's equity, ignoring other changes?
   a) $145,000
   b) $25,000
   c) $50,000
   d) $120,000
2. A business with net income of $36,000 has owner's equity of $240,000. What is its return on equity?
   a) 6.7%
   b) 15.0%
   c) 36.0%
   d) 24.0%
3. A business keeps $18,000 of profit a year after draws. How many months will it take to save $27,000 for new equipment?
   a) 12
   b) 15
   c) 24
   d) 18
4. Why does owner's equity carry the most risk of any source of money?
   a) It has the highest interest rate
   b) It must be repaid first
   c) It is repaid only after all other claims, if anything is left
   d) It is always borrowed against the owner's home
5. A relative lends $40,000 at 6% a year, with interest only for two years. How much interest is paid over the two years?
   a) $4,800
   b) $2,400
   c) $4,944
   d) $6,000
6. The relative could instead take a 10% share of a business that earns $90,000 a year. In a year when all profit is paid out, what would the share receive?
   a) $4,000
   b) $9,000
   c) $2,400
   d) $90,000
7. What does it mean for an owner's loan to be subordinated to a bank loan?
   a) It is repaid only after the bank's loan is paid
   b) It is repaid before the bank's loan
   c) It carries a higher interest rate than the bank's loan
   d) It turns into shares if the bank is not repaid
8. Which is the strongest reason to put a family loan in writing?
   a) It allows the owner to avoid paying interest
   b) It turns the loan into a share
   c) It means the loan never has to be repaid if the business fails
   d) It sets out expectations on rate, repayment and what happens if things go wrong
9. A young business has $48,000 of cash and spends $6,000 a month more than it brings in. What is its runway?
   a) 6 months
   b) 12 months
   c) 8 months
   d) 4 months
::end

### Short-Answer Questions

1. Maria's studio earns $72,000 of profit a year, and she draws $60,000. She wants a $9,000 set of new computers and design software. Calculate how long kept profits would take to pay for it. Then suggest two ways she could pay for it sooner, with one risk of each.
2. A friend offers Cedar Joinery's owner $50,000 either as a loan at 7% a year repaid over five years, or for a 15% share of the business. Cedar's operating income is about $74,000 a year. Compare what each choice would cost the business in the first year, and explain which you would recommend and why.
3. Explain to a first-time owner, in four or five sentences, why money from family should be treated with as much care as money from a bank.

```

_[Claude used Bash]_

_[Claude used Bash]_

Writing Chapter 8.

**Claude created `ch08.md`**

```markdown
@chapter 8 | Selling a Share to Investors
@unit 3
@intro
Some businesses need more money than their owners, families or lenders can provide, and need it before they have the profits or assets a bank looks for. A young company building a new product is the usual example: it must spend heavily before it sells much, and it may lose money for years. For such a business, the main way to raise large amounts is to sell part of the business to investors.

This chapter explains what an equity investor buys and what the owner gives up. It shows how a business is valued for an investment, how each new round of investors makes the founder's share smaller, and how investors think about returns. It ends with the investor terms that matter most and with the law: offering shares to investors is regulated, and no owner should do it without a lawyer.
@endintro

By the end of this chapter you will be able to:

- explain what an equity investor receives and why investors expect high returns;
- calculate pre-money value, post-money value and the share an investor buys;
- follow a founder's ownership through more than one round of investment;
- describe the main kinds of equity investor;
- read a liquidation preference and work out who receives what when a business is sold;
- state the basic principle of securities law for a business raising money.

## 8.1 What an Equity Investor Buys

::: box kq
What does an investor get for their money, and what does the owner give up?
:::

An **equity investor** puts money into a business in return for part of its ownership. In a corporation, ownership is divided into **shares**, and an investor buys a number of them. A **shareholder** owns part of the company in proportion to the shares held. Partnerships and limited liability companies divide ownership in other ways, but the idea is the same. Investors who plan to put in large amounts usually prefer a corporation, because shares make ownership easy to divide, transfer and record.

An investor's shares give them a claim on the business's future. They have three main sources of return:

- **Dividends**, a share of profits paid out to owners. Young businesses rarely pay them, because they need every dollar to grow.
- **A sale of the business.** If the company is sold, each shareholder receives their share of the price, after debts are paid.
- **A sale of the shares.** An investor may sell their shares to another investor, or, for a few businesses that grow very large, on a public stock market.

For a young business, the second is by far the most important. Most investors in young companies expect to be repaid only when the company is sold, which may be many years away. The moment when investors turn their shares back into cash is called an **exit**.

### No Repayment, No Payments

Unlike a lender, an equity investor is not repaid on a schedule and receives no interest. If the business fails, the investor loses the money and the owner owes nothing. This is what makes equity useful to a young business with no steady profits: there are no payments to meet in the hard early years.

### Why Investors Expect So Much

Investing in a young business is risky. Many such businesses fail, and the investor loses everything. Others survive but never grow enough to sell for much. A few do very well. An investor who backs many young companies relies on the few winners to pay for the many losses.

Suppose an investor puts $100,000 into each of ten young companies. Five fail, three return the money and no more after five years, and two return ten times the money. The investor gets back $0 + $300,000 + $2,000,000 = $2,300,000 on $1,000,000, or 2.3 times. Over five years, that is about 18.1% a year:

::formula 2.3<sup>1 &divide; 5</sup> &minus; 1 = 18.1% a year

That is a good return, but not an extraordinary one, and it depends on two of the ten doing very well. So investors in young companies look at each new company hoping it could be one of the winners. A common target is to make ten times the money on each investment that succeeds. This is why investors ask how big a business could become, not only whether it will survive.

::: box cyu
1. Name the three ways an equity investor can be repaid, and say which matters most for a young business.
2. An investor puts $50,000 into each of eight young companies. After six years, four have failed, two return the money, one returns three times and one returns twelve times. What is the total return, and the yearly rate?
3. Why does an investor in young companies need some investments to return many times the money?
:::

::: box terms
<dl><dt>Equity investor</dt> <dd>A person or firm that puts money into a business in return for part of its ownership.</dd>
<dt>Share</dt> <dd>One of the equal units into which ownership of a corporation is divided.</dd>
<dt>Shareholder</dt> <dd>A person or firm that owns shares in a corporation; also called a stockholder.</dd>
<dt>Dividend</dt> <dd>A share of a corporation's profits paid out to its shareholders.</dd>
<dt>Exit</dt> <dd>The event in which investors turn their shares back into cash, usually a sale of the business.</dd></dl>
:::

## 8.2 Valuing a Business for Investment

::: box kq
How much of the business does an investor's money buy?
:::

The share an investor receives depends on what the business is agreed to be worth. Two values are used:

- The **pre-money value** is the value agreed for the business before the new money comes in.
- The **post-money value** is the value just after: the pre-money value plus the new money.

::formula Post-money value = Pre-money value + Amount invested

::formula Investor's share = Amount invested &divide; Post-money value

### Tidewell's First Round

Tidewell, the water filter company from chapter 7, has met its first milestones. Customers are buying replacement cartridges, and Amara has the figures to show what it costs to win a customer. To make filters in large numbers, Tidewell needs $500,000. Before the round, on her lawyer's advice, Amara set Tidewell up as a corporation with 1,200,000 shares, all hers.

A group of private investors offers $500,000 at a pre-money value of $1,500,000:

::formula Post-money value = $1,500,000 + $500,000 = $2,000,000

::formula Investors' share = $500,000 &divide; $2,000,000 = 25%

The price of each share is the pre-money value divided by the shares that already exist:

::formula Price per share = $1,500,000 &divide; 1,200,000 = $1.25

At $1.25, $500,000 buys 400,000 new shares. Tidewell then has 1,600,000 shares. The investors hold 400,000, or 25%, and Amara holds 1,200,000, or 75%.

::table Table 8.1 | Tidewell: ownership before and after the first round
cols: l | n | n | n | n
head: Shareholder | Shares before | Share before | Shares after | Share after
row: Amara | 1,200,000 | 100% | 1,200,000 | 75%
row: First-round investors | | | 400,000 | 25%
total: Total | 1,200,000 | 100% | 1,600,000 | 100%
src: Source: Tidewell, a fictional business. Pre-money value $1,500,000; $500,000 invested at $1.25 a share.
::end

A table like this, listing every shareholder and what each owns, is a **capitalization table**, usually called a **cap table**. Every company that raises equity should keep one up to date.

### Where the Pre-Money Value Comes From

For a young business with little profit, there is no formula that gives the right value. The pre-money value is negotiated. Investors look at the business's progress, the size of its possible market, the strength of its founder and what similar companies have raised at. One method many investors use works back from a hoped-for exit:

1. Estimate what the business could sell for in some years if it succeeds.
2. Divide by the multiple of their money the investors want if it succeeds.
3. The result is the most they would agree the business is worth now, after their investment.

Suppose Tidewell's investors think it could sell for $20,000,000 in five years if it succeeds, and they want ten times their money from a success. Then:

::formula Post-money value = $20,000,000 &divide; 10 = $2,000,000

Taking away their $500,000 gives the $1,500,000 pre-money value. Ten times the money in five years is a return of 58.5% a year, which shows how high a rate investors apply to young companies. It is chapter 3's discounting at a rate that reflects the many companies that will not succeed.

::: box cyu
1. An investor puts $300,000 into a business at a pre-money value of $900,000. What is the post-money value, and what share does the investor get?
2. The business in question 1 had 600,000 shares before the investment. What is the price per share, and how many new shares does the investor receive?
3. Investors think a business could sell for $30,000,000 in six years and want eight times their money. They plan to invest $1,000,000. What post-money and pre-money values would they offer?
:::

::: box terms
<dl><dt>Pre-money value</dt> <dd>The value agreed for a business just before new investment.</dd>
<dt>Post-money value</dt> <dd>The value of a business just after new investment: pre-money value plus the amount invested.</dd>
<dt>Capitalization table (cap table)</dt> <dd>A list of every owner of a company, showing the shares and percentage each holds.</dd></dl>
:::

## 8.3 Dilution

::: box kq
What happens to the founder's share each time new investors join?
:::

When a business issues new shares to investors, every existing owner's percentage falls. This is **dilution**. Amara still owns her 1,200,000 shares after the first round, but they are now 75% of the company instead of 100%.

Dilution is not the same as losing value. Before the round, Amara owned 100% of a business valued at $1,500,000. After it, she owns 75% of a business valued at $2,000,000, which is $1,500,000. Her stake is worth the same, and the business now has $500,000 to grow with. Dilution costs the founder something only if the new money is raised at too low a value, or if it does not help the business grow.

### A Second Round

Two years later, Tidewell is selling in hundreds of stores and needs $2,000,000 to expand. New investors offer the money at a pre-money value of $8,000,000.

::formula Price per share = $8,000,000 &divide; 1,600,000 = $5.00

::formula New shares = $2,000,000 &divide; $5.00 = 400,000

Tidewell now has 2,000,000 shares and a post-money value of $10,000,000.

::table Table 8.2 | Tidewell: ownership after the second round
cols: l | n | n | n
head: Shareholder | Shares | Share of company | Value at $5.00 a share
row: Amara | 1,200,000 | 60% | $6,000,000
row: First-round investors | 400,000 | 20% | $2,000,000
row: Second-round investors | 400,000 | 20% | $2,000,000
total: Total | 2,000,000 | 100% | $10,000,000
src: Source: Tidewell, a fictional business. Second round: $2,000,000 at a pre-money value of $8,000,000.
::end

::figure fig8_1

Amara's share has fallen from 100% to 60%, but her stake is now valued at $6,000,000. The first-round investors' $500,000 is valued at $2,000,000, four times what they paid, though on paper only until an exit. Each round made everyone's slice smaller and the whole larger.

### Share Pools for Employees

Many young companies set aside shares for future employees, often as options to buy shares later at a fixed price. This **option pool** dilutes existing owners too. Investors often ask for the pool to be created before their investment, so that it dilutes the founder and not them. Whether a pool counts in the pre-money or post-money value can change the founder's share by several points, and it is worth reading closely in any offer.

::: box cyu
1. A founder owns 100% of a business. In the first round, investors take 20%. In the second round, new investors take 25%. What does the founder own after both rounds?
2. Using Table 8.2, what were the first-round investors' 400,000 shares worth at the first round's price, and what are they valued at after the second round?
3. Explain why a founder's percentage can fall while the value of the founder's stake rises.
:::

::: box terms
<dl><dt>Dilution</dt> <dd>The fall in an existing owner's percentage of a company when new shares are issued.</dd>
<dt>Option pool</dt> <dd>Shares set aside for future employees, usually as options to buy shares at a fixed price.</dd></dl>
:::

## 8.4 Who Invests

::: box kq
Which kinds of investor put money into young businesses, and what does each look for?
:::

Equity investors differ in how much they invest, how involved they become and what kind of business they want.

- **Angel investors** are individuals who invest their own money in young companies, often in amounts from a few thousand to a few hundred thousand dollars. Many have run businesses themselves and offer advice and contacts. Some invest together in **angel groups**.
- **Venture capital firms** invest money pooled from other investors, in larger amounts, in companies that could grow very large, very fast. They usually take a board seat and expect an exit within about ten years. Most small businesses, even very good ones, are not what venture capital looks for.
- **Strategic investors** are established companies that invest in a young company because it fits their own business, such as a supplier or a possible buyer.
- **Crowdfunding investors** are members of the public who invest small amounts through regulated online platforms (section 8.5).

### Is Outside Equity Right for the Business?

Equity investors want businesses that can grow large enough for an exit that repays their risk many times over. A coffee cart, a design studio or a bakery can be an excellent business and still not be a fit: it may earn steady profits for decades without ever being sold for many times its investment. For such businesses, owner money, kept profits and loans are usually better choices. Chapter 9 compares them directly.

Tidewell is the kind of business equity is built for. It needs a lot of money before it earns much, and if it succeeds it could become valuable enough to sell.

::: box cyu
1. Which kind of investor is most likely to back each of these: (a) a software company aiming to sell nationwide within five years; (b) a supplier's new product that a large manufacturer may want to buy one day; (c) a first-time founder's small consumer product?
2. Why is a very profitable bakery not a good fit for venture capital?
3. Besides money, what can an experienced angel investor bring to a young business?
:::

::: box terms
<dl><dt>Angel investor</dt> <dd>An individual who invests their own money in young companies, often also giving advice.</dd>
<dt>Venture capital</dt> <dd>Money invested by firms that pool funds from others, in young companies that could grow very large, in return for shares and often a board seat.</dd>
<dt>Strategic investor</dt> <dd>An established company that invests in a young company because it fits its own business.</dd></dl>
:::

## 8.5 Terms and the Law

::: box kq
What else does an investor ask for, and what rules apply when a business raises money?
:::

The price and the percentage are only part of an investment. The terms are set out first in a short summary called a **term sheet**, then in full legal agreements.

### Common Terms in Plain Words

- **Preferred shares.** Investors often receive **preferred shares**, which carry rights the founder's ordinary or **common shares** do not.
- **Liquidation preference.** If the business is sold or closed, preferred shareholders are paid back their investment before common shareholders receive anything. The Business in Practice case shows how this works.
- **Board seat.** Investors may ask for a seat on the board of directors, which oversees the company and can replace its managers.
- **Information rights.** The company must send investors regular financial reports.
- **Founder vesting.** The founder's own shares may be earned over several years of work, so that a founder who leaves early keeps only part of them.
- **Approval rights.** Some decisions, such as selling the company or raising more money, need the investors' consent.

Each term moves risk or control from the founder to the investor. A founder should understand every one before signing, and should have a lawyer who has drafted many such agreements explain them.

### Securities Law

In the United States, shares and many other investments in a business are **securities**, and offering them to investors is regulated by the federal Securities and Exchange Commission (SEC) and by each state. The basic principle is that every offer and sale of securities must either be registered with the SEC or qualify for an **exemption** from registration.

Registration is costly and is mainly used by companies selling shares to the public on a stock exchange. Small businesses raising money privately rely on exemptions. The SEC's rules set out several, each with its own conditions: who may invest, how much may be raised, whether the offering may be advertised, and what must be filed. Some exemptions are limited mainly to **accredited investors**, a group the SEC defines by income, wealth or certain professional qualifications. **Crowdfunding** offerings to the general public must be made through an SEC-registered intermediary, such as a funding portal. States add rules of their own.

These rules apply even to small amounts and even to friends and family. A business that sells shares without registering or meeting an exemption can be required to give investors their money back, and its owners can face penalties. The SEC's website, sec.gov, and its investor education site, Investor.gov, explain the main exemptions for small businesses. Any business planning to raise money from investors should work with a securities lawyer from the start. This book does not give legal advice.

::: box cyu
1. What is the difference between a term sheet and the final investment agreements?
2. Why might an investor ask for founder vesting?
3. State in one sentence the basic rule for offering securities in the United States, and name the two official sources a business can read to learn more.
:::

::: box terms
<dl><dt>Term sheet</dt> <dd>A short summary of the main terms of an investment, agreed before the full legal documents are drawn up.</dd>
<dt>Preferred shares</dt> <dd>Shares with rights that common shares lack, such as being paid first when a company is sold.</dd>
<dt>Common shares</dt> <dd>Ordinary shares in a corporation, usually held by founders and employees, paid after preferred shares.</dd>
<dt>Liquidation preference</dt> <dd>The right of preferred shareholders to be paid back a set amount, usually their investment, before common shareholders receive anything when a company is sold or closed.</dd>
<dt>Security</dt> <dd>A share, note or other investment in a business that is regulated by securities law.</dd>
<dt>Exemption</dt> <dd>A set of conditions under which securities may be offered without registering with the SEC.</dd>
<dt>Accredited investor</dt> <dd>An investor who meets SEC tests of income, wealth or professional qualification, to whom some private offerings are limited.</dd>
<dt>Crowdfunding</dt> <dd>Raising small amounts from many members of the public, which for securities must be done through an SEC-registered intermediary.</dd></dl>
:::

::: box bip long "Tidewell's Term Sheet: Who Gets What?"
Tidewell's first-round investors send Amara a term sheet for their $500,000. It gives them preferred shares with a **one-times, non-participating liquidation preference**. In plain words: if Tidewell is sold, the investors may take back their $500,000 first, or instead take their 25% share of the price, whichever is more. They cannot have both.

Amara's lawyer suggests she work out what the term means at several possible sale prices, using the ownership after the first round (Table 8.1).

At a sale price of $1,000,000, 25% would be only $250,000, so the investors take their $500,000 preference. Amara receives the other $500,000, half the price, though she owns 75% of the shares.

At $2,000,000, 25% is exactly $500,000, so the two choices are equal. Amara receives $1,500,000.

At $10,000,000, 25% is $2,500,000, more than the preference, so the investors take their share. Amara receives $7,500,000.

::table Table 8.3 | Tidewell: who receives what at different sale prices
cols: l | n | n | n
head: Sale price | Investors take | Investors receive | Amara receives
row: $600,000 | Preference | $500,000 | $100,000
row: $1,000,000 | Preference | $500,000 | $500,000
row: $2,000,000 | Either (equal) | $500,000 | $1,500,000
row: $4,000,000 | 25% share | $1,000,000 | $3,000,000
row: $10,000,000 | 25% share | $2,500,000 | $7,500,000
src: Source: Tidewell, a fictional business. One-times, non-participating preference on $500,000; investors own 25%. Assumes Tidewell has no debts at the sale and ignores the second round.
::end

The preference matters only when Tidewell sells for less than the post-money value of $2,000,000. Above that, the investors simply take their 25%. Amara decides the term is fair: the investors are taking a large risk, and the preference protects them only if things go badly.

The term sheet also asks for one seat on Tidewell's three-person board, monthly financial reports, and four-year vesting of Amara's shares. Amara accepts the board seat and reports. She negotiates the vesting so that a year of her shares counts as already earned, since she has worked on Tidewell for over a year. Her lawyer confirms the offering will rely on an exemption limited to accredited investors and files the required notices.

**Questions**

1. Check each row of Table 8.3.
2. Suppose the preference were "participating": the investors take their $500,000 first and also 25% of what is left. Recalculate what each side receives at a sale price of $4,000,000.
3. Why does the preference matter only below a sale price of $2,000,000?
4. Why might Amara accept a board seat for the investors but negotiate on vesting?
:::

::: box tla long "Build a Cap Table"
Use a real company you know that has raised investment, or invent a young business of your own.

1. Start with the founders' shares. Write down each founder's number of shares and percentage.
2. Add a first round: choose an amount raised and a pre-money value. Work out the post-money value, the price per share, the new shares and every owner's new percentage.
3. Add a second round at a higher pre-money value. Recalculate everything, including each holder's value at the new share price.
4. Add an option pool of 10% of the shares after the second round, and recalculate the founders' percentage.
5. Write two sentences on how the founders' percentage and the value of their stake changed, and why.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- An equity investor buys part of the business. There are no payments or repayment; returns come from dividends, a sale of the business or a sale of the shares. Because many young businesses fail, investors look for some investments to return many times their money. (8.1)
- Post-money value = pre-money value + amount invested; the investor's share = amount invested &divide; post-money value. Price per share = pre-money value &divide; existing shares. A cap table records who owns what. (8.2)
- New shares dilute existing owners. The founder's percentage falls with each round, but the value of the stake can rise. Option pools dilute too. (8.3)
- Angels, venture capital, strategic investors and crowdfunding investors each want different things. Outside equity suits businesses that could become valuable enough to sell; many good small businesses are not a fit. (8.4)
- Term sheets add preferred shares, liquidation preferences, board seats, information rights and founder vesting. In the United States, offering securities requires registration or an exemption; read sec.gov and Investor.gov and work with a securities lawyer. (8.5)

</div>

### Multiple-Choice Questions

::mcq
1. An investor puts $250,000 into a business at a pre-money value of $1,000,000. What share does the investor receive?
   a) 25%
   b) 20%
   c) 33.3%
   d) 12.5%
2. A business has 500,000 shares and a pre-money value of $2,000,000. What is the price per share?
   a) $0.25
   b) $2.50
   c) $5.00
   d) $4.00
3. At that price, how many new shares does $600,000 buy?
   a) 150,000
   b) 240,000
   c) 120,000
   d) 300,000
4. A founder owns 100%. A first round takes 30% and a second round takes 20%. What does the founder own after both?
   a) 50%
   b) 56%
   c) 44%
   d) 60%
5. Investors expect a business to sell for $24,000,000 in five years and want eight times their money. What post-money value would they offer now?
   a) $3,000,000
   b) $4,800,000
   c) $19,200,000
   d) $2,400,000
6. An investor holds 20% with a one-times, non-participating preference on $400,000. The business is sold for $1,500,000 with no debts. What does the investor receive?
   a) $300,000
   b) $700,000
   c) $400,000
   d) $1,100,000
7. Using question 6, what does the investor receive if the business sells for $5,000,000?
   a) $400,000
   b) $1,400,000
   c) $1,000,000
   d) $1,100,000
8. Which of these is the basic rule for offering securities in the United States?
   a) Offers under a set dollar amount need no rules
   b) Every offer and sale must be registered or qualify for an exemption
   c) Only offers to the public on a stock exchange are regulated
   d) Offers to friends and family are always exempt
9. Ten times the money in five years is about what yearly return?
   a) 20%
   b) 100%
   c) 58.5%
   d) 200%
::end

### Short-Answer Questions

1. Ledgerly's owners are offered $300,000 for new shares at a pre-money value of $1,200,000. Ledgerly has 1,000,000 shares. Calculate the post-money value, the investors' share, the price per share and the number of new shares. What would the owners' percentage be afterward?
2. A founder owns 80% after a first round and is offered a second round of $3,000,000 at a pre-money value of $9,000,000. The company has 4,000,000 shares before the round. Calculate the founder's percentage and the value of the founder's stake after the round.
3. Explain to a first-time founder, in four or five sentences, why a liquidation preference matters more if the company is sold for a low price than for a high one.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

Writing Chapter 9.

**Claude created `ch09.md`**

```markdown
@chapter 9 | Debt or Equity: Choosing the Mix
@unit 3
@intro
Chapters 4 to 8 described two ways to bring money into a business: borrowing it and selling a share. Most growing businesses use some of each, and the balance between them is one of the most important choices an owner makes. Too little debt, and the owner gives away more of the business than needed. Too much, and one bad year can bring the whole business down.

This chapter compares debt and equity directly. It shows what each really costs, how debt magnifies both good and bad results, and what each does to control and flexibility. It explains convertible notes and similar agreements that start as one and become the other. And it shows how to combine the costs of debt and equity into a single rate, the cost of capital, that chapter 11 uses to judge projects.
@endintro

By the end of this chapter you will be able to:

- compare the cost of debt with the cost of equity;
- show how debt raises the owner's return in good years and lowers it in bad ones;
- weigh debt and equity on control, flexibility and risk;
- explain convertible notes and SAFEs and work out how a note converts;
- calculate a weighted average cost of capital;
- recommend a funding mix for a business and explain the reasons.

## 9.1 What Each Really Costs

::: box kq
Which costs a business more: borrowing money or selling a share?
:::

### The Cost of Debt

The cost of debt is its true rate, found in chapter 5 from the money received and the payments made. A loan at 8% with no fee costs 8% a year.

Interest has one more feature. In the United States, interest a business pays on money borrowed for the business is usually a deductible business expense, so it reduces taxable profit. That lowers the cost of debt after tax. How much depends on the business's tax position, and an accountant can work it out. This book compares costs before tax to keep the arithmetic clear, but the after-tax saving is one reason debt is usually the cheaper source.

### The Cost of Equity

Equity has no interest rate, but it has a cost: the return the owners expect for the risk they take. Chapter 8 showed that investors in young companies may aim for ten times their money on a success, a rate of over 50% a year. Investors in established small businesses expect less, but still far more than a lender, because they are paid last and have no promise of anything.

The same applies to an owner's own money. Chapter 7 showed that an owner should expect a return on equity well above a safe rate. That expected return is the owner's cost of equity.

### Why Equity Costs More

Equity costs more than debt for a simple reason: it carries more risk. A lender is paid first, on a schedule, and often has collateral and a guarantee. An equity holder is paid last, if anything is left, and only when the business can afford it. The investor who takes the larger risk demands the larger return.

So, measured by expected return, debt is almost always cheaper than equity. That does not make debt the better choice in every case, because its payments are fixed whatever happens. The rest of this chapter is about that trade-off.

::: box cyu
1. A business borrows at 9% a year. Its owners expect a return of 18% on their money. Which source is cheaper, and why does the more expensive one cost more?
2. Why does the deductibility of interest usually make debt even cheaper than its rate suggests?
3. An owner says, "My own money costs nothing, because I don't pay myself interest." Explain the mistake.
:::

::: box terms
<dl><dt>Cost of debt</dt> <dd>The true rate a business pays on borrowed money, often lower after tax because interest is usually deductible.</dd>
<dt>Cost of equity</dt> <dd>The return the owners of a business expect on their money for the risk they take.</dd></dl>
:::

## 9.2 Leverage: How Debt Magnifies Results

::: box kq
What happens to the owner's return when part of a project is paid for with debt?
:::

Using borrowed money to pay for part of an investment is called **leverage**, or gearing. Because a lender's return is fixed, any profit above the interest goes to the owner. In a good year, that raises the owner's return. In a bad year, the interest still has to be paid, so the owner's return falls further than it would without debt.

### Ridgeway's Second Shop

Ridgeway Print plans a second shop. It will cost $200,000 to fit out and stock. The owner expects it to earn operating profit of $30,000 in a good year, $10,000 in a weak year and $4,000 in a bad one. Taxes are ignored to keep the figures clear.

Ridgeway could pay for the shop in two ways:

- **All equity:** the owner puts in the full $200,000 from kept profits and savings.
- **Half debt:** the owner puts in $100,000 and borrows $100,000 at an assumed 8% a year, interest only, so $8,000 of interest a year.

::table Table 9.1 | Ridgeway Print's second shop: the owner's return with and without debt
cols: l | n | n | n
head: | Good year | Weak year | Bad year
row: Operating profit | $30,000 | $10,000 | $4,000
row: **All equity ($200,000 owner money)** | | |
row: Profit to the owner | $30,000 | $10,000 | $4,000
row: Return on the owner's $200,000 | 15.0% | 5.0% | 2.0%
row: **Half debt ($100,000 owner, $100,000 at 8%)** | | |
row: Interest | &minus;$8,000 | &minus;$8,000 | &minus;$8,000
row: Profit to the owner | $22,000 | $2,000 | &minus;$4,000
total: Return on the owner's $100,000 | 22.0% | 2.0% | &minus;4.0%
src: Source: Ridgeway Print, a fictional business. All figures are assumptions for this example. Taxes ignored.
::end

::figure fig9_1

In the good year, debt lifts the owner's return from 15% to 22%. The shop earns 15% on the whole $200,000, the lender takes only 8% on its half, and the owner keeps the difference. In the weak year, the shop earns only 5%, less than the 8% the lender charges, so debt drags the owner's return down to 2%. In the bad year, the owner loses money with debt but not without it.

### The Rule Behind the Table

The pattern follows one rule. When the investment earns more than the cost of debt, borrowing raises the owner's return. When it earns less, borrowing lowers it. And the more debt there is, the stronger the effect in both directions.

Book 1, chapter 14 showed the same effect across a whole business: return on equity equals return on assets multiplied by the equity multiplier, which rises as debt rises. Leverage is not good or bad in itself. It is a way of taking on more risk in return for a higher expected reward. An owner who is confident the investment will earn well above the cost of debt, and who could survive a bad year, may choose more debt. An owner who is unsure should choose less.

::: box cyu
1. Using Table 9.1, at what operating profit would the owner's return be the same with and without debt? (Hint: when does the shop earn exactly 8% on $200,000?)
2. Recalculate the half-debt column for an operating profit of $20,000. What is the owner's return?
3. Why does more debt make the owner's return swing more widely between good and bad years?
:::

::: box terms
<dl><dt>Leverage</dt> <dd>The use of borrowed money to pay for part of an investment, which raises the owner's return when the investment earns more than the cost of debt and lowers it when it earns less; also called gearing.</dd></dl>
:::

## 9.3 Control, Flexibility and Risk

::: box kq
Beyond cost, what does each source give and take away?
:::

Cost is only one difference between debt and equity. The others often decide the choice.

::table Table 9.2 | Debt and equity compared
cols: l | l | l
head: | Debt | Equity
row: Payments | Fixed, whatever happens | None required
row: Repayment | On a set schedule | None; investors are paid from an exit
row: Cost | Lower: the loan's rate, usually deductible | Higher: the owners' expected return
row: Control | Owner keeps ownership; covenants limit some actions | Investors own part; may take board seats and approval rights
row: Share of success | Lender gets only the agreed interest | Investors share in all future profits and sale value
row: If the business fails | The debt is still owed, often guaranteed by the owner | Investors lose their money; the owner owes them nothing
row: Who provides it | Lenders who want steady cash flow and collateral | Investors who want growth and an exit
src: Source: General principles. Terms vary from deal to deal.
::end

### Matching the Source to the Business

A business with steady profits and assets a lender can value is well suited to debt. A bakery, a print shop or a distributor can usually borrow for equipment and stock at reasonable cost, and gives up no ownership to do so.

A business with no steady profits, few assets and the chance of very fast growth is better suited to equity. Tidewell could not have borrowed $500,000 before it sold many filters: no lender would see a reliable way to be repaid. Investors could take that risk because they shared in the upside.

Most businesses fall between these two, and many use both: equity to take the risk of something new, and debt for the parts a lender can see, such as equipment or receivables.

### How Much Debt Is Too Much?

The danger of debt is that its payments do not shrink in a bad year. A business with heavy debt can be profitable on average and still fail, because one bad stretch leaves it unable to pay. A practical test is the debt service coverage ratio from chapter 6, worked out not for an ordinary year but for a bad one. If the payments could still be met in a bad year, with a margin, the debt is probably manageable. If they could not, the business is carrying more debt than its cash flow can safely support, however low the rate.

::: box cyu
1. Which source, debt or equity, would you expect each of these to use: (a) a car repair shop buying a new lift; (b) a new medical device company with no sales; (c) a growing wholesaler that needs more stock?
2. Why can a profitable business still fail because of too much debt?
3. Name two things an owner gives up by taking outside equity that they do not give up by borrowing.
:::

## 9.4 Convertible Notes and SAFEs

::: box kq
What are the agreements that start as one kind of funding and turn into another?
:::

Young companies often raise small amounts before they are ready to agree a value with investors. Two common agreements let them do that.

### Convertible Notes

A **convertible note** is a loan that is meant to turn into shares rather than be repaid. It carries interest, which usually builds up rather than being paid in cash, and it has a **maturity date** by which it must be repaid or converted. When the company next sells shares in a priced round, the note and its interest convert into shares at that round's price, usually with a reward for having invested earlier:

- a **discount**, so the note holder pays less per share than the new investors, such as 20% less;
- a **valuation cap**, a highest value at which the note converts, so the note holder benefits if the company's value has risen a lot.

When a note has both, the holder usually gets whichever gives the lower price.

### A Worked Example

Suppose that, between its two rounds in chapter 8, Tidewell had raised $200,000 on a convertible note with a 20% discount and a valuation cap of $6,000,000, and that the note converted at the second round. Ignore interest to keep it simple. Tidewell had 1,600,000 shares before the second round, priced at $5.00.

- **Price with the discount:** $5.00 &times; (1 &minus; 20%) = $4.00.
- **Price with the cap:** $6,000,000 &divide; 1,600,000 shares = $3.75.

The cap gives the lower price, so the note converts at $3.75. The holder receives $200,000 &divide; $3.75 = 53,333 shares. At the round's $5.00 price, those shares are valued at about $266,667, a reward of about a third for investing early. Every other owner is diluted a little more than Table 8.2 showed.

### SAFEs

A **SAFE**, short for simple agreement for future equity, works like a convertible note without the loan. It has no interest and no maturity date. The investor gives money now in return for shares at the next priced round, usually with a discount, a cap or both. Because it is not a loan, there is nothing to repay if no round ever happens, which is better for the company and riskier for the investor.

### Things to Watch

Notes and SAFEs are quick and cheap to arrange, which makes them popular. But several of them stacked up before a priced round can convert into a much larger share of the company than the founder expected. A founder should keep a running estimate of how all outstanding notes and SAFEs would convert at a few likely round prices. And both are securities: the rules in chapter 8 apply to them just as to shares, so a lawyer should be involved.

::: box cyu
1. A $100,000 note has a 25% discount and no cap. It converts at a round priced at $2.00 a share. What price does it convert at, and how many shares does the holder receive?
2. A note has a cap of $4,000,000. The company has 2,000,000 shares and the next round is priced at a pre-money value of $10,000,000. What is the round's price per share, and what is the cap price?
3. Give one way a SAFE differs from a convertible note, and say who that difference favors.
:::

::: box terms
<dl><dt>Convertible note</dt> <dd>A loan to a young company that is meant to convert into shares at the next priced round, usually at a discount or under a valuation cap.</dd>
<dt>Maturity date</dt> <dd>The date by which a loan, including a convertible note, must be repaid or converted.</dd>
<dt>Valuation cap</dt> <dd>The highest company value at which a convertible note or SAFE converts into shares.</dd>
<dt>SAFE</dt> <dd>A simple agreement for future equity: money given now for shares at the next priced round, with no interest and no repayment date.</dd></dl>
:::

## 9.5 The Cost of Capital

::: box kq
How can a business combine the cost of its debt and its equity into one rate?
:::

A business funded partly by debt and partly by equity pays a different rate on each. To judge whether an investment earns enough, it needs one rate that reflects both. That rate is the **weighted average cost of capital**, usually shortened to **WACC**. Chapter 1 promised it in plain terms; here it is.

### The Calculation

Weight each source by its share of the total funding, multiply by its cost, and add:

::formula WACC = (Debt &divide; Total) &times; Cost of debt + (Equity &divide; Total) &times; Cost of equity

### Northgate's Cost of Capital

After its truck loan, Northgate Supply has interest-bearing debt of $360,000 (chapter 6). Its owners' equity on the balance sheet is $518,000 (Book 1, chapter 8). Suppose its debt costs about 8% on average, and its owners expect a 15% return on their money, both assumptions for this example. Total funding is $878,000.

::formula WACC = (360,000 &divide; 878,000) &times; 8% + (518,000 &divide; 878,000) &times; 15% = 3.28% + 8.85% = 12.13%

::table Table 9.3 | Northgate Supply: weighted average cost of capital
cols: l | n | n | n | n
head: Source | Amount | Share of total | Cost | Weighted cost
row: Interest-bearing debt | $360,000 | 41.0% | 8% | 3.28%
row: Owners' equity | $518,000 | 59.0% | 15% | 8.85%
total: Total | $878,000 | 100.0% | | 12.13%
src: Source: Northgate Supply, a fictional business. Debt from chapter 6; equity from Book 1, chapter 8. Costs are assumptions. Before tax.
::end

Northgate's money costs it about 12% a year on average. A project of ordinary risk for Northgate should be expected to earn at least that, or it reduces the value of the business. Chapter 11 uses this rate to judge Northgate's warehouse decision.

### Three Cautions

**Book values or market values.** Large companies weight debt and equity by their market values, what the shares would sell for. For a small private business there is no market price, so book values or an owner's estimate are used. The result is a guide, not a precise figure.

**After tax.** Because interest is usually deductible, the after-tax cost of debt is lower, and so is the WACC. An accountant can work out the after-tax figure for a particular business.

**Adding debt does not make capital free.** Debt's lower cost seems to suggest that more debt always lowers the WACC. In practice, as debt rises, both lenders and owners see more risk and ask for more, so the cost of each rises. Beyond a point, more debt raises the WACC and the chance of failure together.

::: box cyu
1. A business has $200,000 of debt costing 7% and $300,000 of equity on which its owners expect 16%. What is its WACC?
2. Why should a project of ordinary risk earn at least the business's WACC?
3. Why does adding more and more debt not keep lowering the WACC?
:::

::: box terms
<dl><dt>Weighted average cost of capital (WACC)</dt> <dd>The average rate a business pays for its money, weighting the cost of debt and the cost of equity by their shares of total funding.</dd></dl>
:::

::: box bip long "Ledgerly: Borrow, Sell a Share or Both?"
Ledgerly, the small software firm from Books 1 and 2, has about $500,000 of yearly revenue and operating profit of about $70,000. Its owners want to build a version of the software for bookkeeping firms, which would sell it to their clients. The plan needs $250,000 to hire two developers for a year and to market the new product. The owners expect operating profit to dip to about $40,000 in the first year, while the costs come before the sales, and then to rise to about $200,000 a year by the third year if the plan works.

They explore three options.

**A bank loan.** Ledgerly owns little a bank can take as collateral: its value is in its software and customers. The bank will lend at most $150,000 over five years at an assumed 9%, with Dev-style monthly reports and the owners' personal guarantees. The payments on $150,000 would be $37,365 a year.

**An angel investor.** An experienced angel offers the full $250,000 at a pre-money value of $1,000,000, for 20% of Ledgerly. She has built a software firm before and knows the bookkeeping market.

**A mix.** The owners ask whether they could borrow $100,000 and take $150,000 from the angel at the same pre-money value. The bank agrees to the smaller loan, with payments of $24,910 a year. The angel agrees to $150,000 for 150,000 &divide; 1,150,000 = 13.04% of Ledgerly.

The owners test each option in the weak first year and the hoped-for third year.

::table Table 9.4 | Ledgerly: three ways to raise $250,000
cols: l | n | n | n
head: | Loan only | Angel only | Mix
row: Amount raised | $150,000 | $250,000 | $250,000
row: Yearly loan payments | $37,365 | $0 | $24,910
row: DSCR in the weak first year (profit $40,000) | 1.07 | No debt | 1.61
row: Owners' share of Ledgerly afterward | 100% | 80% | 86.96%
total: Angel's share of $200,000 profit in year 3 | $0 | $40,000 | $26,087
src: Source: Ledgerly, a fictional business. All figures are assumptions for this case. DSCR uses operating profit as a rough measure of cash available.
::end

The loan alone does not raise enough money, and in the weak year it would leave Ledgerly barely able to pay, with a DSCR of 1.07. The angel alone is the safest choice in the first year, but if the plan works it gives away 20% of a business earning $200,000 a year. The mix raises the full amount, keeps the weak-year DSCR at a safe 1.61, and gives the angel about 13% instead of 20%.

The owners choose the mix. The angel's experience in the bookkeeping market matters to them as much as her money, and the loan keeps the share they give away smaller. Their lawyer handles the share sale under a securities exemption.

**Questions**

1. Check the DSCR figures and the angel's share in the mix.
2. If the plan fails and operating profit stays at $40,000 for five years, which option leaves the owners best off, and why?
3. If the plan works and Ledgerly is later sold for $2,000,000 with the loan repaid, how much would the angel receive under the angel-only option and under the mix? Ignore any preference.
4. What does the angel bring besides money, and how might that change which option is cheapest in the end?
:::

::: box tla long "Choose a Mix"
Use a business you know, or one you would like to start, and imagine it needs a round amount of money for growth.

1. Estimate how much the business could borrow, using chapter 6: its cash flow, its collateral and a DSCR you would be comfortable with in a bad year.
2. Estimate what an investor might value the business at, and what share a given amount would cost.
3. Build a table like Table 9.4 for three options: all debt (as much as it can borrow), all equity and a mix.
4. Test each option in a bad year and a good year. Which would you choose, and why?
5. Estimate the business's WACC with your chosen mix, using a rate for debt and an expected return for equity that you can explain.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Debt costs its true rate, often lower after tax because interest is usually deductible. Equity costs the return owners expect, which is higher because they take more risk. (9.1)
- Leverage raises the owner's return when an investment earns more than the cost of debt and lowers it when it earns less. More debt means wider swings. (9.2)
- Debt brings fixed payments and keeps ownership; equity brings no payments but shares control and success. Match the source to the business, and test debt against a bad year. (9.3)
- Convertible notes and SAFEs convert into shares at the next priced round, usually at a discount or under a cap. Track how they would convert; both are securities. (9.4)
- The weighted average cost of capital blends the costs of debt and equity. A project of ordinary risk should earn at least the WACC. More debt eventually raises it. (9.5)

</div>

### Multiple-Choice Questions

::mcq
1. Why does equity usually cost more than debt?
   a) Equity holders are paid first
   b) Equity holders take more risk, being paid last and with no promise
   c) Equity has a higher interest rate
   d) Equity must be repaid sooner
2. A project costs $100,000 and earns $12,000 a year. Half is borrowed at 6% interest only. What is the owner's return on their $50,000?
   a) 12%
   b) 6%
   c) 18%
   d) 24%
3. The same project earns only $4,000 in a bad year. What is the owner's return on their $50,000 then?
   a) 4%
   b) &minus;2%
   c) 8%
   d) 2%
4. When does borrowing raise the owner's return on a project?
   a) When the project earns more than the cost of debt
   b) Always
   c) When the project earns less than the cost of debt
   d) Never
5. A convertible note of $150,000 has a 20% discount and no cap. The next round is priced at $2.50 a share. How many shares does the holder receive?
   a) 60,000
   b) 48,000
   c) 75,000
   d) 120,000
6. A note has a cap of $5,000,000 and a 20% discount. The company has 2,500,000 shares, and the round is priced at $3.00 a share. Which price does the note convert at?
   a) $3.00
   b) $2.40
   c) $2.50
   d) $2.00
7. What is a SAFE?
   a) A bank loan secured on a company's assets
   b) A type of preferred share with a liquidation preference
   c) A guarantee that investors will be repaid
   d) An agreement giving money now for shares at the next priced round, with no interest or repayment date
8. A business has $400,000 of debt at 6% and $600,000 of equity at 14%. What is its WACC?
   a) 10.0%
   b) 10.8%
   c) 20.0%
   d) 9.2%
9. A business with no steady profits and few assets, but the chance of fast growth, is best suited to which source?
   a) A long-term bank loan
   b) An equipment loan
   c) Equity investment
   d) Trade credit
::end

### Short-Answer Questions

1. Hearth Bakery is considering a $120,000 project expected to earn operating profit of $18,000 in a normal year and $6,000 in a bad year. Rosa could pay for it all from Hearth's own money, or borrow $60,000 at 7.5% interest only. Calculate Rosa's return on her own money in each case and each year. What does this show?
2. A founder plans to raise $500,000 on SAFEs with a valuation cap of $4,000,000 and no discount. The company has 4,000,000 shares. If the next round is priced at $2.00 a share, at what price do the SAFEs convert, and what share of the company do they become, counting only the founder's shares and the SAFE shares?
3. Explain to a profitable small business owner, in four or five sentences, why the cheapest source of money is not always the best one.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

A reviewer is now checking Unit 3, mainly the investor maths and the securities and tax wording. I'll send the PDF once its fixes are in.

## Assistant

Applying the Unit 3 fixes.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Funding-and-Investment-Decisions-Made-Clear.pdf, Margin-and-Model-backup.zip**

Unit 3 (chapters 7 to 9) is written, so the book is now 163 pages. The new PDF and the updated backup are in the chat.

- **Chapter 7, Owner Money and Self-Funding:** the owner's stake, growing from kept profits, the risks of using personal savings and credit, and taking money from family as a loan or a share.
- **Chapter 8, Selling a Share to Investors:** what investors buy, how a business is valued, how each new round shrinks the founder's percentage, the terms investors ask for, and the basic rules for selling shares.
- **Chapter 9, Debt or Equity:** what each really costs, how debt makes good years better and bad years worse, two common startup deals (convertible notes and SAFEs) explained simply, and the business's overall cost of money.

**The new business:** Tidewell, a young company that makes a countertop water filter, founded by Amara. It starts on her savings and a loan from her brother, then raises two rounds from investors.

All checks pass. The reviewer found a few slips, and I fixed them. The main ones:
- **Book 2 consistency:** Priya's credit line is now shown as paid off, as Book 2 has it.
- **Growth figure:** a Northgate growth figure now matches Book 1.
- **SAFE wording:** these startup agreements are now described more precisely.

Two rounds are left: Unit 4 (judging investments: payback, return, present value, comparing projects), then Unit 5 together with the back matter and a final check of the whole book.

[attachment: Funding-and-Investment-Decisions-Made-Clear.pdf]

[attachment: Margin-and-Model-backup.zip]

## Human

next

## Assistant

_[Claude used Bash]_

Writing Chapter 10.

**Claude created `ch10.md`**

```markdown
@chapter 10 | Payback and Return on Investment
@unit 4
@intro
Units 2 and 3 were about where money comes from. Unit 4 is about where it should go. Every business has more ideas for spending than money to spend: a new machine, a second location, a marketing campaign, a better computer system. Some will pay for themselves many times over, and some will never earn back what they cost. The methods in this unit help an owner tell them apart before the money is spent.

This chapter starts with the two simplest and most widely used measures. Payback asks how long a project takes to earn back its cost. Return on investment asks how much it earns compared with what it costs. Both are quick, both are easy to explain, and both can mislead. The chapter shows how to use them well and where they fall short, which sets up the more complete methods in chapters 11 and 12.
@endintro

By the end of this chapter you will be able to:

- set out the cash a project costs and brings in, year by year;
- calculate a project's payback period, including part-years;
- calculate return on investment and the average accounting return;
- explain what payback and return on investment leave out;
- connect project payback to the customer payback from Book 2;
- use payback sensibly as a first screen, not a final answer.

## 10.1 Setting Out a Project's Cash

::: box kq
What numbers does an owner need before judging any investment?
:::

An **investment project** is any spending made now in the hope of earning more later. To judge one, the owner first sets out its cash flows on a timeline, as in chapter 1: what it costs at the start, what it brings in or saves each year, and anything left at the end.

### Hearth's Second Oven

Rosa's wholesale orders from local cafés have grown to the point where Hearth's oven runs full every morning, and she has turned down new café customers. A second oven would let her take them on. She sets out the project:

- **Cost at the start.** The oven costs $45,000, and installing it, with the extra wiring and ventilation, costs $3,000: $48,000 in all, paid now.
- **Cash it brings in each year.** The extra wholesale sales, after ingredients, the extra baker's wages and the extra power, add $10,000 of cash in the first year, while she wins new cafés, $13,000 in the second and $15,000 a year after that.
- **Life.** The oven should work for six years, as her first one was expected to (Book 1, chapter 11).
- **End value.** After six years she expects to sell it for about $4,000.

::table Table 10.1 | Hearth Bakery: cash flows of the second oven
cols: l | n | n | n
head: Year | Cash out | Cash in | Net cash flow
row: 0 (now) | $48,000 | | &minus;$48,000
row: 1 | | $10,000 | $10,000
row: 2 | | $13,000 | $13,000
row: 3 | | $15,000 | $15,000
row: 4 | | $15,000 | $15,000
row: 5 | | $15,000 | $15,000
row: 6 | | $15,000 + $4,000 resale | $19,000
total: Total | $48,000 | $87,000 | $39,000
src: Source: Hearth Bakery, a fictional business. All figures are Rosa's estimates. Cash in is after ingredients, wages and power; taxes ignored.
::end

These are the only numbers the rest of this unit needs. Every method in chapters 10 to 12 is a different way of reading this one table.

### What Belongs in the Table

Only cash that changes because of the project belongs in it. These are **incremental cash flows**: the difference between the business's cash with the project and without it. The new baker's wages belong. Rosa's own pay does not, unless the oven changes it. The rent belongs only if the oven means renting more space. Chapter 11 sets out the rules in full.

Each figure is an estimate. The cost may be known almost exactly; the sales three years out are a guess. That is not a reason to skip the table. It is a reason to write down how each estimate was made, so it can be tested (chapter 12) and checked later against what happens (chapter 15).

::: box cyu
1. Using Table 10.1, how much more cash does the oven bring in over its life than it costs?
2. Explain in your own words what an incremental cash flow is.
3. Would each of these belong in the oven's cash flows: (a) the extra electricity the oven uses; (b) the rent Hearth already pays for its shop; (c) the money Rosa spent last month on a consultant's advice about ovens?
:::

::: box terms
<dl><dt>Investment project</dt> <dd>Spending made now in the hope of earning more later, such as equipment, a new location or a new product.</dd>
<dt>Incremental cash flow</dt> <dd>A change in a business's cash that happens because of a project: cash with the project minus cash without it.</dd></dl>
:::

## 10.2 The Payback Period

::: box kq
How long does a project take to earn back its cost?
:::

The **payback period** is the time it takes for a project's cash inflows to add up to its cost. It answers the question many owners ask first: when do I get my money back?

### Working It Out

Add the cash flows year by year until the running total turns positive.

::table Table 10.2 | Hearth's second oven: running total of cash
cols: l | n | n
head: Year | Net cash flow | Running total
row: 0 | &minus;$48,000 | &minus;$48,000
row: 1 | $10,000 | &minus;$38,000
row: 2 | $13,000 | &minus;$25,000
row: 3 | $15,000 | &minus;$10,000
row: 4 | $15,000 | $5,000
row: 5 | $15,000 | $20,000
row: 6 | $19,000 | $39,000
src: Source: Table 10.1.
::end

At the end of year 3, $10,000 is still to be recovered. Year 4 brings in $15,000, so the cost is recovered two thirds of the way through year 4, assuming the cash arrives evenly through the year:

::formula Payback = 3 + $10,000 &divide; $15,000 = 3.67 years

The oven pays for itself in about three years and eight months.

::figure fig10_1

### When Cash Flows Are Even

If a project brings in the same amount every year, payback is a single division:

::formula Payback = Cost &divide; Yearly cash inflow

A machine that costs $20,000 and saves $5,000 a year pays back in four years.

### Why Owners Like Payback

Payback is easy to work out and easy to explain. It also answers a real concern for a small business: how long its cash will be tied up. A business short of cash, or in a fast-changing market where a machine may be out of date in a few years, may rightly prefer projects that pay back quickly. Many owners set a **payback target**, such as three or four years, and look closely at any project that misses it.

::: box cyu
1. A project costs $30,000 and brings in $8,000, $10,000, $12,000 and $12,000 in years 1 to 4. What is its payback period?
2. A delivery van costs $36,000 and saves $9,000 a year in courier fees. What is its payback?
3. Why might a business in a fast-changing industry set a shorter payback target than a bakery?
:::

::: box terms
<dl><dt>Payback period</dt> <dd>The time it takes for a project's cash inflows to add up to its cost.</dd>
<dt>Payback target</dt> <dd>The longest payback period a business will accept, used as a first screen for projects.</dd></dl>
:::

## 10.3 Return on Investment

::: box kq
How much does a project earn compared with what it costs?
:::

**Return on investment (ROI)** compares what a project gains with what it costs. In its simplest form:

::formula ROI = (Total cash in &minus; Cost) &divide; Cost

For Hearth's oven:

::formula ROI = ($87,000 &minus; $48,000) &divide; $48,000 = 81.25%

Over its six years, the oven returns its cost plus 81.25%. The figure is easy to understand and easy to compare across projects of different sizes.

### The Missing Ingredient: Time

The trouble is that ROI says nothing about how long the return takes. An 81% return over six years is very different from 81% over one year. Two projects with the same ROI can be very different in value. Simple ROI should always be stated with its time period, and is safest for comparing projects of similar length.

### The Average Accounting Return

Many businesses measure a project by its effect on reported profit, the measure owners see in the income statement each year. The **average accounting return**, also called the accounting rate of return, divides the project's average yearly profit by the money invested in it.

Profit differs from cash because the oven's cost is spread over its life as depreciation (Book 1, chapter 5). Rosa expects to sell the oven for $4,000, so $44,000 is depreciated over six years, $7,333 a year. The average yearly cash from operations, excluding the resale, is $83,000 &divide; 6 = $13,833. So:

::formula Average yearly profit = $13,833 &minus; $7,333 = $6,500

The investment can be measured two ways. On the starting cost of $48,000, the average accounting return is $6,500 &divide; $48,000 = 13.5%. On the average amount tied up over the oven's life, which falls from $48,000 to $4,000 as it is depreciated, about ($48,000 + $4,000) &divide; 2 = $26,000, it is $6,500 &divide; $26,000 = 25.0%.

::table Table 10.3 | Hearth's second oven: three quick measures
cols: l | n | l
head: Measure | Result | What it tells Rosa
row: Payback period | 3.67 years | How long her cash is tied up
row: Return on investment, six years | 81.25% | Total gain compared with cost, without timing
row: Average accounting return, on starting cost | 13.5% | Effect on reported profit each year
row: Average accounting return, on average investment | 25.0% | Same, measured on the money tied up on average
src: Source: Table 10.1. Depreciation $44,000 over six years. Taxes ignored.
::end

The same project gives returns of 13.5%, 25.0% and 81.25%, depending on the measure. None of them is wrong, but none can be compared with a rate such as Rosa's 7.5% loan, because none of them counts when the money arrives. That is the job of chapters 11 and 12.

::: box cyu
1. A $10,000 marketing campaign is expected to bring in $14,000 of extra gross profit over two years. What is its ROI?
2. Using Table 10.3, why is the accounting return on average investment higher than on starting cost?
3. Why is it misleading to compare an 81% six-year ROI with a 7.5% yearly loan rate?
:::

::: box terms
<dl><dt>Return on investment (ROI)</dt> <dd>The gain from a project compared with its cost: (total cash in minus cost) divided by cost, stated for a period of time.</dd>
<dt>Average accounting return</dt> <dd>A project's average yearly profit after depreciation divided by the money invested, either at the start or on average; also called the accounting rate of return.</dd></dl>
:::

## 10.4 What Payback Leaves Out

::: box kq
Why can a project with a quick payback still be the worse choice?
:::

Payback answers one question well: how soon is the money back? It ignores two things that often matter more.

### Cash After Payback

Payback stops counting once the cost is recovered. Everything after that is ignored. Hearth's oven brings in $39,000 more than it costs, but its payback of 3.67 years would be the same if it stopped working the day it paid back. A project that pays back in three years and then ends can look better than one that pays back in four and then earns for ten more.

### The Timing Within Payback

Payback treats a dollar in year 3 the same as a dollar in year 1. Two projects with the same payback can have very different cash patterns: one may bring most of its money in early, the other late. From chapter 3, the first is worth more.

A variant called **discounted payback** fixes the second problem by discounting each year's cash before adding it up (chapter 11). It does not fix the first: it still ignores everything after the cost is recovered.

### Using Payback Well

These limits do not make payback useless. They make it a first screen, not a final answer. A sensible way to use it:

1. Work out payback to see how long cash will be tied up and whether the project fits the business's cash position.
2. Look at the whole timeline, including everything after payback, to see the full value.
3. Use present value methods (chapters 11 and 12) to make the final comparison.

::: box cyu
1. Project X costs $20,000 and brings in $10,000 a year for two years. Project Y costs $20,000 and brings in $5,000 a year for ten years. Which has the shorter payback? Which brings in more in total?
2. Two projects each cost $30,000 and pay back in three years. One brings in $20,000, $5,000 and $5,000; the other $5,000, $5,000 and $20,000. Which is worth more, and why does payback not show it?
3. When is payback the most useful measure for a small business?
:::

::: box terms
<dl><dt>Discounted payback</dt> <dd>The time it takes for a project's discounted cash inflows to add up to its cost.</dd></dl>
:::

## 10.5 Payback on Customers and Campaigns

::: box kq
How does the payback idea apply to winning customers and spending on marketing?
:::

Book 2, chapter 9 used the payback idea for customers. Ledgerly spent about $200 to win each new customer, and each customer brought in about $24.78 a month of contribution margin, so the cost was paid back in about 8.1 months:

::formula Customer payback = $200 &divide; $24.78 a month = 8.1 months

This is the same calculation as Hearth's oven, applied to a different kind of investment. Spending on marketing, sales staff or free trials is an investment in customers, and it can be judged the same way. The same limits apply: payback ignores how long the customer stays after paying back and when the money arrives. Book 2's customer lifetime value is the fuller measure, just as present value is for equipment.

### Campaigns

A marketing campaign has a cost now and brings in extra contribution margin over the following months. Suppose Hearth spends $3,000 on a campaign to win new café accounts, and expects it to add $500 a month of contribution margin for a year. Payback is $3,000 &divide; $500 = 6 months, and over the year the campaign returns $6,000 on $3,000, an ROI of 100% over the year. If the new accounts stay longer than a year, the real return is higher.

### Keeping the Measures Consistent

Whatever a business invests in, it helps to use the same measures each time: payback for cash, ROI for a quick sense of size, and present value for the final decision. Then a campaign, a machine and a new hire can be compared fairly when there is not enough money for all three. Chapter 12 shows how to rank projects when money is limited.

::: box cyu
1. A business spends $150 to win each customer, and each customer brings in $30 a month of contribution margin. What is the customer payback?
2. A $5,000 trade show is expected to bring in customers worth $800 a month of contribution margin for 18 months. What are the payback and the ROI over 18 months?
3. Why is customer lifetime value a better measure than customer payback for the same reason that present value is better than payback for equipment?
:::

::: box bip long "Sam's New Espresso Machine: Fast Payback or Long Life?"
The espresso machine on Sam's first cart is slowing service at peak times. Sam has two choices, both of which would let the cart serve more customers in the morning rush.

**Machine A** costs $12,000. It is fast but lightly built, and the supplier expects it to last about three years. Sam estimates it will add $8,000 a year of contribution margin.

**Machine B** costs $18,000. It is a heavier commercial machine built to last about seven years. Sam estimates it will add $7,000 a year, a little less than A because it heats up more slowly.

Neither machine is expected to be worth anything at the end.

Sam works out payback first. Machine A pays back in $12,000 &divide; $8,000 = 1.5 years. Machine B pays back in $18,000 &divide; $7,000 = 2.57 years. On payback alone, A is the clear choice.

Then Sam looks at the whole timeline.

::table Table 10.4 | Sam's two espresso machines
cols: l | n | n
head: | Machine A | Machine B
row: Cost | $12,000 | $18,000
row: Contribution added each year | $8,000 | $7,000
row: Life | 3 years | 7 years
row: Payback | 1.5 years | 2.57 years
row: Total contribution over life | $24,000 | $49,000
total: Total gain over life (contribution minus cost) | $12,000 | $31,000
row: ROI over the machine's life | 100% | 172%
src: Source: Sam's coffee cart, a fictional business. All figures are Sam's estimates. Taxes ignored.
::end

Machine B brings in far more over its life, but it also lasts more than twice as long, and Sam would have to buy a second machine after three years to keep A's speed. Payback says A; total gain says B; and neither measure counts time or the difference in lives properly. Sam decides not to choose until the machines are compared in today's money, which is the subject of chapter 11's case.

**Questions**

1. Check the payback and total gain for each machine.
2. If Sam chose Machine A and replaced it twice to cover seven years, what would the total cost and total contribution be, assuming the same prices? How does this compare with Machine B?
3. Why might Sam prefer Machine A even if Machine B brings in more over its life? Think about cash and risk.
4. What does neither payback nor ROI tell Sam about the two machines?
:::

::: box tla long "Payback on a Real Purchase"
Choose a purchase you or a business you know made, or is considering: equipment, software, training, a vehicle or a campaign.

1. Set out its cash flows as in Table 10.1: the cost at the start, the cash it brings in or saves each year, its life and any end value.
2. Work out the payback period, including part-years.
3. Work out the ROI over its life, and the average accounting return on starting cost.
4. List what payback leaves out for this purchase: cash after payback, timing, or a difference in life from the alternative.
5. Write two sentences on whether the purchase was, or would be, a good one, and what you would need to know to be sure.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Judge a project from a timeline of its incremental cash flows: the cost now, the cash it adds each year, its life and any end value. Write down how each estimate was made. (10.1)
- Payback is the time for cash inflows to add up to the cost, with part-years worked out from the next year's cash. It shows how long cash is tied up. (10.2)
- ROI compares total gain with cost and must be stated with its period. The average accounting return uses profit after depreciation. None of these counts when money arrives. (10.3)
- Payback ignores cash after payback and the timing within it. Use it as a first screen, then look at the whole timeline and use present value. (10.4)
- Customer and campaign spending can be judged the same way: Book 2's customer payback is the same calculation. Use consistent measures to compare different kinds of spending. (10.5)

</div>

### Multiple-Choice Questions

::mcq
1. A machine costs $24,000 and saves $6,000 a year. What is its payback period?
   a) 6 years
   b) 3 years
   c) 4 years
   d) 5 years
2. A project costs $50,000 and brings in $15,000, $20,000, $20,000 and $10,000 in years 1 to 4. What is its payback period?
   a) 2.25 years
   b) 2.75 years
   c) 3.33 years
   d) 3.00 years
3. A project costs $40,000 and brings in $58,000 in total over five years. What is its ROI over the five years?
   a) 45%
   b) 9%
   c) 31%
   d) 145%
4. Equipment costs $30,000, will be sold for $6,000 after four years, and adds average yearly cash of $10,000. What is its average yearly profit after straight-line depreciation?
   a) $10,000
   b) $2,500
   c) $7,500
   d) $4,000
5. Using question 4, what is the average accounting return on starting cost?
   a) 13.3%
   b) 33.3%
   c) 22.2%
   d) 8.3%
6. Which is the main weakness of the payback period?
   a) It is hard to calculate
   b) It cannot handle uneven cash flows
   c) It requires a discount rate
   d) It ignores cash after the cost is recovered
7. A business spends $240 to win each customer, who brings in $40 a month of contribution margin. What is the customer payback?
   a) 6 months
   b) 9.6 months
   c) 4 months
   d) 16 months
8. Two projects each cost $10,000 and pay back in exactly two years. Which is worth more in today's money?
   a) The one bringing in $8,000 then $2,000
   b) The one bringing in $2,000 then $8,000
   c) Both are worth the same
   d) It cannot be known without the payback target
9. What does discounted payback fix that simple payback does not?
   a) It counts cash after payback
   b) It counts the timing of cash within the payback period
   c) It handles projects of different lives
   d) It removes the need for estimates
::end

### Short-Answer Questions

1. Cedar Joinery is considering a $16,000 dust-extraction system that would cut cleaning time and waste, saving $3,000 in year 1, $4,500 in year 2 and $5,000 a year for years 3 to 6, with no end value. Calculate the payback period and the ROI over six years. Would it meet a payback target of four years?
2. Maria is offered two software tools. Tool X costs $1,800 and saves her about $150 a month of time for two years. Tool Y costs $3,600 and saves about $180 a month for five years. Calculate the payback and total gain of each, and say what else she should consider.
3. Explain to an owner, in four or five sentences, why a quick payback is a useful sign but not proof that a project is worth doing.

```

_[Claude used Bash]_

_[Claude used Read]_

Writing Chapter 11.

_[Claude used Bash]_

**Claude created `ch11.md`**

```markdown
@chapter 11 | Net Present Value
@unit 4
@intro
Chapter 10's measures are quick, but none of them counts when money arrives. Chapter 3 built the tool that does: present value, which brings every future amount back to today at a chosen rate. This chapter applies it to whole projects. The result is net present value, the single most reliable test of whether spending money now will be worth it.

The idea is simple. Bring every cash flow a project produces back to today, add them up, and subtract what the project costs. If the result is positive, the project earns more than the rate used, and the business is better off for doing it. The chapter works through Hearth's second oven, shows how the answer depends on the rate, sets out the rules for which cash flows to count, and ends with the spreadsheet steps and the trap from chapter 3.
@endintro

By the end of this chapter you will be able to:

- calculate the net present value of a project and explain what it means;
- apply the rule: accept projects with a positive net present value;
- choose a discount rate for a project and see how the answer changes with it;
- decide which cash flows belong in a project and which do not;
- work out a discounted payback period;
- calculate net present value correctly in a spreadsheet.

## 11.1 What Net Present Value Measures

::: box kq
How can an owner tell, in today's money, whether a project is worth more than it costs?
:::

**Net present value (NPV)** is the present value of all the cash a project brings in, minus the present value of all the cash it costs. When the cost is paid at the start, as it often is:

::formula NPV = Present value of future cash flows &minus; Cost today

Every amount is brought to the same point in time, today, using a discount rate that reflects what the money could earn elsewhere at similar risk (chapter 1). So NPV compares the project with that alternative.

### The Rule

- **NPV above zero:** the project earns more than the discount rate. It adds value, and the business is better off doing it.
- **NPV of zero:** the project earns exactly the discount rate. It neither adds nor loses value.
- **NPV below zero:** the project earns less than the discount rate. The money would do better in the alternative.

### What the Number Means

A positive NPV has a concrete meaning. It is the amount by which the project makes the business better off, in today's dollars, after paying back the cost and earning the required rate on it. An NPV of $13,000 means the project is worth $13,000 more today than it costs, over and above the required return. If someone offered to buy the rights to the project's future cash for its present value, the owner would receive $13,000 more than they spent.

That is why NPV is the standard test. It counts every dollar the project brings, counts when each one arrives, and answers in dollars, which can be added up across projects and compared with any other use of money.

::: box cyu
1. A project costs $20,000 and its future cash flows have a present value of $23,500. What is its NPV, and should the business accept it?
2. A project's NPV is zero at a 9% discount rate. What return does the project earn?
3. In your own words, what does a positive NPV of $5,000 mean?
:::

::: box terms
<dl><dt>Net present value (NPV)</dt> <dd>The present value of a project's future cash flows minus the present value of its costs, at a chosen discount rate; a positive NPV means the project earns more than that rate.</dd></dl>
:::

## 11.2 NPV of Hearth's Second Oven

::: box kq
Is Hearth's second oven worth more than it costs, in today's money?
:::

Chapter 10 set out the oven's cash flows: $48,000 now, then $10,000, $13,000 and $15,000 a year, with $19,000 in year 6 including the resale. Now they need a rate.

### Choosing Rosa's Rate

Rosa's equipment loan costs 7.5%, which is her safe rate for money she would otherwise use to pay down debt (chapter 1). The oven is riskier than paying down a loan: the extra café orders might not come, or might take longer to win. So she adds a premium and uses 10% for the project.

### The Calculation

Each year's cash flow is multiplied by its discount factor at 10%, 1 &divide; 1.10<sup>year</sup>, and the results are added.

::table Table 11.1 | Hearth's second oven: net present value at 10%
cols: l | n | n | n
head: Year | Net cash flow | Discount factor at 10% | Present value
row: 0 | &minus;$48,000 | 1.0000 | &minus;$48,000.00
row: 1 | $10,000 | 0.9091 | $9,090.91
row: 2 | $13,000 | 0.8264 | $10,743.80
row: 3 | $15,000 | 0.7513 | $11,269.72
row: 4 | $15,000 | 0.6830 | $10,245.20
row: 5 | $15,000 | 0.6209 | $9,313.82
row: 6 | $19,000 | 0.5645 | $10,725.00
total: Net present value | $39,000 | | $13,388.46
src: Source: Table 10.1. Present values use unrounded discount factors.
::end

The future cash is worth $61,388.46 today. Take away the $48,000 cost, and the NPV is $13,388.46.

The oven is worth doing. It earns more than Rosa's 10% required return, and it makes Hearth about $13,400 better off in today's money. Notice that this is much less than the $39,000 by which cash in exceeds cash out. The difference, about $25,600, is the cost of waiting for the money and of the 10% return Rosa needs for taking the risk.

::: box cyu
1. Using Table 11.1, what is the total present value of the cash from years 4 to 6?
2. If the oven's resale value were zero, by how much would the NPV fall? (Hint: discount $4,000 from year 6.)
3. Why is the NPV so much smaller than the $39,000 difference between cash in and cash out?
:::

## 11.3 The Discount Rate Matters

::: box kq
How much does the answer depend on the rate, and how should the rate be chosen?
:::

The same cash flows give a different NPV at every rate. The higher the rate, the less future cash is worth today, so the lower the NPV.

::table Table 11.2 | Hearth's second oven: NPV at different discount rates
cols: l | n
head: Discount rate | Net present value
row: 0% | $39,000.00
row: 6% | $22,082.73
row: 8% | $17,519.57
row: 10% | $13,388.46
row: 12% | $9,638.96
row: 15% | $4,636.44
row: 20% | &minus;$2,333.31
src: Source: Table 10.1.
::end

::figure fig11_1

A chart of NPV against the discount rate, like Figure 11.1, is an **NPV profile**. The oven's NPV stays positive up to a rate of about 18%, then turns negative. That crossing point is the rate the project itself earns, its internal rate of return, the subject of chapter 12. For now, the profile shows that the oven's decision is not fragile: Rosa would need to demand almost 18% before the oven stopped being worth doing.

### Choosing a Rate

The rate should be the return the business could earn elsewhere on money put at similar risk. In practice, small businesses use one of three starting points, as chapter 1 described:

- **The cost of borrowing** for low-risk projects, such as replacing a machine that is known to save money.
- **The cost of capital** for projects of ordinary risk for the business (chapter 9). Northgate's 12.13% is an example.
- **The cost of capital plus a premium** for projects riskier than the business's usual work, such as a new product or a new market.

A project should be judged at a rate that fits its own risk, not the business's average. A safe replacement machine and a risky new product line should not be discounted at the same rate. Using one rate for everything makes risky projects look better than they are and safe ones look worse.

### When the Rate Is Uncertain

If the owner is unsure which rate to use, the profile helps. Work out the NPV at two or three sensible rates. If the NPV is positive at all of them, as the oven's is from 8% to 15%, the decision does not depend on the exact rate. If it changes sign within the range, the decision is close and needs more thought.

::: box cyu
1. Using Table 11.2, would the oven still be worth doing if Rosa used Hearth's cost of capital and it came to 15%?
2. Why should a business not use the same discount rate for a safe replacement machine and a risky new product?
3. A project's NPV is $8,000 at 8%, $1,000 at 12% and &minus;$4,000 at 15%. What does this tell the owner?
:::

::: box terms
<dl><dt>NPV profile</dt> <dd>A chart or table showing a project's net present value at a range of discount rates.</dd></dl>
:::

## 11.4 Which Cash Flows to Count

::: box kq
What belongs in a project's cash flows, and what does not?
:::

An NPV is only as good as the cash flows behind it. The rule from chapter 10 is the guide: count only incremental cash flows, the cash that changes because of the project. Several cases need care.

### Sunk Costs: Leave Them Out

A **sunk cost** is money already spent that cannot be recovered whatever the business decides. If Rosa paid a consultant $1,200 last month to advise on ovens, that money is gone whether she buys the oven or not. It does not belong in the oven's cash flows. Including it would make the project look worse for no reason, and leaving a good project aside because of money already spent only adds a second loss to the first.

### Opportunity Costs: Put Them In

If the project uses something the business already owns that has another use, the value of that use is a cost of the project. Suppose the space for the second oven is a back room Rosa now sublets to a caterer for storage. If the oven takes the room, the lost sublet income is a cost of the oven every year, even though no new bill arrives.

### Working Capital: Count It Coming and Going

A project that increases sales on credit or needs more stock ties up cash in working capital (Book 1, chapter 11). Rosa's new café customers pay two weeks after delivery. If their unpaid invoices average $3,000, that $3,000 leaves Hearth's cash at the start and comes back when the oven's work ends. At 10%, this lowers the oven's NPV by $3,000 &minus; $3,000 &divide; 1.10<sup>6</sup> = $1,306.58, to $12,081.88. The money is not lost, but it is tied up for six years.

### Financing: Leave It Out of the Cash Flows

Interest and loan payments do not belong in a project's cash flows, even if the project is paid for with a loan. The discount rate already charges the project for the use of money. Subtracting interest as well would count the cost of money twice. The project is judged first; how to pay for it is a separate decision (Units 2 and 3).

### Taxes and Inflation

Profits from a project are usually taxed, so a full analysis uses cash flows after tax, and depreciation matters because it lowers tax (Book 1, chapter 5). This book ignores taxes to keep the method clear; an accountant can add them. On inflation, chapter 1's rule applies: if the cash flows include expected price rises, use a rate that includes inflation, which most rates quoted by lenders do. Do not forecast in today's prices and discount at a rate that expects inflation.

::table Table 11.3 | What belongs in a project's cash flows
cols: l | l
head: Item | Treatment
row: Extra sales, costs and wages caused by the project | Include
row: Money already spent and not recoverable (sunk costs) | Leave out
row: Value of a resource the project uses that has another use (opportunity costs) | Include
row: Cash tied up in extra receivables or stock | Include when it leaves and when it returns
row: Interest and loan payments | Leave out; the discount rate covers them
row: Taxes on the project's profits | Include in a full analysis (not covered in this book)
src: Source: General principles of investment analysis.
::end

::: box cyu
1. A business spent $5,000 last year testing a new product. Should the $5,000 be in the product's NPV? Why or why not?
2. A project needs $10,000 of extra stock at the start, released at the end of year 4. At 8%, how much does this lower the project's NPV?
3. Why should loan interest be left out of a project's cash flows even if the project is paid for with a loan?
:::

::: box terms
<dl><dt>Sunk cost</dt> <dd>Money already spent that cannot be recovered whatever is decided now; it does not belong in a project's cash flows.</dd></dl>
:::

## 11.5 Discounted Payback and Spreadsheets

::: box kq
How long does a project take to pay back in today's money, and how should NPV be worked out in a spreadsheet?
:::

### Discounted Payback

Chapter 10's payback can be improved by using the present values from Table 11.1 instead of the cash flows. The **discounted payback** is the time it takes for the discounted cash to add up to the cost.

::table Table 11.4 | Hearth's second oven: discounted payback at 10%
cols: l | n | n
head: Year | Present value | Running total
row: 0 | &minus;$48,000.00 | &minus;$48,000.00
row: 1 | $9,090.91 | &minus;$38,909.09
row: 2 | $10,743.80 | &minus;$28,165.29
row: 3 | $11,269.72 | &minus;$16,895.57
row: 4 | $10,245.20 | &minus;$6,650.37
row: 5 | $9,313.82 | $2,663.45
row: 6 | $10,725.00 | $13,388.46
src: Source: Table 11.1.
::end

The running total turns positive during year 5:

::formula Discounted payback = 4 + $6,650.37 &divide; $9,313.82 = 4.71 years

That is about a year longer than the simple payback of 3.67 years, because later dollars count for less. The last figure in the running total is the NPV. Discounted payback still ignores everything after the cost is recovered, so it is a better screen than simple payback but not a substitute for NPV.

### NPV in a Spreadsheet

Put the cash flows in a column, with year 0 at the top. Chapter 3 warned that the NPV function treats its first amount as arriving one period from now. So the year 0 amount must be added outside the function. If the cash flows are in cells B1 to B7, with the &minus;$48,000 in B1:

::formula =B1 + NPV(10%, B2:B7) = $13,388.46

Writing =NPV(10%, B1:B7) instead would discount the cost by a year as well and return $12,171.33, understating the NPV by about $1,217. The trap is common enough that many careful analysts always check one NPV by hand, as in Table 11.1, before trusting a spreadsheet.

::: box cyu
1. A project costs $20,000 and has present values of $7,000, $6,500, $6,000 and $5,500 in years 1 to 4. What is its discounted payback?
2. Why is discounted payback always longer than simple payback for a project with positive cash flows?
3. A colleague's spreadsheet shows a project NPV of $9,091 using =NPV(10%, B1:B5), where B1 holds the cost. What is the correct NPV?
:::

::: box bip long "Sam's Espresso Machine, Settled"
Chapter 10 left Sam with two machines and no decision. Machine A costs $12,000, adds $8,000 a year and lasts three years. Machine B costs $18,000, adds $7,000 a year and lasts seven. Payback favored A; total gain favored B.

Sam's cart loan costs 6.5%. The new machine carries a little more risk, because the extra sales are an estimate, so Sam uses 10%.

**Machine A.** The present value of $8,000 a year for three years at 10% is $8,000 &times; [1 &minus; 1.10<sup>&minus;3</sup>] &divide; 0.10 = $19,894.82. Subtract the $12,000 cost: NPV = $7,894.82.

**Machine B.** The present value of $7,000 a year for seven years at 10% is $7,000 &times; [1 &minus; 1.10<sup>&minus;7</sup>] &divide; 0.10 = $34,078.93. Subtract $18,000: NPV = $16,078.93.

Both machines are worth buying, and B's NPV is about twice A's. But B also serves for seven years and A for three, so the comparison is not yet fair. Sam tries a rough fix: buying A twice, now and in year 3, to cover six years.

The second machine A, bought in year 3, has the same NPV of $7,894.82, but measured at year 3. In today's money it is worth $7,894.82 &divide; 1.10<sup>3</sup> = $5,931.49. Two machines A together have an NPV of $13,826.31 over six years, still less than B's $16,078.93 over seven.

::table Table 11.5 | Sam's espresso machines in today's money at 10%
cols: l | n | n | n
head: | Machine A, once | Machine A, twice (6 years) | Machine B (7 years)
row: Present value of contribution | $19,894.82 | | $34,078.93
row: Cost | $12,000.00 | | $18,000.00
total: Net present value | $7,894.82 | $13,826.31 | $16,078.93
row: Payback | 1.5 years | | 2.57 years
src: Source: Sam's coffee cart, a fictional business. All figures are Sam's estimates. The 10% rate is an assumption.
::end

Machine B adds the most value, even against two machines A covering almost as long. Sam buys Machine B. The faster payback of A was real, but it came from a cheaper machine that would soon need replacing.

**Questions**

1. Check the present values and NPVs of both machines.
2. Why is the NPV of the second Machine A divided by 1.10<sup>3</sup>?
3. At what point would Sam prefer Machine A? Try a discount rate of 25% for both machines and compare the NPVs.
4. The comparison of two A's with one B covers six years against seven. Chapter 12 shows a fairer method. Why is this rough comparison still enough for Sam's decision?
:::

::: box tla long "Value a Project"
Use the project you set out in chapter 10's exercise, or another you know.

1. Write the cash flows year by year, checking each against Table 11.3: include incremental and opportunity costs, leave out sunk costs and financing.
2. Choose a discount rate and explain it: a borrowing cost, a cost of capital, or either plus a premium for risk.
3. Calculate the NPV by hand with discount factors, then check it in a spreadsheet using the correct NPV formula.
4. Calculate the NPV at two other rates, one higher and one lower. Does the decision change?
5. Work out the discounted payback and compare it with the simple payback.
6. Write two sentences on whether the project is worth doing, and how confident you are.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- NPV is the present value of a project's future cash flows minus its cost. A positive NPV means the project earns more than the discount rate and adds that many dollars of value today. (11.1)
- Hearth's second oven has an NPV of $13,388.46 at 10%, far less than its $39,000 of extra cash, because later money is worth less and Rosa needs a return for her risk. (11.2)
- NPV falls as the rate rises; an NPV profile shows where it crosses zero. Use a rate that fits the project's risk, and test the decision at more than one rate. (11.3)
- Count incremental cash flows and opportunity costs, and working capital when it leaves and returns. Leave out sunk costs and financing. Treat taxes and inflation consistently. (11.4)
- Discounted payback counts timing but still ignores later cash. In a spreadsheet, add the year 0 amount outside the NPV function, and check one result by hand. (11.5)

</div>

### Multiple-Choice Questions

::mcq
1. A project costs $30,000 and its future cash flows have a present value of $27,500. What should the business do?
   a) Accept it, because it brings in cash
   b) Reject it, because its NPV is negative
   c) Accept it, because the NPV is close to zero
   d) It cannot be decided without the payback period
2. A project costs $10,000 and brings in $6,000 at the end of each of the next two years. What is its NPV at 10%?
   a) $2,000.00
   b) $413.22
   c) $1,000.00
   d) &minus;$413.22
3. What happens to a project's NPV when the discount rate rises?
   a) It rises
   b) It does not change
   c) It falls
   d) It doubles
4. A business spent $8,000 last year on a study for a new product. How should the $8,000 be treated in the product's NPV?
   a) Leave it out, because it is a sunk cost
   b) Include it as a cost at year 0
   c) Include it as a cost spread over the product's life
   d) Add it to the discount rate
5. A project needs $20,000 of extra stock at the start, released at the end of year 3. By how much does this lower the NPV at 10%?
   a) $20,000.00
   b) $15,026.30
   c) $0.00
   d) $4,973.70
6. Why should interest on a loan used to pay for a project be left out of the project's cash flows?
   a) Interest is not a real cost
   b) The discount rate already charges for the use of money
   c) Interest is always paid by the owner personally
   d) Loans are never used for projects
7. Cash flows are in cells B1 to B5, with the cost in B1. Which formula gives the correct NPV at 9%?
   a) =NPV(9%, B1:B5)
   b) =NPV(9%, B2:B5) &minus; B1
   c) =B1 + NPV(9%, B2:B5)
   d) =B1 &times; NPV(9%, B2:B5)
8. A project costs $15,000 and has present values of $6,000, $5,000 and $5,000 in years 1 to 3. What is its discounted payback?
   a) 2.80 years
   b) 2.50 years
   c) 3.00 years
   d) 2.20 years
9. Which rate is the best starting point for a project of ordinary risk for the business?
   a) Zero
   b) The inflation rate
   c) The business's cost of capital
   d) The highest rate any investor has ever earned
::end

### Short-Answer Questions

1. Cedar Joinery's dust-extraction system from chapter 10 costs $16,000 and saves $3,000 in year 1, $4,500 in year 2 and $5,000 a year in years 3 to 6. Calculate its NPV at 9%. Should Cedar buy it?
2. Harbor Lighting is considering a $40,000 showroom display that it expects to bring in $12,000 a year of extra contribution for five years. It would also tie up $6,000 more in stock, released at the end. Dev uses 12%. Calculate the NPV with and without the stock, and explain the difference.
3. A manager says, "This project has a positive NPV at our 8% borrowing rate, so we should do it." The project is a new product line in a market the business does not know. Explain in four or five sentences what is wrong with this reasoning.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Writing Chapter 12.

_[Claude used Bash]_

**Claude created `ch12.md`**

```markdown
@chapter 12 | Internal Rate of Return and Comparing Projects
@unit 4
@intro
Net present value answers whether a project is worth doing. Owners and lenders often want the answer in another form: what rate of return does the project earn? That rate, the internal rate of return, is easy to compare with a loan rate or a target, which makes it popular. It can also mislead when projects differ in size, timing or life.

This chapter explains the internal rate of return, shows when it agrees with NPV and when it does not, and gives the methods for the harder comparisons: projects that last different lengths of time, and more good projects than there is money for. It ends with the habit that protects every estimate in this unit: testing what happens if the numbers turn out differently.
@endintro

By the end of this chapter you will be able to:

- calculate a project's internal rate of return and compare it with a required rate;
- explain why IRR and NPV can rank projects differently, and which to follow;
- compare projects with different lives using an equivalent annual amount;
- rank projects with the profitability index when money is limited;
- test a project with sensitivity, scenario and break-even analysis;
- judge a buy-or-rent decision for a property.

## 12.1 The Internal Rate of Return

::: box kq
What rate of return does a project actually earn?
:::

The **internal rate of return (IRR)** is the discount rate at which a project's NPV is exactly zero. It is the rate the project earns on the money invested in it, counting when each dollar arrives. Chapter 1 met the idea as the rate an offer pays for waiting, and chapter 3's RATE function found it for loans. IRR applies it to any set of cash flows.

### Hearth's Oven

Chapter 11's NPV profile showed the oven's NPV crossing zero at about 18%. The exact figure is 18.20%. At that rate, the oven's future cash is worth exactly its $48,000 cost.

There is no simple formula for IRR. It is found by trying rates until the NPV reaches zero, which a spreadsheet does in a moment. With the cash flows in cells B1 to B7, year 0 first:

::formula =IRR(B1:B7) = 18.20%

Unlike the NPV function, IRR includes the year 0 amount correctly, so the whole range is entered.

### The Rule

Compare the IRR with the required rate for the project's risk, the same rate used for NPV.

- **IRR above the required rate:** accept. The project earns more than the money costs. NPV will be positive.
- **IRR below the required rate:** reject. NPV will be negative.

The oven earns 18.20% against Rosa's required 10%, so it passes. For a single project judged on its own, IRR and NPV always give the same answer: an IRR above the rate means a positive NPV, and the reverse.

### Why Owners Like IRR

IRR is a percentage, so it can be compared at a glance with a loan rate, a savings rate or a target. "The oven earns 18%" is easier to explain than "the oven has an NPV of $13,388 at 10%." It also needs no discount rate to calculate, only to judge, so two people who disagree about the rate can still agree on the IRR.

::: box cyu
1. A project costs $10,000 and returns $11,500 in one year. What is its IRR?
2. A project's IRR is 14% and the business's required rate for it is 11%. Is its NPV at 11% positive or negative?
3. Why is =IRR(B1:B7) entered with the year 0 amount included, when =NPV must leave it out?
:::

::: box terms
<dl><dt>Internal rate of return (IRR)</dt> <dd>The discount rate at which a project's net present value is zero; the rate the project earns on the money invested in it.</dd></dl>
:::

## 12.2 When IRR and NPV Disagree

::: box kq
If two projects are ranked differently by IRR and NPV, which should an owner follow?
:::

For one project judged alone, IRR and NPV agree. When an owner must choose between projects, they can disagree.

### Size

Sam's espresso machines from chapters 10 and 11 show the problem. Machine A's IRR is 44.6%; Machine B's is 33.8%. By IRR, A wins. But at Sam's 10% rate, B's NPV is $16,078.93 and A's is $7,894.82. By NPV, B wins.

The two measures answer different questions. IRR measures the rate earned per dollar. NPV measures the total value added in dollars. A small project can earn a very high rate on a small sum and still add less value than a larger project earning a lower rate on more money. A business that wants to be as well off as possible wants the most value, not the highest rate.

### Timing

Projects that bring cash in early tend to have high IRRs, even if a project with later cash adds more value at the business's own rate. IRR effectively assumes that cash coming back can be reinvested at the IRR itself, which is rarely true for a very high IRR. NPV assumes reinvestment at the discount rate, which is closer to what a business can actually do.

### Unusual Cash Flows

Most projects cost money first and bring it in later. Some have large costs in the middle or at the end, such as a project that must be cleaned up or rebuilt. When the cash flows change sign more than once, there can be more than one IRR, or none, and the IRR stops being meaningful. NPV still works.

### The Rule

When IRR and NPV disagree in choosing between projects, follow NPV. Use IRR to describe a project and to check it against a target, but make the choice on value added.

::table Table 12.1 | Sam's espresso machines: IRR and NPV
cols: l | n | n
head: | Machine A | Machine B
row: Cost | $12,000 | $18,000
row: IRR | 44.6% | 33.8%
row: NPV at 10% | $7,894.82 | $16,078.93
total: Ranked first by | IRR | NPV
src: Source: Sam's coffee cart, a fictional business; chapter 11.
::end

::: box cyu
1. Project P costs $1,000 and returns $1,500 in a year. Project Q costs $10,000 and returns $12,000 in a year. Work out each IRR and each NPV at 10%. Which would you choose if you could do only one?
2. Why does a small project often have a higher IRR than a large one?
3. When can a project have more than one IRR?
:::

## 12.3 Projects With Different Lives

::: box kq
How can an owner compare a machine that lasts three years with one that lasts seven?
:::

NPV compares value added, but if two projects last different lengths of time, the longer one may simply have more years to add value in. Chapter 11 handled Sam's machines roughly, by buying A twice to cover six years against B's seven. A cleaner method turns each project's NPV into an equal yearly amount.

### The Equivalent Annual Amount

The **equivalent annual amount** is the level yearly sum that has the same present value as the project's NPV over the project's life. It turns the NPV back into an annuity (chapter 3):

::formula Equivalent annual amount = NPV &divide; Annuity factor for the project's life

The annuity factor is [1 &minus; (1 + r)<sup>&minus;n</sup>] &divide; r.

For Sam's machines at 10%:

- Machine A: $7,894.82 &divide; [1 &minus; 1.10<sup>&minus;3</sup>] &divide; 0.10 = $7,894.82 &divide; 2.4869 = $3,174.62 a year.
- Machine B: $16,078.93 &divide; [1 &minus; 1.10<sup>&minus;7</sup>] &divide; 0.10 = $16,078.93 &divide; 4.8684 = $3,302.70 a year.

Machine B adds about $128 a year more in value for every year it serves. If Sam expects to keep replacing whichever machine is chosen, at similar prices, B is the better choice.

### What the Comparison Assumes

The method assumes each machine would be replaced with a similar one when it wears out, at similar costs, so the yearly amount repeats. If the business expects to stop needing the machine, or expects a much better and cheaper machine in three years, the shorter-lived choice may be worth more than the comparison shows, because it leaves room to change. That judgment sits outside the numbers.

Here the gap is narrow: about $128 a year. A small change in Sam's estimates could reverse it. That is a sign to test the estimates (section 12.5) before deciding.

::: box cyu
1. A project has an NPV of $10,000 over five years at 8%. What is its equivalent annual amount?
2. Machine C has an NPV of $6,000 over four years; Machine D has an NPV of $8,000 over six years. At 10%, which has the higher equivalent annual amount?
3. When would comparing equivalent annual amounts give the wrong answer?
:::

::: box terms
<dl><dt>Equivalent annual amount</dt> <dd>The level yearly sum with the same present value as a project's NPV over its life: NPV divided by the annuity factor; used to compare projects with different lives.</dd></dl>
:::

## 12.4 When Money Is Limited

::: box kq
How should a business choose among good projects when it cannot afford them all?
:::

In theory, a business should do every project with a positive NPV. In practice, small businesses often have a fixed amount to spend this year, set by what they have saved and what lenders will provide. Limiting spending this way is called **capital rationing**. When it applies, the question becomes: which set of projects adds the most value within the budget?

### The Profitability Index

The **profitability index (PI)** divides the present value of a project's future cash by its cost:

::formula Profitability index = Present value of future cash flows &divide; Cost

A PI above 1.0 means a positive NPV. A higher PI means more value per dollar spent, which is what matters when dollars are scarce.

### Hearth's Choices

Rosa has $60,000 to spend this year. She has four projects, each with a positive NPV at 10%.

::table Table 12.2 | Hearth Bakery: four projects and $60,000 to spend
cols: l | n | n | n | n
head: Project | Cost | Present value of cash flows | NPV | PI
row: Online ordering for cafés | $12,000 | $16,800 | $4,800 | 1.40
row: Café seating area | $18,000 | $23,400 | $5,400 | 1.30
row: Second oven | $48,000 | $61,388 | $13,388 | 1.28
row: Delivery van | $30,000 | $36,600 | $6,600 | 1.22
src: Source: Hearth Bakery, a fictional business. Second oven from Table 11.1; other projects are estimates for this example.
::end

Ranking by PI and taking projects in order until the money runs out gives: online ordering ($12,000), seating ($18,000), then the oven does not fit, so the van ($30,000). That spends $60,000 and adds $4,800 + $5,400 + $6,600 = $16,800 of value.

But the oven plus online ordering also costs exactly $60,000, and adds $13,388 + $4,800 = $18,188, about $1,400 more.

PI ranking is a good guide, but when projects are large compared with the budget, the money cannot be split exactly, and the best set may skip a project with a higher PI. With a few projects, the owner should list the combinations that fit the budget and pick the one with the highest total NPV. Rosa chooses the oven and online ordering.

### Capital Rationing Is a Choice

A business limits its spending for good reasons: to avoid more debt, to keep a cash buffer, or because the owner cannot manage every project at once. But a positive-NPV project left undone is value left on the table. If good projects keep exceeding the budget, that is a reason to look again at funding (Units 2 and 3): a project with a strong NPV may justify a loan or an investor.

::: box cyu
1. A project costs $25,000 and its future cash has a present value of $31,250. What are its NPV and PI?
2. Using Table 12.2, which set would Rosa choose if her budget were $30,000?
3. Why can ranking by PI miss the best set of projects?
:::

::: box terms
<dl><dt>Capital rationing</dt> <dd>Limiting the total spent on projects in a period, so that not every project with a positive NPV can be done.</dd>
<dt>Profitability index (PI)</dt> <dd>The present value of a project's future cash flows divided by its cost; used to rank projects when money is limited.</dd></dl>
:::

## 12.5 Testing the Estimates

::: box kq
How can an owner tell whether a decision depends on estimates that might be wrong?
:::

Every number in a project's cash flows, apart from the price, is an estimate. Three simple tests show how much the decision depends on them.

### Sensitivity Analysis

**Sensitivity analysis** changes one estimate at a time and watches the NPV. For Hearth's oven at 10%:

- If yearly cash from sales is 20% lower than planned, the NPV falls from $13,388 to $1,562 and the IRR to about 11.0%.
- If the oven and installation cost 10% more, $52,800, the NPV falls to $8,588.
- If yearly cash is 10% higher, the NPV rises to $19,302.

Sales matter far more than cost. A 20% shortfall in sales nearly wipes out the oven's value, while a 10% rise in cost leaves most of it. That tells Rosa where to focus: she should be confident about the café orders before she signs.

### Break-Even Analysis

A **break-even** test asks how far an estimate can move before the NPV reaches zero. Scaling the oven's yearly cash flows down until the NPV is zero shows that sales could be about 23% lower than planned and the oven would still earn 10%. Rosa judges that a shortfall that large is unlikely, because three cafés have already said they would order.

### Scenario Analysis

**Scenario analysis** changes several estimates together to describe a realistic good case, expected case and bad case. Rosa's bad case might combine slower café orders with a higher repair bill. If the project's NPV is positive in the expected case and its bad-case loss is one the business could survive, the project is a reasonable risk.

::table Table 12.3 | Hearth's second oven: what if the estimates are wrong?
cols: l | n
head: Test, at a 10% rate | NPV
row: Expected estimates | $13,388
row: Yearly cash 10% higher | $19,302
row: Cost 10% higher | $8,588
row: Yearly cash 20% lower | $1,562
total: Yearly cash lower by about 23% | $0
src: Source: Table 11.1. Yearly cash excludes the $4,000 resale value, which is held constant.
::end

::figure fig12_1

::: box cyu
1. Using Table 12.3, which estimate does the oven's NPV depend on most?
2. What does a break-even of a 23% shortfall in sales tell Rosa?
3. Describe a bad-case scenario for a project of your choice, changing at least two estimates together.
:::

::: box terms
<dl><dt>Sensitivity analysis</dt> <dd>Changing one estimate at a time to see how much a project's NPV depends on it.</dd>
<dt>Break-even (project)</dt> <dd>The value of an estimate, such as sales, at which a project's NPV is exactly zero.</dd>
<dt>Scenario analysis</dt> <dd>Changing several estimates together to describe realistic good, expected and bad cases.</dd></dl>
:::

::: box bip long "Northgate Supply: Buy the Warehouse or Keep Renting?"
Northgate Supply rents its warehouse month to month for $84,000 a year (Book 1). The landlord wants to sell the building and offers it to Northgate for $1,000,000. If Northgate does not buy, the landlord expects to sell to another buyer, who may or may not keep renting to Northgate.

Northgate's owners set out the cash flows of buying over ten years, the time they would plan to own it, compared with renting:

- **Cost now:** $1,000,000.
- **Rent saved:** $84,000 in year 1, assumed to rise 3% a year.
- **Costs of owning:** property tax, insurance and upkeep of $30,000 in year 1, also rising 3% a year.
- **Sale at the end of year 10:** an estimated $1,200,000.

So the net saving is $54,000 in year 1, rising 3% a year, and year 10 also includes the $1,200,000 sale. Taxes and financing are left out, as chapter 11 advises; the decision of how to pay comes after.

The owners first use the company's cost of capital, 12.13% (chapter 9). The NPV is about &minus;$279,606, a clear no. The IRR is about 7.50%, well below 12.13%.

One of the owners objects. A building is less risky than Northgate's ordinary trading, so 12.13% may be too high a rate for it. They test lower rates.

::table Table 12.4 | Northgate Supply: buying the warehouse, tested at three rates
cols: l | n
head: Discount rate | NPV of buying instead of renting
row: 12.13% (cost of capital) | &minus;$279,606
row: 8% | &minus;$36,461
row: 7% | $37,728
total: IRR | 7.50%
src: Source: Northgate Supply, a fictional business. Rent from Book 1; all other figures are estimates. Taxes and financing excluded.
::end

Even at a low rate of 8%, buying at $1,000,000 does not pay. It pays only if the owners would accept less than 7.5% a year, which is below what their money costs. At 8%, the price at which buying would break even is about $1,000,000 &minus; $36,461 = $963,539.

The owners decide not to buy at $1,000,000. They offer $950,000 and ask the landlord, if the offer is refused, for a five-year lease with any new owner, which would protect Northgate's operations without tying up $1,000,000. The risk of losing the warehouse is real, and the lease is the cheaper way to manage it.

**Questions**

1. Calculate the net saving in years 1, 2 and 10 (including the sale in year 10).
2. Why might a lower discount rate than the cost of capital be reasonable for a building? What argues against using too low a rate?
3. Which estimate do you think the decision depends on most? Describe how you would test it.
4. Apart from the numbers, what are the risks of renting month to month, and how does the owners' request for a lease address them?
:::

::: box tla long "Compare Two Choices"
Choose a real decision with two options: two machines, buying or renting, two suppliers, or two projects competing for the same money.

1. Set out the cash flows of each option, using the rules in chapter 11.
2. Calculate each option's NPV at a rate that fits its risk, and its IRR.
3. If the options last different lengths of time, calculate their equivalent annual amounts.
4. If money is limited, calculate each one's profitability index.
5. Run a sensitivity test on the estimate you are least sure of, and find its break-even value.
6. Write a short recommendation: which option, why, and what would change your mind.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- IRR is the rate at which a project's NPV is zero, the rate it earns. Accept a project whose IRR beats the required rate. For one project alone, IRR and NPV agree. In a spreadsheet, =IRR includes year 0. (12.1)
- When choosing between projects, IRR can favor small, quick projects that add less value. Follow NPV. IRR can also fail when cash flows change sign more than once. (12.2)
- To compare projects with different lives, divide each NPV by its annuity factor to get an equivalent annual amount, assuming each would be replaced. (12.3)
- When money is limited, the profitability index ranks value per dollar, but with large projects, check which combination within the budget has the highest total NPV. (12.4)
- Sensitivity, break-even and scenario tests show which estimates the decision depends on and how wrong they can be before the answer changes. (12.5)

</div>

### Multiple-Choice Questions

::mcq
1. A project costs $20,000 and returns $23,000 in one year. What is its IRR?
   a) 13%
   b) 3%
   c) 23%
   d) 15%
2. A project's IRR is 9% and the required rate is 12%. What should the business do?
   a) Accept it, because its IRR is positive
   b) Accept it, because 9% is close to 12%
   c) Reject it, because its NPV at 12% is negative
   d) It cannot be decided without the payback
3. Two projects compete for the same space. Project L has an IRR of 25% and an NPV of $8,000. Project M has an IRR of 18% and an NPV of $15,000, at the same required rate. Which should the business choose?
   a) M, because it adds more value
   b) L, because its IRR is higher
   c) Either, because both have positive NPVs
   d) Neither, because they disagree
4. A project has an NPV of $12,000 over four years at 10%. The four-year annuity factor at 10% is 3.1699. What is its equivalent annual amount?
   a) $3,000.00
   b) $3,785.62
   c) $1,200.00
   d) $38,038.80
5. A project costs $40,000 and its future cash has a present value of $50,000. What is its profitability index?
   a) 0.80
   b) $10,000
   c) 1.25
   d) 1.10
6. A business has $50,000 to spend. Projects: P costs $50,000 (NPV $12,000); Q costs $20,000 (NPV $6,000); R costs $30,000 (NPV $7,000). Which set adds the most value?
   a) P alone
   b) Q alone
   c) R alone
   d) Q and R
7. Which test changes one estimate at a time to see its effect on NPV?
   a) Scenario analysis
   b) Sensitivity analysis
   c) Payback
   d) Capital rationing
8. A project's NPV becomes zero if sales are 30% below plan. What does this tell the owner?
   a) The project will lose money
   b) The project's IRR is 30%
   c) Sales could fall 30% short before the project stopped earning the required rate
   d) The project should be rejected
9. Why should a business follow NPV rather than IRR when choosing between two projects?
   a) NPV measures the total value added, which is what makes the business better off
   b) NPV is easier to calculate
   c) IRR is always lower than the required rate
   d) IRR cannot be calculated in a spreadsheet
::end

### Short-Answer Questions

1. Cobalt & Thread is considering a $25,000 online store that Priya expects to bring in $7,000 a year of extra contribution for five years, with nothing left at the end. Using a spreadsheet or trial, find its IRR. Calculate its NPV at 12%. Should Priya go ahead?
2. Ridgeway Print must replace a cutter. Cutter X costs $8,000, lasts four years and has an NPV of $3,000 at 10%. Cutter Y costs $13,000, lasts eight years and has an NPV of $4,500 at 10%. Calculate each equivalent annual amount and say which Ridgeway should choose, if it will keep replacing the cutter.
3. Explain to an owner, in four or five sentences, why testing a project's estimates matters as much as calculating its NPV.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

A reviewer is now checking Unit 4's investment maths and its links to Books 1 and 2. I'll apply its fixes before sending the round.

## Assistant

Applying the Unit 4 fixes. The main one: Book 1 says Hearth already has two ovens, so the new one becomes a third oven.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Funding-and-Investment-Decisions-Made-Clear.pdf, Margin-and-Model-backup.zip**

Unit 4 (chapters 10 to 12) is written, so the book is now 206 pages. The new PDF and the updated backup are in the chat.

- **Chapter 10, Payback and Return on Investment:** how long a purchase takes to earn back its cost, the simple return measures, and what they leave out.
- **Chapter 11, Net Present Value:** whether a project is worth more than it costs in today's money, which costs to count, and the common spreadsheet mistake.
- **Chapter 12, Internal Rate of Return and Comparing Projects:** the rate a project earns, comparing machines that last different lengths of time, choosing when money is limited, and testing "what if the estimates are wrong". It ends with Northgate deciding whether to buy its warehouse.

All checks pass. The reviewer found one real mix-up: Book 1 says Hearth already has two ovens, so the oven Rosa is weighing up is now her third. I also corrected a few chapter references back to Book 1, matched a Ledgerly figure to Book 2, and fixed a spreadsheet formula.

The last round is Unit 5 (chapters 13 to 15: matching money to the need, writing a funding request, and checking results afterward), then the appendices, glossary, sources, index and a final check of the whole book.

[attachment: Funding-and-Investment-Decisions-Made-Clear.pdf]

[attachment: Margin-and-Model-backup.zip]

## Human

who is this reviewer?

## Assistant

The reviewer is another copy of Claude, not a person. After each round, I start a separate Claude helper that hasn't seen any of the writing. It reads the new chapters cold, the way a first-time reader would.

Its job is to:
- redo every calculation and answer every quiz question;
- check names, numbers and cross-references against Books 1 and 2;
- flag confusing passages, writing that sounds machine-made, and legal points that are dated or overstated.

It doesn't change anything itself. It sends me a list, and I make the fixes.

This is the "fresh-reader check" from your notes for writing these books (your learn.md file), the same step used for Books 1 and 2. Because it never saw the writing, it catches mistakes I'd miss, like the oven count that didn't match Book 1.

## Human

next

## Assistant

_[Claude used Bash]_

Writing Chapter 13.

_[Claude used Bash]_

**Claude created `ch13.md`**

```markdown
@chapter 13 | Matching Funding to the Need
@unit 5
@intro
Units 2 and 3 described the sources of money, and Unit 4 showed how to judge what the money is spent on. Unit 5 brings the two together. Before a business asks anyone for money, it needs to know what kind of money it needs: how much, for how long, and how sure it is to come back. The wrong kind of money can sink a good business. A seasonal business funded with a long loan pays interest all year for cash it needs for three months. A business that buys equipment with its line of credit finds the line full just when its busy season begins.

This chapter turns the matching rule from chapter 4 into a funding plan. It separates needs that come and go from needs that last, shows how to estimate each, and ends with a simple table that sets every use of money beside the source that should pay for it.
@endintro

By the end of this chapter you will be able to:

- explain the matching principle and why it protects a business;
- separate permanent needs from temporary ones;
- estimate the working capital a business needs and how it changes with growth;
- forecast a seasonal borrowing need month by month;
- build a sources and uses table for a funding plan;
- choose the right mix of sources for each part of a need.

## 13.1 The Matching Principle

::: box kq
Why should the length of the funding match the length of the need?
:::

Chapter 4 set out a simple rule: the length of borrowing should match how long the money is tied up. This is the **matching principle**. Money tied up for a short time should come from short-term sources, and money tied up for a long time from long-term sources.

### Why It Matters

The matching principle protects a business in two directions.

**Short money for long needs is dangerous.** If a business pays for an oven with its line of credit, the oven will repay itself slowly, over years, out of the profits it helps to earn. The line, though, is meant to be paid down each year and can be reduced or not renewed at the lender's yearly review (chapter 4). The business may have to repay money that is locked inside an oven. This mismatch is one of the most common reasons profitable small businesses run out of cash.

**Long money for short needs is wasteful.** If a business takes a five-year loan to buy stock for one busy season, it pays interest all year, every year, on money it needs for only a few months. The loan's payments also continue after the season's stock has been sold.

### Three Layers of Need

Most businesses have three layers of need, each suited to a different kind of money:

- **Long-lived assets**, such as equipment, vehicles, fit-outs and buildings. These are paid for over years, so they suit term loans, equipment loans, leases and owner's equity.
- **Permanent working capital**: the receivables and stock a business always carries, even in its quietest month. Although it is made of short-term items, the total never falls to zero, so it is really a long-term need. It suits equity, kept profits or long-term debt.
- **Temporary working capital**: the extra receivables and stock of a busy season or a single large order. It comes and goes, so it suits a line of credit or trade credit.

::figure fig13_1

::: box cyu
1. Name one problem with paying for a delivery van from a line of credit.
2. What is permanent working capital, and why is it a long-term need even though receivables and stock are short-term items?
3. Match each need to a source: (a) a new shop fit-out; (b) extra stock for one holiday season; (c) the stock a shop always carries.
:::

::: box terms
<dl><dt>Matching principle</dt> <dd>The rule that the length of funding should match how long the money will be tied up: short-term sources for short-term needs, long-term sources for long-term needs.</dd>
<dt>Permanent working capital</dt> <dd>The receivables and stock, less payables, that a business carries even at its quietest time; a lasting need best funded with long-term money.</dd>
<dt>Temporary working capital</dt> <dd>The extra working capital a business needs for a season or a large order, which is released when it ends; best funded with short-term credit.</dd></dl>
:::

## 13.2 Estimating Working Capital

::: box kq
How much cash does a business tie up in running day to day, and how does growth change it?
:::

Book 1, chapter 11 showed that working capital, receivables plus stock minus payables, is cash the business has spent but not yet got back. A business that sells on credit or holds stock always has some of its cash tied up this way.

### Working Capital Follows Sales

The amount tied up depends on sales and on timing: how long customers take to pay, how long stock sits and how long the business takes to pay its suppliers. If those timings stay the same, working capital rises and falls with sales. A business that grows its sales by 30% will usually need about 30% more working capital.

Book 1 worked this out for Harbor Lighting. In the first year of its contract with Brightway Home, Brightway bought $50,000 a month, paid in 90 days, and Harbor held two months of stock for it. By June 30, Harbor had $150,000 of receivables, $70,000 of stock and $35,000 of payables tied up: $185,000 of working capital.

Suppose Brightway's orders grow by 30%. With the same timing, each part grows by 30%:

::table Table 13.1 | Harbor Lighting: Brightway working capital at 30% higher orders
cols: l | n | n | n
head: | Year 1 (June 30) | 30% more orders | Increase
row: Receivables | $150,000 | $195,000 | $45,000
row: Stock | $70,000 | $91,000 | $21,000
row: Less payables | &minus;$35,000 | &minus;$45,500 | &minus;$10,500
total: Working capital | $185,000 | $240,500 | $55,500
src: Source: Harbor Lighting, a fictional business. Year 1 from Book 1, chapter 11. Assumes the same payment terms and stock levels.
::end

Harbor needs about $55,500 more in working capital to serve the larger orders. That money leaves before the extra profit arrives.

### Permanent or Temporary?

A large customer's working capital looks temporary, because each invoice is paid in 90 days. But as long as the contract runs, new invoices replace the paid ones, so the total stays tied up. Harbor's $185,000 is permanent working capital for as long as Brightway keeps ordering. In Harbor's first year, profits gradually paid for it: cash was back above zero by November (Book 1). The increase in the second year is a new permanent need, and it should be funded the same way, from profits and long-term money, with the line of credit covering the timing.

### Faster Cash Means Less to Fund

Because working capital depends on timing, the cheapest way to fund it is often to need less of it. Book 1, chapter 12 showed the levers: getting customers to pay sooner, holding less stock and agreeing longer terms with suppliers. Every day cut from the time cash is tied up reduces the funding a business needs.

::: box cyu
1. A business has receivables of $80,000, stock of $50,000 and payables of $30,000. What is its working capital? If sales rise 20% with the same timing, what will it be?
2. Why is the working capital for a long-running contract permanent, even though each invoice is paid within months?
3. Name two ways a business could cut the working capital it needs to fund.
:::

## 13.3 Seasonal Needs

::: box kq
How can a business forecast how much it will need to borrow in its busy season?
:::

Many businesses have a busy season: building suppliers in spring and summer, clothing shops before the holidays, bakeries before festivals. In the weeks before and during the season, stock and receivables rise; afterward, they fall back as customers pay. This rise and fall is temporary working capital, and a line of credit is built for it.

### Northgate's Season

Northgate Supply's busy season follows the building season. Its owners estimate how much extra working capital it needs each month above its quiet-month base, and plan to draw that amount on its line of credit.

::table Table 13.2 | Northgate Supply: forecast seasonal draw on the line of credit
cols: l | n | l | n
head: Month | Line balance | Month | Line balance
row: January | $0 | July | $30,000
row: February | $10,000 | August | $25,000
row: March | $35,000 | September | $15,000
row: April | $60,000 | October | $5,000
row: May | $85,000 | November | $0
row: June | $40,000 | December | $0
total: Peak | $85,000 (May) | Months at zero | 3
src: Source: Northgate Supply, a fictional business. April to June match chapter 4, Table 4.4. The line's limit is $150,000.
::end

The forecast shows three things the owners need to know:

- **The peak.** The line must cover $85,000 in May. With a $150,000 limit, that leaves $65,000 of room for a bad surprise, such as a large customer paying late.
- **The cost.** At 8% a year, the interest is the sum of the month-end balances, $305,000, times 8% &divide; 12, about $2,033 for the year. A term loan large enough for the peak, $85,000 all year, would cost about $6,800.
- **The clean-up.** The balance reaches zero in November and stays there through January, so Northgate could meet a 30-day clean-up period (chapter 4).

### Building the Forecast

A seasonal forecast like Table 13.2 comes from a monthly cash forecast (Book 1, chapter 13): expected sales and collections, purchases and payments, and the business's other costs, month by month. The months when cash would fall below the business's chosen buffer show how much must be borrowed. A business that has never forecast its season should start with last year's bank statements: the pattern of its cash balance shows when the pressure comes and how deep it goes.

::: box cyu
1. A shop expects to draw $20,000 on its line in October, $45,000 in November and $30,000 in December, and nothing in the other months. At 9% a year, about what will the interest be?
2. Using Table 13.2, how much room does Northgate have under its limit at the peak? Why does that matter?
3. Why is a line of credit cheaper than a term loan for a need like Northgate's?
:::

## 13.4 Funding Growth

::: box kq
How should a business pay for growth that ties up more money every year?
:::

Growth combines all three layers: new equipment, more permanent working capital and often a bigger seasonal peak. Chapter 7 showed that kept profits can fund growth only up to a point. Book 1 found that Northgate could fund about 16.7% growth a year from profits alone, and only about 5.3% after its loan payments and dividends.

### The Growth Funding Question

For any growth plan, the owner should ask:

1. **How much new equipment or space is needed?** This is a long-term need.
2. **How much more working capital will the larger business carry all year?** This is a long-term need too, even though it is made of short-term items.
3. **How much bigger will the seasonal peak be?** This is a short-term need.
4. **How much of the total can kept profits cover, and when?**

The gap between the total and what profits can cover must come from outside: long-term debt or equity for the first two layers, a larger line of credit for the third.

### Growing Too Fast

A business that grows faster than it can fund runs short of cash even while it is profitable. Book 1, chapter 11 called this overtrading. Every new order ties up cash before it brings any back. The warning signs are a line of credit that never comes down, suppliers paid later and later, and an owner who cannot take their usual pay despite record sales. The cure is either more long-term funding or slower growth, chosen deliberately before the cash runs out.

::: box cyu
1. List the three layers of need that growth can add, and the kind of funding that suits each.
2. Why can a profitable business run out of cash while growing?
3. A business's line of credit has not fallen below $40,000 for two years, and sales have grown 25% a year. What does this suggest, and what should the owner consider?
:::

::: box terms
<dl><dt>Overtrading</dt> <dd>Growing sales faster than the business can fund the extra working capital, so that it runs short of cash despite making a profit.</dd></dl>
:::

## 13.5 A Funding Plan in One Table

::: box kq
How can an owner set out every need and every source on one page?
:::

A **sources and uses table** lists what the money will be spent on (uses) and where it will come from (sources). The two totals must be equal. It is the simplest form of funding plan, and lenders and investors expect to see one.

### Hearth's Plan for This Year

In chapter 12, Rosa chose to spend $60,000 this year on the third oven and online ordering. Her bank offers an equipment loan for 75% of the oven's $48,000 cost, $36,000 over five years at an assumed 8%. The online ordering system is not something a lender can take back, so Rosa pays for it from kept profits, along with the rest of the oven.

::table Table 13.3 | Hearth Bakery: sources and uses for this year's projects
cols: l | n | l | n
head: Uses | Amount | Sources | Amount
row: Third oven, installed | $48,000 | Equipment loan, 5 years | $36,000
row: Online ordering for cafés | $12,000 | Kept profits | $24,000
total: Total uses | $60,000 | Total sources | $60,000
src: Source: Hearth Bakery, a fictional business. Loan terms are assumptions. Rosa keeps her usual cash buffer separately.
::end

The plan follows the matching principle. The oven, which lasts six years, is paid for mostly with a five-year loan. The ordering system, which has no resale value, is paid for with the owner's money. The loan's payments of $729.95 a month come out of the cash the oven earns, which chapter 10 estimated at $10,000 to $15,000 a year.

### Checking the Plan

Before using a plan, the owner checks four things:

- **Does each use have a fitting source?** Long needs with long money, short needs with short money.
- **Can the business afford the payments in a bad year?** Work out the DSCR with the new payments (chapter 6), in a weak year as well as a normal one.
- **Is there a buffer?** A plan that leaves no cash for surprises is fragile. Many lenders like to see a reserve listed as a use.
- **Does the owner keep enough of the risk?** Lenders expect the owner to put in a meaningful share, often called the owner's **equity injection**, so that the owner shares the risk.

::: box cyu
1. A business plans to spend $90,000 on equipment, $20,000 on extra stock that it will always carry, and $10,000 as a cash reserve. It has $30,000 of kept profits. Draw up a sources and uses table, choosing sources for the rest.
2. Why must total sources equal total uses?
3. Why might a lender ask to see a cash reserve listed among the uses?
:::

::: box terms
<dl><dt>Sources and uses table</dt> <dd>A table that lists what money will be spent on and where it will come from; the two totals must be equal.</dd>
<dt>Equity injection</dt> <dd>The money an owner puts into a project or business alongside a loan, which lenders expect as a sign that the owner shares the risk.</dd></dl>
:::

::: box bip long "Harbor Lighting: Funding Brightway's Second Year"
Brightway Home is adding stores, and its orders to Harbor Lighting are expected to rise by 30%, to $65,000 a month, from April of the contract's second year. Dev has the bank's new $80,000 line of credit (chapter 6). He wants to know whether it is enough, and whether it is the right kind of money.

Dev starts with the layers.

**Long-lived assets.** None. Harbor needs no new equipment or space.

**Permanent working capital.** From Table 13.1, the larger orders tie up about $55,500 more working capital, and it stays tied up for as long as the contract runs. In year 1, Harbor's profits paid for the original $185,000 over the year. In year 2, profits will again pay for the increase, but not all at once.

**Temporary working capital.** Until profits catch up, the line covers the gap. Dev's monthly cash forecast, built as in Book 1, chapter 13, shows the line's balance at each month end:

::table Table 13.4 | Harbor Lighting: forecast line of credit balance in year 2
cols: l | n
head: Month end | Line balance
row: April | $15,000
row: May | $38,000
row: June | $58,000
row: July | $52,000
row: August | $40,000
row: September | $26,000
row: October | $10,000
total: Peak (June) | $58,000
src: Source: Harbor Lighting, a fictional business. Dev's forecast. The line is at zero in the other months.
::end

The peak of $58,000 is well inside the $80,000 limit, leaving $22,000 for surprises such as a late Brightway payment. At the assumed 9%, the interest is about the sum of the balances, $239,000, times 9% &divide; 12, or about $1,793 for the year, a fraction of what selling invoices cost in year 1. The line is clear from November to March, which meets the bank's 30-day clean-up.

Dev's plan follows the matching principle: profits fund the lasting increase, and the line covers the timing. He adds one safeguard. If Brightway's orders grow again in year 3, the permanent need will grow with them, and he plans to talk to the bank about a term loan for part of it rather than letting the line creep up.

**Questions**

1. Check the year 2 interest estimate.
2. Why is the extra $55,500 of working capital a permanent need, even though each Brightway invoice is paid within 90 days?
3. What would happen to Dev's plan if Brightway began paying in 120 days instead of 90? Which layer would grow?
4. Why does Dev plan a term loan, rather than a larger line, if orders grow again?
:::

::: box tla long "Draw Your Layers"
Use a business you know.

1. List its long-lived assets and how each was paid for. Does each match the matching principle?
2. Estimate its working capital in its quietest month and in its busiest. The quiet-month figure is its permanent working capital; the difference is the temporary part.
3. Check how each layer is funded. Is any permanent need sitting on a line of credit?
4. If the business plans to grow, estimate the extra equipment, permanent working capital and seasonal peak the growth will need.
5. Draw up a sources and uses table for the growth, and say which sources you would choose and why.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- The matching principle: fund short needs with short money and long needs with long money. Mismatches can drain cash from a profitable business or waste money on interest. (13.1)
- Working capital follows sales and timing. The working capital a business always carries is a permanent need, even though it is made of short-term items. Faster cash means less to fund. (13.2)
- A seasonal need suits a line of credit. A monthly forecast shows the peak, the cost and whether the line can be cleared. (13.3)
- Growth adds equipment, permanent working capital and a bigger peak. Fund the gap beyond kept profits with long-term money for lasting needs. Growing faster than funding allows is overtrading. (13.4)
- A sources and uses table sets every use beside its source. Check the match, the payments in a bad year, the buffer and the owner's share. (13.5)

</div>

### Multiple-Choice Questions

::mcq
1. Which is the best match of need and source?
   a) A new building funded with a line of credit
   b) Holiday stock funded with a seven-year loan
   c) A delivery van funded with an equipment loan
   d) Permanent working capital funded with a business credit card
2. A business has $60,000 of receivables, $40,000 of stock and $25,000 of payables. What is its working capital?
   a) $125,000
   b) $75,000
   c) $100,000
   d) $35,000
3. If the business in question 2 grows its sales by 40% with the same timing, about how much more working capital will it need?
   a) $30,000
   b) $40,000
   c) $105,000
   d) $25,000
4. A line of credit has month-end balances of $10,000, $30,000, $50,000 and $20,000 in four months and zero in the others. At 6% a year, about what is the interest for the year?
   a) $6,600
   b) $3,000
   c) $550
   d) $1,100
5. Which is a warning sign of overtrading?
   a) A line of credit that falls to zero every year
   b) A line of credit that never comes down while sales grow fast
   c) Suppliers paid on time
   d) A cash buffer that is never used
6. In a sources and uses table, what must be true?
   a) Total sources equal total uses
   b) Sources are always loans
   c) Uses must not include a cash reserve
   d) Total uses exceed total sources
7. Why do lenders expect an owner to put in some of their own money?
   a) It replaces the need for collateral
   b) It lowers the interest rate to zero
   c) It shows the owner shares the risk
   d) It is required by securities law
8. Which of these is permanent working capital?
   a) Extra stock for a single trade show
   b) Receivables from one large one-time order
   c) The receivables and stock a business carries in its quietest month
   d) A delivery truck
::end

### Short-Answer Questions

1. Cobalt & Thread expects to draw on its line of credit for autumn and holiday stock: $15,000 in September, $35,000 in October, $50,000 in November, $20,000 in December and nothing in the other months. Its line charges 9% a year and has a $60,000 limit. Calculate the peak, the room left at the peak and the year's interest. Could Priya meet a 30-day clean-up period?
2. Cedar Joinery plans to grow by taking on a second workshop. It needs $40,000 of tools and fit-out, $15,000 more working capital that it will carry all year, and a $10,000 cash reserve. Its owner has $20,000 of kept profits. Draw up a sources and uses table and explain your choice of sources using the matching principle.
3. Explain to an owner, in four or five sentences, why paying for equipment from a line of credit can cause a cash crisis even in a profitable year.

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Writing Chapter 14.

**Claude created `ch14.md`**

```markdown
@chapter 14 | Forecasting and Writing a Funding Request
@unit 5
@intro
A lender or investor cannot see inside a business. What they see is what the owner shows them: the numbers, the plan and the reasons. A clear, honest funding request answers their questions before they ask, makes the decision easier and often brings better terms. A vague one, however good the business behind it, invites a refusal or a long series of questions.

This chapter follows Rosa as she prepares to ask her bank for money to open a second Hearth Bakery shop. It covers what a funding request contains, how to build the forecast at its center, how to test that forecast the way a lender will, and how to write the request itself. It ends with how a request to investors differs from one to a bank.
@endintro

By the end of this chapter you will be able to:

- list the parts of a funding request and what each is for;
- build a simple three-year forecast from written assumptions;
- show how a loan will be repaid, using the debt service coverage ratio;
- test a forecast with a downside case and a break-even point;
- write a short, clear summary of a funding request;
- explain how a request to investors differs from one to a lender.

## 14.1 What a Funding Request Contains

::: box kq
What does a lender or investor need to see before deciding?
:::

A **funding request** is a written case for money: how much, what for, and how it will be repaid or rewarded. For a small business asking a bank, it is usually a few pages of writing with a forecast and supporting documents attached. Its parts follow the questions a lender asks (chapter 6).

::table Table 14.1 | The parts of a funding request
cols: l | l
head: Part | What it answers
row: Summary | What is being asked for, why, and how it will be repaid, on one page
row: The business | What the business does, how long it has traded and how it has performed
row: The project | What the money will pay for and why it makes sense
row: Sources and uses | How much is needed, for what, and where each part comes from (chapter 13)
row: Forecast | Expected sales, costs and cash for at least three years, with the assumptions behind them
row: Repayment | How the payments will be met, shown with the DSCR in normal and bad cases
row: Risks | What could go wrong and what the owner will do about it
row: Security | Collateral offered, any personal guarantee and the owner's own stake
row: Documents | Statements, tax returns, debt schedule and the other items in chapter 6
src: Source: General practice. Lenders may ask for their own forms in addition.
::end

### Hearth's Second Shop

Hearth has traded for years, and the third oven and online ordering from chapter 13 are running well. Rosa's café orders and walk-in sales have both grown, and customers from a neighborhood across town often ask when Hearth will open near them. A small shop there has become available to rent.

Rosa decides to ask her bank to help pay for a second Hearth shop. She has six weeks before she must sign the lease, and she plans to spend most of that time on the forecast.

::: box cyu
1. Which part of a funding request answers the lender's question about capacity (chapter 6)?
2. Why should a funding request include its risks, rather than leaving the lender to find them?
3. What is the purpose of the one-page summary?
:::

::: box terms
<dl><dt>Funding request</dt> <dd>A written case for money, setting out how much is needed, what it is for and how it will be repaid or rewarded, with a forecast and supporting documents.</dd></dl>
:::

## 14.2 Building the Forecast

::: box kq
How does an owner turn a plan into numbers a lender can check?
:::

A forecast is only as believable as the assumptions behind it. The best forecasts start with a short list of assumptions, each with a reason, and then let the numbers follow. A lender who disagrees with an assumption can then see exactly how the result would change.

### Rosa's Assumptions

Rosa bases her assumptions on her first shop's records, which are the best evidence she has:

- **Sales.** The new shop is in a similar neighborhood but will take time to become known. She forecasts $420,000 in year 1, $480,000 in year 2 and $510,000 in year 3. Her first shop sells more than this, so the forecast is cautious.
- **Ingredients and packaging.** 32% of sales, the same share as her first shop.
- **Staff.** Two bakers, two counter staff and a part-time manager: $150,000 in year 1, $160,000 in year 2 and $165,000 in year 3.
- **Rent.** $5,000 a month, $60,000 a year, rising 3% a year under the proposed lease.
- **Power, insurance, repairs and other costs.** $36,000 in year 1, rising slowly.
- **Taxes** are left out, as throughout this book, but Rosa's accountant will add them to the version she sends.

### The Shop's Cash

From these assumptions, the shop's yearly cash from operations, before any loan payments, follows. Book 1, chapter 14 called this EBITDA.

::table Table 14.2 | Hearth's second shop: three-year forecast
cols: l | n | n | n
head: | Year 1 | Year 2 | Year 3
row: Sales | $420,000 | $480,000 | $510,000
row: Ingredients and packaging (32%) | &minus;$134,400 | &minus;$153,600 | &minus;$163,200
row: Staff | &minus;$150,000 | &minus;$160,000 | &minus;$165,000
row: Rent | &minus;$60,000 | &minus;$61,800 | &minus;$63,654
row: Other costs | &minus;$36,000 | &minus;$37,000 | &minus;$38,000
total: Cash from operations (EBITDA) | $39,600 | $67,600 | $80,146
src: Source: Hearth Bakery, a fictional business. All figures are Rosa's forecast. Taxes not included.
::end

### What It Will Cost to Open

Rosa's sources and uses table sets out the opening cost:

::table Table 14.3 | Hearth's second shop: sources and uses
cols: l | n | l | n
head: Uses | Amount | Sources | Amount
row: Fit-out and equipment | $150,000 | Term loan, 7 years | $135,000
row: Opening stock and supplies | $5,000 | Kept profits | $45,000
row: Hiring, training and opening marketing | $10,000 | |
row: Cash reserve | $15,000 | |
total: Total uses | $180,000 | Total sources | $180,000
src: Source: Hearth Bakery, a fictional business. Loan terms are assumptions.
::end

She asks for a seven-year loan, because the ovens and fit-out will last about that long, and puts in $45,000 of Hearth's kept profits, a quarter of the total. At an assumed 8% a year, the loan's payments would be $2,104.14 a month, or $25,249.67 a year.

::: box cyu
1. Using Table 14.2, check the year 2 cash from operations.
2. Why does Rosa base her assumptions on her first shop's records?
3. What share of the total cost is Rosa putting in herself, and why does that matter to the lender?
:::

## 14.3 Showing How the Loan Will Be Repaid

::: box kq
How does the owner prove the payments can be met, in a bad year as well as a good one?
:::

The lender's first question is capacity (chapter 6). Rosa answers it with the debt service coverage ratio, for the new shop alone and for Hearth as a whole.

### The Shop Alone

In year 1, the shop's $39,600 of cash covers its own loan payments of $25,250 about 1.57 times. By year 3, as sales grow, coverage rises to about 3.17 times. The shop could carry its own loan even in its first year.

### The Whole Business

A lender lends to the business, not the shop, so it looks at all of Hearth's cash and all of its debt payments. Rosa estimates her existing shop's cash from operations at about $170,000 a year, including the third oven. Hearth's existing debt payments are $31,822 a year: the older loans at $920 a month, the first equipment loan at $1,001.90 a month and the third-oven loan at $729.95 a month. With the new loan, debt service rises to about $57,072.

Rosa takes owner draws of about $104,000 a year (Book 1). A careful lender will subtract them, as chapter 6 showed.

::table Table 14.4 | Hearth Bakery: debt service coverage in year 1 of the second shop
cols: l | n | n
head: | Expected case | Sales 15% lower
row: Existing shop, cash from operations | $170,000 | $170,000
row: Second shop, cash from operations | $39,600 | &minus;$3,240
row: Total cash from operations | $209,600 | $166,760
row: Less Rosa's draws | &minus;$104,000 | &minus;$104,000
row: Cash left for debt service | $105,600 | $62,760
row: Debt service, all loans | $57,072 | $57,072
total: DSCR after draws | 1.85 | 1.10
src: Source: Hearth Bakery, a fictional business. Existing shop's cash is Rosa's estimate. Debt service rounded to the dollar.
::end

In the expected case, Hearth covers all its payments 1.85 times, even after Rosa's pay. On EBITDA alone, before draws, coverage is about 3.67.

### The Downside Case

Rosa tests a bad first year: sales 15% below forecast, $357,000, with the same staff and rent. The new shop would lose $3,240 before loan payments, and Hearth's coverage after draws would fall to 1.10, below the 1.25 many lenders look for.

That is the honest answer, and Rosa puts it in the request with her plan for it. If year 1 sales run more than 10% below forecast after six months, she will cut her draws by $20,000 for the year, which would lift coverage in the bad case to about 1.45, and she will trim the second shop's opening hours on its slowest days. She also notes that the $15,000 cash reserve is there to cover the first months.

### The Break-Even

Rosa adds one more figure. With staff, rent and other costs of $246,000 in year 1 and ingredients at 32% of sales, the new shop covers its costs at sales of about $361,800:

::formula Break-even sales = $246,000 &divide; (1 &minus; 0.32) = $361,765

That is about 14% below her forecast. The lender can see how much room there is before the shop stops paying its own way.

::: box cyu
1. Using Table 14.4, what is Hearth's DSCR on EBITDA (before draws) in the downside case?
2. Show that cutting Rosa's draws by $20,000 lifts the downside DSCR after draws to about 1.45.
3. Why does a lender look at the whole business, not just the new shop?
:::

## 14.4 Writing the Request

::: box kq
How should the request itself be written?
:::

The numbers make the case, but the writing decides whether a busy lender reads them. A few rules help.

- **Lead with the answer.** The first paragraph says how much, for what, over what term, and how it will be repaid.
- **Be specific.** "Sales of $420,000 in year 1, below our first shop's $560,000" is more convincing than "strong expected sales."
- **Show the assumptions.** Each forecast number should trace back to a stated assumption with a reason.
- **State the risks and the plan.** A lender trusts an owner who has found the weak points first.
- **Keep it short.** A few pages, with the details in attachments.
- **Check every number.** One wrong total makes a lender doubt all the others.

### Rosa's Summary

Rosa writes her summary last, once the numbers are settled:

::: box sample "Hearth Bakery: request for a $135,000 term loan"
Hearth Bakery asks for a seven-year term loan of $135,000 to fit out and equip a second shop in the Eastgate neighborhood, opening in the spring. The total cost is $180,000, including a $15,000 cash reserve; Hearth will put in $45,000 from kept profits, 25% of the total.

Hearth has traded for over eight years, has always paid its loans on time, and earns about $170,000 a year of cash from operations. Its second shop is forecast at $420,000 of sales in year 1, well below the first shop's, rising to $510,000 by year 3. In year 1, Hearth's cash after the owner's pay would cover all its loan payments 1.85 times.

If year 1 sales were 15% below forecast, coverage would fall to 1.10. In that case the owner will cut her draws by $20,000, lifting coverage to about 1.45, and adjust opening hours. The new shop covers its own costs at about 14% below forecast.

Hearth offers the new shop's equipment as security and a personal guarantee from the owner. Financial statements, tax returns, the debt schedule and the full forecast are attached.
:::

The summary answers the five Cs from chapter 6 in four short paragraphs: character, capacity, capital, collateral and, through the forecast, conditions.

::: box cyu
1. Which of the five Cs does each paragraph of Rosa's summary mainly address?
2. Rewrite this sentence to be specific: "We expect the new location to perform well and repay the loan easily."
3. Why does Rosa write the summary last?
:::

## 14.5 Requests to Investors

::: box kq
How does asking investors for money differ from asking a bank?
:::

A lender wants to know how the money will come back. An investor wants to know how large the business could become. The difference changes the request.

::table Table 14.5 | A request to a lender and a request to investors
cols: l | l | l
head: | To a lender | To investors
row: Main question | Can the business repay, even in a bad year? | How valuable could the business become?
row: Forecast focus | Steady cash and coverage of payments | Growth, market size and the path to an exit
row: Risk | Shown to be small and covered | Accepted, with evidence the reward is large
row: Security | Collateral and guarantees | None; investors own shares
row: Usual format | A written request with a forecast | A short presentation, a forecast and a meeting
src: Source: General practice.
::end

Investors in young companies usually expect a short presentation, often called a **pitch deck**, covering the problem the business solves, the product, the market, what the business has achieved so far, the team, the money needed and what it will be used for, and the milestones it will reach. Achievements so far, often called **traction**, matter most: sales, repeat customers, signed agreements or other evidence that the business works.

As chapter 8 explained, raising money from investors is a securities offering, so the request and every document given to investors must be accurate and complete, and a securities lawyer should review them. Claims in a presentation can create legal liability if they mislead.

::: box cyu
1. Name two things an investor's request emphasizes that a lender's does not.
2. What is traction, and why does it matter so much to investors?
3. Why should a lawyer review a presentation to investors?
:::

::: box terms
<dl><dt>Pitch deck</dt> <dd>A short presentation to investors covering the problem, product, market, achievements, team, money needed and milestones.</dd>
<dt>Traction</dt> <dd>Evidence that a young business is working, such as sales, repeat customers or signed agreements.</dd></dl>
:::

::: box bip long "Tidewell's Second Round: Telling the Story in Numbers"
Before Tidewell's second round (chapter 8), Amara prepared a pitch deck for investors. Her first draft opened with three slides on how her filter works. Her lead investor from the first round read it and suggested she start with what Tidewell had achieved instead.

Amara rebuilt the deck around five facts:

- Tidewell was selling in 120 stores, up from 15 a year before.
- Yearly sales had reached $900,000, from $150,000 the year before.
- 55% of customers who bought a filter had bought replacement cartridges within six months.
- Each customer brought in contribution margin covering the cost of winning them in about seven months.
- The $2,000,000 would pay for a larger production run, sales staff for two new regions and a cash reserve, and was expected to take Tidewell to profit within two years.

The deck closed with a sources and uses table, the milestones the money would reach, and the risks: a larger competitor could cut prices, and a new production line might have early quality problems. For each, Amara set out what Tidewell would do.

::table Table 14.6 | Tidewell: uses of the second round
cols: l | n
head: Use | Amount
row: Larger production run and tooling | $900,000
row: Sales staff for two new regions, 18 months | $600,000
row: Marketing to support new stores | $250,000
row: Cash reserve | $250,000
total: Total | $2,000,000
src: Source: Tidewell, a fictional business. Amara's plan.
::end

The rebuilt deck led with traction, stated its risks and tied every dollar to a milestone. Amara's lawyer reviewed every slide before it went to any investor, checking that each claim could be supported.

**Questions**

1. Why did the lead investor suggest leading with achievements rather than how the filter works?
2. Which of Amara's five facts is evidence that customers like the product, and which that Tidewell can win customers profitably?
3. How is Amara's deck different from Rosa's request to her bank?
4. Why did Amara include risks in a document meant to persuade investors?
:::

::: box tla long "Draft a One-Page Request"
Choose a funding need: one from this book's exercises, or a real one.

1. Write the assumptions for a three-year forecast, each with a reason.
2. Build the forecast and a sources and uses table.
3. Work out the DSCR in an expected case and a downside case, after any owner pay.
4. Find the break-even sales level.
5. Write a four-paragraph summary like Rosa's, covering what you need, the business, repayment, risks and security.
6. Ask someone who knows nothing about the business to read it. Note every question they ask, and answer each one in the request.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A funding request sets out the amount, the purpose, a sources and uses table, a forecast, the repayment plan, risks, security and documents. Its parts follow the lender's questions. (14.1)
- Build the forecast from a short list of written assumptions, based on the business's own records. Cautious, explained assumptions are more convincing than optimistic ones. (14.2)
- Show repayment with the DSCR for the whole business, after owner pay, in an expected and a downside case. State the plan for the downside and the break-even. (14.3)
- Lead with the answer, be specific, show the assumptions and the risks, keep it short and check every number. (14.4)
- Investors ask how large the business could become. A pitch deck leads with traction and ties each dollar to a milestone. Investor documents are securities matters for a lawyer to review. (14.5)

</div>

### Multiple-Choice Questions

::mcq
1. Which part of a funding request shows how much money is needed and where each part comes from?
   a) The summary of risks
   b) The sources and uses table
   c) The list of documents
   d) The description of the business
2. A shop forecasts sales of $300,000, ingredients at 30% of sales, staff of $110,000, rent of $40,000 and other costs of $25,000. What is its cash from operations?
   a) $35,000
   b) $125,000
   c) $15,000
   d) $210,000
3. What are the break-even sales for the shop in question 2?
   a) $175,000
   b) $227,500
   c) $300,000
   d) $250,000
4. A business has total cash from operations of $150,000, owner draws of $70,000 and debt service of $50,000. What is its DSCR after draws?
   a) 3.00
   b) 1.40
   c) 1.60
   d) 2.20
5. Why does a lender look at the DSCR of the whole business rather than of a new location alone?
   a) The lender is repaid from all of the business's cash
   b) New locations never earn money
   c) The law requires it
   d) It always gives a higher figure
6. Which sentence best follows the advice for writing a funding request?
   a) "We are confident of strong growth."
   b) "Sales should be excellent."
   c) "We forecast sales of $420,000 in year 1, below our first shop's $560,000."
   d) "Our bakery is the best in town."
7. What do investors in a young company usually care about most?
   a) Collateral
   b) Evidence that the business works and could grow large
   c) The owner's personal guarantee
   d) The interest rate
8. Why should a downside case be included in a request to a lender?
   a) To show the owner has found the weak points and has a plan
   b) To lower the interest rate automatically
   c) Because lenders never read the expected case
   d) To make the loan larger
::end

### Short-Answer Questions

1. Using Tables 14.2 and 14.4, calculate the second shop's DSCR on its own loan in each of years 1 to 3, using its cash from operations. What does the trend show the lender?
2. Rosa's lender suggests a ten-year term instead of seven, at the same 8%. The payment would fall to $1,637.92 a month. Calculate Hearth's expected-case DSCR after draws with the longer loan, and give one reason for and one against accepting it.
3. Explain to a first-time owner, in four or five sentences, why stating the risks in a funding request makes it more likely, not less, to succeed.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Writing Chapter 15.

**Claude created `ch15.md`**

```markdown
@chapter 15 | Reviewing Results After the Money Is Spent
@unit 5
@intro
The decision to spend is not the end of the work. A forecast is a set of estimates, and once the money is spent, real results start to arrive. Some will be better than planned and some worse. An owner who compares them with the plan learns which estimates were sound, catches problems while they are small, and makes the next decision better. An owner who never looks back repeats the same mistakes and finds out about trouble from the bank.

This final chapter covers what happens after the money is spent. It shows how to compare actual results with the plan and explain the differences, how to decide whether to carry on, change course or stop, how to keep lenders and investors informed, and when to repay early, refinance or ask for new terms.
@endintro

By the end of this chapter you will be able to:

- explain why reviewing results is part of every funding and investment decision;
- compare actual results with the plan and explain each difference;
- re-forecast a project and decide whether to continue, ignoring sunk costs;
- check covenant compliance and report to lenders and investors;
- respond to a likely covenant breach in good time;
- judge when to repay early, refinance or ask a lender to change the terms.

## 15.1 Why Look Back?

::: box kq
What does a business gain by reviewing a project after the money is spent?
:::

A **post-investment review** compares what a project actually cost and earned with what was forecast when it was approved. Large companies do them routinely. Small businesses rarely do, which is a missed chance, because the review is cheap and the lessons are valuable.

A review does three jobs:

- **It catches problems early.** A project running behind plan in its first months can often be fixed with small changes. Found a year later, the same problem may need large ones.
- **It improves the next forecast.** If sales estimates are always too high, or costs always too low, the owner learns to adjust. A business that reviews its projects forecasts better each time.
- **It keeps promises visible.** Lenders and investors were told what the money would achieve. Reviewing results shows whether those promises are being kept, and gives the owner the facts before anyone else asks.

The review works best when it is planned from the start. When a project is approved, the owner writes down the few numbers that will show whether it is working, and when they will be checked. For Hearth's third oven, Rosa chose three: the oven's final cost, the number of café accounts it served, and the extra cash it brought in each year.

::: box cyu
1. In your own words, what is a post-investment review?
2. Why does a review improve future forecasts?
3. Why is it better to choose the review's measures when the project is approved, rather than afterward?
:::

::: box terms
<dl><dt>Post-investment review</dt> <dd>A comparison of a project's actual costs and results with the forecast made when it was approved; also called a post-audit.</dd></dl>
:::

## 15.2 Actual Against Plan

::: box kq
How should an owner compare results with the plan and explain the differences?
:::

The comparison is laid out like a budget report (Book 1, chapter 13): each item planned, each item actual, and the difference, called a **variance**. A variance that makes the business better off is **favorable**; one that makes it worse off is **unfavorable**.

### Hearth's Third Oven, Two Years On

::table Table 15.1 | Hearth's third oven: plan against actual for the first two years
cols: l | n | n | n
head: Item | Plan | Actual | Variance
row: Cost of oven and installation | $48,000 | $49,500 | $1,500 unfavorable
row: Café accounts served, end of year 1 | 6 | 4 | 2 fewer
row: Cash in, year 1 | $10,000 | $8,200 | $1,800 unfavorable
row: Café accounts served, end of year 2 | 7 | 8 | 1 more
total: Cash in, year 2 | $13,000 | $14,100 | $1,100 favorable
src: Source: Hearth Bakery, a fictional business. Plan from Table 10.1; actual results are Rosa's records.
::end

### Explaining the Variances

A variance is a clue, not an answer. The owner should find out why each large one happened.

- **Cost.** The ventilation needed a larger duct than the installer had quoted, adding $1,500. The lesson for next time: get a fixed price for installation, or add a margin for surprises.
- **Year 1 cash.** Two of the three cafés that had promised orders took four months longer than expected to start. The oven was ready before the customers were. The lesson: a café's "we would order" is not a signed agreement.
- **Year 2 cash.** A fourth café, not in the plan, signed in month 15, and the delayed cafés ordered more than forecast once they started. Year 2 beat the plan.

Over two years, the oven brought in $22,300 against a plan of $23,000: close, but later than planned, and the oven cost more. Rosa writes the three lessons in her file for the second shop's forecast (chapter 14), where she has already used the second one: she based the new shop's sales on her first shop's records, not on promises.

::: box cyu
1. Using Table 15.1, what is the total variance in cash in over the two years?
2. Why is a variance "a clue, not an answer"?
3. What lesson from the oven review should Rosa apply to the next piece of equipment she buys?
:::

::: box terms
<dl><dt>Variance</dt> <dd>The difference between an actual result and the plan.</dd>
<dt>Favorable variance</dt> <dd>A difference from plan that leaves the business better off, such as higher sales or lower costs.</dd>
<dt>Unfavorable variance</dt> <dd>A difference from plan that leaves the business worse off, such as lower sales or higher costs.</dd></dl>
:::

## 15.3 Re-Forecasting and Deciding What Next

::: box kq
Once results start to arrive, how should an owner decide whether to carry on?
:::

A review looks backward; a **re-forecast** looks forward. Using what the first results have taught, the owner updates the estimates for the rest of the project's life. With eight café accounts, Rosa now expects the oven to bring in $15,500 a year for its remaining four years, a little above the original $15,000, plus the $4,000 resale at the end.

### The Whole Project, With Hindsight

Replacing the first two years' estimates with actual results, and the later years with the re-forecast, gives the project's NPV with hindsight, at Rosa's 10%:

::formula NPV = &minus;$49,500 + $8,200 &divide; 1.10 + $14,100 &divide; 1.10<sup>2</sup> + $15,500 for years 3 to 6, discounted + $4,000 &divide; 1.10<sup>6</sup> = $12,471

The original plan gave $13,388. The higher cost and slow start took away some value, but the oven is still clearly worth having. The judgment Rosa made two years ago holds.

### Deciding What Next Ignores the Past

When an owner must decide whether to continue a project, only the future counts. The money already spent is a sunk cost (chapter 11): it is gone whether the project continues or stops. The question at any point is: from here, is the value of carrying on greater than the value of stopping?

For the oven, the answer is easy. Its remaining cash from year 3 on, worth $51,865 at the end of year 2 at 10%, is far more than the oven could be sold for today. Rosa carries on.

The same rule matters most when a project is going badly. An owner who has spent heavily is tempted to keep going "so the money isn't wasted." But the money is spent either way. If the future cash a project will bring is worth less than what stopping would recover, such as selling the equipment, carrying on makes the loss bigger. Deciding by the future, and ignoring the past, is hard emotionally and right financially.

### Three Choices

At each review, an owner has three choices:

- **Continue as planned** when results are close to plan and the future value is clearly positive.
- **Change course** when part of the plan is not working but the rest is: different customers, lower costs, a smaller scale.
- **Stop** when the future value of continuing is less than what stopping would recover, and no change can fix it.

::: box cyu
1. Why does the hindsight NPV of $12,471 differ from the original $13,388?
2. A business has spent $40,000 on a project. Carrying on will bring future cash worth $25,000 today; stopping and selling the equipment would bring $30,000. What should it do, and why is the $40,000 irrelevant?
3. Give an example of "changing course" for a project whose sales are below plan.
:::

::: box terms
<dl><dt>Re-forecast</dt> <dd>An updated forecast for the rest of a project's life, using what actual results have shown so far.</dd></dl>
:::

## 15.4 Keeping Lenders and Investors Informed

::: box kq
What do lenders and investors need to hear after the money is spent, and when?
:::

### Lenders

A loan agreement usually requires regular reports (chapter 6): yearly financial statements, and sometimes quarterly figures, a borrowing base report or a **compliance certificate**, a signed statement that the business has met each financial covenant, with the figures that show it. Sending them complete and on time is part of character, and it makes the next loan easier.

Before each covenant test, the owner should work out the ratios. If a covenant looks likely to be broken, the time to tell the lender is before the test, not after (chapter 6). The owner should bring:

- the figures, and why they have moved;
- what the business is doing about it;
- what the owner is asking for, such as a waiver for this test or a temporary change in the covenant.

A lender who is told early, with a credible plan, has reason to help. A lender who finds a broken covenant in a late report has reason to worry.

### Investors

Investors usually receive regular updates, often monthly or quarterly, set out in the investment agreement as information rights (chapter 8). A good update is short and consistent: the key numbers against plan, what went well, what went badly, what the business needs, and any request for help. Investors who hear bad news early, with a plan, are far more likely to support the business, and sometimes to put in more money, than those who are surprised.

::: box cyu
1. What is a compliance certificate?
2. List three things an owner should bring when telling a lender a covenant may be broken.
3. Why might an investor who hears bad news early be more helpful than one who is surprised?
:::

::: box terms
<dl><dt>Compliance certificate</dt> <dd>A signed statement sent to a lender confirming that the business has met its financial covenants, with the figures that show it.</dd></dl>
:::

## 15.5 Repaying, Refinancing and Changing Terms

::: box kq
When results differ from plan, how should a business change its borrowing?
:::

### When Results Beat the Plan

If a project earns more than expected, the business may have spare cash. Chapter 4 showed that paying a loan early earns the loan's rate with no risk, if there is no prepayment penalty and the cash buffer is safe. A business whose results have improved may also qualify for better terms than it had at the start, and could refinance a high-rate loan if the saving beats the costs of switching (chapter 4).

### When Results Fall Short

If a project earns less than expected, the payments may be harder to meet. The worst response is to miss payments without warning. The best is to work out the problem early and ask the lender for a change in the terms, often called a **loan modification** or restructuring. Common changes include:

- **A longer term,** which lowers each payment. A $60,000 balance at 8% with 24 months left needs payments of $2,713.64 a month. Spread over 48 months, the payment falls to $1,464.78, freeing about $1,249 a month, at the cost of about $5,200 more interest in total.
- **A period of interest-only payments,** giving the business time to recover before principal payments resume.
- **A waiver or reset of a covenant** that the business can no longer meet but whose payments it can still make.

Lenders often prefer a modification to a default, because collecting through collateral and guarantees is slow and costly (chapter 6). But they agree only when they believe the business can recover. The owner's case is the same as a funding request: the facts, the plan and the numbers that show it will work.

### When the Project Should Stop

If a project is stopped, its loan still has to be repaid. Selling the equipment may cover part of it. The owner should plan with the lender how the rest will be paid, from the business's other cash or over time. Ending a failed project early, while the business is still strong, usually costs far less than carrying it until the whole business is in trouble.

::: box cyu
1. Using the example in this topic, how much extra interest does the longer term cost in total? Why might a business still choose it?
2. Why might a lender agree to change a loan's terms rather than demand repayment?
3. A project is going badly and its equipment would sell for less than the loan balance. What should the owner consider before stopping it?
:::

::: box terms
<dl><dt>Loan modification</dt> <dd>A change agreed with a lender to a loan's terms, such as a longer term, a period of interest-only payments or a reset covenant; also called a restructuring.</dd></dl>
:::

::: box bip long "Ledgerly, One Year Into the Partner Plan"
A year ago, Ledgerly raised $250,000 to build a version of its software for bookkeeping firms: a $100,000 bank loan and $150,000 from an angel investor (chapter 9). The plan expected operating profit to dip to about $40,000 in the first year and then grow to about $200,000 by year 3. The bank loan carries a covenant: operating profit must cover the loan's yearly payments of $24,910 at least 1.25 times, tested once a year.

The owners prepare their review a month before the year ends.

::table Table 15.2 | Ledgerly: the partner plan after one year
cols: l | n | n | n
head: Item | Plan | Actual | Variance
row: Bookkeeping firms signed | 30 | 18 | 12 fewer
row: Clients per firm using Ledgerly | 15 | 22 | 7 more
row: Client accounts added through firms | 450 | 396 | 54 fewer
total: Operating profit for the year | $40,000 | $28,000 | $12,000 unfavorable
src: Source: Ledgerly, a fictional business. Plan from chapter 9.
::end

Fewer firms signed than planned, because each firm took months to decide. But the firms that signed moved more of their clients to Ledgerly than expected. Accounts added were 12% below plan, and profit was $12,000 below, mainly because the sales effort cost more per firm than forecast.

The covenant test is the urgent problem. Operating profit of $28,000 covers the loan's payments only $28,000 &divide; $24,910 = 1.12 times, below the required 1.25. Ledgerly is making every payment, but it will break the covenant at the year-end test.

The owners call their banker before the test. They bring Table 15.2, the reasons for each variance and a plan: cut $10,000 of marketing that did not bring in firms, and delay one hire by six months. Their re-forecast shows year 2 operating profit of about $90,000, which would cover the payments over three times. They ask for a one-time waiver of the year 1 test. The bank grants it for a fee of $500 and asks for quarterly figures for the next year.

The owners send the same review to their angel investor. She suggests they focus on larger bookkeeping firms, which tend to move more clients, and introduces them to two.

**Questions**

1. Check the covenant calculation. How much operating profit would Ledgerly have needed to meet the 1.25 test?
2. Which variance was favorable, and why does it matter for the plan's future?
3. Why did the owners call the bank before the test, and what did they bring?
4. Using the ideas in section 15.3, should Ledgerly continue, change course or stop the partner plan? Explain.
:::

::: box tla long "Review a Past Decision"
Choose a purchase, project or loan decision made at least a year ago, by you or by a business you know.

1. Find or rebuild the original plan: what it was expected to cost and to bring in.
2. Gather the actual results and set them beside the plan, with each variance.
3. For each large variance, write the reason in one sentence.
4. Re-forecast the rest of the project's life. Is it still worth continuing? Ignore money already spent.
5. Write three lessons for the next similar decision.
6. If there was a loan, check whether its covenants and reports have been met, and what you would tell the lender.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A post-investment review compares actual results with the plan. It catches problems early, improves future forecasts and keeps promises to lenders and investors visible. Choose the measures when the project is approved. (15.1)
- Set plan, actual and variance side by side, and find the reason for each large variance. Favorable and unfavorable variances both teach something. (15.2)
- Re-forecast the rest of the project. Decide whether to continue, change course or stop by the future alone; money already spent is sunk. (15.3)
- Send lenders and investors complete, timely reports. Work out covenants before each test, and if one may be broken, tell the lender early with the figures and a plan. (15.4)
- When results beat the plan, repay early or refinance if it pays. When they fall short, ask for a modification such as a longer term, interest-only months or a covenant waiver. Stop failing projects while the business is still strong. (15.5)

</div>

### Multiple-Choice Questions

::mcq
1. A project's plan forecast sales of $80,000; actual sales were $72,000. What is the variance?
   a) $8,000 favorable
   b) $8,000 unfavorable
   c) $72,000 unfavorable
   d) 10% favorable
2. A project's costs were planned at $30,000 and came to $27,500. What is the variance?
   a) $2,500 unfavorable
   b) $27,500 favorable
   c) $2,500 favorable
   d) $57,500 unfavorable
3. A business has spent $60,000 on a failing project. Continuing would bring future cash worth $20,000 today; stopping would recover $28,000 from selling equipment. What should it do?
   a) Continue, because $60,000 has already been spent
   b) Continue, because future cash is positive
   c) Stop, because stopping recovers more than continuing brings
   d) It cannot be decided without the original NPV
4. What is a compliance certificate?
   a) A signed statement to a lender that covenants have been met, with the figures
   b) A government license to borrow
   c) A guarantee from an investor
   d) A certificate that a loan has been repaid
5. A business's operating profit is $45,000 and its loan payments are $40,000 a year. Its covenant requires coverage of 1.25. What should the owner do?
   a) Nothing, because every payment is being made
   b) Wait for the lender to notice
   c) Tell the lender before the test, with the figures and a plan
   d) Stop making payments until the lender agrees to new terms
6. A $60,000 balance at 8% with 24 months left is spread over 48 months instead. What happens?
   a) Payments fall and total interest rises
   b) Payments and total interest both fall
   c) Payments rise and total interest falls
   d) Nothing changes
7. Why might a lender agree to a loan modification instead of demanding repayment?
   a) Lenders must always agree to modifications
   b) Collecting through collateral and guarantees is slow and costly, and the business may recover
   c) Modifications always lower the lender's risk to zero
   d) The law forbids lenders to demand repayment
8. Which is the best time to choose the measures for a post-investment review?
   a) After the first bad result
   b) When the lender asks
   c) When the project is approved
   d) At the end of the project's life
::end

### Short-Answer Questions

1. Sam bought Machine B for $18,000 (chapter 11), expecting $7,000 a year of extra contribution. In its first two years it brought in $6,200 and $7,400. Set out plan, actual and variance for the two years, and suggest one reason the first year might have been below plan.
2. Harbor Lighting's term loan requires a DSCR of at least 1.3. Dev expects this year's cash available for debt service to be $52,000 and debt service to be $42,000. Calculate the expected DSCR, how much cash would be needed to meet the covenant, and what Dev should do now.
3. Explain to an owner, in four or five sentences, why money already spent on a project should not affect the decision to continue it.

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

Unit 5 is written. A reviewer is now checking it, and I'll fix what it finds before sending the round.

## Assistant

Applying the Unit 5 fixes.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Funding-and-Investment-Decisions-Made-Clear.pdf, Margin-and-Model-backup.zip**

All 15 chapters are written. The book is 247 pages before the back matter, and the PDF and backup are in the chat.

**Unit 5:**
- **Chapter 13, Matching Funding to the Need:** short-term money for short needs and long-term money for long ones, seasonal borrowing, and funding growth. It ends with Harbor planning the second year of the Brightway contract.
- **Chapter 14, Forecasting and Writing a Funding Request:** Rosa builds the case to her bank for a second Hearth shop, testing a good year and a bad one, and writes a one-page summary. Tidewell shows how a pitch to investors differs.
- **Chapter 15, Reviewing Results After the Money Is Spent:** comparing results with the plan, deciding whether to carry on, keeping the bank and investors informed, and changing loan terms. In the main case, Ledgerly misses a condition in its loan agreement and asks the bank to excuse it for that year.

All checks pass. The reviewer's fixes are in. The main ones:
- **Café figures:** the counts in the oven review now match the earlier chapters.
- **Book 1 references:** two citations now point to the right chapters.
- **Investor wording:** the rules for documents given to investors are stated more precisely.

The last round is the back matter: sample data, worksheets, the answer key, the glossary, the official sources and the index, then a final accuracy check of the whole book. That should bring it to about 280 to 290 pages.

[attachment: Funding-and-Investment-Decisions-Made-Clear.pdf]

[attachment: Margin-and-Model-backup.zip]

## Human

next

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Writing the back matter, starting with the sample data appendix.

**Claude created `appA.md`**

```markdown
This appendix collects the main figures for the businesses that run through the book, so you can rework any example or test a different decision. All the businesses are fictional, every figure is made up for teaching, and every rate is an assumption, not a current rate. Each table names the chapters where the figures are used.

<div class="avoid setgrp" markdown="1">

## A.1 Sam's Coffee Cart

::table Table A.1 | Sam's coffee cart: loans and decisions
cols: l | l | l
head: Item | Figures | Chapters
row: First loan (Book 1) | $10,000 at 7%; year 1 interest $700 | 2
row: Second cart loan (Book 1) | $20,000 at 6.5%; yearly payments of $4,500; balance $16,800 after the first payment | 1, 4
row: Extra payment of $5,000 at the start of loan year 2 | Interest $1,557.30 instead of $3,096.07; saves $1,538.77; loan ends two years early | 4
row: Offer of $10,000 today or $11,500 in three years | Break-even rate 4.77%; better to take it now at 6.5% | 1, 3
row: Equity at end of year 2 (Book 1) | $48,440; year 2 profit $50,140; draws $30,000 | 7
row: Third cart | $24,000; about 14 months of kept profit at $30,000 of draws | 7
row: Espresso machine A | $12,000; $8,000 a year for 3 years; NPV at 10% $7,894.82; IRR 44.6% | 10 to 12
row: Espresso machine B (bought) | $18,000; $7,000 a year for 7 years; NPV at 10% $16,078.93; IRR 33.8% | 10 to 12, 15
src: Source: Chapters 1 to 15 and Book 1.
::end

</div>

<div class="avoid setgrp" markdown="1">

## A.2 Hearth Bakery

::table Table A.2 | Hearth Bakery: loans and equipment
cols: l | l | l
head: Item | Figures | Chapters
row: Equipment loan (Book 1) | $50,000 at 7.5%, 60 months; $1,001.90 a month; interest $10,113.82; effective rate 7.76%; balance after 24 months $32,208.84 | 2 to 6
row: Older loans (Book 1) | $920 a month | 6, 14
row: Shop lease renewal (Book 1) | $6,500 a month for 60 months; value today at 7% $328,263 (end of month) or $330,177.83 (start of month) | 3
row: Oven lease option (Book 1) | $930 a month for 60 months; value today at 7.5% $46,702.01 against $39,495.27 to buy | 5
row: Refinancing offer after two years | 6% with a $750 fee; payment $979.86; net saving $43.44; declined | 4
row: Owner's draws (Book 1) | $4,000 every two weeks, $104,000 a year | 6, 14
src: Source: Chapters 2 to 6 and 14, and Book 1. Rates are assumptions.
::end

</div>

::table Table A.3 | Hearth Bakery: the third oven
cols: l | n | n
head: Year | Planned net cash flow | Actual or re-forecast
row: 0 | &minus;$48,000 | &minus;$49,500
row: 1 | $10,000 | $8,200
row: 2 | $13,000 | $14,100
row: 3 to 5 | $15,000 a year | $15,500 a year
row: 6 (including $4,000 resale) | $19,000 | $19,500
total: NPV at 10% | $13,388.46 | $12,471
src: Source: Chapters 10 to 15. Planned payback 3.67 years; IRR 18.20%; discounted payback 4.71 years. Funded with a $36,000 equipment loan at 8% over five years ($729.95 a month) and $24,000 of kept profits, with online ordering ($12,000).
::end

<div class="avoid setgrp" markdown="1">

::table Table A.4 | Hearth Bakery: the second shop
cols: l | n | n | n
head: | Year 1 | Year 2 | Year 3
row: Sales | $420,000 | $480,000 | $510,000
row: Ingredients and packaging (32%) | $134,400 | $153,600 | $163,200
row: Staff | $150,000 | $160,000 | $165,000
row: Rent | $60,000 | $61,800 | $63,654
row: Other costs | $36,000 | $37,000 | $38,000
total: Cash from operations | $39,600 | $67,600 | $80,146
src: Source: Chapter 14. Cost $180,000, funded with a $135,000 seven-year loan at 8% ($2,104.14 a month) and $45,000 of kept profits. Existing business's cash from operations about $170,000; DSCR after draws 1.85 expected, 1.10 if sales are 15% lower. Break-even sales $361,765.
::end

</div>

<div class="avoid setgrp" markdown="1">

## A.3 Harbor Lighting

::table Table A.5 | Harbor Lighting: the Brightway contract
cols: l | l | l
head: Item | Figures | Chapters
row: Year 1 (Book 1) | Brightway orders $50,000 a month, paid in 90 days; working capital at June 30 $185,000; year's profit $179,000; cash low $74,000 overdrawn in June | 6, 7, 13
row: Relative's loan (Book 1) | $30,000; assumed 6%, repaid after nine months, $1,350 interest | 7
row: Line of credit | Raised from $30,000 to $80,000 at an assumed 9%, with a personal guarantee and a 30-day clean-up | 6, 13
row: Year 2 | Orders $65,000 a month; extra working capital $55,500; line peaks at $58,000 in June; interest about $1,793 | 13
row: Hotel group order | $50,000 on delivery or $56,000 in two years; offer pays 5.83% for waiting | 1
src: Source: Chapters 1, 6, 7 and 13, and Book 1, chapter 11.
::end

</div>

<div class="avoid setgrp" markdown="1">

## A.4 Northgate Supply

::table Table A.6 | Northgate Supply: funding and the warehouse
cols: l | l | l
head: Item | Figures | Chapters
row: Year 3 (Book 1) | EBITDA $154,000; debt service $57,000; DSCR 2.70; interest-bearing debt $260,000; equity $518,000; taxes $23,630; dividends $11,370 | 6, 9
row: Truck loan (Offer A) | $100,000 at 8% with a $500 fee; $2,027.64 a month; true rate 8.21% | 5, 6
row: After the truck loan | DSCR 1.89 on EBITDA, 1.46 after taxes and dividends; debt $360,000 | 6, 9
row: Cost of capital | Debt at 8%, equity at 15%; WACC 12.13% | 9, 12
row: Line of credit | Limit $150,000 at 8%; unused fee 0.25%; seasonal peak $85,000 in May | 4, 13
row: Warehouse offer | $1,000,000; rent $84,000 a year (Book 1); IRR of buying 7.50%; NPV at 12.13% &minus;$279,606 | 12
src: Source: Chapters 4 to 6, 9, 12 and 13, and Book 1. Rates are assumptions.
::end

</div>

<div class="avoid setgrp" markdown="1">

## A.5 Cedar Joinery, Ledgerly and Tidewell

::table Table A.7 | Cedar Joinery, Ledgerly and Tidewell
cols: l | l | l
head: Business and item | Figures | Chapters
row: Cedar: router | $60,000; loan offer $48,000 at 8%; leased instead at $1,050 a month with servicing; lease cost today $52,129.58 against $54,896.56 to buy | 4, 5
row: Cedar: restaurant payment plan | $90,000 now or $95,000 over two years; plan worth $87,784.64 at 8% | 3
row: Cedar: second workshop | $65,000; $20,000 kept profits and $45,000 loan at 8% ($912.44 a month) | 13, Unit 5 Review
row: Ledgerly: annual plan (Book 2) | $33 a month or $330 a year; annual plan pays a customer about 51% a year | Unit 1 Review
row: Ledgerly: partner plan | $250,000: $100,000 loan at 9% ($24,910 a year) and $150,000 from an angel for 13.04%; year 1 operating profit $28,000 against $40,000 planned | 9, 15
row: Tidewell: start | $40,000 of Amara's savings; $25,000 brother's loan at 5% | 7
row: Tidewell: first round | $500,000 at $1,500,000 pre-money; $1.25 a share; 25%; one-times non-participating preference | 8
row: Tidewell: second round | $2,000,000 at $8,000,000 pre-money; $5.00 a share; Amara 60% | 8, 14
src: Source: Chapters 3 to 5, 7 to 9, 13 to 15 and the Unit Reviews.
::end

</div>

```

_[Claude used Bash]_

**Claude created `appB.md`**

```markdown
These worksheets turn the main tools of the book into forms you can fill in for your own decisions. Print them, or copy their layout into a spreadsheet, where the totals will calculate themselves. Each worksheet names the chapter that explains it and the worked example to compare with.

<div class="wsec" markdown="1">

## B.1 Money Now or Later

Use with chapters 1 and 3 (Table 1.4, Sam's offer, and Table 3.4, Cedar Joinery's payment plan). Compare any amount received or paid now with amounts at other times.

<div class="ws" markdown="1">

::table Table B.1 | Money now or later worksheet
cols: l | l | n
head: Step | How to calculate | Your figure
row: 1\. Amount now | The offer or cost today |
row: 2\. Later amounts and when each arrives | List each amount with its year or month |
row: 3\. Safe rate | The best safe use of spare cash, such as repaying a loan (chapter 1) |
row: 4\. Risk premium | Extra return for the chance a later amount does not arrive |
row: 5\. Discount rate per year | Line 3 + line 4 |
row: 6\. Rate per period | Line 5 &divide; periods per year, if amounts are monthly |
row: 7\. Present value of each later amount | Amount &divide; (1 + line 6)<sup>periods</sup> |
row: 8\. Total present value of later amounts | Sum of line 7 |
row: 9\. Difference | Line 8 &minus; line 1 |
total: 10\. Rate the later amounts pay for waiting | RATE or IRR on line 1 and line 2 (chapters 3 and 12) |
src: If line 9 is negative, or line 10 is below line 5, the amount now is worth more.
::end

</div>

</div>

<div class="wsec" markdown="1">

## B.2 Borrowing Offer Comparison

Use with chapters 2 and 5 (Table 5.3, Northgate's three offers). Fill in one column for each offer, for the same amount and a similar term.

<div class="ws" markdown="1">

::table Table B.2 | Borrowing offer comparison worksheet
cols: l | l | n | n | n
head: Line | How to find it | Offer 1 | Offer 2 | Offer 3
row: 1\. Lender and kind of credit | Chapter 4 | | |
row: 2\. Quoted rate or figure | As stated: yearly, monthly, add-on or factor | | |
row: 3\. Fees taken at the start | Origination and other fees | | |
row: 4\. Money received | Amount borrowed &minus; line 3 | | |
row: 5\. Payment and how often | From the offer | | |
row: 6\. Number of payments | Term &times; payments per year | | |
row: 7\. True rate per period | =RATE(line 6, &minus;line 5, line 4) | | |
row: 8\. True nominal yearly rate | Line 7 &times; payments per year | | |
row: 9\. Effective annual rate | (1 + line 7)<sup>payments per year</sup> &minus; 1 | | |
row: 10\. Fixed or variable rate; any cap | Chapter 5 | | |
row: 11\. Security, liens and personal guarantee | Chapter 6 | | |
row: 12\. Covenants and reports | Chapter 6 | | |
total: 13\. Prepayment penalty and late fees | Read the agreement | | |
src: Choose on line 9 first, then weigh lines 10 to 13. The lowest quoted rate or payment is not always the cheapest.
::end

</div>

</div>

<div class="wsec" markdown="1">

## B.3 Can the Business Afford the Loan?

Use with chapters 6 and 14 (Table 6.2, Northgate's truck loan, and Table 14.4, Hearth's second shop). Work it out for a normal year and a bad year.

<div class="ws" markdown="1">

::table Table B.3 | Loan affordability worksheet
cols: l | l | n | n
head: Step | How to calculate | Normal year | Bad year
row: 1\. Cash from operations (EBITDA) | Operating profit + depreciation | |
row: 2\. Owner's draws or dividends | From the books | |
row: 3\. Taxes paid | From the books | |
row: 4\. Cash available for debt service | Line 1 &minus; line 2 &minus; line 3 | |
row: 5\. Existing principal and interest | Debt schedule | |
row: 6\. New loan's payments for the year | Payment &times; payments per year | |
row: 7\. Total debt service | Line 5 + line 6 | |
row: 8\. DSCR on EBITDA | Line 1 &divide; line 7 | |
row: 9\. DSCR after draws and taxes | Line 4 &divide; line 7 | |
row: 10\. Covenant minimum, if any | From the loan agreement | |
total: 11\. Room before breaking the covenant | Line 4 &minus; (line 7 &times; line 10) | |
src: Many lenders look for at least about 1.25 on line 9, but each sets its own level. If line 11 is negative in the bad year, borrow less, choose a longer term or plan how to raise the cash.
::end

</div>

</div>

<div class="wsec" markdown="1">

## B.4 Project Evaluation

Use with chapters 10 to 12 (Tables 10.1, 11.1 and 12.3, Hearth's third oven). Set out the cash flows first, then apply each method.

<div class="ws" markdown="1">

::table Table B.4 | Project evaluation worksheet
cols: l | l | n
head: Step | How to calculate | Your figure
row: 1\. Cost now, including installation and working capital | Chapter 11 |
row: 2\. Cash in for each year | Incremental cash only; no sunk costs or interest |
row: 3\. End value and working capital returned | In the final year |
row: 4\. Payback period | Years until the running total turns positive |
row: 5\. Return on investment over the life | (Total cash in &minus; cost) &divide; cost |
row: 6\. Discount rate for this project's risk | Borrowing cost, cost of capital, or either plus a premium |
row: 7\. Net present value | Year 0 + NPV(line 6, years 1 onward) |
row: 8\. Internal rate of return | =IRR(all years, year 0 first) |
row: 9\. Discounted payback | Running total of present values |
row: 10\. Profitability index | (Line 7 + line 1) &divide; line 1 |
row: 11\. NPV if yearly cash is 20% lower | Sensitivity test |
total: 12\. Break-even shortfall in yearly cash | Fall in yearly cash that makes line 7 zero |
src: Accept projects with a positive NPV at a rate that fits their risk. When choosing between projects, follow NPV; when money is limited, compare combinations within the budget.
::end

</div>

</div>

<div class="wsec" markdown="1">

## B.5 Funding Plan

Use with chapters 13 and 14 (Table 13.3 and Table 14.3, Hearth's plans). List every use, then choose a fitting source for each.

<div class="ws" markdown="1">

::table Table B.5 | Funding plan worksheet
cols: l | n | l | l | n
head: Use | Amount | Layer | Source | Amount
row: Equipment, vehicles, fit-out | | Long-lived | Term or equipment loan, lease, owner's money | 
row: Working capital carried all year | | Permanent | Kept profits, long-term loan, equity |
row: Seasonal or one-order peak | | Temporary | Line of credit, trade credit |
row: Opening costs (hiring, training, marketing) | | Long-lived | Owner's money, equity |
row: Cash reserve | | Buffer | Owner's money |
total: Total uses | | | Total sources |
src: Total sources must equal total uses. Check the payments in a bad year with Worksheet B.3, and plan a review of results with chapter 15.
::end

</div>

</div>

```

**Claude created `sources.md`**

```markdown
These official sources were used to check the facts and legal principles in this book. The book states only the lasting principle behind each rule. Rules change and many states have their own laws, so check the current version of a source, and ask a lawyer or accountant about your own situation. Web addresses were checked when the book was prepared.

## Consumer Financial Protection Bureau (CFPB)

- **Truth in Lending Act and Regulation Z, 12 CFR Part 1026.** The duty to disclose the annual percentage rate on most consumer credit, and the exemption for credit given mainly for business purposes in section 1026.3(a) (Introduction and chapter 2). ecfr.gov, Title 12, Part 1026; consumerfinance.gov, under Rules and Policy.
- **Equal Credit Opportunity Act and Regulation B, 12 CFR Part 1002.** Fair treatment of credit applicants, including businesses, and notice of the reasons when credit is refused, in section 1002.9 (chapter 6). ecfr.gov, Title 12, Part 1002.

## U.S. Securities and Exchange Commission (SEC)

- **Registration and exemptions for securities offerings.** Every offer and sale of securities must be registered or qualify for an exemption; the exemptions used by small businesses, accredited investors and crowdfunding through registered intermediaries (Introduction and chapters 7 to 9 and 14). sec.gov, under Resources for Small Businesses.
- **Investor.gov.** The SEC's investor education site, which explains private offerings, accredited investors and crowdfunding (chapter 8). investor.gov

## U.S. Small Business Administration (SBA)

- **Loan programs.** How the SBA guarantees part of loans made by approved lenders, and the current programs and lenders (Introduction and chapter 4). sba.gov, under Funding Programs, Loans.

## Internal Revenue Service (IRS)

- **Applicable federal rates.** The minimum rates published monthly for loans between related parties (chapters 7 and 15). irs.gov, under Applicable Federal Rates.
- **Below-market loans, 26 U.S.C. 7872.** Tax treatment of loans at rates below the applicable federal rate (chapter 7). uscode.house.gov

## Bureau of Labor Statistics (BLS)

- **Consumer Price Index.** How price changes paid by urban consumers are measured (chapter 1). bls.gov/cpi

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

The back matter is built, so the book is now 287 pages. Two final reviewers are running: one checks the appendices, answer key, glossary, sources and index, and the other checks the whole book for consistency. I'll apply their fixes and then send the finished book.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Back matter fixes are in. Waiting for the whole-book reviewer before the final build.

## Assistant

Applying the final consistency fixes, then rebuilding.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Funding-and-Investment-Decisions-Made-Clear.pdf, Margin-and-Model-backup.zip**

Book 3, *Funding & Investment Decisions Made Clear*, is finished at 287 pages. The PDF (about 3 MB) and the full backup are in the chat.

The back matter is now in:
- **Appendix A: sample data.** All the figures for each business, so readers can rework any example.
- **Appendix B: five fill-in worksheets.** Money now or later, comparing loan offers, whether the business can afford a loan, judging a project, and a funding plan.
- **Appendix C: answer key.** Answers for all 15 chapters and 5 unit reviews.
- **Glossary** of 161 terms, **Official Sources** (CFPB, SEC, SBA, IRS and the Bureau of Labor Statistics), and an **index** of 195 entries.

All number checks pass. Two final reviewers went through the whole book, and I fixed what they found:
- Two headings that still said "second oven" now say "third oven".
- One wrong page number in the contents is corrected.
- The preface and introduction now give the same reading advice.
- Cobalt's credit-line limit no longer conflicts with Book 1.
- Several index entries and some glossary formulas are corrected.

On your page-count rule, the store listing would say "230+ pages", in whichever wording you pick for this book. Nothing about Book 3 has been added to your learn.md notes yet, since you asked me to update them only on request.

Next step from your plan: make Book 3's 3D mockup (with the orange-red spine), create its store product the same way as Book 2's, and update the homepage. Then set up the $90 three-book bundle. Say the word when you want to start.

[attachment: Funding-and-Investment-Decisions-Made-Clear.pdf]

[attachment: Margin-and-Model-backup.zip]

## Human

start

## Assistant

Starting with the 3D mockup and the product description, then moving to the store.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `product3-description.html`**

```html
<div class="mm pp">

<section class="pp-sec pp-intro">
<h2 class="d">Learn how to fund a business and choose spending that pays off</h2>
<p class="pp-lead">This book shows you how to raise money for a business and decide which spending is worth it, in plain English and in order. You start with why money today is worth more than money later, then learn how loans work and what they really cost, how lenders decide, how owner money and investors fit in, and how to judge any purchase with payback, net present value and rate of return. The last unit brings it together: matching money to the need, writing a funding request and checking results after the money is spent.</p>
<p>It's set up like a college textbook, with units, chapters, worked examples and review questions, but you don't need a finance background to follow it. Every term is explained the first time it appears, and every number in every example is checked. It follows on from <a href="/product/business-finance-cash-flow-made-clear/">Business Finance &amp; Cash Flow Made Clear</a> and <a href="/product/pricing-profit-made-clear/">Pricing &amp; Profit Made Clear</a>, but you can read it on its own.</p>
</section>

<section class="pp-sec">
<h2 class="d">What's in the book</h2>
<ul class="pp-facts">
<li><span class="pp-num d">230+</span><span class="pp-lab">pages, 8.5 x 11 in PDF</span></li>
<li><span class="pp-num d">15</span><span class="pp-lab">chapters in 5 units</span></li>
<li><span class="pp-num d">75</span><span class="pp-lab">tables</span></li>
<li><span class="pp-num d">18</span><span class="pp-lab">charts and diagrams</span></li>
<li><span class="pp-num d">161</span><span class="pp-lab">terms in the glossary</span></li>
<li><span class="pp-num d">5</span><span class="pp-lab">fill-in worksheets</span></li>
</ul>
</section>

<section class="pp-sec pp-cash">
<div class="pp-cash-text">
<h2 class="d">Why the quoted rate is not the whole story</h2>
<p>Two loans for the same oven can look alike and cost very different amounts. In chapter 5, the bank's loan at 7.5% costs 7.5% a year. Add a 2% fee and the true rate rises to 8.36%. An equipment dealer's "6.9%" plan charges interest on the full amount for all five years, so its true rate is 12.34%. The book shows you how to find the true rate of any offer with one spreadsheet formula.</p>
</div>
<div class="pp-wf" aria-hidden="true">
<div class="pp-col"><i class="pp-bar" style="--b:0px;--h:134px;background:#F3F1EC"></i><span>Bank 7.5%</span></div>
<div class="pp-col"><i class="pp-bar" style="--b:0px;--h:149px;background:#F3F1EC;animation-delay:.15s"></i><span>With fee 8.36%</span></div>
<div class="pp-col"><i class="pp-bar" style="--b:0px;--h:220px;background:#E4572E;animation-delay:.3s"></i><span>Dealer 12.34%</span></div>
</div>
</section>

<section class="pp-sec">
<h2 class="d">The 15 chapters</h2>
<details open>
<summary>Unit 1: Money Today and Later</summary>
<ol class="pp-ch" start="1">
<li>Why Money Has a Time Value</li>
<li>Interest and Compounding</li>
<li>Present and Future Value</li>
</ol>
</details>
<details>
<summary>Unit 2: Borrowing</summary>
<ol class="pp-ch" start="4">
<li>Business Loans and How They Are Repaid</li>
<li>The True Cost of Borrowing</li>
<li>How Lenders Judge a Business</li>
</ol>
</details>
<details>
<summary>Unit 3: Owner Money and Investors</summary>
<ol class="pp-ch" start="7">
<li>Owner Money and Self-Funding</li>
<li>Selling a Share to Investors</li>
<li>Debt or Equity: Choosing the Mix</li>
</ol>
</details>
<details>
<summary>Unit 4: Judging an Investment</summary>
<ol class="pp-ch" start="10">
<li>Payback and Return on Investment</li>
<li>Net Present Value</li>
<li>Internal Rate of Return and Comparing Projects</li>
</ol>
</details>
<details>
<summary>Unit 5: Funding Plans</summary>
<ol class="pp-ch" start="13">
<li>Matching Funding to the Need</li>
<li>Forecasting and Writing a Funding Request</li>
<li>Reviewing Results After the Money Is Spent</li>
</ol>
</details>
</section>

<section class="pp-sec">
<h2 class="d">How each chapter works</h2>
<ul class="pp-how">
<li><b class="d">Key questions</b> open each topic and tell you what it answers.</li>
<li><b class="d">Worked examples</b> follow small businesses, like a coffee cart, a bakery and a young startup, through real funding and spending decisions.</li>
<li><b class="d">Check-your-understanding questions</b> come after each topic.</li>
<li><b class="d">A chapter review</b> sums up the main points and gives you multiple-choice and short-answer questions, with answers at the back of the book.</li>
</ul>
<p>The book closes with sample data sets, five worksheets for comparing money now and later, comparing loan offers, checking a loan is affordable, judging a project and planning your funding, a glossary, a list of official sources and an index.</p>
</section>

<section class="pp-sec">
<h2 class="d">Who it's for</h2>
<p>Small business owners deciding whether to borrow, lease or bring in a partner. People starting a business who need to raise money. Managers who have to judge whether a purchase will pay for itself. Students who want to see how funding and investment decisions work with real numbers.</p>
</section>

<section class="pp-sec pp-format">
<h2 class="d">Format and download</h2>
<ul class="pp-list">
<li>PDF ebook, 8.5 x 11 inches, readable on a computer, tablet or phone.</li>
<li>You can print it for your own personal use.</li>
<li>Up to 5 downloads per purchase.</li>
<li>Refunds are available within 7 days of purchase if the ebook hasn't been downloaded. See our <a href="/refund-policy/">refund policy</a>.</li>
</ul>
<p class="pp-note">This book is for general education and isn't legal, tax, accounting or investment advice. All rates in the examples are assumptions for teaching, not current rates.</p>
</section>

</div>

```

_[Claude used Bash]_

_[Claude used Skill]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__find]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__find]_

_[Claude used mcp__claude-in-chrome__file_upload]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__find]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__find]_

_[Claude used mcp__claude-in-chrome__file_upload]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__find]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

Book 3's product is set up as a draft. It isn't public yet. Here's what's done:
- **Product image:** the 3D book image is uploaded (media 118).
- **Product:** created as product 119. It has the same settings as Book 2: $40, the Finance category, 5 downloads that never expire, and reviews off.
- **Description:** the long description uses the same layout as Book 2. The short description says "230+ pages", which comes from 287 real pages under your page-count rule.
- **PDF:** the finished book is attached as "Funding & Investment Decisions Made Clear (PDF)".

**May I click Publish on product 119 now?** I need your clear yes before making it live. Right after publishing, I'll restore the description's chart labels, because the editor strips them, as noted in learn.md.

After that, I'll update the homepage:
- the Book 3 card on the shelf, the hero stack and the "Our three latest releases" column will all link to the product;
- Book 3 will get its spec line and "Get the ebook" button.

Then we can set up the $90 three-book bundle.

## Human

do so

## Assistant

_[Claude used mcp__claude-in-chrome__find]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

The product is live. The page reload wiped the description I had stored, so I'm putting the full description back now.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

None of the hero covers link anywhere, so I left the hero as it is to keep it consistent. Purging the cache now.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

The only "Coming soon" left is WooCommerce's site-visibility badge in the admin bar. The page content has none. Taking a visual check now.

_[Claude used ToolSearch]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

**Claude asked:** What should the $90 three-book bundle be called? The name will replace the "[Bundle name]" placeholders on the Home and Bundles pages.
- The Money Set: Matches the homepage line "Together they make the money set"
- The Business Money Set
- The Made Clear Collection

Book 3 is live and the homepage is updated. Before the bundle, here's your question.

**The idea that ties the three books together:** all three teach the money side of running a business, in order.

1. **Business Finance & Cash Flow:** read the numbers. That covers financial statements, profit and cash.
2. **Pricing & Profit:** make money, by setting prices that cover your costs and leave a profit.
3. **Funding & Investment:** grow, by raising money and choosing spending that pays for itself.

So the set takes a reader from understanding the business, to earning from it, to growing it.

**Name ideas based on that:**
- **The Money Set** matches the homepage line "Together they make the money set."
- **The Business Money Set**
- **Read, Earn, Grow: The Made Clear Set**

Tell me which name you want, or give me your own, and I'll set up the $90 bundle.

**Done on the site:**
- The Book 3 product page is live, and its chart labels are back.
- The "Our three latest releases" section now has Book 3's spec line and a "Get the ebook" button, and its cover links to the product page.
- The Book 3 card on the "Browse our ebooks" shelf now links to the product. "Coming soon" is gone.
- I cleared the site's cache so visitors see the new version.

**One thing to check:** your admin bar shows WooCommerce's "Coming soon" badge. While that's on, the public can't see the store. If you're ready to open, you can turn it off in WooCommerce → Settings → Site visibility.

## Human

How to:Money?

## Assistant

"How To: Money" works as a bundle name. It's short and easy to remember, and it fits a set that goes from reading the numbers to earning to growing.

I'd drop the question mark. On a product title it reads as if you're unsure, and it can look odd in links and on receipts.

Which spelling should I use?
- **How To: Money**
- **How to: Money**
- **How To: Money?** (with the question mark)

When you pick one, I'll build the $90 bundle as a draft, fill in the "[Bundle name]" spots on Home and Bundles, and ask you before I publish it.

## Human

no I was questioning is that a good name

## Assistant

It's catchy, but I wouldn't use it here, for two reasons:

- **It sounds like personal finance.** "How To: Money" suggests budgeting, saving and paying off debt. Your books cover business money: statements, pricing and funding. Buyers could expect the wrong thing.
- **The tone is off.** It reads as casual internet slang. Your store and the "Made Clear" titles are plain and professional, so the bundle name should match.

Better fits:
- **The Money Set** fits the homepage line "Together they make the money set." This is my pick.
- **The Business Money Set** is clearer that the books are about business.
- **The Made Clear Set** ties the bundle to the book titles.

Pick one, or send your own, and I'll build the bundle.

## Human

sure the money set

## Assistant

_[Claude used mcp__memory__memory_read]_

_[Claude used Bash]_

_[Claude used Bash]_

Building a bundle image first: a three-book stack. Rendering the Book 1 cover.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

The set image looks right. Next I'll create the bundle product as a draft.

_[Claude used ToolSearch]_

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used Bash]_

_[Claude used mcp__claude-in-chrome__find]_

_[Claude used mcp__claude-in-chrome__file_upload]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

**Claude created `bundle-description.html`**

```html
<div class="mm pp">

<section class="pp-sec pp-intro">
<h2 class="d">Three books that teach the money side of a business, in order</h2>
<p class="pp-lead">The Money Set brings our three money books together in one checkout. The first shows you how to read the numbers. The second shows you how to set prices that make money. The third shows you how to raise money and choose spending that pays off. Each book builds on the one before it, so the set takes you from understanding a business to earning from it to growing it.</p>
<p>All three are set up like college textbooks, with units, chapters, worked examples and review questions. You don't need a finance background. Every term is explained the first time it appears.</p>
</section>

<section class="pp-sec">
<h2 class="d">What's in the set</h2>
<ul class="pp-facts">
<li><span class="pp-num d">3</span><span class="pp-lab">PDF ebooks, 8.5 x 11 in</span></li>
<li><span class="pp-num d">800+</span><span class="pp-lab">pages in all</span></li>
<li><span class="pp-num d">45</span><span class="pp-lab">chapters</span></li>
<li><span class="pp-num d">15</span><span class="pp-lab">fill-in worksheets</span></li>
</ul>
</section>

<section class="pp-sec">
<h2 class="d">The three books</h2>
<ol class="pp-ch">
<li><a href="/product/business-finance-cash-flow-made-clear/">Business Finance &amp; Cash Flow Made Clear</a>: the three financial statements, profit, cash flow, budgets and ratios.</li>
<li><a href="/product/pricing-profit-made-clear/">Pricing &amp; Profit Made Clear</a>: true costs, markup and margin, value-based and competitive pricing, subscriptions, discounts and price rises.</li>
<li><a href="/product/funding-investment-decisions-made-clear/">Funding &amp; Investment Decisions Made Clear</a>: the time value of money, loans and their true cost, how lenders decide, owner money and investors, payback, net present value and funding plans.</li>
</ol>
<p>Read them in this order if you're new to business finance. If you already know the basics, each book also stands on its own.</p>
</section>

<section class="pp-sec">
<h2 class="d">Who it's for</h2>
<p>Small business owners who want to understand their numbers, price with confidence and make sound funding decisions. People starting a business. Managers and students who want the whole money picture in one place.</p>
</section>

<section class="pp-sec pp-format">
<h2 class="d">Format and download</h2>
<ul class="pp-list">
<li>Three PDF ebooks, 8.5 x 11 inches, readable on a computer, tablet or phone.</li>
<li>You get a separate download link for each book after payment.</li>
<li>You can print them for your own personal use.</li>
<li>Up to 5 downloads per book.</li>
<li>Refunds are available within 7 days of purchase if none of the ebooks has been downloaded. See our <a href="/refund-policy/">refund policy</a>.</li>
</ul>
<p class="pp-note">These books are for general education and aren't legal, tax, accounting or investment advice.</p>
</section>

</div>

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

The facts grid leaves one card alone on its row. Changing it to three cards.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

**Claude asked:** "The Money Set" is built as a draft: $90, all three PDFs, three-book image and a description. Can I publish it?
- Yes, publish it: Then I fill in the Home and Bundles pages and link them to it
- Not yet: I leave it as a draft

**Claude asked:** How should the price look on the bundle page?
- $120 crossed out, $90 (Recommended): WooCommerce shows the $30 saving automatically (3 books x $40)
- Just $90

**Claude asked:** The Bundles page has room for two bundles, but you only have one. What should I do with the second empty card?
- Remove it (Recommended): Add it back when the next bundle is ready
- Keep it hidden for later

**Answer:** Yes, publish it

**Answer:** $120 crossed out, $90 (Recommended)

**Answer:** Remove it (Recommended)

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

Both pages are saved. Purging the cache and checking them.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

The "Funding & Investment" label touches the cover edge. Making the labels smaller.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

_[Claude used Bash]_

**Claude shared: Margin-and-Model-backup.zip**

The Money Set is live at /product/the-money-set/, priced at $90 with $120 crossed out.

- **Product:** buyers get a separate download for each of the three PDFs, up to 5 downloads per book. The page has a new three-book image and its own description.
- **Bundles page:** shows The Money Set with a "See the bundle" button. I removed the empty second card.
- **Homepage:** the Bundles section now names The Money Set and says it costs less than buying the books one by one. I didn't type a dollar amount, so prices only come from WooCommerce.
- I cleared the cache and checked all three pages. Margin-and-Model-backup.zip is updated with the new image and description files.

**Two things for you:**
- WooCommerce puts an olive "Sale!" badge on the bundle image. That's your theme's default style and doesn't match your colours. I can restyle or hide it if you want.
- The store still shows the "Coming soon" badge, so visitors can't see any of this yet. You can switch the store to live in WooCommerce → Settings → Site visibility.

[attachment: Margin-and-Model-backup.zip]

## Human

I want the name to show up not just the title like the cover I want

[attachment: 1796786675057_image.png]

## Assistant

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

I updated the three covers under "Browse our ebooks" so they match the real book covers. Each one now shows:
- **Margin & Model** across the top, where it used to say "M&M".
- **The full book title**, like "Business Finance & Cash Flow", where it used to show a short version.
- **"Made Clear"** in the same accent colour as the real cover: gold on Book 1, green on Book 2 and cream on Book 3.

I cleared the cache and checked the page, so the change is live.

The Bundles page still uses the old small covers. Do you want them changed to match?

## Human

the cut out between black and white looks weird smooth it or fix it pleade

[attachment: 1796786881840_image.png]

## Assistant

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used Bash]_

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used Bash]_

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

I can't reach your Chrome right now. Every try returns "Tabs cannot be edited right now (user may be dragging a tab)." I tried five times over about a minute and got the same error each time.

Usually something in Chrome is holding the tabs. To clear it:
1. Click once anywhere on an open page in Chrome to let go of any tab you might be holding.
2. If that doesn't work, close and reopen Chrome.

Then send me any message and I'll fix the shop page.

The fix: on /shop/, the dark footer starts right where the page content ends, with no space between them, so the "Margin & Model" logo sits right on the edge. I'll add space above the footer so the change from light to dark looks clean. I'll also check the other pages for the same problem.

## Human

try again

## Assistant

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

A site-wide CSS rule (`.mm { padding: 0 !important }`) is wiping out the footer's top spacing. I'll add a rule that brings the spacing back.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

I fixed the footer. The dark footer now has space above the logo, so the change from the light page to the dark footer looks clean.

A site-wide style rule was removing the footer's top spacing on every page, not only the shop. I added a rule that puts the spacing back: a bit more space on desktop and a little less on phones. I cleared the cache and checked the shop page, and it looks right.

The shop lists all four products, including The Money Set. They're in this order: Funding & Investment, Pricing & Profit, The Money Set, then Business Finance & Cash Flow. Do you want them in a different order, for example the books in reading order with the bundle last?

## Human

so what do I have to do next?

## Assistant

The store is almost ready to open. Here's what's left, in order.

**Before you open the store (you):**
1. **Get testimonials.** The homepage still shows placeholders like "[Testimonial 1 in the reader's own words]". Give the books to a few early readers and collect their real words. If you want to launch before you have them, I can hide that section for now.
2. **Do a test purchase.** Buy one book and the bundle yourself. Check that the payment goes through, that the download links arrive by email, and that all three PDFs download for the bundle. Then refund the order to yourself.
3. **Turn off "Coming soon."** Go to WooCommerce → Settings → Site visibility and choose Live. Only do this after steps 1 and 2.

**Small fixes I can do now (just say yes):**
- Change or hide the olive "Sale!" badge on the bundle.
- Put the shop in reading order: Book 1, Book 2, Book 3, then The Money Set.
- Match the small covers on the Bundles page to the new homepage covers.

**After launch:**
- Start your Facebook ads. The Money Set is the strongest offer to promote.
- Plan the next group of 3 to 5 books, picking topics that build on each other the way these three do.
- Before you start a new chat, ask me to update learn.md. I won't change it unless you ask.

My suggestion: say yes to the three small fixes, then do your test purchase.

## Human

test purchase all 3 of them and do any fixes you want

## Assistant

I can't pay with a card for you. That's a safety rule, and it applies to test cards on a live store too. Instead I'll create a $0 test order in the admin for all three books plus the bundle. That tests what matters: download access, the download links, and the order emails. I'll do the three fixes after that.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

All 6 downloads open as real PDFs. Checking that the download count goes down and that the emails went out.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

Reading order works. Checking the bundle badge and the Bundles page.

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

_[Claude used TaskUpdate]_

The test order went through: buyers get every download they paid for, and the store sends its emails. The three fixes are also live.

**Test order:** I couldn't put a card through, because safety rules stop me from entering payment details, even test cards on a live store. Instead I made a $0 order in the admin for all three books plus The Money Set:
- **Downloads:** all 6 links worked (one for each book, plus three for the bundle), and each one opened as the correct PDF.
- **Download limit:** each link went from 5 downloads left to 4 after one use, so the limit is working.
- **Emails:** the store sent three emails: "New order" to the store, and "Processing order" and "Completed order" to sultansaliu06@gmail.com. Check that inbox to see what a buyer receives.
- **Cleanup:** I moved the test order to the trash, so it won't count in your sales.

**Fixes now live:**
- **Shop order:** products now show in reading order: Book 1, Book 2, Book 3, then The Money Set.
- **Sale badge:** now a small orange "SALE" label instead of the olive circle.
- **Bundles page:** the small covers now match the homepage, with "Margin & Model", the full title and "Made Clear" in each book's accent colour.

**You still need to do one real purchase with your own card.** That's the only way to confirm WooPayments takes the money. Buy one book, then refund the order from WooCommerce → Orders. After that, collect testimonials or tell me to hide that section, and switch the store from "Coming soon" to Live.

## Human

add a check out our bundle to if fittable

[attachment: 1796787435266_image.png]

## Assistant

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

The hero already has a line under the buttons about the money set. I'm adding the bundle link to it.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__computer]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

I added a bundle link to the top of the homepage. It's live now.

The top section already had a line under the two buttons about your three newest books. That line now reads: "Our three latest releases form The Money Set: finance and cash flow, pricing and profit, and funding and investment. **See the three books** or **check out the bundle**." The new "check out the bundle" link goes to The Money Set's page.

I put it in that line because a third button would crowd the two you already have. I also changed "the money set" to "The Money Set" in the "Our three latest releases" section so the name matches the product everywhere.

## Human

on all the orders you made

[attachment: 1796787476749_image.png]

## Assistant

Those links stopped working because I moved the test order to the trash after testing it, and WooCommerce blocks downloads from trashed orders. Before that, all 6 links worked. I'm restoring the order now so you can try the links yourself.

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

I restored the test order, so the download links in your email work again. Reload that tab or click the link in the email again.

I checked all 6 links and each one opens its PDF. Each link counts against a limit of 5 downloads, and my checks used some of them, so each link has about 3 left. That's plenty for your test.

**About the error:** it was caused by my cleanup, not by the store. WooCommerce refuses downloads for any order that's in the trash. Real buyers won't hit this, because their orders stay as Completed.

The test order now shows in WooCommerce → Orders as Completed with a $0 total, so it adds nothing to your sales. When you're done testing, tell me and I'll move it back to the trash, or you can trash it yourself from that list.

## Human

so? and the files names are a no you gave me 3 bundles also

[attachment: 1796787603500_image.png]

[attachment: 1796787630590_image.png]

## Assistant

The downloads work: every link in the email opened the right PDF. You found two things that look wrong. One is a real problem I can fix, and the other is only how WooCommerce lays out the email.

**1. "3 bundles": you only got one.**
WooCommerce's email shows one row for each file. The Money Set has three files, so it gets three rows, all labelled "The Money Set." My test order had all three books *and* the bundle, which is why you got 6 rows and duplicate files like "(1)" and "(2)". Someone who buys only the bundle sees 3 rows, one for each book. I'll trash the test order when you're done with it.

**2. File names like "-2yruff": a real fix is needed.**
WooCommerce adds random letters to every file you upload for sale, so people can't guess the address and download for free. The file stays protected, but customers see that ugly name when the file downloads.

The fix is a one-line instruction that removes the random letters from the name the buyer sees. The file on the server keeps its protected name. Adding it means installing Code Snippets, a free and widely used plugin, and putting that one line in it. After that, buyers get clean names like "Pricing-and-Profit-Made-Clear.pdf".

Can I install Code Snippets and add the fix?

## Human

what are you going to do?

## Assistant

Here's exactly what I'll do. It takes about 2 minutes.

1. **Install Code Snippets.** I'll go to Plugins → Add New, search "Code Snippets" (the free one, used on millions of sites), then install and activate it.
2. **Add one snippet** called "Clean ebook download names", with this code:
   ```php
   add_filter( 'woocommerce_file_download_filename', function ( $name ) {
       return preg_replace( '/-[a-z0-9]{6}(?=\.pdf$)/i', '', $name );
   } );
   ```
   When someone downloads a book, this removes the random letters from the file name they save. For example, "Pricing-and-Profit-Made-Clear-**2yruff**.pdf" becomes "Pricing-and-Profit-Made-Clear.pdf".
3. **Test it.** I'll download all 3 books from the test order and check that the names come out clean.
4. **Trash the test order** afterwards.

**What I won't touch:** the files on your server, your products, prices, pages or the download security. The random letters stay on the stored file, so the address still can't be guessed. Only the name the buyer sees changes.

**To undo it:** turn the snippet off in Snippets → All Snippets, and everything goes back to how it is now.

Should I go ahead?

## Human

ok

## Assistant

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

The names come out clean. Moving the test order back to the trash.

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

Buyers now get clean file names. I tested all three books, and they downloaded as:
- Business-Finance-and-Cash-Flow-Made-Clear.pdf
- Pricing-and-Profit-Made-Clear.pdf
- Funding-and-Investment-Decisions-Made-Clear.pdf

The Money Set uses the same files, so its downloads get the same clean names.

**What changed:**
- Code Snippets (the free plugin) is installed and turned on.
- It has one snippet, "Clean ebook download names", which changes only the name buyers see. The files stay protected the same way they were before.
- To undo it, go to Snippets → All Snippets and switch that snippet off.

The test order is back in the trash, so the links in that email won't work anymore. That's expected.

**Left for you:** one real purchase with your own card (then refund it), testimonials (or tell me to hide that section), then switch the store from "Coming soon" to Live.

## Human

re test order now.

## Assistant

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

I made two new $0 test orders, both marked Completed. Their emails went to sultansaliu06@gmail.com:

- **Order #134, the three books:** the email shows 3 rows, one for each book.
- **Order #135, The Money Set only:** the email also shows 3 rows, all labelled "The Money Set", one for each book. This is exactly what a bundle buyer sees.

Each order sent 3 emails: "New order" to the store, and "Processing order" and "Completed order" to you. Open the "Completed order" emails and click each download link. The files should save with clean names, like "Pricing-and-Profit-Made-Clear.pdf". Each link works 5 times.

I didn't download anything this time, so all 5 downloads are still available on every link. I'll leave both orders alone until you tell me you're done, then I'll move them to the trash.

## Human

clean but you sent  multiple emails of which I can download the book from

## Assistant

Your file names are fixed. The extra emails come from how I made the test orders, and a real buyer won't get them.

**Why you got two emails per order:** I created each test order as "Processing" and then changed it to "Completed", and WooCommerce sends an email at each step. When a real buyer pays for an ebook, WooCommerce marks the order Completed right away, because there's nothing to ship. So a real buyer gets **one** email, "Completed order", with the download links.

**Extra links don't mean extra downloads.** Every email for the same order uses the same 5-download limit per book. If you download a book twice from one email and once from the other, that book has 2 downloads left. Nobody gets more than they paid for.

Your one real card purchase will confirm this: you should get only the "Completed order" email.

Should I trash test orders #134 and #135 now?

## Human

trash them and tell me what I have to do next

## Assistant

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

I moved test orders #134 and #135 to the trash. The only order left is #89, marked Completed. I didn't make that one in this chat, so it's probably from an earlier test. Check it in WooCommerce → Orders before you launch.

**What you need to do next, in order:**

1. **Make one real purchase.** Buy one book with your own card on marginandmodel.com. Check that the payment goes through and that you get one "Completed order" email with a working download link. Then go to WooCommerce → Orders, open that order and click Refund. This is the only test I can't do for you.
2. **Sort out the testimonials.** The homepage still shows placeholders like "[Testimonial 1…]". Either send me real quotes from early readers, or tell me to hide that section for now.
3. **Go live.** Go to WooCommerce → Settings → Site visibility, choose Live and save. Do this only after steps 1 and 2.
4. **Start ads.** Promote The Money Set on Facebook as your main offer.
5. **Before your next chat,** ask me to update learn.md so the next chat knows everything we did here.

## Human

yes delete 89 it was an older test and do I have to make a real purchase

## Assistant

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

I moved order #89 to the trash, so your orders list is now empty. Trashed orders can be restored. WooCommerce clears its trash on its own after a while, so you don't need to empty it.

**Do you have to make a real purchase?** You don't have to, but test checkout once before you go live. If card payments are broken, you won't find out until a real customer's payment fails and you lose that sale.

You can test without spending money, using WooPayments test mode:

1. Go to **Payments → Settings** in your WordPress menu and turn on **Test mode**. Save.
2. On your store, buy one book. At checkout, use WooPayments' test card: **4242 4242 4242 4242**, any future date such as 12/30, and any 3-digit code. No real money moves.
3. Check that you get one "Completed order" email and that the download works.
4. Go back to **Payments → Settings**, turn **Test mode off** and save. Don't skip this. If you leave test mode on, real customers can't pay.
5. Tell me and I'll trash that test order.

The other option is a real $40 purchase followed by a refund. That also tests your real card connection, but the card fee (about $1.50) usually isn't returned.

I can't do either one for you, because typing card numbers into a live store, even test cards, is off-limits for me.

## Human

Express checkouts: Apple Pay domain verification failed. [Learn more](https://woocommerce.com/document/woopayments/payment-methods/apple-pay/#button-does-not-appear).
Please check the [logs](https://marginandmodel.com/wp-admin/admin.php?page=wc-status&tab=logs) for more details on this issue. Debug log must be enabled under Advanced settings to see recorded logs. test order worked so trash that also

## Assistant

_[Claude used mcp__claude-in-chrome__tabs_context_mcp]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__navigate]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__javascript_tool]_

_[Claude used mcp__claude-in-chrome__tabs_close_mcp]_

I moved your test order #136, the one that completed, to the trash. I also trashed #137, a failed checkout attempt from about 3 minutes later. Your orders list is empty again.

Turn **Test mode off** in Payments → Settings if you haven't already. With it on, real customers can't pay.

**The Apple Pay warning won't stop sales.** Card payments worked in your test. The warning means only that the Apple Pay button can't show on iPhones and Macs yet. Buyers can still pay by card, and with Google Pay if you have it turned on.

**Cause:** Apple checks for a small file on your site to confirm the domain is yours. That address currently gives a "page not found" error. On top of that, Apple's check can't see your site while the store is set to "Coming soon."

**Fix, after you go live:**
1. Go to **Payments → Settings**, find **Express checkouts**, turn **Apple Pay** off, save, then turn it back on and save.
2. That makes WooPayments try the domain check again. If the warning is still there after that, tell me and I'll look at the logs with you.

Your next steps are the same as before: testimonials (or tell me to hide that section), then switch to Live, then fix Apple Pay with the steps above.

## Human

make a new learn.md and send anything I have to send to go into a new chat

## Assistant

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude created `learn.md`**

```markdown
# Margin & Model: Project Summary (as of Dec 8, 2026, late)

## 0) START HERE

**All three money-set books and the bundle are live on the store (the store itself is still in Coming soon mode).** Book 3 was written, checked and published on Dec 8. The $90 bundle "The Money Set" was created and published the same night. Test checkout worked.

**What the next chat is likely to do (ask the owner which):**
- (a) Launch tasks (section 13): testimonials or hide that section, switch Coming soon to Live, fix Apple Pay, ads.
- (b) Plan the next batch of 3 to 5 books (section 2, "Next batch"). Same pipeline and rules as Books 1 to 3.

**First steps every chat:**
1. Load the caveman and humanizer skills with the Skill tool (owner preference, every chat). Book prose stays in full, plain sentences for beginners; no em dashes, no not-X-but-Y, no staged openers or aphoristic closers.
2. If book work is needed: the owner attaches Margin-and-Model-backup.zip. Unzip into an empty folder, move `book`, `book2`, `book3` to /home/claude. Copy fonts: `mkdir -p /root/.fonts/mm && cp /home/claude/book2/fonts/Schola-*.ttf /root/.fonts/mm/ && fc-cache -f`.
3. Check a book builds: `cd /home/claude/book3/build && python3 figs.py && python3 build.py`. Expect 287 pages ("front 11 body 274"). Every `checks/*_check.py` prints ALL PASS. (Book 2: 272 pages, "front 11 body 259".)
4. A new book starts from a copy of `book3` with its content stripped (keep cover.html, endpage.html, front pages, plan.json, build helpers, checks/RULES.md; carry over book1_facts.md, book2_facts.md and Book 3's book_facts.md renamed book3_facts.md; start an empty book_facts.md).
5. Store work: Claude in Chrome on the owner's Chromebook, logged into wp-admin (section 8).
6. The owner watches usage limits. Keep chat replies brief. Ask all open questions in one message.

## 1) Book 3 (finished Dec 8)

- **Funding & Investment Decisions Made Clear.** Subtitle: "How to raise money for a business and decide which spending will pay for itself." Topic line: Loans · Investors · Returns · Payback.
- 287 real pages (site says "230+ pages"). 5 units, 15 chapters, 75 tables (63 in chapters, 12 in appendices), 18 figures, 161 glossary terms, 195 index entries, 5 worksheets. Interior accent #B83A1E (darker vermilion). PDF about 2.97 MB: book3/out/Funding-and-Investment-Decisions-Made-Clear.pdf (not in the zip; the live copy is on the store).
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
| 3 | Funding & Investment Decisions Made Clear | 119 | 287 / "230+ pages" | Vermilion #E4572E ground, ink text, cream accent |
| Bundle | **The Money Set** (all three) | 123 | "800+ pages across 45 chapters" | three-book image |

- Core idea of the set (owner asked): the money side of a business, in order. Read the numbers (Book 1), earn money (Book 2), grow it (Book 3).
- Next batch (later): Team Leadership & Management, Sales Strategy & Closing, Marketing Positioning & Messaging, Competitive Strategy & Advantage Made Clear. Old covers need new colours. Pick topics that build on each other, like the money set.
- Later topic ideas: negotiation, decision-making, project management, productivity, business communication, change management, customer service.

### Prices
- Single ebook **$40**. The Money Set: regular $120, sale $90 (WooCommerce shows $120 crossed out; owner chose this).
- Never call any book "best-selling". Prices only shown by WooCommerce, never typed into page text.

### Dropped (do not use)
Old 5-book lineup and its bundles ($75, $95). Old personal-finance Book 1 draft. Title styles "___, Broken Down", one-word titles, "___ Explained". Bundle name "How To: Money" (owner asked; rejected as sounding like personal finance and too casual).

## 3) Competitor: business-explained.com
About 70 "___ Explained" ebooks at $39 (crossed-out $49), $99 all-products deal, fake countdowns. Copy the model only. Never copy their brand, title word, cover look, fake countdowns or fake "was" prices. Never name or attack competitors on the site.

## 4) Key decisions
- **Platform:** WordPress + WooCommerce + Twenty Twenty-Four (block theme). Kadence installed but inactive.
- **Hosting:** SiteGround GrowBig, paid 12 months ($47.88), renews $29.99/mo Nov 2027. Max upload 256 MB. Domain at Spaceship, nameservers ns1/ns2.siteground.net.
- **Payments:** WooPayments only (v11.3.0), no PayPal. Card checkout tested Dec 8 in WooPayments test mode: worked. Owner must make sure **Test mode is OFF** (Payments → Settings) before launch. Afterpay/Klarna message shows under prices.
- **Refunds:** within 7 days, only if not downloaded, must include feedback, reply in 2 to 3 business days.
- **Downloads:** 5 per file per purchase, never expire, printing for personal use allowed, emailed as a link (never the PDF).
- **Forms:** Contact Form 7. Launch list stored with Flamingo; send one launch email by hand from hello@.
- **Sales tax:** WooCommerce taxes off for now. Have an accountant confirm before launch.
- **Cloudflare:** add before launch (free), then test email.
- **Launch plan:** ads after launch at about $10 to $20 a day, mostly Facebook, The Money Set as the main offer. Ad budget about $1,020, keep $100 to $200 as buffer.
- **Marketing skills** (github.com/coreyhaines31/marketingskills): not added. If used: only copywriting, copy-editing, product-marketing, offers, pricing, launch, ads, ad-creative, seo-audit, schema, emails. Our rules win.
- **AI disclosure:** no US law requires it on our store. Nothing in the books or site mentions AI. Never claim the books are written by hand or by a human author.

## 5) Email
- SiteGround email. **hello@marginandmodel.com** public (support, contact and refund forms; store emails come from it). **admin@marginandmodel.com** private (WordPress notices, launch list).
- Owner's Gmail (sultansaliu06@gmail.com) is the WordPress login, not a store address.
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
- **Page-count rule:** site shows real page count minus 50, rounded down to a round number. Wording picked per book and used everywhere for that book: Book 1 "350+ pages", Book 2 "220+ pages", Book 3 "230+ pages", bundle "800+ pages" (in its description "Over 800 pages").
- **Small HTML covers** (shelf, Bundles page, homepage `#home-latest`): show "Margin & Model" at the top and the full title with "Made Clear" on its own line in the book's accent colour (Book 1 #E9C46A, Book 2 #2F5D50, Book 3 #F3F1EC). Owner asked for this Dec 8 ("like the cover"). Never "M&M" plus a short title.
- **Batches wording:** Home and About say "We publish our books in batches of three to five, so each one gets the attention it needs."

## 7) Site status (Dec 8)
- Whole site still in **Coming soon** mode (WooCommerce → Settings → Site visibility). Only logged-in admins see it. Watch woocommerce_store_pages_only: must be "no".
- Pages live: Home, Shop, Cart, Checkout, My account, About, Contact, FAQ, Bundles, Request a refund, Privacy, Refund policy, Terms, Disclaimer.
- **Products** (all simple, virtual, downloadable, category Finance 27, 5 downloads, never expire, reviews off, five empty outline stars under the price via CSS):
  - **81 Book 1**, featured. Image media 103. Description source book/site/product1-description.html + product1.css.
  - **105 Book 2**, not featured. Image media 106. Description book/site/product2-description.html.
  - **119 Book 3**, published Dec 8, /product/funding-investment-decisions-made-clear/, not featured. Image media 118 (book/site/mockup/book3-mockup.jpg, spine #E4572E, text #16181B). PDF in woocommerce_uploads, named "Funding & Investment Decisions Made Clear (PDF)". Description book/site/product3-description.html (full JSON in p3body.json): facts 230+, 15, 75 tables, 18 charts, 161 terms, 5 worksheets; feature panel "What a loan really costs" with bars Bank 7.5%, With fee 8.36%, Dealer 12.34% (15 `<span>` tags; restore by REST PUT if an editor click strips them).
  - **123 The Money Set**, published Dec 8, /product/the-money-set/. Regular $120, sale $90. Downloads: the same three PDF files as products 81, 105, 119. Image media 122 (book/site/mockup/set-mockup.jpg, three fanned books, built from mock3.html). Description book/site/bundle-description.html: 3 facts cards (3 PDF ebooks; 800+ pages across 45 chapters; 15 fill-in worksheets), the three books with links, reading order, who it's for, format and download, refund line "if none of the ebooks has been downloaded". Menu order 4.
  - Shop order (menu_order): Book 1 = 1, Book 2 = 2, Book 3 = 3, bundle = 4. Shop shows reading order.
- **Homepage (page 23):**
  - Hero: three-book stack (not links). Line under the buttons: "Our three latest releases form The Money Set: finance and cash flow, pricing and profit, and funding and investment. See the three books or check out the bundle." ("check out the bundle" links to /product/the-money-set/.)
  - `#home-latest` "Our three latest releases", sub-line "Together they make The Money Set: ...". All three columns have cover links, description, spec line and "Get the ebook". Book 3 spec: "PDF ebook · 230+ pages · 15 chapters · 5 worksheets".
  - "Browse our ebooks" shelf: all three link to their products; covers in the full-title style (section 6).
  - `#home-bundles`: text "Buy related titles together in one checkout. The Money Set gets you all three of our money books, on finance, pricing and funding, for less than buying them one by one." Front cover reads "The Money Set". Button "See the bundles" to /bundles/.
  - Still placeholders: "What early readers say" testimonial cards ("[Testimonial 1 in the reader's own words]" etc.). Hide at launch if no real quotes.
- **Bundles page (50):** one card only (second empty card removed): three small covers (full-title style, Margin & Model 11px, title 14px), "The Money Set", description, button "See the bundle" to the product. No price typed.
- **CSS added Dec 8** (end of Additional CSS, global styles post 35):
  - `footer.mm{padding:104px 0 48px!important}` and on phones `72px 0 40px`. Reason: the rule `.mm{...padding:0!important}` was wiping the footer's top padding, so the dark footer started right at the content edge.
  - Sale badge: `.onsale` restyled as a small vermilion pill with ink text reading "SALE" (text hidden, shown with ::after).
- **Plugin added Dec 8:** Code Snippets (free, v4.2.0). Snippet 5 "Clean ebook download names": filter `woocommerce_file_download_filename` strips WooCommerce's random 6-character suffix (e.g. "-2yruff") from the name buyers save. Stored files keep the suffix (security). Tested: Business-Finance-and-Cash-Flow-Made-Clear.pdf, Pricing-and-Profit-Made-Clear.pdf, Funding-and-Investment-Decisions-Made-Clear.pdf. Undo: Snippets → All Snippets, switch off.
- **Orders:** all test orders trashed (89, 129, 134, 135, 136, 137). Orders list is empty.
- **Apple Pay:** WooPayments shows "Apple Pay domain verification failed". /.well-known/apple-developer-merchantid-domain-association returns 404 (WordPress page); visiting Permalinks and purging cache did not fix it. Also Apple cannot verify while the site is in Coming soon. Plan: after going Live, Payments → Settings → Express checkouts, turn Apple Pay off, save, on, save. If still failing, check WooCommerce → Status → Logs (enable debug log under Advanced settings). Cards (and Google Pay if on) work meanwhile.
- Cleanup: media 91 (old PDF) unused, can be deleted.
- Google Search Console connected. Plugins: WooCommerce, WooPayments, Contact Form 7, Flamingo, Code Snippets, SiteGround tools.

## 8) Where things live
- **Site CSS:** Appearance > Editor > Styles > Additional CSS (global styles post 35). By REST: GET `/wp-json/wp/v2/themes?status=active` → `_links['wp:user-global-styles'][0].href` (post 35) with `context=edit`, append to `styles.css`, POST back `{styles}`.
- **Pages:** one Custom HTML block each, "Page No Title" template. IDs: Home 23, About 16, Contact 17, FAQ 45, Bundles 50, Request a refund 46, Terms 47, Disclaimer 48, Refund policy 11, Shop 7, Cart 8, Checkout 9, My account 10.
- **Editing by Claude:** Claude in Chrome, logged into wp-admin. Open a new tab on /wp-admin/ first. REST nonce: `await (await fetch('/wp-admin/admin-ajax.php?action=rest-nonce')).text()`. Pages `/wp-json/wp/v2/pages/<id>?context=edit`, products `/wp-json/wc/v3/products/<id>`, orders `/wp-json/wc/v3/orders/<id>` (DELETE without force = trash), media `/wp-json/wp/v2/media/<id>`, plugins `/wp-json/wp/v2/plugins` (POST `{slug,status:'active'}` installs), snippets `/wp-json/code-snippets/v1/snippets`. Edit page HTML by parsing content.raw with DOMParser, then `doc.body.innerHTML`; re-add the leading `<!-- wp:html -->\n` that DOMParser drops (the closing comment survives). Then purge: fetch the admin bar "Purge SG Cache" link href.
- **Browser-tool limits:** JS output cut after about 1,100 characters; replace `?`, `&`, `=`, `%` before returning text. If Chrome says "Tabs cannot be edited right now", the owner has to click inside Chrome (or restart it); stop after 2 to 3 tries and tell them.
- **Uploads:** images via upload.php (find the hidden file input with the find tool) + file_upload (file must be in /home/claude, max 3.8 MB per call). **Product PDF:** product edit page → Downloadable files → `jQuery('.downloadable_files a.insert').trigger('click')` then trigger `.upload_file_button` → file_upload on the modal's hidden input → "Insert file URL" → Update. For a bundle, reuse existing download file URLs from the book products by REST (no upload needed).
- **Publishing a product:** Dec 8 a REST PUT `{status:'publish'}` worked for product 123 after the owner's OK. Earlier the classifier had blocked it; the Publish button on the edit page also works. Always get the owner's explicit OK first. Set featured only if the owner asks.
- **Warning:** Save Draft / Publish / Update on the product edit page strips `<span>` tags from the long description. After any click there, re-PUT the description by REST.
- **Test orders:** create by REST with line items at `subtotal:'0', total:'0'`, status processing then completed; check `/wc/v3/customers/<id>/downloads` and fetch each download_url (should return application/pdf). Trash afterwards. Trashed orders' links show "Invalid order". Claude must never type card numbers (even test cards on the live site); the owner runs card tests (WooPayments test mode card 4242 4242 4242 4242, any future date, any CVC).
- **Design canvases:** covers and closing pages: https://claude.ai/artifact/Rn9pZjgjjC8nVrxjQVCivc. Website design: https://claude.ai/artifact/2WVJeqhpkHXtYs3b8Z93tb. Clickable preview: https://claude.ai/artifact/GcYpQDov1VPF7XZEZVXuFZ.
- **3D product mockups:** book/site/mockup/mock.html + render.sh. Render the cover (`pdftoppm -r 200 -f 1 -l 1 -png <book.pdf> coverN`, or print src/cover.html with headless Chrome then pdftoppm), then `./render.sh coverN.png "<spine>" "<spine text>" "<title>" bookN-mockup.jpg`. Multi-book image: mock3.html (three books fanned, covers cover1.png, cover2-001.png, cover3-001.png); screenshot with headless Chrome at 2000 x 2000.
- Screen recordings: owner can attach .webm; read frames with ffmpeg.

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

**Book 3 (Funding & Investment Decisions):** see section 1.

Running examples (fictional; full figures in the facts files): Sam's coffee cart, Maria's design studio, Rosa's Hearth Bakery, Ledgerly, Cobalt & Thread (Priya), Cedar Joinery, Ridgeway Print, Harbor Lighting (Dev), Northgate Supply, Tidewell (Amara, Book 3 startup).

## 13) Next steps
1. **Testimonials:** give free copies to early readers and collect real quotes (with the free-copy line), or ask Claude to hide the "What early readers say" section.
2. **Check WooPayments Test mode is OFF** (Payments → Settings).
3. Optional before launch: accountant on sales tax; Cloudflare (free), then test hello@ and admin@; WooPayments support for checkout branding (icon media 56, colours #16181B / #E4572E); delete media 91.
4. **Go Live:** WooCommerce → Settings → Site visibility → Live. Check the store in an incognito window.
5. **Apple Pay:** after Live, toggle Apple Pay off and on (section 7). Check logs if it still fails.
6. **Ads:** Facebook, $10 to $20 a day, lead with The Money Set. Email launch-list signups by hand from hello@.
7. **Next batch of books:** owner picks 3 to 5 related topics; then outline, cover colours, and the Book 3 pipeline.

```

_[Claude used Bash]_

_[Claude used Bash]_

That dash is inside a command, so it stays. Sending the files.

**Claude shared: learn.md, Margin-and-Model-backup.zip**

The new learn.md and a fresh Margin-and-Model-backup.zip are ready to download. To start the new chat, attach both files and write what you want to do. For example:
- "Read learn.md. I want to finish the launch tasks."
- "Read learn.md. I want to plan the next batch of books."

**learn.md** keeps everything from the old summary and adds this chat:
- Book 3's facts and contents.
- Book 3's product and The Money Set bundle.
- The homepage, Bundles page and shop changes.
- The footer and Sale badge fixes.
- The Code Snippets file-name fix.
- The test results.
- The Apple Pay issue.
- An updated next-steps list.

**Margin-and-Model-backup.zip** holds all three book folders plus the store files: mockups, product descriptions and the bundle image. The finished PDFs aren't in it. They're already on your store, and the book folders can rebuild them.

[attachment: learn.md]

[attachment: Margin-and-Model-backup.zip]

## Human

did Funding and investment decisions cover the stock market

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Barely. Book 3 is about raising money for a business and deciding which spending pays off. It isn't about investing in the stock market. The stock market comes up in only two places, both in chapter 8, "Selling a Share to Investors":

- **How investors get their money back:** one option is selling their shares, "for a few businesses that grow very large, on a public stock market."
- **Securities law:** registering a share offering with the SEC is costly, and it's "mainly used by companies selling shares to the public on a stock exchange." Small businesses raise money privately using exemptions instead.

The stock market also appears once as a wrong answer in a chapter 8 quiz question.

**What it doesn't cover:** how stocks work, buying and selling shares, IPOs (when a company first sells shares to the public) in any depth, index funds, valuing public companies, or market returns. Market returns were left out on purpose, because of the rule against numbers that change over time.

The stock market could be its own book in a later batch, for example "Stock Market & Investing Made Clear". The timeless ideas there would be how shares and exchanges work, risk and return, spreading money across many investments, costs and fees, and reading a company's results. It wouldn't include current returns or stock tips.

## Human

what does it cover

## Assistant

Book 3 teaches two things: how to raise money for a business, and how to tell whether a purchase or project will pay for itself. It has 5 units and 15 chapters.

**Unit 1: Money Today and Later**
1. Why Money Has a Time Value: why $10,000 now is worth more than $10,000 in three years (lost chances to use the money, risk, inflation).
2. Interest and Compounding: simple vs compound interest, and why a quoted rate and the true yearly rate can differ.
3. Present and Future Value: converting future money into today's dollars and back, including regular payments like a lease.

**Unit 2: Borrowing**

4. Business Loans and How They Are Repaid: term loans, lines of credit, equipment loans, government-backed loans, and repayment schedules.
5. The True Cost of Borrowing: fees, how to compare loan offers, and leasing vs buying.
6. How Lenders Judge a Business: what lenders look at, whether the business earns enough to cover its loan payments, collateral, personal guarantees, and loan conditions.

**Unit 3: Owner Money and Investors**

7. Owner Money and Self-Funding: the owner's own money, reinvested profit, and money from friends and family (as a loan or a share, always with written terms).
8. Selling a Share to Investors: angel investors, what the company is worth before and after the investment, how founders' shares shrink, and the basic securities-law rules.
9. Debt or Equity: Choosing the Mix: the cost of each, who keeps control, convertible notes and SAFEs (ways to invest now and get shares later), and risk.

**Unit 4: Judging an Investment**

10. Payback and Return on Investment: how fast a purchase pays for itself.
11. Net Present Value: whether a project earns more than it costs, in today's dollars.
12. Internal Rate of Return and Comparing Projects: ranking projects when money is limited, and testing "what if" scenarios.

**Unit 5: Funding Plans**

13. Matching Funding to the Need: short-term money for short needs, long-term money for long needs, and seasonal cash gaps.
14. Forecasting and Writing a Funding Request: building the numbers and writing the request a lender or investor reads.
15. Reviewing Results After the Money Is Spent: actual results vs plan, keeping to loan conditions, and refinancing.

**Back of the book:** sample data sets, 5 fill-in worksheets (money now vs later, comparing loan offers, checking a loan is affordable, judging a project, planning your funding), answers to every question, a glossary of 161 terms, official sources and an index.

The same small businesses run through every chapter (a bakery, a coffee cart, a startup and others), so each idea is shown with worked numbers.

## Human

what's the name

## Assistant

The full title is **Funding & Investment Decisions Made Clear**.

The subtitle on the cover is "How to raise money for a business and decide which spending will pay for itself."

## Human

isnt that a bad name for the book

## Assistant

It isn't a bad name, but it has one real weakness, and your question shows it.

**What works:**
- It follows the series pattern of two topics plus "Made Clear", like "Pricing & Profit Made Clear".
- "Funding" says clearly that the book is about raising money for a business.

**What doesn't:**
- **"Investment" sounds like the stock market.** Most people hear "investment" and think of stocks and funds. You read it that way yourself, so buyers will too. In this book, "investment" means a business spending money on something like a new oven and checking whether it pays off.
- **"Decisions" makes it long** without telling the reader anything new.

**Alternatives:**
- **Business Funding & Returns Made Clear**: short, about business, and "returns" covers payback and whether spending pays off.
- **Raising Money & Spending Wisely Made Clear**: the plainest for beginners, and fits the set's idea of read the numbers, earn, then grow.
- **Business Loans & Investors Made Clear**: the clearest about the funding half, but it drops the half on judging spending (Unit 4).

I'd pick **Business Funding & Returns Made Clear**.

**What a rename involves:** the cover, closing page, running headers and PDF file name; the product page, link address and 3D image; the bundle image and description; and the homepage and Bundles page. It's about an hour of work. The store isn't live yet, so now is the cheapest time to do it.

Do you want to rename the book, and if so, to which name?

## Human

Yeah make a new learn.md so I can do this in a chat where my limit is not draining fast

## Assistant

_[Claude used Edit]_

_[Claude used Bash]_

**Claude shared: learn.md, Margin-and-Model-backup.zip**

I updated learn.md, and it's ready to download with Margin-and-Model-backup.zip. Nothing in the book folders changed today, so the zip has the same contents as last night's.

Renaming Book 3 is now the first job in learn.md. The new chat will:
1. Ask you to pick the new name. The options are Business Funding & Returns Made Clear (my pick), Raising Money & Spending Wisely Made Clear, Business Loans & Investors Made Clear, or your own.
2. Rename the book everywhere: the book itself (cover, closing page, title pages, file name), the product page and its 3D image, the bundle image and description, and the homepage and Bundles page. It will also replace the PDF buyers download.

I also added the stock market book as an idea for a later batch.

To start, attach both files and write: "Read learn.md and start the Book 3 rename."

[attachment: learn.md]

[attachment: Margin-and-Model-backup.zip]
