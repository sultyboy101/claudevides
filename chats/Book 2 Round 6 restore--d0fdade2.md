# Book 2 Round 6 restore

## Human



[attachment: learn.md]

[attachment: Pricing-and-Profit-Made-Clear-ch1-9.pdf]

[attachment: Margin-and-Model-backup.zip]

## Assistant

_[Claude used Skill]_

_[Claude used Skill]_

Continuing Book 2 with Round 6: restore the backup, rebuild and run the checks, then write Ch 10.

_[Claude used Bash]_

_[Claude used Bash]_

Build matches: 142 pages, all checks pass. Reading the facts files and the rules before writing.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch10_check.py`**

```python
def eq(a,b,m): assert abs(a-b)<0.006,(m,a,b); print("ok",m,a)
r=lambda x,n=2: round(x+1e-9,n)
# 10.1 Hearth granola
shelf=10.00; ingr=2.10; bag=0.40; var=ingr+bag; eq(var,2.50,"var"); card=0.20
eq(r(shelf-var-card),7.30,"shop cm")
gm=0.35; dm=0.20
gp=shelf*(1-gm); eq(gp,6.50,"grocer pays"); eq(r(gp-var),4.00,"grocer cm"); eq(r(shelf-gp),3.50,"grocer keeps")
dp=gp*(1-dm); eq(r(dp),5.20,"distributor pays"); eq(r(dp-var),2.70,"dist cm"); eq(r(gp-dp),1.30,"dist keeps")
eq(r(var+2.70+1.30+3.50),10.00,"split")
eq(r(dp/shelf*100,1),52.0,"Hearth share"); eq(r((1-dp/shelf)*100,1),48.0,"layers share")
eq(r(3.50/6.50*100,1),53.8,"grocer markup"); eq(r(1.30/5.20*100,1),25.0,"dist markup")
eq(r(1/(0.65*0.8),3),1.923,"multiplier")
# Sam pastry (ch9): buys 2.00 sells 3.50
eq(r(1.50/3.50*100,1),42.9,"Sam margin"); eq(r(1.50/2.00*100,1),75.0,"Sam markup")
# 10.3 cost rise 0.52 passed on
newp=5.20+0.52; eq(newp,5.72,"new Hearth price"); eq(r(0.52/5.20*100,1),10.0,"10% rise")
ng=newp/0.8; eq(r(ng),7.15,"new dist price"); ns=ng/0.65; eq(r(ns),11.00,"new shelf")
eq(r(ng-newp),1.43,"dist keeps new"); eq(r(ns-ng),3.85,"grocer keeps new"); eq(r(0.52+0.13+0.35),1.00,"split of $1")
eq(r(2.70-0.52),2.18,"absorb cm")
# 10.4 volumes
shop=150*7.30; eq(shop,1095,"shop"); loc=200*4.00; eq(loc,800,"local"); eq(shop+loc,1895,"now")
dist=800*2.70; eq(dist,2160,"dist"); packer=1000; eq(dist-packer,1160,"gain"); eq(1895+1160,3055,"total with")
eq(r(1000/2.70,1),370.4,"BE bags") # 371
# 10.5 chain discount
eq(r(50*0.6*0.9),27.00,"chain"); eq(r((50-27)/50*100),46.0,"chain %")
# CYU
eq(r(24*0.6*0.85),12.24,"cyu maker"); eq(r((1-0.6*0.85)*100),49.0,"cyu combined")
eq(r(1/(0.6*0.85),2),1.96,"cyu mult")
eq(r(80*0.7*0.9),50.40,"cyu chain"); eq(r((80-50.40)/80*100),37.0,"cyu chain %")
# MCQ
eq(40*0.7,28,"m1"); eq(r(20*0.6*0.75),9.00,"m2"); eq(r(2/(0.8*0.5)),5.00,"m3")
eq(r(100*0.7*0.8),56,"m5"); eq(r(100-56),44,"m5 %")
eq(r(8/12*100,1),66.7,"m6 markup"); eq(r(8/20*100),40,"m6 margin")
eq(1800/3,600,"m8")
# SA
eq(r(15*0.6*0.8),7.20,"sa1 maker"); eq(r(7.20-3.20),4.00,"sa1 cm"); eq(r(15-3.20-2.50),9.30,"sa1 direct")
eq(r(4000/9.30,1),430.1,"sa1 replace")
eq(r(0.60/(0.6*0.8)),1.25,"sa2 shelf rise"); eq(r(4.00-0.60),3.40,"sa2 absorb")
# BIP Harbor dealer
price=180; landed=95; eq(price-landed,85,"direct GP")
dealer=price*(1-0.25); eq(dealer,135,"dealer pays"); eq(dealer-landed,40,"dealer GP")
eq(600*40,24000,"dealer GP yr"); eq(100*85,8500,"lost direct"); eq(24000-8500,15500,"net")
eq(r(8500/40,1),212.5,"BE dealer") # 213
d30=price*0.70; eq(d30,126,"30% dealer"); eq(600*(126-95),18600,"30% GP"); eq(18600-8500,10100,"30% net")
pbe=95+8500/600; eq(r(pbe),109.17,"BE price"); eq(r((1-pbe/180)*100,1),39.4,"BE dealer margin")
eq(r(600/6*95),9500,"stock"); eq(r(600*135/6),13500,"receivables"); eq(9500+13500,23000,"cash tied")
print("ALL PASS ch10")

```

_[Claude used Bash]_

**Claude created `ch10.md`**

```markdown
@chapter 10 | Pricing Through Channels
@unit 3
@intro
Many products pass through other businesses before they reach the person who uses them. A maker may sell to a distributor, which sells to shops, which sell to customers. Each of these businesses buys at one price and sells at a higher one, and the gap pays for its work. The route a product takes from maker to customer is its **channel**, and every layer in it takes a share of the final price.

This chapter shows how to work out the price at each step, backward from the shelf price or forward from the maker's cost. It explains why the margins of two layers do not simply add up, why a small cost rise at the maker becomes a larger rise on the shelf, and how to decide whether selling through a channel is worth what it costs. It follows Rosa as she decides how to sell Hearth Bakery's granola, and Dev as a dealer offers to sell Harbor Lighting's fixtures.
@endintro

By the end of this chapter you will be able to:

- describe the common channels from maker to customer and what each layer does for its share;
- work back from a shelf price to the price each layer pays, and explain why channel margins multiply;
- work forward from a maker's price to the shelf price, and show how a cost rise grows on the way;
- compare the contribution from selling direct with selling through a channel, and find the volume a channel must reach to pay;
- read trade and chain discounts, and state the lasting legal principles on suggested retail prices.

## 10.1 How Products Reach Customers

::: box kq
What routes can a product take from the maker to the customer, and what does each business along the way do for its share?
:::

A product can reach its final customer in three common ways:

- **Direct.** The maker sells straight to the customer, in its own shop, online or through its own sales staff.
- **Through a retailer.** The maker sells to shops, and the shops sell to customers. A **retailer** is a business that sells to the final customer.
- **Through a distributor and a retailer.** The maker sells to a **distributor**, also called a **wholesaler**, which buys in quantity from many makers and sells to many retailers or business customers. Northgate Supply, from Book 1 and chapter 6, is a distributor of this kind.

Each layer earns its share by doing work the maker would otherwise have to do or could not do at all. A retailer provides the shelf space, the customers who walk in and the staff who serve them. A distributor holds stock near the stores, delivers small orders, collects payment from hundreds of customers and has sales staff who already call on those stores. A small maker would need years to build those links itself.

### Hearth's Granola

Rosa has started making granola at Hearth Bakery. A 12-ounce bag costs $2.10 in oats, nuts and honey and $0.40 for the bag and label, a variable cost of $2.50. She sells it in her shop for $10.00, where a card fee of $0.20 a bag (a set amount, to keep the arithmetic simple) leaves a contribution of $7.30.

Four local grocers already stock the granola. Each sells it at $10.00 and wants a 35% margin, so Rosa sells it to them at $6.50, a contribution of $4.00. The driver who delivers bread to cafés drops it off, and the grocers pay by invoice. Now a regional distributor that supplies grocery stores across the area offers to carry the granola. It would sell to stores at $6.50, like Rosa does, and keep a 20% margin, paying Rosa $5.20 a bag, a contribution of $2.70.

::table Table 10.1 | Hearth's granola: where the $10.00 shelf price goes, by channel
cols: l | n | n | n
head: | Hearth's shop | Through a local grocer | Through a distributor and a grocer
row: Shelf price paid by the customer | $10.00 | $10.00 | $10.00
row: Kept by the grocer | | $3.50 | $3.50
row: Kept by the distributor | | | $1.30
sub: Price Hearth receives | $10.00 | $6.50 | $5.20
row: Hearth's variable cost | $2.50 | $2.50 | $2.50
row: Card fee | $0.20 | | 
total: Hearth's contribution per bag | $7.30 | $4.00 | $2.70
src: Source: Hearth Bakery, a fictional business. Grocers' margin 35%; distributor's margin 20%; both on their own selling price.
::end

::figure fig10_1

Each layer lowers what Hearth keeps from a bag. A sale through the distributor earns Hearth $2.70, a little over a third of what the same bag earns in her shop. Section 10.4 shows why a channel can still be the better choice: it can sell far more bags than Hearth could sell alone.

::: box cyu
1. Name a product you bought recently from a shop. Through which layers do you think it passed before it reached the shelf?
2. What does a distributor do that a small maker selling to 40 grocery stores would find hard to do itself?
3. Why does the grocer's $3.50 a bag not count as a cost on Hearth's books?
:::

::: box terms
<dl><dt>Channel</dt> <dd>The route a product takes from the maker to the final customer, including every business that buys and resells it on the way.</dd>
<dt>Retailer</dt> <dd>A business that sells to the final customer, such as a shop or an online store.</dd>
<dt>Distributor</dt> <dd>A business that buys in quantity from makers and sells to retailers or business customers; also called a wholesaler.</dd>
<dt>Selling direct</dt> <dd>Selling to the final customer without another business in between.</dd></dl>
:::

## 10.2 Working Back From the Shelf Price

::: box kq
Given the price the final customer pays, how much does each layer pay, and how much reaches the maker?
:::

In most channels the price the final customer pays is set first, by what customers expect to pay and what rival products cost on the same shelf. The question for the maker is how much of that price will reach it. Retailers and distributors usually state their share as a margin on their own selling price, so the calculation works back from the shelf one layer at a time:

::formula Price paid by a layer = Price it sells at &times; (1 &minus; its margin)

For Hearth's granola, the grocer sells at $10.00 and keeps a 35% margin, so it pays $10.00 &times; 0.65 = $6.50. The distributor sells to the grocer at $6.50 and keeps a 20% margin, so it pays $6.50 &times; 0.80 = $5.20. Each layer's margin applies to its own selling price.

### Margins Multiply

A common mistake is to add the margins: 35% plus 20% is 55%, so the maker must receive 45% of the shelf price, $4.50. That is wrong, because the distributor's 20% is taken from $6.50, not from $10.00. The correct share for the maker multiplies the parts each layer passes on:

::formula Maker's share of the shelf price = (1 &minus; retailer's margin) &times; (1 &minus; distributor's margin)

For the granola, 0.65 &times; 0.80 = 0.52, so Hearth receives 52% of the shelf price, $5.20, and the two layers together keep 48%. Adding margins overstates the channel's share and would lead Rosa to think a distributor costs her more than it does.

### Margin or Markup?

Chapter 3 showed that the same gap can be stated as a margin on the selling price or as a markup on cost. The grocer's $3.50 is a 35% margin on $10.00 but a 53.8% markup on its $6.50 cost. The distributor's $1.30 is a 20% margin on $6.50 and a 25% markup on $5.20. Before agreeing to any channel terms, check which one is meant. A distributor that asks for "30%" means very different things depending on whether it is a margin or a markup.

Sam's coffee cart is a one-layer channel for Hearth's pastries. Sam buys each pastry from Hearth for $2.00 and sells it for $3.50: a 42.9% margin for Sam, or a 75% markup.

::: box cyu
1. A product sells at $24 on the shelf. The retailer's margin is 40% and the distributor's is 15%. How much does the maker receive?
2. In question 1, what share of the shelf price do the two layers keep together? Why is it not 55%?
3. A distributor says it needs a "25% markup". What margin on its selling price is that?
:::

::: box terms
<dl><dt>Shelf price</dt> <dd>The price the final customer pays; also called the retail price.</dd>
<dt>Channel margin</dt> <dd>The share of its own selling price that a retailer or distributor keeps to cover its costs and profit.</dd></dl>
:::

## 10.3 Working Forward From the Maker's Price

::: box kq
If the maker changes its price, what happens to the price the final customer pays?
:::

The same arithmetic run the other way builds the shelf price from the maker's price. Each layer divides the price it pays by one minus its margin:

::formula Price a layer sells at = Price it pays &divide; (1 &minus; its margin)

Starting from Hearth's $5.20, the distributor sells at $5.20 &divide; 0.80 = $6.50, and the grocer sells at $6.50 &divide; 0.65 = $10.00. Combining the two steps, every dollar of Hearth's price becomes $1 &divide; (0.80 &times; 0.65) = about $1.92 on the shelf, as long as each layer keeps its percentage margin.

### A Cost Rise Grows on the Way

Suppose the price of nuts and honey rises, adding $0.52 to Hearth's cost of a bag. Rosa adds the $0.52 to her price so that her own contribution stays at $2.70. Her price rises 10%, from $5.20 to $5.72, and each layer keeps its percentage margin:

::table Table 10.2 | Hearth's granola: passing on a $0.52 cost rise
cols: l | n | n | n
head: | Before | After | Change
row: Price Hearth receives | $5.20 | $5.72 | +$0.52
row: Kept by the distributor | $1.30 | $1.43 | +$0.13
row: Kept by the grocer | $3.50 | $3.85 | +$0.35
total: Shelf price | $10.00 | $11.00 | +$1.00
src: Source: Hearth Bakery, a fictional business. Distributor's margin 20% and grocer's margin 35% kept in both cases.
::end

::figure fig10_2

A 52-cent cost rise becomes a dollar on the shelf. The shelf price rises 10%, the same percentage as Hearth's price, but the dollar change nearly doubles because the distributor and the grocer each take their percentage of a larger amount. They earn 48 cents more a bag for the same work.

This matters for two reasons. First, the final customer sees the full dollar, and $11.00 may sit above a price point customers notice (chapter 5), so the rise may cost more sales than Rosa expects. Second, the layers may not pass the rise on in full. A grocer that wants to keep the granola at $10.00 will ask Rosa to absorb the $0.52, which would cut her contribution through the distributor from $2.70 to $2.18 a bag. Channel partners do not have to accept a maker's new price, so a price rise through a channel is a negotiation. Chapter 12 covers how to raise prices and how to tell customers.

::: box cyu
1. A retailer keeps a 40% margin and a distributor 15%. The maker's cost rises $1.00 and the maker passes it on in full. By how much does the shelf price rise if both layers keep their margins?
2. Why might a grocer agree to keep a 35% margin on a higher price without complaint, while resisting the shelf price itself?
3. Rosa could absorb the $0.52 or pass it on. Name one question she should answer before choosing.
:::

::: box terms
<dl><dt>Channel multiplier</dt> <dd>The amount each dollar of the maker's price becomes on the shelf when every layer keeps its percentage margin: 1 &divide; the product of (1 &minus; each layer's margin).</dd></dl>
:::

## 10.4 Selling Direct or Through a Channel

::: box kq
How does a maker decide whether a channel is worth the share of the price it takes?
:::

A sale through a channel earns the maker less per unit than a sale direct, so the case for a channel always rests on volume. The channel reaches customers the maker cannot reach on its own, and those extra sales must earn more than the costs the channel brings with it.

### Rosa's Decision

Hearth sells about 150 bags of granola a month in its shop and 200 through the four local grocers. The distributor expects to sell about 800 bags a month through 36 other stores. To make the extra granola, Rosa would hire a part-time packer for $1,000 a month. The four local grocers would stay with Hearth, and Rosa expects her shop sales to hold, since few of her shop customers shop at the distributor's stores.

::table Table 10.3 | Hearth's granola: monthly contribution with and without the distributor
cols: l | n | n | n
head: | Bags a month | Contribution per bag | Monthly contribution
row: Hearth's shop | 150 | $7.30 | $1,095
row: Four local grocers | 200 | $4.00 | $800
sub: Today | | | $1,895
row: Through the distributor | 800 | $2.70 | $2,160
row: Part-time packer | | | &minus;$1,000
total: With the distributor | | | $3,055
src: Source: Hearth Bakery, a fictional business. Card fee $0.20 a bag in the shop only.
::end

The distributor would add $1,160 a month. The extra cost of the packer is fixed, so the channel pays only if it sells enough bags to cover it: $1,000 &divide; $2.70 = 370.4, or 371 bags a month. At the expected 800, Rosa has a wide safety margin. She agrees to a six-month trial and will count monthly orders against the 371-bag mark.

### Channel Conflict

Selling through more than one channel raises a risk of **channel conflict**: one channel taking sales from another, or a maker competing with its own retailers. Two choices keep it in check at Hearth:

- **The same price to every store.** Rosa charges her four grocers $6.50, the same price the distributor charges its stores. If she sold to her grocers for less, stores supplied by the distributor would be competing with rivals who bought the same granola more cheaply, and the distributor would hear about it.
- **No undercutting in her own shop.** Hearth sells the granola at $10.00, the same as the stores. If Rosa sold it in her shop or online for $8.00, the stores would see Hearth taking their customers and might drop the line.

Selling direct has costs that a channel price hides. An online order needs packing, shipping and card fees, and someone to answer questions and handle returns. Before deciding a direct sale earns more, list every cost of making it, as chapter 2 did for full cost.

::: box cyu
1. Show how the 371-bag break-even figure is calculated. What would it be if the packer cost $1,350 a month?
2. Explain channel conflict in your own words, with an example from a business you know.
3. A maker earns $4.00 per unit through stores and could sell online at $15.00 with $2.50 of extra costs for packing, shipping and card fees on top of a $3.20 variable cost. Why might it still keep its online price at the stores' shelf price?
:::

::: box terms
<dl><dt>Channel conflict</dt> <dd>Tension that arises when one channel takes sales from another, or when a maker competes with the businesses that resell its products.</dd></dl>
:::

## 10.5 Trade Discounts and Suggested Prices

::: box kq
How are prices quoted between businesses in a channel, and who decides the final price?
:::

### List Prices and Trade Discounts

Many makers publish a **list price** for each product, often the price they suggest the final customer pays, and sell to each layer at a **trade discount** off that list. A retailer might buy at "list less 40%", so a product listed at $50 costs it $30.

Some makers quote a **chain discount**, a series of discounts applied one after another. "List less 40/10" means 40% off the list, then 10% off the result: $50 &times; 0.60 = $30, and $30 &times; 0.90 = $27. The total discount is $23, or 46% of the list price, not 50%. Like channel margins, chain discounts multiply. The second discount often rewards a larger order or a particular type of customer, such as a distributor.

Other terms change the price a layer really pays: discounts for large orders, payments toward a store's promotions, the right to return unsold goods, and discounts for paying early. Each of these costs the maker money and belongs in the channel calculation. Chapter 11 shows how to count the cost of a discount, and chapter 13 covers early-payment terms.

### Who Sets the Shelf Price

A maker can publish a **suggested retail price**, and many retailers follow it. Under U.S. federal antitrust law, as the Federal Trade Commission explains, a maker acting on its own may announce a resale price policy and may stop supplying a retailer that does not follow it. Agreements between a maker and its resellers on minimum resale prices are judged by their effect on competition under federal law, and some state laws treat minimum price rules as illegal outright. Agreements on prices between competing makers, or between competing retailers, are illegal price fixing (chapter 6). Chapter 7 noted that charging competing resellers different prices for the same goods can also break the law where it harms competition. Get legal advice before setting rules on how others price your products; this is not legal advice.

::: box cyu
1. A product lists at $80. A distributor buys at "list less 30/10". What does it pay, and what is the total discount as a percent of list?
2. Why does a chain discount of 40/10 give less than a 50% discount?
3. Rosa wants every store to sell her granola at $10.00. What can she do on her own, and what should she avoid?
:::

::: box terms
<dl><dt>List price</dt> <dd>The price a maker publishes for a product, often the price it suggests the final customer pays.</dd>
<dt>Trade discount</dt> <dd>A reduction from the list price given to a business in the channel, such as a retailer or distributor.</dd>
<dt>Chain discount</dt> <dd>A series of discounts applied one after another to a list price, such as 40/10.</dd>
<dt>Suggested retail price</dt> <dd>The price a maker recommends that retailers charge the final customer.</dd></dl>
:::

::: box bip long "Harbor's Dealer Offer"
Harbor Lighting sells its commercial fixture direct to restaurant groups at $180. Its landed cost is $95, so each sale earns $85 of gross profit (chapter 5). Dev's sales staff call on large groups, which order hundreds of fixtures at a time. Independent restaurants, which buy a few fixtures at a time, are too many and too small for Harbor to visit.

Bayline Restaurant Supply, a fictional dealer that sells kitchen and dining equipment to independent restaurants, offers to carry the fixture. Bayline would sell it at $180, the same price as Harbor, and wants a 25% margin. It would pay Harbor $180 &times; 0.75 = $135, a gross profit of $40, and handle delivery and collection. Bayline expects to sell 600 fixtures a year. Dev's records show that about 100 of those would go to independent restaurants that already order direct from Harbor now and then, and would switch to Bayline for its delivery and credit terms.

::table Table 10.4 | Harbor Lighting: yearly effect of selling through Bayline
cols: l | n | n | n
head: | Fixtures a year | Gross profit per fixture | Change in gross profit
row: Sold through Bayline | 600 | $40 | +$24,000
row: Direct sales lost to Bayline | &minus;100 | $85 | &minus;$8,500
total: Net change | | | +$15,500
src: Source: Harbor Lighting, a fictional business. Bayline's margin 25% on its $180 selling price.
::end

::figure fig10_3

The deal adds $15,500 a year of gross profit. If Bayline took the same 100 direct customers, it would need to sell $8,500 &divide; $40 = 212.5, or 213 fixtures a year to break even, well under its 600 estimate.

Two costs do not appear in the table. Bayline pays in 60 days and expects Harbor to keep two months' stock on hand for it. Two months of Bayline's sales is 100 fixtures, $9,500 of stock at landed cost, plus 600 &times; $135 &divide; 6 = $13,500 owed by Bayline at any time: about $23,000 of cash tied up. Book 1 chapter 11 showed how a large new customer on slow terms nearly ran Harbor out of cash, so Dev checks that his line of credit can carry this. And Harbor's restaurant groups pay $180 for orders of hundreds, the same price an independent pays Bayline for ten. Some may ask why they get no better price for buying in bulk.

Dev accepts, on condition that Bayline sells only to independent restaurants and that Harbor keeps every group account.

**Questions**

1. Show how the $135 and $40 figures are calculated.
2. Bayline asks for a 30% margin instead. Calculate Harbor's net change in yearly gross profit at 600 fixtures.
3. At what Bayline margin would the deal leave Harbor no better off, assuming 600 fixtures and the same 100 switching customers?
4. What could Dev say to a restaurant group that asks why it pays the same $180 as an independent restaurant?
:::

::: box tla long "Map a Price Chain"
Choose a product sold in shops near you that is made by a small business.

1. Write down its shelf price and the layers it probably passes through between maker and customer.
2. Estimate each layer's margin. If you cannot find figures, assume 35% to 50% for the shop and 15% to 25% for any distributor, and note your assumptions.
3. Work back from the shelf price to the price each layer pays and the price the maker receives.
4. Estimate the maker's variable cost and its contribution per unit through the channel. Compare it with the contribution from selling the same product direct.
5. Suppose the maker's cost rises by 10%. Work forward to the new shelf price if every layer keeps its margin.
6. Name one way the maker could sell direct without competing with its retailers.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A channel is the route from maker to final customer. Retailers and distributors earn their share by providing customers, shelf space, delivery, credit and sales calls the maker would find hard to provide itself. (10.1)
- Work back from the shelf price: each layer pays its selling price &times; (1 &minus; its margin). Channel margins multiply; a 35% retail margin and a 20% distributor margin leave the maker 52% of the shelf price, not 45%. Check whether a quoted figure is a margin or a markup. (10.2)
- Work forward from the maker's price: each layer sells at the price it pays &divide; (1 &minus; its margin). When layers keep their percentage margins, a cost rise at the maker grows in dollars on the way to the shelf. (10.3)
- A channel earns the maker less per unit, so it pays only through extra volume. Compare total contribution with and without the channel, net of any extra fixed costs and sales taken from other channels, and find the break-even volume. Keep prices consistent across channels to avoid conflict. (10.4)
- Trade discounts and chain discounts are taken off a list price, and chain discounts multiply. A maker may suggest retail prices and choose, on its own, which retailers to supply; agreements on resale prices need legal advice. (10.5)

</div>

### Multiple-Choice Questions

::mcq
1. A product sells for $40 on the shelf, and the retailer's margin is 30%. What does the retailer pay?
   a) $30.77
   b) $28.00
   c) $12.00
   d) $26.00
2. A product sells for $20 on the shelf. The retailer's margin is 40% and the distributor's is 25%. What does the maker receive?
   a) $7.00
   b) $9.60
   c) $9.00
   d) $12.00
3. A maker raises its price by $2.00. Its distributor keeps a 20% margin and the retailer a 50% margin, and both keep their margins. By how much does the shelf price rise?
   a) $2.00
   b) $2.90
   c) $4.00
   d) $5.00
4. Which is an example of channel conflict?
   a) A maker selling online below the price its own retailers charge
   b) A retailer asking for a larger margin
   c) A distributor that pays its invoices late
   d) Two makers selling through the same distributor
5. A product lists at $100, and a retailer buys at "list less 30/20". What is the total discount as a percent of list?
   a) 50%
   b) 56%
   c) 44%
   d) 6%
6. A retailer buys a product for $12 and sells it for $20. What is its markup on cost?
   a) 66.7%
   b) 40%
   c) 60%
   d) 80%
7. Under federal antitrust law, as the FTC explains it, which of these is generally allowed?
   a) Two competing makers agreeing on the shelf price of their products
   b) Retailers in a town agreeing together not to sell below a set price
   c) A maker and its rival agreeing on the trade discounts they will offer
   d) A maker announcing a suggested retail price and deciding on its own to stop supplying a retailer that ignores it
8. A maker earns $3.00 of contribution per unit through a distributor, and selling through it adds $1,800 a month of fixed costs. How many units a month must the distributor sell for the channel to pay?
   a) 450
   b) 600
   c) 900
   d) 1,800
9. Why might a maker keep the price in its own shop at the suggested retail price, even though it could charge less and still earn more per unit than through stores?
   a) To avoid taking sales from the retailers it relies on, who might otherwise drop the product
   b) Because the law requires makers to charge the suggested retail price
   c) Because selling direct has no costs of its own
   d) Because retailers set the maker's shop price
::end

### Short-Answer Questions

1. A maker's product sells for $15 on the shelf. The retailer's margin is 40% and the distributor's 20%. The maker's variable cost is $3.20. Selling online at $15 would add $2.50 a unit for packing, shipping and card fees. Calculate the maker's contribution per unit through the channel and online. The channel sells 1,000 units a month; how many online sales would earn the same total contribution? What does the comparison leave out?
2. The same maker's variable cost rises by $0.60, and it passes the rise on in full. By how much does the shelf price rise if both layers keep their margins? If retailers insist on keeping the shelf price at $15 and both layers keep their percentage margins, what is the maker's new contribution per unit?
3. A maker says, "The distributor keeps $1.30 of every bag for doing nothing but moving boxes. I'd rather keep it." Explain what the distributor provides for its share, and how the maker could test whether the share is worth paying.

```

_[Claude used Bash]_

**Claude created `ch10.md`**

```markdown
### Chapter 10

**Multiple choice:** 1 b ($40 &times; 0.70). 2 c ($20 &times; 0.60 &times; 0.75). 3 d ($2.00 &divide; (0.80 &times; 0.50)). 4 a. 5 c ($100 &times; 0.70 &times; 0.80 = $56, a $44 discount). 6 a ($8 &divide; $12). 7 d. 8 b ($1,800 &divide; $3.00). 9 a.

**Short answer**

1. Through the channel the maker receives $15 &times; 0.60 &times; 0.80 = $7.20 and contributes $7.20 &minus; $3.20 = $4.00 a unit. Online it contributes $15 &minus; $3.20 &minus; $2.50 = $9.30. The channel's 1,000 units earn $4,000 a month, the same as 430.1, or about 431, online sales. A strong answer notes what the comparison leaves out: the cost of winning online customers (marketing, a website, customer service and returns), the time it would take to reach 431 online sales, and the risk that cutting into stores' sales leads them to drop the product.
2. The shelf price rises by $0.60 &divide; (0.60 &times; 0.80) = $1.25, to $16.25. If the shelf stays at $15 and both layers keep their margins, the maker still receives $7.20, so its contribution falls by the full $0.60, to $3.40 a unit.
3. The distributor holds stock near the stores, delivers small orders, collects payment from many stores, carries the risk that some do not pay, and has sales staff who already call on buyers the maker cannot reach. A strong answer suggests testing the share against the alternative: list what the maker would spend to do the same work itself (a driver, a van, sales calls, credit control), estimate how many stores it could reach, and compare total contribution both ways, as Rosa did in Table 10.3.

**Business in Practice: Harbor's Dealer Offer**

1. Bayline pays $180 &times; (1 &minus; 0.25) = $135. Harbor's gross profit is $135 &minus; $95 = $40 a fixture.
2. At a 30% margin, Bayline pays $180 &times; 0.70 = $126, a gross profit of $31. Net change: 600 &times; $31 &minus; $8,500 = $18,600 &minus; $8,500 = +$10,100 a year.
3. Harbor breaks even when 600 &times; (Bayline's price &minus; $95) = $8,500, so Bayline's price is $95 + $8,500 &divide; 600 = $109.17. That is a margin of 1 &minus; $109.17 &divide; $180 = 39.4%.
4. A strong answer explains that the group buys direct and gets Harbor's own service and the same price as anyone, while the independent pays for Bayline's delivery and credit through the same $180. Dev could also offer groups a reason to stay direct that costs little, such as faster delivery or a volume discount on very large orders, provided its cost is counted (chapter 11) and any discount is offered fairly to competing buyers (chapter 7).

```

_[Claude used Bash]_

_[Claude used Bash]_

Now the Ch 10 figures.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `unit3_review.md`**

```markdown
This review draws on all three chapters of Unit 3. Part A tests the core ideas. Part B asks you to judge a plan by Ledgerly to sell its software through bookkeeping firms, using subscription measures, channel margins and service pricing. Part C asks you to explain your reasoning. Answers are in Appendix C.

### Part A: Multiple-Choice Questions

::mcq
1. A designer wants $60,000 a year of pay and has $30,000 of yearly business costs. She expects 1,000 billable hours a year. What hourly rate covers both?
   a) $60
   b) $90
   c) $75
   d) $100
2. A client pays a $2,000 monthly retainer for up to 25 hours of work and uses 16 hours this month. What is the effective hourly rate?
   a) $80
   b) $100
   c) $125
   d) $160
3. A firm's plans cost $10, $25 and $50 a month, chosen by 40%, 40% and 20% of customers. What is its average revenue per customer?
   a) $24.00
   b) $28.33
   c) $25.00
   d) $30.00
4. A subscriber contributes $30 a month, and 2.5% of subscribers cancel each month. What is customer lifetime value?
   a) $750
   b) $1,200
   c) $360
   d) $900
5. In question 4, winning each subscriber costs $360. What is the payback period?
   a) 1.2 months
   b) 9 months
   c) 40 months
   d) 12 months
6. A product sells for $30 on the shelf. The retailer keeps a 50% margin and the distributor a 20% margin. What does the maker receive?
   a) $9.00
   b) $15.00
   c) $12.00
   d) $13.50
7. Which statement about channel margins is true?
   a) A 40% retail margin and a 20% distributor margin leave the maker 40% of the shelf price.
   b) Channel margins should be added together to find the maker's share.
   c) A margin and a markup on the same product are always equal.
   d) A 40% retail margin and a 20% distributor margin leave the maker 48% of the shelf price.
8. What is the main risk to the seller of a fixed price for a project?
   a) The work takes longer than estimated, and the extra hours are unpaid.
   b) The client pays more than the work is worth.
   c) The seller must report the hours worked.
   d) The price cannot include a contingency.
::end

### Part B: Ledgerly's Partner Plan

Ledgerly sells its Standard plan direct to small businesses at $30 a month (chapter 9). Each Standard customer costs $5.40 a month to serve, 4% of customers cancel each month, and winning a new customer costs $200.

Ledgerly plans to sell Standard through bookkeeping firms. A firm would pay Ledgerly $22.50 a month for each client it signs up and charge its clients for the software itself. Ledgerly suggests the firms charge $30, but each firm sets its own price. Supporting the firms would cost Ledgerly a further $0.60 a month per client. Clients who use the software through their bookkeeper stay longer: Ledgerly's trial with three firms suggests 2% cancel each month. Training the firms and paying a partner manager would cost Ledgerly about $60 for each client won this way.

Alder Bookkeeping, one of the trial firms, does not bill the software separately. It charges each client a $450 monthly retainer that covers the software and up to four hours of bookkeeping.

1. A firm that bills its clients $30 for the software keeps how much a month per client? State that amount as a margin on the firm's selling price and as a markup on its cost.
2. Calculate Ledgerly's monthly contribution per client direct and through a firm.
3. Calculate customer lifetime value and payback period for each channel.
4. Some of Ledgerly's direct customers may move to a bookkeeping firm. Calculate the change in Ledgerly's monthly contribution and in lifetime value for each customer who moves, using the cancellation rates above. What explains the difference?
5. What does Alder earn per hour of bookkeeping, after paying Ledgerly, when a client uses all four hours? When a client uses three?
6. Recommend whether Ledgerly should launch the plan, and name two conditions or measures it should set. If the firms' clients turned out to cancel at 3% a month, what would lifetime value through a firm become?

### Part C: Explaining the Numbers

1. Rosa says, "The grocer keeps 35% and the distributor keeps 20%, so I get 45% of the shelf price." Explain her mistake in plain words and give the correct share.
2. A new designer at Maria's studio asks why Maria cares so much about the share of hours that can be billed, when the hourly rate is what clients see. Explain, using the idea from chapter 8.

```

**Claude created `unit3.md`**

```markdown
### Unit 3 Review

**Part A:** 1 b (($60,000 + $30,000) &divide; 1,000). 2 c ($2,000 &divide; 16). 3 a (40% &times; $10 + 40% &times; $25 + 20% &times; $50). 4 b ($30 &divide; 0.025). 5 d ($360 &divide; $30). 6 c ($30 &times; 0.50 &times; 0.80). 7 d (0.60 &times; 0.80). 8 a.

**Part B**

1. The firm keeps $30 &minus; $22.50 = $7.50 a month per client: a 25% margin on its $30 price and a 33.3% markup on its $22.50 cost.
2. Direct: $30 &minus; $5.40 = $24.60 a month. Through a firm: $22.50 &minus; $5.40 &minus; $0.60 = $16.50 a month.
3. Direct: lifetime value $24.60 &divide; 0.04 = $615; payback $200 &divide; $24.60 = 8.1 months. Through a firm: lifetime value $16.50 &divide; 0.02 = $825; payback $60 &divide; $16.50 = 3.6 months.
4. Each customer who moves lowers Ledgerly's monthly contribution by $24.60 &minus; $16.50 = $8.10, but raises lifetime value from $615 to $825, a gain of $210, because the customer is expected to stay twice as long. The gain depends entirely on the lower cancellation rate, which so far rests on a trial with three firms.
5. Alder keeps $450 &minus; $22.50 = $427.50 a month. Over four hours that is $106.88 an hour; over three, $142.50 an hour. Like any retainer, the rate per hour used rises when the client uses fewer hours.
6. A strong answer recommends launching, because a client won through a firm is worth more over its lifetime ($825 against $615) and repays its acquisition cost far sooner (3.6 months against 8.1). Conditions and measures might include: track cancellation rates for partner clients against direct ones, since the case depends on them; keep the $22.50 price for firms only and do not offer it to direct customers; suggest a client price but leave each firm free to set its own (chapter 10); and watch how many direct customers move. At 3% cancellation, lifetime value through a firm would be $16.50 &divide; 0.03 = $550, below the direct $615, although the lower acquisition cost would still favor the partner channel ($550 &minus; $60 = $490 against $615 &minus; $200 = $415).

**Part C**

1. Each layer takes its margin from its own selling price, and the distributor sells at a lower price than the grocer. The grocer keeps 35% of $10.00 and pays $6.50. The distributor keeps 20% of $6.50, which is $1.30, only 13% of the shelf price. Rosa receives 0.65 &times; 0.80 = 52% of the shelf price, $5.20, not 45%.
2. Every hour a designer works has to be paid for, but only billable hours bring in money. If a designer works 1,920 hours a year and bills 60%, the rate must cover a full year's pay and costs from 1,152 hours. If the billable share falls to 50%, the same pay and costs fall on 960 hours, and the rate would have to rise by a fifth to earn the same. Raising the billable share earns more without a higher rate that clients might resist.

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch11.md`**

```markdown
@chapter 11 | The True Cost of a Discount
@unit 4
@intro
A discount looks small to the customer: 10% or 20% off the price. To the business it is much larger. The cost of the product stays the same, so every dollar of discount comes straight out of the contribution each sale earns. Chapter 3 showed a 30% sale taking 60% of a product's gross profit, and chapter 1 showed that a price cut must win back more volume, in percent, than a price rise of the same size can afford to lose.

This chapter turns those results into tools. It shows how to calculate the extra sales a discount needs just to stay even, why many of the customers who take a discount would have paid full price, how to give customers value at a lower cost than a price cut, and how to judge discounts for business customers and promotions run by retailers. It uses a scarf sale at Cobalt & Thread, Sam's afternoon offer, a contractor's request at Northgate Supply and a grocer's promotion for Hearth's granola.
@endintro

By the end of this chapter you will be able to:

- calculate how much a discount reduces the contribution from each sale;
- calculate the extra volume a discount needs to leave total contribution unchanged, and read a table of required increases;
- separate the customers who take a discount into those who add sales and those who do not, and measure a promotion's real effect;
- choose ways of giving value that cost less than a price cut;
- judge volume discounts for business customers and promotions paid for through a channel.

## 11.1 What a Discount Takes Away

::: box kq
Why does a discount take a larger share of profit than of price?
:::

When a business cuts its price, the variable cost of each unit stays the same. The whole discount therefore comes out of the contribution, the part of the price left to pay for fixed costs and profit. If contribution is a small part of the price, even a modest discount takes a large share of it.

### Cobalt & Thread's Scarves

Priya sells scarves at Cobalt & Thread for $45. Their landed cost is $18 (chapter 2), the only cost that changes with each scarf sold, so each sale earns $27 of gross profit, a 60% margin. She considers a weekend sale at 20% off.

::table Table 11.1 | Cobalt & Thread: one scarf at full price and on sale
cols: l | n | n | n
head: | Full price | 20% off | Change
row: Price | $45.00 | $36.00 | &minus;20.0%
row: Landed cost | $18.00 | $18.00 | 0.0%
total: Gross profit per scarf | $27.00 | $18.00 | &minus;33.3%
src: Source: Cobalt & Thread, a fictional business. Landed cost from chapter 2.
::end

The price falls by a fifth, but gross profit per scarf falls by a third. To earn the same total gross profit, Priya must sell $27 &divide; $18 = 1.5 times as many scarves, 50% more.

### The Extra-Volume Formula

The same result comes from a short formula. State the discount and the contribution per unit either both in dollars or both as a percent of the original price:

::formula Extra volume needed to stay even = Discount &divide; (Contribution per unit &minus; Discount)

For the scarf, $9 &divide; ($27 &minus; $9) = 50%, or as percents of the price, 20% &divide; (60% &minus; 20%) = 50%. The result is the increase in units needed just to leave total contribution where it was. A discount pays only if volume rises by more than this, and the formula ignores any extra costs of running the sale, such as advertising or extra staff, which raise the bar further.

::: box cyu
1. A product sells for $60 and its variable cost is $36. What share of the contribution per unit does a 10% discount take?
2. Using the formula, how much extra volume does that 10% discount need?
3. Why does the formula use contribution per unit, rather than the price, in the bottom line?
:::

::: box terms
<dl><dt>Discount</dt> <dd>A reduction from the normal price, stated in dollars or as a percent of that price.</dd>
<dt>Extra volume needed</dt> <dd>The percent increase in units a discount needs to leave total contribution unchanged: discount &divide; (contribution per unit &minus; discount).</dd></dl>
:::

## 11.2 How Much Extra Volume a Discount Needs

::: box kq
How does the extra volume needed change with the size of the discount and the size of the margin?
:::

Table 11.2 applies the formula to a range of discounts and contribution margins. Each margin is contribution per unit as a percent of the original price.

::table Table 11.2 | Extra volume needed to stay even after a discount
cols: l | n | n | n | n | n | n
head: Discount | 20% margin | 30% margin | 40% margin | 50% margin | 60% margin | 70% margin
row: 5% | 33.3% | 20.0% | 14.3% | 11.1% | 9.1% | 7.7%
row: 10% | 100.0% | 50.0% | 33.3% | 25.0% | 20.0% | 16.7%
row: 15% | 300.0% | 100.0% | 60.0% | 42.9% | 33.3% | 27.3%
row: 20% | Never | 200.0% | 100.0% | 66.7% | 50.0% | 40.0%
row: 25% | Never | 500.0% | 166.7% | 100.0% | 71.4% | 55.6%
row: 30% | Never | Never | 300.0% | 150.0% | 100.0% | 75.0%
src: Source: Margin & Model calculation. Extra volume = Discount &divide; (Contribution margin &minus; Discount). "Never" means the discount is at least as large as the contribution margin, so each sale earns nothing or loses money.
::end

::figure fig11_1

Three lessons stand out:

- **The required volume rises much faster than the discount.** At a 50% margin, a 10% discount needs 25% more units, but a 30% discount needs 150% more. Doubling the discount more than doubles the volume needed.
- **Low-margin businesses can barely discount at all.** At a 20% margin, a 10% discount needs twice the volume, and a 20% discount can never pay, because each sale would earn nothing. A distributor or grocer working on thin margins must treat every discount with great care.
- **High-margin businesses have more room.** Sam's drinks contribute $3.35 of a $5.00 price, a 67% margin. A 10% discount needs $0.50 &divide; ($3.35 &minus; $0.50) = 17.5% more drinks, as chapter 1 found. The keystone product from chapter 3, with a 50% margin, needs 150% more sales to pay for its 30% sale.

The table shows what volume a discount must achieve. Whether it will achieve it depends on how customers respond (chapter 7) and on which customers take it, the subject of the next section.

::: box cyu
1. A business with a 40% contribution margin offers 10% off. Using Table 11.2, how much must unit sales rise to stay even?
2. Why can a 20% discount never pay at a 20% margin, however many extra units it sells?
3. Two shops offer the same 15% discount. One has a 30% margin and the other 60%. How many times as much extra volume does the first need?
:::

## 11.3 Who Takes the Discount

::: box kq
Which customers who take a discount add to sales, and which only cost money?
:::

The formula counts every extra unit as new business. In practice, the customers who take a discount fall into four groups:

- **Customers who would have bought anyway.** They pay less for what they would have bought at full price. Every one of them costs the full discount and adds nothing.
- **Customers who buy earlier.** They bring forward a purchase they would have made later at full price. The sale is not new; it moves into the discount period and loses the discount. This is called **pull-forward**.
- **Customers who buy more.** Existing customers who buy extra units because of the lower price. These are real extra sales.
- **New customers.** People who would not have bought at all. These are real extra sales too, and some may return later at full price.

Only the last two groups count toward the extra volume the formula requires. Because the first two groups are often the largest, a sale that looks busy can still lose money.

### Priya's Scarf Sale

Priya runs the 20% scarf sale for a weekend. On a normal weekend she sells 20 scarves; this weekend she sells 34. Her sales staff know many regular customers, and in the weeks after the sale, scarf sales fall below normal by about 8. She concludes that 20 of the 34 would have bought that weekend anyway, 8 brought forward a purchase from later in the month, and 6 were truly extra.

::table Table 11.3 | Cobalt & Thread: who bought in the scarf sale
cols: l | n | n | n
head: | Scarves | Change in gross profit per scarf | Change in gross profit
row: Would have bought that weekend anyway | 20 | &minus;$9 | &minus;$180
row: Brought forward from later in the month | 8 | &minus;$9 | &minus;$72
row: Truly extra sales | 6 | +$18 | +$108
total: Effect of the sale | 34 | | &minus;$144
src: Source: Cobalt & Thread, a fictional business. Full price $45, sale price $36, landed cost $18.
::end

::figure fig11_2

Sales rose 70% over a normal weekend, from 20 scarves to 34, but the month earned $144 less gross profit than it would have without the sale. With no pull-forward, Priya would have needed 10 truly extra scarves, 50% of 20, to stay even. Once she counts the 8 brought forward, which each lost $9, she needs ($180 + $72) &divide; $18 = 14.

### Measuring a Promotion

To judge any promotion, compare it with what would have happened without it, the **baseline**:

1. Set the baseline from a comparable period: the same days in recent weeks, or the same period last year.
2. Count the units sold during the promotion and in the weeks after it, when pull-forward shows up as a dip.
3. Calculate contribution with the promotion, including its extra costs, and subtract the baseline contribution for the whole period.
4. Note any lasting gains separately, such as new customers who return at full price, and check them later rather than assuming them.

::: box cyu
1. A shop's normal Saturday sales are 50 units. A sale brings 80, but sales in the next two weeks fall 15 below normal. How many units were truly extra?
2. Why does pull-forward make a discount look more successful than it was?
3. How could Priya check whether the 6 new scarf buyers return at full price?
:::

::: box terms
<dl><dt>Pull-forward</dt> <dd>Purchases that customers would have made later at full price but make earlier to take a discount.</dd>
<dt>Baseline</dt> <dd>The sales a business would have made without a promotion, used as the comparison for measuring its effect.</dd></dl>
:::

## 11.4 Cheaper Ways to Give Value

::: box kq
How can a business give customers a reason to buy without cutting the price for everyone?
:::

A general discount gives the same price cut to every customer, including the many who would have paid full price. Better tools aim the value at the customers who need a reason to buy, or give value that costs the business less than it is worth to the customer.

### Aim the Discount

Chapter 9 introduced fences, conditions that separate customers who value a product differently. Fences work for discounts too:

- **First-time offers.** A discount on a first order reaches only customers who have not bought before.
- **Quiet times.** A discount in slow hours or seasons fills capacity that would otherwise go unused, and fewer full-price customers are there to take it.
- **Old or surplus stock.** Clearing last season's goods turns stock that may never sell at full price into cash.
- **Groups with less to spend.** Discounts for students or new businesses reach customers who would not pay the full price, while others keep paying it.

### Give Value at Cost, Not at Price

A price cut costs the business the full amount the customer saves. Many other forms of value cost the business less than they are worth to the customer. Priya could give a cotton tote bag that sells for $12 in her shop with each scarf, instead of taking $9 off. The tote costs her $3 landed. Customers who value it near its $12 shop price get more value than the $9 discount gave them, at a third of the cost.

Other examples work the same way: free delivery for a business that already makes the trip, an extra service visit, faster turnaround, or a sample of a new product. Each must be something customers want, or it adds cost without adding sales.

### Other Tools

- **Volume deals.** "Two for $15" on an $8.00 loaf gives a discount only to customers who buy a second unit, and raises the number of units per visit.
- **Bundles.** Chapter 9 showed how a bundle can win sales that separate prices miss, and how to check that it pays.
- **Loyalty rewards.** A free item after a number of purchases rewards repeat customers. For customers who would have come anyway it is still a discount, so count it as one; it pays only if it makes occasional customers come more often.

::: box cyu
1. A shop gives away a mug with any purchase over $40. The mug sells for $15 in the shop and costs $4. What does each gift cost the shop?
2. Why does a discount in a slow period usually cost less than the same discount at a busy time?
3. A bakery offers "two loaves for $15" on an $8.00 loaf with a $1.70 variable cost. What is the contribution from a customer who takes the offer, and from one who buys a single loaf at $8.00?
:::

::: box terms
<dl><dt>Targeted discount</dt> <dd>A discount offered only to customers who meet a condition, such as first-time buyers or those buying at a quiet time.</dd>
<dt>Gift with purchase</dt> <dd>An item given free with a sale; it costs the business the item's cost, which can be much less than its price.</dd></dl>
:::

## 11.5 Discounts for Business Customers and Channel Promotions

::: box kq
How should a business judge a discount asked for by a business customer or a retailer?
:::

### Volume Discounts

Business customers often ask for a discount in return for buying more. The extra-volume formula applies to the customer's purchases. Northgate Supply sells fasteners at a 30% gross margin (chapter 6). For a distributor the goods it buys are by far its largest variable cost, so gross margin is close to its contribution margin. A 5% volume discount needs 5% &divide; (30% &minus; 5%) = 20% more volume from that customer.

A contractor buys $40,000 a year of fasteners from Northgate, at list prices, and $15,000 from a rival. It offers to buy all $55,000 from Northgate in return for 5% off everything.

::table Table 11.4 | Northgate Supply: a contractor's volume deal, per year
cols: l | n | n
head: | Today | With 5% off all purchases
row: Purchases at list prices | $40,000 | $55,000
row: Discount | | &minus;$2,750
sub: Sales | $40,000 | $52,250
row: Cost of the goods (70% of list) | $28,000 | $38,500
total: Gross profit | $12,000 | $13,750
src: Source: Northgate Supply, a fictional business. Gross margin 30% at list prices.
::end

Volume rises 37.5%, more than the 20% needed, and gross profit rises $1,750 a year. The deal pays, as long as the contractor really moves the rival's business and the discount applies only to this customer's total. The risk lies in what follows: other contractors hear of it and ask for the same. Chapter 6 found that giving Northgate's ten largest contractors, who buy $160,000 a year, 5% off without any extra volume would cost $8,000. A volume discount should be tied to the volume, written into clear terms and offered on the same basis to competing customers who qualify. Chapter 7 noted that U.S. law limits charging competing business buyers different prices for the same goods where this harms competition, with exceptions such as real differences in the cost of serving them.

### Paying for a Retailer's Promotion

Makers who sell through retailers are often asked to pay for promotions. A grocer stocking Hearth's granola proposes a month of "$1.00 off" at the shelf, paid for by Hearth through a $1.00 credit for each bag sold during the promotion. To the shopper, $1.00 is 10% off a $10.00 bag. To Hearth, it is 37% of the $2.70 contribution each bag earns through the distributor (chapter 10). Hearth's contribution falls to $1.70 a bag, so sales during the promotion must rise $1.00 &divide; $1.70 = 58.8% just to stay even.

A discount through a channel costs the maker far more, as a share of what it earns, than the same discount at its own shop, because the maker's contribution is the smaller part of the shelf price. Rosa offers the grocer a different promotion: free tasting samples in the store on two Saturdays, which cost her the ingredients and an hour of staff time.

::: box cyu
1. A distributor with a 25% gross margin offers a customer 3% off for larger orders. How much must that customer's purchases rise for the distributor to stay even?
2. Why should a volume discount be tied to the extra volume rather than given as a flat discount?
3. A maker earns $4.00 a unit through a store with a $12.00 shelf price. The store asks the maker to fund $2.00 off. What share of the maker's contribution does that take, and what volume rise does it need?
:::

::: box terms
<dl><dt>Volume discount</dt> <dd>A lower price offered to a customer in return for buying more, usually above a set quantity or amount.</dd>
<dt>Promotional allowance</dt> <dd>A payment or credit from a maker to a retailer or distributor to fund a promotion of the maker's product.</dd></dl>
:::

::: box bip long "Sam's Afternoon Offer"
Business at Sam's coffee cart slows between 2 and 4 in the afternoon. Sam sells about 30 drinks in those two hours on a typical day, at $5.00 each with a variable cost of $1.65. To fill the slow hours, he offers 20% off every drink from 2 to 4, a price of $4.00.

Each discounted drink contributes $4.00 &minus; $1.65 = $2.35 instead of $3.35. To stay even on the afternoon, Sam needs $1.00 &divide; ($3.35 &minus; $1.00) = 42.6% more drinks, or 30 &times; $3.35 &divide; $2.35 = 42.8, about 43 drinks.

After four weeks, afternoon sales average 52 drinks a day, well above 43. Sam is pleased until he looks at the hours either side. Sales between noon and 2 and between 4 and 6 have each fallen, by about 8 drinks a day in all. Regulars who used to come at lunch or after work now wait for the offer.

::table Table 11.5 | Sam's coffee cart: daily effect of the afternoon offer
cols: l | n | n | n
head: | Drinks a day | Change in contribution per drink | Change in contribution a day
row: Afternoon regulars who came before | 30 | &minus;$1.00 | &minus;$30.00
row: Regulars who moved from other hours | 8 | &minus;$1.00 | &minus;$8.00
row: Truly extra drinks | 14 | +$2.35 | +$32.90
total: Effect of the offer | 52 | | &minus;$5.10
src: Source: Sam's coffee cart, a fictional business. Price $5.00, afternoon price $4.00, variable cost $1.65.
::end

The offer brought 22 more drinks into the afternoon, but 8 of them moved from other hours. Only 14 were extra, and the cart earns $5.10 a day less than before, about $100 over a 20-day month. Sam also notes a cost the table leaves out: some regulars now expect $4.00, and may resent paying $5.00 at noon.

Sam ends the general offer after the trial. A new office building has opened two blocks away, and few of its staff buy from him. He prints a card for its staff only, worth 20% off drinks between 2 and 4, and will count how many card holders also come back at full price.

**Questions**

1. Show how the 42.6% and the 43-drink figures are calculated.
2. How many truly extra drinks a day would the afternoon offer have needed to break even, given the 30 regulars and the 8 who moved?
3. Why is the office-staff card more likely to pay than the general offer? What fence does it use?
4. What should Sam measure during the card trial, and for how long?
:::

::: box tla long "Count the Cost of a Past Sale"
Choose a sale or discount you know of, at your own business or one you can ask about.

1. Write down the normal price, the sale price and the variable cost per unit. Calculate contribution per unit at each price.
2. Use the formula to find the extra volume the sale needed to stay even.
3. Estimate normal sales for the period, actual sales during the sale and any dip in the weeks after.
4. Split the buyers into those who would have bought anyway, those who bought early and those who were truly extra. Calculate the sale's effect on contribution.
5. List any costs of running the sale, such as advertising or extra staff, and subtract them.
6. Suggest one targeted offer or form of value at cost that could have reached the same new customers for less.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A discount comes entirely out of contribution, because cost does not change. A 20% discount on a product with a 60% margin takes a third of its gross profit. (11.1)
- Extra volume needed to stay even = discount &divide; (contribution per unit &minus; discount). The required increase rises much faster than the discount, and a discount as large as the margin can never pay. (11.1, 11.2)
- Customers who would have bought anyway and those who buy early cost the full discount and add nothing. Measure a promotion against a baseline and watch for a dip afterward. (11.3)
- Aim discounts with fences such as first orders, quiet times and old stock, and give value that costs less than it is worth to the customer, such as a gift with purchase. (11.4)
- Tie volume discounts to real extra volume and offer them on the same terms to competing customers. A promotion funded through a channel takes a much larger share of the maker's contribution than the shopper's discount suggests. (11.5)

</div>

### Multiple-Choice Questions

::mcq
1. A product sells for $50 and has a variable cost of $30. The business offers 10% off. How much must unit sales rise to keep total contribution unchanged?
   a) 10%
   b) 33.3%
   c) 25%
   d) 50%
2. A business's contribution margin is 40%. How much extra volume does a 15% discount need?
   a) 37.5%
   b) 15%
   c) 60%
   d) 166.7%
3. Which customers who take a discount add nothing to profit and cost the full discount?
   a) New customers who would not otherwise have bought
   b) Existing customers who buy extra units
   c) New customers who later return at full price
   d) Customers who would have bought at full price anyway
4. A shop gives a free bag that it sells for $20 with each purchase. The bag costs the shop $6. What does each gift cost the shop?
   a) $6
   b) $14
   c) $20
   d) $26
5. A product has a 25% contribution margin. The business offers 25% off. How much extra volume is needed to stay even?
   a) 100%
   b) 25%
   c) No increase in volume can make up for it
   d) 50%
6. What is pull-forward?
   a) Customers buying earlier, during a discount, what they would have bought later at full price
   b) A rise in sales after a promotion ends
   c) A supplier delivering stock early
   d) A discount for paying early
7. A distributor with a 20% gross margin offers a customer 4% off. How much must the customer's purchases rise for the distributor to stay even?
   a) 4%
   b) 20%
   c) 16%
   d) 25%
8. A maker earns $3.00 of contribution per unit through a retailer. It pays for a $1.00-off promotion at the shelf. How much must unit sales rise during the promotion for the maker to stay even?
   a) 33.3%
   b) 50%
   c) 100%
   d) 25%
9. Which offer is most likely to reach new customers without giving a discount to those who would pay full price?
   a) A first-order discount for customers who have not bought before
   b) 15% off everything for a week
   c) A lower price for all customers on the busiest day
   d) A discount printed on every receipt
::end

### Short-Answer Questions

1. Cobalt & Thread sells a jacket at $92 with a landed cost of $55, about 40 a month. Priya considers 25% off for a month. Calculate the gross profit per jacket at the sale price, the extra volume needed and the number of jackets she would need to sell to stay even. What does the result suggest?
2. Rosa offers 15% off sourdough on Mondays. The loaf sells for $8.00 with a variable cost of $1.70, and she usually sells 30 on a Monday. Calculate the number of loaves she needs to sell on Mondays to stay even. She sells 40, but 6 of those buyers used to buy on Tuesday. What is the effect on contribution each week?
3. A shop owner says, "It's only 10% off. We'll make it up on volume." Explain in plain words why a 10% discount can take far more than 10% of profit, and what the owner should check before running it.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

Layout check done; waiting on the fresh-reader report before fixing and rebuilding.

_[Claude used ReadNotifications]_

_[Claude used Bash]_

_[Claude used ReadNotifications]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Pricing-and-Profit-Made-Clear-ch1-11.pdf, Margin-and-Model-backup.zip**

Round 6 is done. The book is now 176 pages (10 front, 164 body), up from 142.

**New in this round:**
- **Ch 10, Pricing Through Channels:** Rosa sells Hearth's new granola through her shop, four local grocers and a distributor. Harbor gets an offer from Bayline, a fictional dealer, in the Business in Practice box. 3 figures.
- **Unit 3 Review:** the main case is a plan for Ledgerly to sell its software through bookkeeping firms.
- **Unit 4 opener.**
- **Ch 11, The True Cost of a Discount:** Cobalt & Thread runs a scarf sale, Northgate gets a volume-discount request, Hearth is asked to fund a grocer's promotion, and Sam tries an afternoon discount in the Business in Practice box. 2 figures.

**Checks:**
- Every check script prints ALL PASS, including the new ones for Ch 10, Unit 3 and Ch 11.
- No em dashes, no near-empty pages and no stranded headings.
- The resale-price rules in Ch 10 were checked against the FTC antitrust guide on manufacturer-imposed requirements and added to the official sources list.
- A fresh reader recomputed every number and every multiple-choice answer, and all of them were right. It flagged 3 serious items, all now fixed: one legal sentence was worded too broadly, and two cross-references were wrong. I also fixed about 15 smaller wording points and reordered the Ch 11 answer choices so they no longer follow the same a–d pattern as Ch 10.
- New running facts are added to `book_facts.md`.

Round 7 is next: Ch 12 Raising Prices, Ch 13 Promotions, Coupons and Payment Terms, and the Unit 4 Review. Files are sent: `Pricing-and-Profit-Made-Clear-ch1-11.pdf` and `Margin-and-Model-backup.zip`.

## Human

next

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used WebFetch]_

_[Claude used WebFetch]_

_[Claude used WebSearch]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch12.md`**

```markdown
@chapter 12 | Raising Prices
@unit 4
@intro
Many owners put off raising prices for years. They worry about losing customers, and each year of rising costs makes the eventual rise larger and harder to explain. Chapter 1 showed that price is the most powerful lever on profit, and chapter 11 showed how expensive a price cut is. A price rise works the other way: each sale earns more, so the business can afford to lose some sales and still come out ahead.

This chapter shows how to calculate the sales a price rise can afford to lose, how to respond when costs rise, which ways of raising prices customers accept most easily, how to tell customers, and how to raise the price of a subscription that customers pay every month. It follows Rosa's sourdough, Priya's scarves, Maria's hourly rate, Ledgerly's Standard plan and a paper-cost rise at Ridgeway Print.
@endintro

By the end of this chapter you will be able to:

- calculate the share of sales a price rise can lose before total contribution falls, and read a table of those limits;
- compare holding a price, passing on a cost rise in dollars and keeping the same percentage margin;
- choose among ways of raising prices, including raising them for new customers first;
- plan and write a notice that tells customers about a price rise;
- judge a subscription price rise by its effect on customer lifetime value.

## 12.1 How Many Sales a Price Rise Can Lose

::: box kq
How far can sales fall after a price rise before the business is worse off?
:::

A price rise adds its full amount to the contribution from each unit, because cost does not change. The business can therefore sell fewer units and still earn the same total contribution. The limit is set by a formula that mirrors the discount formula in chapter 11:

::formula Most sales a price rise can lose = Increase &divide; (Contribution per unit + Increase)

As in chapter 11, state the increase and the contribution in dollars per unit, or both as a percent of the original price. The result is the largest share of units the business can lose and still earn the same total contribution. If it loses less, the rise adds profit.

### Rosa's Sourdough

Hearth sells about 900 sourdough loaves a month at $8.00, with a variable cost of $1.70, so each loaf contributes $6.30. A rise to $8.50 adds $0.50 to each loaf. The most sales Rosa could lose is $0.50 &divide; ($6.30 + $0.50) = 7.35%, so she would need to sell at least 834 loaves a month.

Chapter 7 estimated that Hearth would sell about 830 loaves at $8.50. That is just below the limit: contribution would be 830 &times; $6.80 = $5,644, against 900 &times; $6.30 = $5,670 today. The formula and the demand estimate agree that the rise would not pay, which is why Rosa kept the price at $8.00.

### Rises and Cuts Are Not Mirror Images

::table Table 12.1 | Most sales a price rise can lose before total contribution falls
cols: l | n | n | n | n | n | n
head: Price rise | 20% margin | 30% margin | 40% margin | 50% margin | 60% margin | 70% margin
row: 5% | 20.0% | 14.3% | 11.1% | 9.1% | 7.7% | 6.7%
row: 10% | 33.3% | 25.0% | 20.0% | 16.7% | 14.3% | 12.5%
row: 15% | 42.9% | 33.3% | 27.3% | 23.1% | 20.0% | 17.6%
row: 20% | 50.0% | 40.0% | 33.3% | 28.6% | 25.0% | 22.2%
src: Source: Margin & Model calculation. Most sales lost = Increase &divide; (Contribution margin + Increase). Margins are contribution as a percent of the original price.
::end

::figure fig12_1

Compare Table 12.1 with Table 11.2. At a 50% margin, a 10% price cut needs 25% more units to stay even, while a 10% price rise can lose 16.7% of units. For Sam's drinks, a 10% rise can lose 13.0% of sales, the figure chapter 1 found.

The table also shows that a low-margin business has the most to gain from a price rise. At a 20% margin, a 10% rise could lose a third of its sales and still earn the same contribution. A business on thin margins that has not raised prices while its costs rose should look here first.

::: box cyu
1. A product sells for $40 and has a variable cost of $24. What share of sales could a 10% price rise lose before total contribution falls?
2. Using Table 12.1, how many sales could a business with a 30% margin lose after a 5% price rise?
3. Rosa's estimate at $8.50 was 830 loaves. How many loaves would she need to sell for the rise to pay?
:::

::: box terms
<dl><dt>Most sales a price rise can lose</dt> <dd>The largest share of units a business can lose after a price rise and still earn the same total contribution: increase &divide; (contribution per unit + increase).</dd></dl>
:::

## 12.2 When Costs Rise

::: box kq
When a cost rises, how much should the price rise?
:::

When a cost rises, a business has three broad choices: hold the price and accept less contribution per unit, raise the price by the dollar amount of the cost rise, or raise it enough to keep the same percentage margin. The choice matters more than it first appears.

### Priya's Scarves

Freight charges rise, and the landed cost of Priya's scarves goes from $18 to $20. She sells about 100 a month at $45, which earned $2,700 of gross profit a month before the rise.

::table Table 12.2 | Cobalt & Thread: three responses to a $2 cost rise
cols: l | n | n | n
head: | Hold at $45 | Pass on $2: $47 | Keep 60% margin: $50
row: Price rise | 0.0% | 4.4% | 11.1%
row: Gross profit per scarf | $25 | $27 | $30
row: Scarves needed to earn $2,700 a month | 108 | 100 | 90
total: Gross profit at 100 scarves | $2,500 | $2,700 | $3,000
src: Source: Cobalt & Thread, a fictional business. Landed cost rises from $18 to $20. Before the rise: $45 price, $27 gross profit, 100 scarves a month.
::end

Holding the price costs Priya $200 a month, and she would need 8% more sales to make it back. Passing on the $2 keeps her gross profit per scarf at $27; she earns the same as before only if she loses no sales at all. Keeping her 60% margin means a price of $20 &divide; 0.40 = $50, which raises her gross profit per scarf to $30. She could then lose 10 of her 100 sales and still earn $2,700.

Keeping the percentage margin is a real price rise on top of the cost: the customer pays $5 more for a $2 cost increase. It is right when the old margin was itself the target, as Priya's 60% is (chapter 3), and when customers will accept it. Passing on only the dollar cost is the smaller rise, easier to explain, but it slowly lowers the percentage margin each time costs rise. Chapter 10 showed the same effect through a channel: a reseller that keeps its percentage margin passes on more than the cost rise.

### Do Not Wait Too Long

Costs often rise a little each year. A business that never raises its price watches its contribution shrink without a single visible decision. Many businesses review their prices on a fixed date each year, compare costs with a year earlier, and make a small rise rather than a large one every few years. A small regular rise is easier for customers to accept and easier to explain.

::: box cyu
1. A product costs $18 and sells for $30, a 40% margin. Its cost rises by $3. What price passes on the dollar rise, and what price keeps the 40% margin?
2. Why does passing on only the dollar amount of each cost rise lower the percentage margin over time?
3. Priya holds the price at $45. How many more scarves a month must she sell to earn the same $2,700 as before?
:::

## 12.3 Ways to Raise a Price

::: box kq
Besides raising the list price, what ways of charging more do customers accept most easily?
:::

A price rise does not have to be the same percentage on everything, for everyone, at once. Several approaches reduce the sales lost:

- **Raise for new customers first.** New customers have no old price to compare with, so they judge the new price against rivals and value. Existing customers keep their price for a set time, then move to the new one. Ledgerly did this in chapter 9.
- **Raise some products more than others.** Products that customers compare closely with rivals' prices, such as the ones on the front of a menu, stay put. Products that are bought less often, are less easy to compare, or are worth much more than they cost rise more. Chapter 7 showed how to estimate which products customers watch most.
- **Raise the price when the product improves.** A new feature, a better ingredient or a faster service gives customers a visible reason. Make sure the improvement is real.
- **Charge for extras that were free.** Delivery, rush jobs, extra revisions or setup may have been given away. Charging for them raises the price for the customers who use them and leaves the rest unchanged.
- **Reduce standing discounts.** A business that gives regular customers 10% off as a habit can lower or remove the discount, but this is still a price rise and should be explained like one.
- **Change the pack size, openly.** Selling a smaller pack at a lower price, or a larger pack at a higher one, changes the price per unit. Cutting the size while keeping the price the same and saying nothing leaves customers who notice feeling misled. State the new size clearly.

A business should also think about how it will look. A rise that takes a price just past a round number, such as from $9.75 to $10.25, may be noticed more than a slightly larger rise that stays below it. And a rise during a shortage or emergency can damage trust for years, even if it is legal; many states also limit price rises on essential goods during declared emergencies.

::: box cyu
1. A plumber has always included the first 30 minutes of travel free. Explain how charging for travel can raise the plumber's average price, and which customers it affects.
2. Why are existing customers more likely than new ones to notice and resist a price rise?
3. A café raises the price of its most popular drink and leaves the others alone. Is that likely to lose more or fewer sales than raising the others and leaving the popular drink alone? Why?
:::

## 12.4 Telling Customers

::: box kq
How should a business tell customers about a price rise?
:::

Chapter 5 noted that customers accept price rises that follow visible cost increases more readily than rises that seem to take advantage of them. How a rise is announced affects how many customers stay.

### Six Steps

1. **Decide the new price and date first.** Do not announce a rise and then change it.
2. **Give notice.** Business customers need time to update their own budgets and prices; a month or more is common, and contracts may set a notice period. Shop customers need less, but a sign a week or two ahead is courteous.
3. **Give the reason in one or two plain sentences.** Name the cost that rose or the improvement made. Do not exaggerate.
4. **Say what stays the same.** Quality, service, terms and anything the customer values.
5. **Offer a choice where possible.** A smaller package, a lower tier (chapter 9), a lock-in at the old price for a year paid in advance, or the old price for orders placed before the date.
6. **Prepare staff.** Whoever answers the phone or stands at the counter needs the reason and the answer to the obvious questions.

### Maria's Rate Rise

Maria has charged $100 an hour for two years (chapter 8), while her rent, software and insurance have risen. She decides on $110. Each billable hour has $10 of variable costs, so contribution per hour rises from $90 to $100, and she could lose $10 &divide; ($90 + $10) = 10% of her billable hours without earning less. On last year's 1,152 billable hours, that is 115 hours. If she keeps them all, she earns $11,520 more a year.

She quotes $110 to new clients at once and writes to existing clients three months ahead:

> From April 1, my hourly rate will be $110, up from $100. It has not changed in two years, while the costs of running the studio have risen. Projects you approve before April 1 will be billed at the current rate. My service, turnaround and the way I work with you will not change. If you would like to talk about how this affects a project you are planning, please call me.

Her retainer client (chapter 8), who pays $1,700 a month for up to 20 hours, moves to $1,870 at the next renewal, with extra hours at $105 instead of $95.

::: box cyu
1. Rewrite Maria's notice for a shop customer who buys bread twice a week. What would you keep and what would you cut?
2. Why should a business decide the new price and date before it tells any customer?
3. Maria's retainer rises 10%. What is the new effective hourly rate if the client uses 17 hours a month?
:::

## 12.5 Raising Subscription Prices

::: box kq
How should a business judge a price rise for subscribers who pay every month?
:::

A subscription customer sees the price every month, so a rise is noticed at once, and every customer can cancel. The test for a subscription price rise is its effect on customer lifetime value, which depends on the cancellation rate as well as the price (chapter 9).

### Ledgerly's Standard Plan

Ledgerly has 660 customers on its Standard plan at $30 a month. Chapter 7's price test found that customers who signed up at $36 cancelled at 5% a month against 4% at $30. Ledgerly now plans $33 for all Standard customers, with 60 days' notice and a new reporting feature. Contribution per customer rises from $24.60 to $33 &minus; $5.40 = $27.60 a month.

::table Table 12.3 | Ledgerly: lifetime value of a Standard customer at $30 and $33
cols: l | n | n | n
head: | Monthly contribution | Monthly cancellation rate | Customer lifetime value
row: $30 today | $24.60 | 4.0% | $615
row: $33, cancellations unchanged | $27.60 | 4.0% | $690
row: $33, cancellations as at $36 | $27.60 | 5.0% | $552
src: Source: Ledgerly, a fictional business. Lifetime value = monthly contribution &divide; monthly cancellation rate (chapter 9).
::end

::figure fig12_2

The rise pays over a customer's lifetime only if the cancellation rate stays below $27.60 &divide; $615 = about 4.5% a month. That leaves room for a small rise in cancellations, but not much.

There is also a short-term effect. Some customers cancel as soon as they receive the notice. If 20 of the 660, 3%, leave at once, monthly contribution from Standard customers still rises from 660 &times; $24.60 = $16,236 to 640 &times; $27.60 = $17,664, an increase of $1,428 a month. Ledgerly will watch the monthly cancellation rate for six months after the change, and offer customers who complain the option of the annual plan, whose price rises from $300 to $330 only at their next renewal.

### Good Practice for Subscriptions

- Tell subscribers before the change takes effect, in a message they will see, with the new price, the date and how to cancel. Subscription laws require clear terms and a simple way to cancel (chapter 9), and some states also require advance notice of price changes on automatically renewing plans. Check the rules that apply to you; this is not legal advice.
- Tie the rise to something the customer gains where possible.
- Consider keeping long-standing customers at the old price for a few months, but avoid keeping them there for good (chapter 9).
- Measure cancellations by group: customers who joined recently, long-standing ones and annual subscribers often respond differently.

::: box cyu
1. If Ledgerly's cancellation rate settles at 4.5% after the rise, what is customer lifetime value at $33? Does the rise pay?
2. Why is a subscription price rise judged by lifetime value rather than by monthly contribution?
3. Why might customers on an annual plan react differently to a price rise from monthly customers?
:::

::: box bip long "Ridgeway's Paper Costs"
Ridgeway Print charges $260 for a standard print job (chapter 4) and expects about 350 jobs this quarter. Paper and ink cost $80 a job until its supplier raises prices by 15%, to $92. The owner considers three responses:

- Hold at $260. Contribution falls from $180 to $168 a job.
- Raise to $272, passing on exactly the $12.
- Raise to $275, a 5.8% rise, and use the round figure in its price list.

::table Table 12.4 | Ridgeway Print: a quarter of standard jobs after the paper-cost rise
cols: l | n | n | n
head: | Hold at $260 | Raise to $272 | Raise to $275
row: Contribution per job | $168 | $180 | $183
row: Contribution at 350 jobs | $58,800 | $63,000 | $64,050
total: Jobs needed to match holding the price | 350 | 327 | 322
src: Source: Ridgeway Print, a fictional business. Paper and ink $92 a job after the rise. Fixed costs unchanged.
::end

At $275, Ridgeway could lose up to 28 of its 350 jobs, 8%, and still earn more than by holding the price. To earn the $63,000 it earned before paper costs rose, it could lose only 5 or 6 jobs.

The owner's customers are mostly local businesses that order the same jobs several times a year. Rival printers buy paper from the same suppliers and face the same rise. She chooses $275, sends regular customers a letter a month ahead, and names the paper cost increase. She considers a separate "paper surcharge" line on invoices, but drops the idea: customers compare the total, a surcharge would need to fall when paper prices do, and a price that looks lower than what the customer will pay misleads. Any quote shows the full price.

**Questions**

1. Show how the jobs needed at $272 and $275 are calculated.
2. Why does the owner compare the $275 price with holding at $260, rather than with the $63,000 earned before the paper rise?
3. If 20 regular customers each bring 2 jobs a quarter, and 3 of them move to a rival after the rise, does the rise still pay? Show your working.
4. List the points the owner's letter should cover, using section 12.4.
:::

::: box tla long "Plan a Price Rise"
Choose a product or service whose price has not changed for at least a year.

1. Find how much its costs have risen since the price was last set.
2. Calculate contribution per unit now and at three possible new prices: hold, pass on the cost rise in dollars, and keep the original percentage margin.
3. For each new price, calculate the most sales the rise can lose before total contribution falls.
4. Estimate how customers will respond. Which customers compare this price most closely, and with what?
5. Choose a price and a date, and decide whether new and existing customers move at the same time.
6. Write a notice of no more than 80 words that follows the six steps in section 12.4.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A price rise adds its full amount to contribution per unit. Most sales a rise can lose = increase &divide; (contribution per unit + increase). A rise can lose fewer units than the same cut must gain, and low-margin businesses gain most from a rise. (12.1)
- When a cost rises, holding the price shrinks contribution, passing on the dollar amount keeps contribution per unit but lowers the percentage margin, and keeping the percentage margin raises the price by more than the cost. Review prices on a fixed date and prefer small regular rises. (12.2)
- Raise for new customers first, raise some products more than others, charge for extras, reduce standing discounts and change pack sizes openly. Watch round-number price points and avoid rises in emergencies. (12.3)
- Decide the price and date first, give notice and a short honest reason, say what stays the same, offer a choice and prepare staff. (12.4)
- Judge a subscription price rise by customer lifetime value: it pays only if cancellations rise less than the higher contribution allows. Give clear notice and track cancellations by group. (12.5)

</div>

### Multiple-Choice Questions

::mcq
1. A product sells for $20 and has a variable cost of $12. The price rises by $2. What share of units could the business lose and still earn the same total contribution?
   a) 10%
   b) 25%
   c) 20%
   d) 16.7%
2. A business has a 40% contribution margin and raises its price by 10%. What is the most sales it can lose before total contribution falls?
   a) 20%
   b) 25%
   c) 33.3%
   d) 10%
3. A product costs $50 and sells for $100. Its cost rises by $5. What price keeps the same 50% margin?
   a) $105.00
   b) $107.50
   c) $100.00
   d) $110.00
4. Which is good practice when telling business customers about a price rise?
   a) Tell them on the day the new price takes effect.
   b) Give advance notice with a short, honest reason.
   c) Announce a range and settle the exact price later.
   d) Avoid giving a reason, since reasons invite argument.
5. A subscription's monthly contribution per customer rises from $20 to $22 after a price rise. Lifetime value was $500. Above what monthly cancellation rate would the rise lower lifetime value?
   a) 4.0%
   b) 4.2%
   c) 5.0%
   d) 4.4%
6. Why do many businesses raise prices for new customers before existing ones?
   a) New customers pay by card.
   b) The law requires it.
   c) New customers have no old price to compare with.
   d) Existing customers cannot cancel.
7. A snack maker reduces its bag from 200 grams to 180 grams and keeps the price. What is the main risk?
   a) Customers who notice may feel misled, especially if the change is not stated clearly.
   b) The price per gram falls.
   c) Contribution per bag falls.
   d) Retailers must lower the shelf price.
8. A business with a 25% contribution margin raises its price by 10%. What is the most sales it can lose before total contribution falls?
   a) 40.0%
   b) 28.6%
   c) 10.0%
   d) 25.0%
9. Which is the strongest sign that a price may be too low?
   a) Sales fall slightly after a rival cuts its price.
   b) Customers ask for a discount on large orders.
   c) Nearly every quote is accepted, and costs have risen since the price was set.
   d) A competitor charges the same price.
::end

### Short-Answer Questions

1. Hearth sells about 120 celebration cakes a month at $36, with a variable cost of $14. The cost of butter and cream adds $2 a cake. Calculate contribution per cake if Rosa holds the price, and at $40. At $40, how many cakes must she sell to earn as much contribution as before the cost rise? As much as if she held the price?
2. A subscription costs $50 a month and $10 a month to serve, and 3% of customers cancel each month. The price rises to $55. Calculate lifetime value before and after if cancellations do not change. What monthly cancellation rate would make lifetime value the same as before?
3. A shop owner says, "If I raise prices, I'll lose customers, so I'll wait until my rivals do." Explain the cost of waiting, and outline a safer way to raise prices.

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch13.md`**

```markdown
@chapter 13 | Promotions, Coupons and Payment Terms
@unit 4
@intro
A promotion is a discount with a purpose: to bring in new customers, clear old stock or fill a quiet period. Chapter 11 showed how to count what a discount costs. This chapter looks at the forms a promotion can take, from "buy one, get one free" to coupons and order thresholds, and at what each really gives away. It also covers two subjects that sit close to promotions: the lasting rules on advertising a sale or a former price, and payment terms, which change the price a customer really pays even when the invoice amount stays the same.

The chapter uses Priya's sweaters and winter coats at Cobalt & Thread, a postcard coupon at Hearth Bakery and an early-payment discount at Northgate Supply.
@endintro

By the end of this chapter you will be able to:

- convert any promotion, such as "buy one, get one free" or "$20 off orders over $100", into a percent discount and its cost in gross profit;
- calculate the cost of a coupon campaign per redemption and per new customer;
- state the lasting principles in the FTC's guides on former prices, comparison prices and "free" offers;
- judge an early-payment discount or longer payment terms as part of the price;
- plan a year of promotions that does not teach customers to wait for the next sale.

## 13.1 Kinds of Promotion

::: box kq
What does each common kind of promotion really give away?
:::

Promotions come in many forms, and the same giveaway can look very different to a customer. To compare them, convert each into the discount it gives on what the customer buys, and the gross profit left.

### Priya's Sweaters

Cobalt & Thread sells wool sweaters at $60. Their landed cost is $24, so each earns $36 of gross profit, a 60% margin. Priya compares four promotions for a customer who buys two sweaters, which at full price would bring $120 and $72 of gross profit.

::table Table 13.1 | Cobalt & Thread: four promotions on two sweaters
cols: l | n | n | n | n
head: | Customer pays | Discount on $120 | Gross profit | Extra volume needed
row: 20% off everything | $96 | 20.0% | $48 | 50.0%
row: Buy one, get the second half price | $90 | 25.0% | $42 | 71.4%
row: Buy one, get one free | $60 | 50.0% | $12 | 500.0%
row: $20 off orders of $100 or more | $100 | 16.7% | $52 | 38.5%
src: Source: Cobalt & Thread, a fictional business. Sweater $60, landed cost $24. Extra volume needed from chapter 11: discount &divide; (gross profit &minus; discount).
::end

::figure fig13_1

"Buy one, get one free" sounds generous because it is: it is a 50% discount on both sweaters, and it leaves $12 of gross profit on a $120 sale. "Second half price" sounds like half off but is only 25% off the pair. These offers suit products with very high margins or stock that must go; on a 60% margin, a free second item needs six times the volume to pay.

The threshold offer works differently. It gives nothing to a customer who buys one sweater, so it does not discount the most common purchase. Its aim is a larger order: a customer buying one $60 sweater must add at least $40 to qualify. It costs less than the others for the same pair and can raise the average sale.

### Other Forms

- **Free gift or service with a purchase.** It costs the business the item's cost, not its price (chapter 11).
- **Rebates.** The customer pays full price and claims money back later. Some never claim, so the cost is lower than the stated amount, but customers know this and may value the offer less.
- **Multi-buys,** such as "3 for $10" on an item usually $4. They raise units per visit and give a discount only to customers who buy the full number.
- **Loyalty rewards.** A free item after a number of purchases, which counts as a discount for customers who would have come anyway (chapter 11).

::: box cyu
1. A shop sells a $30 item that costs $12. What discount does "buy two, get one free" give on three items, and how much gross profit is left?
2. Why can a threshold offer such as "$20 off orders over $100" cost less than a percent off everything?
3. A customer would have bought two sweaters at full price. How much gross profit does Priya give up if that customer uses "buy one, get one free"?
:::

::: box terms
<dl><dt>Promotion</dt> <dd>A temporary offer, usually a discount or extra value, made to reach a goal such as winning new customers or clearing stock.</dd>
<dt>Threshold offer</dt> <dd>A discount given only on orders above a set amount, such as $20 off orders of $100 or more.</dd>
<dt>Rebate</dt> <dd>Money paid back to the customer after a purchase at full price, usually on a claim.</dd></dl>
:::

## 13.2 Coupons and Codes

::: box kq
How does a business measure the cost and the result of a coupon?
:::

A **coupon** is an offer the customer must present, on paper or as a code, to receive it. It works as a fence (chapter 9): customers who care most about price take the trouble to keep and use it, while others pay full price. Each coupon has two costs: the discount on each one redeemed and the cost of getting coupons to people, such as printing, postage or advertising.

### Hearth's Postcards

Rosa mails 2,000 postcards to homes near the bakery, each with "$2 off any purchase of $10 or more." Printing and postage cost $0.40 a card, $800 in all. In Book 1, Rosa's planning model found variable costs of about 33% of sales, so each dollar of shop sales contributes about 67 cents.

After a month, 100 cards have come back, a 5% **redemption rate**. The average purchase with a card is $14, which contributes 67% &times; $14 = $9.38, less the $2 discount: $7.38. Counter staff note that about 60 of the 100 were regulars.

::table Table 13.2 | Hearth Bakery: first month of the postcard coupon
cols: l | n | n | n
head: | Redemptions | Change per redemption | Change in contribution
row: Regulars who would have come anyway | 60 | &minus;$2.00 | &minus;$120.00
row: New customers | 40 | +$7.38 | +$295.20
row: Printing and postage | | | &minus;$800.00
total: First month | 100 | | &minus;$624.80
src: Source: Hearth Bakery, a fictional business. Contribution 67% of sales, from the Book 1 planning model.
::end

The coupon lost $624.80 in its first month. Its purpose was new customers, and each cost about $800 &divide; 40 = $20 in postage alone. The campaign pays only if enough of the 40 come back at full price. Each full-price visit of $14 contributes $9.38, so Rosa needs $624.80 &divide; $9.38 = 66.6, or 67 repeat visits from them to recover the loss. If 10 of the 40 became weekly customers for two months, about 80 visits, the campaign would pay.

Rosa asks counter staff to stamp a card for each new customer and counts how many come back. Next time she will mail only to streets where few regulars live, which cuts the share of coupons used by people who come anyway.

### Making Coupons Measurable

- Give each campaign its own code, so redemptions can be counted.
- Set an end date and limits, such as one per customer.
- Count the cost of distribution, not only the discount.
- Compare the people who redeem with those who did not get the offer, as in a price test (chapter 7).

::: box cyu
1. A business sends 1,000 coupons at $0.50 each. 4% are redeemed. What is the distribution cost per redemption?
2. Why does mailing coupons to existing regulars usually lower a campaign's return?
3. If 15 of Rosa's 40 new customers each come back six times at full price, does the campaign pay? Show your working.
:::

::: box terms
<dl><dt>Coupon</dt> <dd>An offer, on paper or as a code, that the customer must present to receive a discount.</dd>
<dt>Redemption rate</dt> <dd>The share of coupons or offers distributed that customers actually use.</dd></dl>
:::

## 13.3 Honest Sale and Former-Price Claims

::: box kq
What lasting rules apply when a business advertises a sale, a former price or a "free" offer?
:::

Chapter 5 introduced the FTC's Guides Against Deceptive Pricing (16 CFR Part 233), which give the Federal Trade Commission's view of when price comparisons mislead. Their principles have stood for decades and are worth knowing in plain terms:

- **Former prices.** A "was" price should be the actual price at which the product was offered to the public, openly and in good faith, on a regular basis for a reasonably substantial period. A price raised just before a sale so that the markdown looks bigger is not genuine. A reduction so small that customers would not see it as a real saving can also mislead.
- **Comparisons with other sellers.** A claim that a price is lower than elsewhere should rest on prices at which the product, or one essentially similar, is actually sold in substantial amounts in the area, not at a few unusual outlets.
- **List and suggested prices.** A maker's suggested retail price is not automatically a fair comparison. A retailer should check that it is not well above the prices at which the product actually sells in the area before advertising a reduction from it.
- **"Free" and two-for-one offers.** If an item is offered free with the purchase of another, the item that must be bought should be at its regular price, in its usual quantity and quality, and all the conditions should be clear at the start. The FTC's separate Guide Concerning Use of the Word "Free" (16 CFR Part 251) sets out the same principles in more detail.
- **Claims about the seller and the offer.** A retail price should not be called "wholesale" or "factory" unless it is, and an offer described as limited should be limited.

Many states have their own rules on sale and former-price claims, some of them more specific. This is not legal advice; check the rules that apply where you sell.

### Keeping Records

The practical answer is to keep records of each product's price and the dates it applied. If a "was" price is ever questioned, the records show when and for how long the product was offered at that price. Records also guard against a quieter problem: a product that is "on sale" most of the year. Once a sale price has been the usual price for long enough, the old price stops being a genuine comparison, and customers stop believing it.

::: box cyu
1. A shop prices a lamp at $80 for two days, then advertises it as "was $80, now $50." Why does the FTC guide treat this "was" price as not genuine?
2. A supplier's tag says "Compare at $49." No shop in the area sells the item above $35. Should a retailer use the tag in its advertising? Why?
3. A café offers "free cookie with any coffee" and raises the coffee price by 50 cents for the offer. What is wrong with this?
:::

::: box terms
<dl><dt>Former price</dt> <dd>A price at which a product was previously offered, shown beside a lower price to indicate a saving.</dd>
<dt>Comparison price</dt> <dd>A higher price shown beside the selling price, such as a former price, a rival's price or a suggested retail price.</dd></dl>
:::

## 13.4 Payment Terms Are Part of the Price

::: box kq
How do payment terms change the price a business customer really pays?
:::

A business that lets customers pay 30 days after delivery is lending them the invoice amount for 30 days. The longer the terms, the more cash the seller has tied up in money owed to it, and the more it costs to carry. Two invoices for the same amount are not the same price if one is paid in 10 days and the other in 60.

### Early-Payment Discounts: The Seller's View

Book 1 (chapter 12) showed how to calculate the yearly cost of an early-payment discount. Terms of **2/10, net 30** let the customer take 2% off if it pays within 10 days; otherwise the full amount is due in 30. Giving up 2% to receive the money 20 days sooner costs the seller 2 &divide; 98 &times; 365 &divide; 20 = 37.2% a year. Even 1/10, net 30 costs about 18.4% a year.

Northgate Supply collects its invoices in about 38 days on average (Book 1, chapter 12). It considers offering 1/10, net 30 to speed collection. It expects customers who buy 40% of its $2,400,000 of yearly sales, $960,000, to take the discount.

::table Table 13.3 | Northgate Supply: cost and benefit of offering 1/10, net 30
cols: l | n
head: | Per year
row: Discount: 1% of $960,000 | $9,600
row: Cash collected sooner: $960,000 &divide; 365 &times; 27.7 days | $72,855
row: Interest saved on that cash at 8% a year | $5,828
total: Cost of the discount less interest saved | $3,772
src: Source: Northgate Supply, a fictional business. Average collection 37.7 days (Book 1). Line of credit assumed at 8% a year.
::end

The discount costs $9,600 a year and saves about $5,800 of interest, so Northgate would be about $3,800 a year worse off, before counting the customers who already pay early and would now take 1% for nothing. Like any discount, it is also a price cut: at Northgate's 30% margin, 1% off needs 1% &divide; 29% = 3.4% more sales from those customers just to stay even (chapter 11). An early-payment discount makes sense mainly when a business is short of cash and cannot borrow, or when slow payers are a real risk of not paying at all.

### Cheaper Ways to Get Paid Sooner

- Take a deposit before starting large or custom orders.
- Take card payment for small accounts, if the card fee costs less than carrying the invoice.
- Agree shorter terms with new customers and lengthen them only for reliable ones.
- State late-payment terms in the contract, and follow up overdue invoices promptly (Book 1, chapter 12).

### Longer Terms as a Concession

The same arithmetic works in reverse. When a customer asks for a better deal, longer terms can cost less than a lower price. The mid-sized contractor in chapter 11 who buys $55,000 a year from Northgate asks for 60-day terms instead of 30. The extra 30 days add $55,000 &times; 30 &divide; 365 = about $4,521 to what the contractor owes Northgate at any time. At 8% a year, carrying that costs about $362 a year, far less than the $2,750 cost of a 5% discount. Longer terms raise the risk of not being paid, so Northgate checks the contractor's payment record first.

::: box cyu
1. What is the yearly cost to a seller of offering 2/10, net 30? Why is it so high when the discount is only 2%?
2. Why might an early-payment discount give money away to customers who already pay quickly?
3. A customer buys $73,000 a year and asks for 30 more days to pay. If the seller's borrowing costs 10% a year, what do the longer terms cost each year?
:::

::: box terms
<dl><dt>Payment terms</dt> <dd>The conditions on which a customer must pay, such as the number of days after the invoice and any discount for paying early.</dd>
<dt>2/10, net 30</dt> <dd>Terms that allow a 2% discount for payment within 10 days, with the full amount due in 30 days.</dd></dl>
:::

## 13.5 Planning a Year of Promotions

::: box kq
How often should a business run promotions, and how should it plan them?
:::

A promotion that works once is tempting to repeat. Run too often, promotions change what customers expect. They learn the pattern and wait for the next sale, as Sam's regulars waited for his afternoon offer (chapter 11), and the sale price slowly becomes the price customers think is fair (chapter 5). The full price then loses customers, and a former price is no longer a genuine comparison (section 13.3).

A simple yearly plan keeps promotions in check:

1. **Set a goal for each promotion:** new customers, clearing seasonal stock, filling a slow month or launching a product. A promotion without a goal cannot be measured.
2. **Choose the form that suits the goal.** A first-order code reaches new customers; a clearance markdown suits old stock; a threshold offer raises order size.
3. **Calculate the volume each needs** using chapter 11, and set a test of success before it starts.
4. **Space promotions out** so that most sales happen at full price, and avoid running the same offer at the same time every year if customers start to wait for it.
5. **Review each one afterward** against a baseline (chapter 11), and keep only the ones that paid.

::: box cyu
1. Why does a business that is "always on sale" find it hard to sell at full price?
2. Match each goal with a form of promotion: winning new customers, clearing last season's stock, raising the average order.
3. What test of success could Rosa set before her next postcard campaign?
:::

::: box bip long "Cobalt's Winter Coats"
Priya bought 60 wool coats for the winter, at a landed cost of $70 each. She sold them at $160 throughout the season, from early October to mid-December, a gross profit of $90 a coat. By January, 36 have sold and 24 remain, $1,680 of stock at cost.

She considers two plans:

- **Clear now.** Mark the coats down 30% to $112 in January, then 50% to $80 in February for any left. She expects to sell 16 at $112 and 8 at $80.
- **Hold until next fall.** Store the coats and sell them again at $160. Styles change, so she expects to sell only 8 at full price and the other 16 at $80 at the end of next season. The $1,680 of stock would be financed for nine months on her line of credit at 9% a year (Book 1, chapter 12).

::table Table 13.4 | Cobalt & Thread: gross profit on 24 remaining coats
cols: l | n | n
head: | Clear now | Hold until next fall
row: Coats at $160 (gross profit $90) | | 8: $720
row: Coats at $112 (gross profit $42) | 16: $672 |
row: Coats at $80 (gross profit $10) | 8: $80 | 16: $160
row: Interest on stock for nine months | | &minus;$113
total: Gross profit less interest | $752 | $767
src: Source: Cobalt & Thread, a fictional business. Landed cost $70 a coat.
::end

Holding earns about $15 more on paper, and only if her guesses about next fall prove right. It also keeps 24 coats in storage space she needs for new stock, and leaves $1,680 tied up that clearing would turn into $2,432 of cash by February. Priya clears now.

Her sale sign reads "Was $160, now $112." The coats were offered at $160 openly for the whole selling season, so the former price is genuine. The supplier's tag on each coat says "Compare at $220," but no shop nearby sells the coat at that price, and Priya never did. She removes the tags before the sale.

**Questions**

1. Show how $752 and $767 are calculated.
2. How many coats would Priya need to sell at full price next fall, with the rest at $80, for holding to beat clearing by $200?
3. Why is "Was $160" a fair comparison while "Compare at $220" is not?
4. Name two costs or risks of holding the coats that the table leaves out.
:::

::: box tla long "Plan Next Year's Promotions"
Choose a business you know and plan its promotions for the next twelve months.

1. List the slow months, the seasonal stock that must clear and the times new customers are most likely to try it.
2. Plan no more than four promotions. Give each a goal, a form and dates.
3. For each, convert the offer into a percent discount and calculate the extra volume needed, using chapter 11.
4. Estimate the share of buyers who would have bought anyway, and adjust your estimate of the result.
5. Write the wording for one advertisement. Check every comparison price against section 13.3.
6. Review the business's payment terms for business customers, if any. Is any discount for early payment worth its yearly cost?
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Convert every promotion into the discount it gives on what the customer buys. "Buy one, get one free" is 50% off both items; "second half price" is 25% off the pair. Threshold offers give nothing on small orders and aim to raise order size. (13.1)
- A coupon is a fence that reaches price-sensitive customers. Count the discount on each redemption, the cost of distribution and the redemptions by customers who would have come anyway, then track whether new customers return at full price. (13.2)
- The FTC's guides say a former price should be a real price offered openly for a reasonable period; comparisons with other sellers and suggested prices should reflect real sales in the area; and "free" offers should not raise the price of what must be bought. Keep price records. (13.3)
- Payment terms are part of the price. An early-payment discount of 2/10, net 30 costs the seller 37.2% a year; it pays mainly when cash is short or collection is risky. Longer terms can be a cheaper concession than a lower price. (13.4)
- Give every promotion a goal, a form that fits it and a test of success. Space promotions out so customers do not learn to wait. (13.5)

</div>

### Multiple-Choice Questions

::mcq
1. A customer buys two identical items under "buy one, get one free." What discount is that on the two items?
   a) 100%
   b) 25%
   c) 33.3%
   d) 50%
2. A business mails 1,000 coupons at $0.50 each, and 4% are redeemed. What is the distribution cost per redemption?
   a) $0.50
   b) $12.50
   c) $20.00
   d) $5.00
3. According to the FTC's Guides Against Deceptive Pricing, a genuine former price is one that:
   a) The product was actually offered at to the public, openly and in good faith, on a regular basis for a reasonably substantial period
   b) The supplier printed on the product's tag
   c) Was charged for at least one day before the sale
   d) Is the highest price charged by any seller in the country
4. Under the FTC's guidance on "free" offers, which is required?
   a) The free item must be worth less than $10.
   b) The offer must last at least a month.
   c) The item that must be bought is at its regular price, and the conditions are clear at the start.
   d) Free offers may be made only by makers.
5. What is the approximate yearly cost to a seller of offering 2/10, net 30?
   a) 2%
   b) 37.2%
   c) 24.5%
   d) 18.4%
6. What discount does "buy one, get the second half price" give on two identical items?
   a) 50%
   b) 12.5%
   c) 33.3%
   d) 25%
7. A shop runs a "sale" on one product for most of the year. What is the main problem?
   a) The product's margin rises.
   b) The shop must lower its other prices.
   c) The sale price becomes the price customers expect, and the "was" price stops being a genuine comparison.
   d) Customers buy more at full price.
8. What is the main aim of "$10 off orders of $50 or more"?
   a) To raise the amount customers spend per order
   b) To give every customer the same discount
   c) To clear old stock
   d) To reward customers who pay early
9. A customer buys $73,000 a year and asks for 30 more days to pay. The seller borrows at 10% a year. What do the longer terms cost the seller each year?
   a) $7,300
   b) $6,000
   c) $730
   d) $600
::end

### Short-Answer Questions

1. Priya must choose between "20% off all sweaters" and "$25 off orders of $150 or more" for a weekend. Sweaters sell at $60 and cost $24. Calculate her gross profit from a customer who buys three sweaters, and from one who buys two, under each offer. Which offer would you choose, and what would you watch for?
2. A distributor's average customer pays in 45 days. It considers 2/10, net 30, and expects customers buying $500,000 a year to take it and pay in 10 days instead of 45. It borrows at 9% a year. Calculate the yearly cost of the discount and the interest saved. Should it offer the terms?
3. A gift shop owner wants to advertise "Compare at $49, our price $29" using the suggested retail price printed by the maker. Explain what the owner should check first, and why.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Pricing-and-Profit-Made-Clear-ch1-13.pdf, Margin-and-Model-backup.zip**

Round 7 is done. Book 2 is now 205 pages: 10 front, 193 body.

**New in this round:**
- **Ch 12, Raising Prices:**
  - How many sales a price rise can lose and still pay, with a full table.
  - What to do when costs rise: hold the price, pass on the dollar rise, or keep the same margin.
  - Ways to raise prices and how to tell customers, using Maria's rate letter.
  - Raising a subscription price, judged by lifetime value, using Ledgerly.
  - Business in Practice: Ridgeway's paper costs. 2 figures.
- **Ch 13, Promotions, Coupons and Payment Terms:**
  - What "buy one, get one free" and the other common offers really give away.
  - Hearth's postcard coupon.
  - The FTC rules on "was" prices and "free" offers.
  - Early-payment discounts from the seller's side, with only a short pointer back to Book 1's formula.
  - Business in Practice: Priya's end-of-season coats. 1 figure.
- **Unit 4 Review:** the main case is Hearth's wholesale prices.

**Checks:**
- The FTC section was checked against the official rules. A "was" price has to be a real price offered openly to the public on a regular basis for a reasonably substantial period. A price inflated just to make a markdown look bigger counts as fake.  For "free" and two-for-one offers, all the conditions must be clear from the start. 
- The fresh reader recomputed every number and every multiple-choice answer, and found 3 serious problems. All are now fixed:
  - One Unit 4 Review question had no correct answer among its choices.
  - The Ridgeway story contradicted Ch 4, which said an online printer was taking Ridgeway's simple jobs.
  - One example about round-number prices could not work as written.
- I also fixed about 17 smaller points, including tightening the legal wording to match the rules more closely.
- All check scripts pass. There are no em dashes and no near-empty pages. Ch 12 spilled one line onto a page of its own, so I trimmed it.

Next is Round 8: Ch 14 Product Mix and Customer Profitability, Ch 15 Building and Reviewing a Pricing Plan, the Unit 5 opener and the Unit 5 Review. Files sent: `Pricing-and-Profit-Made-Clear-ch1-13.pdf` and `Margin-and-Model-backup.zip`.

## Human

next

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch14.md`**

```markdown
@chapter 14 | Product Mix and Customer Profitability
@unit 5
@intro
A business that sells many products to many customers earns very different amounts from each. Some products carry the business; others barely cover their own costs. Some customers buy in large, simple orders and pay on time; others order little and often, ask for rush deliveries and pay late. Total profit hides these differences. This chapter shows how to find them and what to do about them.

It starts with a product report that separates the costs each product causes from the overhead it is given a share of, and uses it to decide whether to drop a product. It then shows how to choose the best mix when capacity is limited, how to measure the profit from each customer once the cost of serving them is counted, and how to act on the results. It uses four of Hearth Bakery's lines and two of Northgate Supply's customers.
@endintro

By the end of this chapter you will be able to:

- build a product report that shows contribution, product margin and profit after overhead;
- explain why dropping a product that shows a loss after overhead can lower profit;
- rank products by contribution per unit of a limited resource and choose a better mix;
- calculate the profit from a customer after the cost of serving it;
- choose among repricing, redesigning, changing terms and dropping for weak products and customers.

## 14.1 Which Products Make Money

::: box kq
How can a business see which of its products really earn money?
:::

Chapter 2 built the full cost of a product in three layers: variable cost, direct fixed costs and a share of overhead. A product report shows the same layers for each product line in a month:

- **Contribution** is sales less variable costs. It is what each sale adds to the business.
- **Product margin** is contribution less the product's **direct fixed costs**, the fixed costs that exist only because of the product, such as a baker's shift that makes only that line. It is what the business would lose if the product disappeared.
- **Profit after overhead** is product margin less the product's share of shared costs, such as rent and counter staff, allocated as in chapter 2. It shows whether the product pays its way over time.

### Hearth's Four Lines

Rosa prepares a report for four of Hearth's lines in March, using the same overhead pools and bases as chapter 2: kitchen costs by oven hours ($5.69 an hour) and shop and office costs by sales dollars (29.9 cents a dollar).

::table Table 14.1 | Hearth Bakery: four product lines, March
cols: l | n | n | n | n
head: | Sourdough | Seeded rye | Baguettes | Cinnamon buns
row: Units sold | 900 | 400 | 1,200 | 800
row: Price | $8.00 | $9.00 | $4.00 | $4.50
sub: Sales | $7,200 | $3,600 | $4,800 | $3,600
row: Variable costs | $1,530 | $768 | $1,080 | $1,280
sub: Contribution | $5,670 | $2,832 | $3,720 | $2,320
row: Direct fixed costs | $2,500 | $600 | $1,200 | $1,100
sub: Product margin | $3,170 | $2,232 | $2,520 | $1,220
row: Share of overhead | $2,746 | $1,305 | $1,778 | $1,362
total: Profit after overhead | $424 | $927 | $742 | &minus;$142
src: Source: Hearth Bakery, a fictional business. Sourdough and seeded rye from chapters 1 to 3. Oven hours: sourdough 104, rye 40, baguettes 60, buns 50. Direct fixed costs are bakers' shifts and equipment used only for that line.
::end

::figure fig14_1

The cinnamon buns show a loss of $142 a month after overhead. Their contribution margin, 64.4% of sales, is also well below the other three lines, which all earn between 77% and 79%. Together the four lines earn $14,542 of contribution on $19,200 of sales, a weighted contribution margin of 75.7%. As chapter 3 showed for gross margin, the overall figure is weighted by sales, so a shift in sales toward buns would lower it even if no price changed. Chapter 15 shows how to measure that effect.

::: box cyu
1. Using Table 14.1, which line earns the most product margin, and which earns the most profit after overhead? Why can the answers differ?
2. What is the difference between a direct fixed cost and a share of overhead?
3. If bun sales doubled to 1,600 a month with no extra direct fixed costs, what would their product margin become?
:::

::: box terms
<dl><dt>Product margin</dt> <dd>A product's contribution less its direct fixed costs; the amount the business would lose if the product were dropped. Also called segment margin.</dd>
<dt>Profit after overhead</dt> <dd>A product's product margin less its allocated share of overhead.</dd>
<dt>Product report</dt> <dd>A report showing sales, contribution, product margin and profit after overhead for each product or product line.</dd></dl>
:::

## 14.2 Dropping a Product

::: box kq
What happens to profit if a business drops a product that shows a loss?
:::

A product that shows a loss after overhead looks like a drain. The test for dropping it is narrower: which costs would actually go away? If Rosa stops making cinnamon buns, she saves their $1,280 of variable costs and the $1,100 pastry baker's shift. She loses their $3,600 of sales. The rent, the counter staff, the utilities and the rest of the overhead stay.

::table Table 14.2 | Hearth Bakery: effect of dropping cinnamon buns, per month
cols: l | n
head: | Change
row: Sales lost | &minus;$3,600
row: Variable costs saved | +$1,280
row: Pastry baker's shift saved | +$1,100
total: Change in Hearth's profit | &minus;$1,220
src: Source: Table 14.1. Hearth Bakery, a fictional business. Overhead of $1,362 is shared among the other lines.
::end

Hearth's profit would fall by $1,220 a month, the buns' product margin. The $1,362 of overhead the buns were carrying would be shared among the remaining lines, making each of them look less profitable. Book 1, chapter 5, set out the same test for Hearth's wholesale channel.

### When Dropping Does Pay

Dropping a product raises profit only in three cases:

- **Its product margin is negative.** The product does not cover even its own direct costs.
- **Fixed costs really go away.** If dropping the product lets the business give up space, equipment or staff hours that would otherwise stay, those savings count.
- **The capacity can earn more elsewhere.** If oven hours, shelf space or staff time are full, another product may earn more from them (section 14.3).

Products also affect each other. Many of Hearth's bun buyers also buy coffee or a loaf. Dropping buns could lose some of those sales too, so the true loss may be larger than $1,220. A product that brings in customers who buy other things can be worth keeping even when its own margin is thin, as long as that effect is real and measured, not assumed.

::: box cyu
1. A product line has sales of $10,000 a month, variable costs of $4,000, direct fixed costs of $5,000 and allocated overhead of $3,000. What happens to profit if it is dropped?
2. Why do the other lines look less profitable after a product is dropped, even if nothing about them has changed?
3. Name one product you know that a business might keep mainly because it brings in customers who buy other things.
:::

## 14.3 Choosing the Mix When Capacity Is Full

::: box kq
When a business cannot make or sell everything customers want, which products should get its limited capacity?
:::

When a business has spare capacity, every product with a positive product margin adds profit. When capacity is full, each product competes with the others for the same oven hours, machine hours, shelf space or staff time. The resource that runs out first is the **constraint**. The best use of it is the product that earns the most contribution per unit of the constraint, not the one with the highest margin per item.

### Hearth's Ovens

By autumn, Hearth's ovens are fully booked. Rosa ranks her four lines by contribution per oven hour:

::table Table 14.3 | Hearth Bakery: contribution per oven hour, March
cols: l | n | n | n
head: | Contribution | Oven hours | Contribution per oven hour
row: Seeded rye | $2,832 | 40 | $70.80
row: Baguettes | $3,720 | 60 | $62.00
row: Sourdough | $5,670 | 104 | $54.52
row: Cinnamon buns | $2,320 | 50 | $46.40
src: Source: Table 14.1. Hearth Bakery, a fictional business.
::end

::figure fig14_2

Sourdough earns the most contribution in total and the most per loaf, but rye earns the most per oven hour. Several cafés have asked for seeded rye, and Rosa estimates she could sell 200 more loaves a month to them. Rye bakes at 10 loaves an oven hour, so 200 loaves need 20 oven hours. If she moves 20 hours from buns, she bakes 320 fewer buns, giving up 320 &times; $2.90 = $928 of contribution, and gains 200 &times; $7.08 = $1,416. Profit rises by $488 a month, provided the pastry baker can make rye and the cafés buy it.

Two cautions apply. First, the ranking matters only when capacity is truly full; with spare oven hours, Rosa should bake all four. Second, demand limits the shift. Rosa cannot sell unlimited rye, and dropping buns entirely would lose customers who come for them.

::: box cyu
1. A workshop's machine hours are full. Product A contributes $40 a unit and takes 2 machine hours; product B contributes $30 and takes 1 hour. Which should get the hours, and why?
2. Why does the ranking by contribution per oven hour not matter when the ovens have spare time?
3. In a shop where shelf space is the constraint, what measure would you use to rank products?
:::

::: box terms
<dl><dt>Constraint</dt> <dd>The resource that limits how much a business can make or sell, such as machine hours, oven time or shelf space.</dd>
<dt>Contribution per unit of constraint</dt> <dd>A product's contribution divided by the amount of the limited resource it uses; the measure for ranking products when capacity is full.</dd></dl>
:::

## 14.4 Which Customers Make Money

::: box kq
How can a business measure the profit it earns from each customer?
:::

Two customers who buy the same amount can be worth very different amounts. The difference lies in the **cost to serve**: the costs a business incurs because of how a customer buys, beyond the cost of the goods themselves. Common costs to serve include:

- deliveries, especially small or rush ones;
- processing orders, invoices and returns;
- sales visits and customer support;
- special prices and discounts;
- carrying the customer's unpaid invoices (chapter 13).

### Two of Northgate's Contractors

Northgate Supply estimates its costs to serve from its own records: $35 a delivery, $15 to process an order, $60 a sales visit, and 8% a year to carry unpaid invoices. Two contractors each bought $60,000 of goods last year.

::table Table 14.4 | Northgate Supply: profit from two contractors, last year
cols: l | n | n
head: | Contractor A | Contractor B
row: Sales | $60,000 | $60,000
row: Gross margin | 30% | 26%
sub: Gross profit | $18,000 | $15,600
row: Deliveries (24 and 150 at $35) | &minus;$840 | &minus;$5,250
row: Orders processed (24 and 150 at $15) | &minus;$360 | &minus;$2,250
row: Sales visits (6 and 24 at $60) | &minus;$360 | &minus;$1,440
row: Carrying invoices (30 and 60 days at 8%) | &minus;$395 | &minus;$789
row: Returns handling | | &minus;$600
total: Profit after cost to serve | $16,045 | $5,271
src: Source: Northgate Supply, a fictional business. Contractor B buys at special prices, so its gross margin is lower.
::end

::figure fig14_3

Contractor A places 24 orders of about $2,500 and pays in 30 days. Contractor B places 150 orders of about $400, many as rush deliveries, pays in 60 days and returns goods often. On the same sales, A earns Northgate $16,045, 26.7% of sales, and B earns $5,271, 8.8%. B also gets lower prices, because its owner negotiates hard.

When a business ranks all its customers this way, a common pattern appears. A minority of customers earn most of the profit, many earn a modest amount, and a few lose money once the cost of serving them is counted. The ones that lose money are often not the smallest; they are customers whose buying habits are costly, and who may also have negotiated the lowest prices.

::: box cyu
1. Which costs in Table 14.4 would fall if Contractor B combined its orders into 50 a year?
2. Why might a customer with large sales still earn a business very little profit?
3. A customer pays in 90 days on $40,000 of yearly purchases. At 8% a year, what does carrying its invoices cost?
:::

::: box terms
<dl><dt>Cost to serve</dt> <dd>The costs a business incurs because of how a customer buys, such as deliveries, order processing, support, discounts and carrying unpaid invoices.</dd>
<dt>Customer profitability</dt> <dd>The profit a business earns from a customer after the cost of the goods and the cost to serve.</dd></dl>
:::

## 14.5 Acting on the Numbers

::: box kq
What should a business do about products and customers that earn too little?
:::

A product or customer that earns too little has several possible remedies, and dropping it is usually the last.

**For products:**

- **Reprice.** A product with a low contribution margin may be underpriced. Chapter 12 shows how to test a rise.
- **Redesign or recost.** Change the recipe, the supplier or the pack size, openly, to lower variable cost.
- **Change the mix.** Promote the products that earn the most per unit of the constraint, and give the weak ones less space or time.
- **Drop,** when product margin is negative, when fixed costs will really go away, or when the capacity can earn more elsewhere.

**For customers:**

- **Charge for the cost to serve.** A delivery fee, a minimum order or a charge for rush service makes costly habits visible. Apply such terms to all customers on the same basis (chapter 7).
- **Change terms.** Shorter payment terms, deposits or fewer sales visits for small accounts.
- **Encourage cheaper habits.** Online ordering, combined orders and fixed delivery days.
- **Review special prices.** A customer whose discount was negotiated years ago may no longer earn it.
- **Let a customer go,** only when none of these works, and after checking which costs would actually go away.

Before acting, Rosa and Northgate both check their figures. Cost-to-serve estimates are averages, and a few wrong assumptions can make a good customer look bad. The aim is to change what earns too little, not to punish customers for buying in ways the business has always allowed.

::: box cyu
1. Contractor B in Table 14.4 earns little. Suggest two changes Northgate could make, and estimate the effect of one of them.
2. Why should a delivery fee or minimum order apply to all customers on the same terms?
3. Why is dropping a product or customer usually the last remedy?
:::

::: box bip long "Northgate's Small-Order Fee"
Northgate Supply delivers about 800 orders a year worth less than $150 each, averaging about $100. At a 30% gross margin, a $100 order earns $30 of gross profit, but delivering and processing it costs about $35. Each small order loses about $5, and together they lose about $4,000 a year.

Northgate's operations manager proposes a $25 fee on orders under $150, waived for orders combined with a customer's regular delivery. From talks with customers, the sales team estimates that 40% of small orders would be combined into larger ones, 10% would go to rivals and the other 50% would pay the fee.

::table Table 14.5 | Northgate Supply: estimated yearly effect of a $25 small-order fee
cols: l | n | n | n
head: | Orders | Per order | Yearly effect
row: Combined into larger orders: delivery and processing saved | 320 | +$35 | +$11,200
row: Lost to rivals: delivery and processing saved | 80 | +$35 | +$2,800
row: Lost to rivals: gross profit lost | 80 | &minus;$30 | &minus;$2,400
row: Fees paid | 400 | +$25 | +$10,000
total: Estimated effect | 800 | | +$21,600
src: Source: Northgate Supply, a fictional business. Combined orders keep their gross profit.
::end

The fee would improve profit by about $21,600 a year, nearly a fifth of Northgate's operating income of $112,000 (Book 1). The estimate rests on two assumptions the manager flags. First, the $35 saved per delivery is real only if fewer deliveries mean less driver overtime, fuel and wear, or let Northgate avoid buying another truck; if the driver's hours stay the same, the saving is smaller. Second, the customers lost might have bought other, larger orders too.

Northgate introduces the fee for all customers with two months' notice, publishes its delivery days, and offers online ordering so customers can add small items to their next regular delivery. It will compare small-order counts, delivery costs and customer losses after six months.

**Questions**

1. Show how the $4,000 yearly loss on small orders is calculated.
2. Recalculate the estimated effect if only 20% of small orders are combined, 10% go to rivals and 70% pay the fee.
3. Why does the saving from fewer deliveries depend on what happens to the driver's hours?
4. Why should the fee apply to every customer, including Northgate's largest contractors?
:::

::: box tla long "Rank Products and Customers"
Choose a business you know with several products and many customers.

1. For its five main products, estimate monthly sales, variable costs and any fixed costs that exist only because of each product. Calculate contribution and product margin.
2. Allocate overhead with a sensible base and calculate profit after overhead. Which product looks weakest, and would dropping it raise or lower profit?
3. Name the business's constraint, if it has one, and rank the products by contribution per unit of it.
4. Pick two customers with similar sales. List the costs of serving each and estimate the profit from each.
5. Suggest one change for the weakest product and one for the least profitable customer, and estimate its effect.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A product report shows contribution, product margin (contribution less direct fixed costs) and profit after overhead for each line. The overall contribution margin is weighted by sales, so it changes when the mix changes. (14.1)
- Dropping a product loses its product margin, while most overhead stays. Drop only when product margin is negative, when fixed costs really go away, or when the capacity can earn more elsewhere. Count the effect on other products' sales. (14.2)
- When capacity is full, rank products by contribution per unit of the constraint and move capacity toward the highest, within the limits of demand. (14.3)
- Customer profitability is gross profit less the cost to serve: deliveries, orders, visits, returns, special prices and carrying unpaid invoices. A few customers often earn most of the profit, and some lose money. (14.4)
- Remedies include repricing, redesigning, changing the mix, charging for the cost to serve on equal terms, changing payment terms and encouraging cheaper habits. Drop a product or customer last. (14.5)

</div>

### Multiple-Choice Questions

::mcq
1. A product line has contribution of $6,000 a month, direct fixed costs of $2,500 and allocated overhead of $4,000. What is its product margin?
   a) &minus;$500
   b) $2,000
   c) $3,500
   d) $6,000
2. In question 1, what happens to the business's monthly profit if the line is dropped and the overhead stays?
   a) It falls by $3,500.
   b) It rises by $500.
   c) It falls by $6,000.
   d) It does not change.
3. Which of these is a direct fixed cost of a product line?
   a) The shop's rent
   b) The owner's accounting fees
   c) The ingredients in each unit
   d) A baker's shift that makes only that line
4. A factory's machine hours are full. Product X contributes $60 and uses 3 machine hours; product Y contributes $45 and uses 1.5 hours. Which earns more per machine hour?
   a) X, at $20 an hour
   b) Y, at $30 an hour
   c) X, because it contributes more per unit
   d) They earn the same.
5. Two lines sell $30,000 at a 70% contribution margin and $10,000 at a 50% margin. What is the weighted contribution margin?
   a) 60.0%
   b) 62.5%
   c) 65.0%
   d) 66.7%
6. Which is a cost to serve a customer?
   a) The cost of the goods sold to all customers
   b) Rush deliveries made for that customer
   c) The warehouse rent
   d) The owner's salary
7. A customer pays in 60 days on $73,000 of yearly purchases. At 8% a year, what does carrying its invoices cost each year?
   a) $480
   b) $584
   c) $960
   d) $1,200
8. When is dropping a product with a positive product margin most likely to raise profit?
   a) When it shows a loss after overhead
   b) When its contribution margin is below the average
   c) When its capacity can be used for a product that earns more per unit of the constraint
   d) When customers complain about its price
9. A business finds that one large customer earns it very little after the cost to serve. What is usually the best first step?
   a) Change the terms or habits that make the customer costly to serve
   b) Stop supplying the customer at once
   c) Raise prices for all customers
   d) Allocate less overhead to the customer
::end

### Short-Answer Questions

1. Using Table 14.1, Rosa considers raising the bun price from $4.50 to $5.00. If she still sells 800 buns, what would their product margin and profit after overhead become? (Allocate shop and office overhead at 29.9 cents per sales dollar; kitchen overhead stays at $285.) What is the most bun sales the rise could lose before contribution falls?
2. A shop's shelf space is full. Product P earns $12 of contribution a unit and sells 20 units a month per shelf foot; product Q earns $20 a unit and sells 8 units a month per shelf foot. Which should get more space, and what does a shelf foot earn for each?
3. A manager says, "Customer B is a loss-maker after overhead, so we should drop them." Explain what the manager should check first, and what alternatives exist.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ch15.md`**

```markdown
@chapter 15 | Building and Reviewing a Pricing Plan
@unit 5
@intro
The earlier chapters each dealt with one pricing decision: a cost-plus quote, a value-based price, a bundle, a channel, a discount, a price rise. A business makes many such decisions every year, and they affect one another. A **pricing plan** brings them together: the prices, the rules for changing them, the measures to watch and a date to review them.

This chapter shows what a pricing plan covers, how to track the price a business really receives after discounts and allowances, how to explain a change in profit by price, volume, mix and cost, which measures to watch each month, and how to run a yearly price review. It uses Northgate Supply's contractor prices, Sam's summer quarter, Ledgerly's plans after its price rise and Rosa's plan for Hearth Bakery.
@endintro

By the end of this chapter you will be able to:

- list the parts of a pricing plan and who should decide what;
- build a price waterfall from list price to the price the business really receives;
- explain a change in contribution by its price, volume, mix and cost effects;
- choose a small set of measures to track prices and margins each month;
- run a yearly price review and record its decisions.

## 15.1 What a Pricing Plan Covers

::: box kq
What should a small business's pricing plan contain?
:::

A pricing plan need not be long. For a small business, two or three pages are enough. It records what the business has decided, so that prices are set on purpose and staff apply them the same way. A useful plan covers six things:

1. **Goals.** What the prices must achieve: a target gross or contribution margin (chapter 3), a position against rivals (chapter 6), growth in a new channel.
2. **The price list.** Each product's price, its variable cost, its contribution margin and the method behind the price: cost-plus, value or competitive (Unit 2).
3. **Rules for discounts and terms.** Which discounts exist, who may give them and up to what limit, volume breaks, payment terms and any fees for small orders or rush work (chapters 11, 13 and 14).
4. **Rules for changing prices.** How cost rises are passed on (chapter 12), how much notice customers get and who approves a change.
5. **Measures.** The few numbers checked each month to show whether prices are working (section 15.4).
6. **Review dates.** A fixed date each year for a full review, and the events that trigger an earlier one, such as a large cost rise or a rival's price change.

### Who Decides

In many small businesses, prices leak through discounts that staff give to win or keep a sale. A plan sets limits. At Northgate, a salesperson may give up to 3% off list to keep an order; anything more needs the sales manager, who must note the reason. Limits do not stop sensible discounts. They make each one a decision someone can see and review.

::: box cyu
1. List the six parts of a pricing plan. Which do you think a small business is most likely to leave out?
2. Why should a plan say who may give a discount and up to what limit?
3. Name two events that should trigger a price review before the yearly date.
:::

::: box terms
<dl><dt>Pricing plan</dt> <dd>A short written record of a business's prices, the rules for discounts and price changes, the measures to watch and the dates for review.</dd>
<dt>Discount authority</dt> <dd>The limit up to which a person in the business may give a discount without approval.</dd></dl>
:::

## 15.2 Tracking the Price You Really Get

::: box kq
How much of the list price does a business really keep once every discount, allowance and extra cost is counted?
:::

The list price is the starting point, not the price a business receives. Discounts on the invoice, early-payment discounts, rebates paid later, promotional allowances, free delivery and credits for returns all come off it. Some appear on the invoice; many do not, and are recorded elsewhere in the accounts. The price left after all of them is the **pocket price**. A chart that steps down from the list price to the pocket price is a **price waterfall**.

### Northgate's Contractor Prices

Northgate's finance manager traces a typical contractor order back through the year's records, per $100 of list price:

::table Table 15.1 | Northgate Supply: price waterfall for a typical contractor order
cols: l | n
head: | Per $100 of list price
row: List price | $100.00
row: Discounts on the invoice | &minus;$6.00
sub: Invoice price | $94.00
row: Delivery given free | &minus;$3.00
row: Year-end rebates to large contractors | &minus;$2.00
row: Returns and credits | &minus;$1.00
total: Pocket price | $88.00
src: Source: Northgate Supply, a fictional business. Delivery, rebates and credits are recorded outside the invoice.
::end

::figure fig15_1

Northgate's sales reports show a 30% gross margin, measured on the invoice price: the goods in this order cost $65.80, leaving $28.20 of gross profit on $94.00. Once delivery, rebates and credits are counted, Northgate keeps $88.00 &minus; $65.80 = $22.20, a margin of 25.2% on the pocket price. About a fifth of the gross profit on the invoice leaks away after it.

The waterfall also shows where to act. Free delivery is the largest leak after invoice discounts, which is one reason Northgate introduced its small-order fee (chapter 14). Rebates promised years ago may no longer match what customers buy. Each item can be checked customer by customer, and customers whose pocket price is far below the average deserve a closer look.

::: box cyu
1. A product lists at $120. Invoice discounts take $8 and free delivery and credits $4. What is the pocket price, and what share of the list price does the business keep?
2. Why do many discounts and allowances not show up in the invoice price?
3. A business's reported gross margin is steady, but its pocket price is falling. What might be happening?
:::

::: box terms
<dl><dt>Pocket price</dt> <dd>The price a business really keeps from a sale after every discount, rebate, allowance, free service and credit.</dd>
<dt>Price waterfall</dt> <dd>A chart or table that steps down from the list price to the pocket price, showing each item that reduces it.</dd></dl>
:::

## 15.3 Explaining a Change in Profit

::: box kq
When contribution rises or falls, how much of the change comes from prices, from volume, from the mix of products and from costs?
:::

When a period's contribution differs from the last, the owner wants to know why. Four effects explain the change:

- **Price effect:** this period's units &times; the change in each product's price.
- **Cost effect:** this period's units &times; the change in each product's variable cost, with the sign reversed (a cost rise lowers contribution).
- **Volume effect:** the change in total units &times; last period's average contribution per unit.
- **Mix effect:** the difference between this period's units valued at last period's contribution per unit for each product, and the same total units valued at last period's average. It is positive when sales shift toward products that earn more per unit.

The four effects add up exactly to the change in contribution, so nothing is left unexplained.

### Sam's Summer Quarter

Sam compares this summer's quarter with last summer's for his two main drinks. Last summer was the first for his cold brew, sold at $5.00; after the price test in chapter 7, it now sells at $5.50. Milk prices have added $0.10 to each latte's variable cost.

::table Table 15.2 | Sam's coffee cart: summer quarter, last year and this year
cols: l | n | n | n | n
head: | Last year: units | Last year: contribution per unit | This year: units | This year: contribution per unit
row: Latte at $5.00 | 5,500 | $3.35 | 5,200 | $3.25
row: Cold brew | 1,000 | $3.80 | 1,500 | $4.30
total: Total contribution | $22,225 | | $23,350 |
src: Source: Sam's coffee cart, a fictional business. Latte variable cost $1.65 last year, $1.75 this year; cold brew variable cost $1.20 both years; cold brew price $5.00 last year, $5.50 this year.
::end

Contribution rose $1,125. Last year's average contribution per drink was $22,225 &divide; 6,500 = $3.419.

::table Table 15.3 | Sam's coffee cart: explaining the $1,125 rise in contribution
cols: l | l | n
head: Effect | Calculation | Amount
row: Volume | (6,700 &minus; 6,500) &times; $3.419 | +$684
row: Mix | (5,200 &times; $3.35 + 1,500 &times; $3.80) &minus; 6,700 &times; $3.419 | +$211
row: Price | 1,500 &times; ($5.50 &minus; $5.00) | +$750
row: Cost | 5,200 &times; &minus;($1.75 &minus; $1.65) | &minus;$520
total: Change in contribution | | +$1,125
src: Source: Table 15.2. Amounts rounded to the nearest dollar.
::end

::figure fig15_2

The cold brew price rise added $750, and the shift toward cold brew, from 15.4% of drinks to 22.4%, added $211, because cold brew earns more per cup. Selling 200 more drinks added $684. The milk price took $520 away. Without the analysis, Sam might have credited the whole $1,125 to a busier summer. In fact, the latte is now earning less per cup, and its price has not changed since he opened. That is the next item for his price review.

::: box cyu
1. In Table 15.3, what would the cost effect have been if milk had added $0.20 to each latte instead of $0.10?
2. Why can contribution fall even when every product's price and cost stays the same?
3. Sam sells exactly the same number of each drink next summer, at the same costs, but raises the latte to $5.25. Which effects would be zero, and what would the price effect be?
:::

::: box terms
<dl><dt>Price effect</dt> <dd>The part of a change in contribution caused by changes in prices.</dd>
<dt>Volume effect</dt> <dd>The part of a change in contribution caused by selling more or fewer units in total.</dd>
<dt>Mix effect</dt> <dd>The part of a change in contribution caused by a shift in the share of sales between products that earn different amounts per unit.</dd>
<dt>Cost effect</dt> <dd>The part of a change in contribution caused by changes in variable costs per unit.</dd></dl>
:::

## 15.4 Measures to Watch

::: box kq
Which few numbers show each month whether prices are working?
:::

A business does not need dozens of measures. A short monthly page with the same few numbers, compared with last month and the same month last year, shows most problems early. Choose from these:

- **Gross or contribution margin** for the whole business and for each main product line (chapters 3 and 14).
- **Average price realized:** sales divided by units, or pocket price as a share of list price (section 15.2). A fall without a decision to cut prices means discounts are creeping in.
- **Discounts given** as a percent of sales at list price, by salesperson or channel (chapter 11).
- **Mix:** each line's share of sales, since a shift changes the overall margin (section 15.3).
- **Win rate on quotes,** for businesses that quote. A rate near 100% suggests prices are low; a sudden fall suggests they are out of line (chapter 12).
- **Customer measures,** for subscriptions: cancellation rate, average revenue per customer and lifetime value (chapter 9).
- **Cost changes:** the main input costs against a year ago, so price reviews start from current costs (chapter 12).

Each measure should have an owner and a level that triggers action. Rosa checks Hearth's contribution margin each month, and a fall of more than two percentage points from the same month last year starts a review of costs and prices for the lines involved.

::: box cyu
1. A shop's sales rose 8% this year, but its average price realized fell 3%. What should the owner look at first?
2. Why compare each measure with the same month last year as well as with last month?
3. Choose three measures from the list for a business you know, and say what level would trigger action.
:::

::: box terms
<dl><dt>Average price realized</dt> <dd>The price a business actually receives on average, such as sales divided by units sold, or pocket price as a share of list price.</dd>
<dt>Win rate</dt> <dd>The share of quotes or proposals that customers accept.</dd></dl>
:::

## 15.5 The Yearly Price Review

::: box kq
How should a business run its yearly price review?
:::

Once a year, on a fixed date, the owner sets aside time to review every price. The review follows the same steps each year:

1. **Update costs.** Variable costs, direct fixed costs and overhead rates from the latest months (chapter 2).
2. **Read the year.** Explain the change in contribution by price, volume, mix and cost (section 15.3), and read the monthly measures.
3. **Check each product and main customer.** Product margin, profit after overhead, cost to serve and pocket price (chapters 14 and 15).
4. **Look outside.** Rivals' prices and positions (chapter 6), customers' references and value (chapter 5), and any test results (chapter 7).
5. **Decide.** For each product: hold, raise, lower, test, redesign or drop, each with a reason.
6. **Record and tell.** Update the plan, set dates and give customers notice (chapter 12).

### Hearth's Plan for Next Year

Rosa's review brings together decisions from across this book. Her plan records them in one table:

::table Table 15.4 | Hearth Bakery: extract from next year's pricing plan
cols: l | l | l | l
head: Product or offer | Price now | Decision | Measure and review
row: Sourdough | $8.00 | Hold; estimates show a rise to $8.50 would not pay (chapter 12) | Loaves a month against 900; review in a year
row: Seeded rye | $9.00 | Hold; give it more oven hours and sell to cafés (chapter 14) | Café orders; contribution per oven hour
row: Cinnamon buns | $4.50 | Test $5.00 for one month (chapter 14) | Buns sold against the 14.7% limit
row: Granola | $10.00 shelf | Continue the distributor trial (chapter 10) | Bags a month against 371
row: Bread Club | $30 a month | Keep; ask new members how they bought before (chapter 9) | Members and cancellations each month
row: Postcard coupon | $2 off $10 | Repeat only on streets with few regulars (chapter 13) | New customers who return
src: Source: Hearth Bakery, a fictional business.
::end

Each line names a decision, the reason, the number that will show whether it worked and when Rosa will look again. The plan is a working tool. When the bun test ends, she will update it the same week.

::: box cyu
1. Why should a price review start by updating costs?
2. Choose one line of Table 15.4 and explain what result would make Rosa change her decision.
3. Why does each decision in the plan need a measure and a review date?
:::

::: box bip long "Ledgerly's Year After the Price Rise"
A year ago, Ledgerly had 1,200 customers across its three plans (chapter 9): 30% on Basic at $15 (contribution $12.00 a month), 55% on Standard at $30 ($24.60) and 15% on Plus at $60 ($51.00). Monthly contribution was 1,200 &times; $24.78 = $29,736. Since then it has raised Standard to $33 (chapter 12), lifting its contribution to $27.60.

Today Ledgerly has 1,300 customers: 442 on Basic, 663 on Standard and 195 on Plus. Monthly contribution is 442 &times; $12.00 + 663 &times; $27.60 + 195 &times; $51.00 = $33,547.80, up $3,811.80.

::table Table 15.5 | Ledgerly: explaining the change in monthly contribution
cols: l | l | n
head: Effect | Calculation | Amount
row: Volume | (1,300 &minus; 1,200) &times; $24.78 | +$2,478.00
row: Price | 663 &times; ($33 &minus; $30) | +$1,989.00
row: Mix | (442 &times; $12.00 + 663 &times; $24.60 + 195 &times; $51.00) &minus; 1,300 &times; $24.78 | &minus;$655.20
total: Change in monthly contribution | | +$3,811.80
src: Source: Ledgerly, a fictional business. Costs to serve unchanged, so the cost effect is zero.
::end

The negative mix effect has a plain explanation. If the old shares had held, 1,300 customers would include 390 on Basic and 715 on Standard. Instead there are 52 more on Basic and 52 fewer on Standard. Each customer who moves from Standard to Basic earns $24.60 &minus; $12.00 = $12.60 a month less, measured at last year's prices, and 52 &times; $12.60 = $655.20. Some customers traded down after the price rise, as chapter 9 warned.

The rise still paid: the price effect is three times the mix loss. But the finance manager adds two actions to the pricing plan. Basic will no longer include the new reporting feature that came with the Standard rise, which keeps the fence between the plans clear (chapter 9). And the monthly measures will now include the number of customers moving between plans.

**Questions**

1. Check that 442, 663 and 195 are 34%, 51% and 15% of 1,300.
2. Show how the mix effect equals 52 &times; $12.60.
3. If no customers had traded down, what would the change in monthly contribution have been?
4. Why is a monthly count of customers moving between plans a useful measure for Ledgerly?
:::

::: box tla long "Write a One-Page Pricing Plan"
Choose a business you know, or use one from this book.

1. State the goals its prices must meet, including a target margin.
2. List its main products with price, variable cost, contribution margin and the method behind each price.
3. Write its rules for discounts and terms, including who may give a discount and up to what limit.
4. Write its rule for passing on cost rises and the notice customers will get.
5. Choose four measures to watch each month, with the level that triggers action.
6. Set the date of the next yearly review and list two events that would trigger an earlier one.
7. Fit it all on one page.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A pricing plan records goals, the price list with costs and margins, rules for discounts and terms, rules for changing prices, the measures to watch and review dates. Discount limits make each discount a visible decision. (15.1)
- The pocket price is what remains of the list price after every discount, rebate, allowance, free service and credit. A price waterfall shows where the price leaks, and a reported margin on invoice price can overstate what the business keeps. (15.2)
- A change in contribution splits exactly into price, cost, volume and mix effects. The mix effect is positive when sales shift toward products that earn more per unit. (15.3)
- Watch a few measures each month against last month and last year: margins by line, average price realized, discounts given, mix, win rate, subscription measures and input costs. Give each an owner and a trigger. (15.4)
- Review every price once a year: update costs, read the year, check products and customers, look outside, decide and record, with a measure and a review date for each decision. (15.5)

</div>

### Multiple-Choice Questions

::mcq
1. A product lists at $200. Invoice discounts total $14, free delivery $6 and rebates $4. What is the pocket price?
   a) $186
   b) $194
   c) $176
   d) $180
2. A business reports a 30% gross margin on invoice prices, but rebates and free delivery are recorded elsewhere. What does this mean?
   a) The reported margin is too low.
   b) The margin on the pocket price is lower than 30%.
   c) The rebates raise the pocket price.
   d) The gross margin cannot be calculated.
3. Last period a business sold 1,000 units with an average contribution of $5. This period it sells 1,100 units. What is the volume effect?
   a) +$5,500
   b) +$100
   c) +$1,000
   d) +$500
4. A business raises one product's price by $2 and sells 800 units of it this period. What is the price effect?
   a) +$1,600
   b) +$800
   c) +$400
   d) +$2,000
5. Total units and every product's price and cost are unchanged, but contribution falls. Which effect explains the fall?
   a) Price
   b) Volume
   c) Mix
   d) Cost
6. Which measure is most likely to show that salespeople are giving away too much in discounts?
   a) Total units sold
   b) Monthly rent
   c) Number of products in the range
   d) Average price realized as a share of list price
7. Which is part of a yearly price review?
   a) Updating costs before deciding on prices
   b) Changing the overhead allocation method every year
   c) Matching every rival's price
   d) Removing all discounts
8. A quoting business wins 98% of its quotes, and its costs have risen since it last set prices. What does this suggest?
   a) Its prices are too high.
   b) Its prices may be too low.
   c) It should lower its prices.
   d) Its mix has shifted.
9. Ledgerly's mix effect was negative after its price rise. What does that mean?
   a) Its prices fell.
   b) It lost customers overall.
   c) A larger share of customers chose a plan that earns less per customer.
   d) Its costs to serve rose.
::end

### Short-Answer Questions

1. A business sells two products. Last year: A, 2,000 units at $6 contribution; B, 1,000 units at $9. This year: A, 1,800 units; B, 1,400 units; prices and costs unchanged. Calculate the change in contribution and split it into volume and mix effects.
2. Build a price waterfall for a product that lists at $50, with a 10% invoice discount, free delivery worth $2, a 2% early-payment discount on the invoice price and $1 of returns credits per unit. What is the pocket price, and what share of the list price is it?
3. An owner says, "Profit went up this year, so our prices must be fine." Explain why that may not be true, using the idea of price, volume, mix and cost effects.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Pricing-and-Profit-Made-Clear-ch1-15.pdf, Margin-and-Model-backup.zip**

Round 8 is done, so all 15 chapters and all 5 unit reviews of Book 2 are now written. The book is 237 pages: 11 front, 224 body.

**New in this round:**
- **Unit 5 opener.**
- **Ch 14, Product Mix and Customer Profitability:**
  - A product report for four of Hearth's lines: sourdough, rye, baguettes and cinnamon buns.
  - Why dropping the buns would cut profit by $1,220 a month even though they show a loss after overhead.
  - Ranking the lines by contribution per oven hour.
  - The profit from two Northgate contractors once the cost of serving them is counted.
  - Business in Practice: Northgate's small-order fee. 3 figures.
- **Ch 15, Building and Reviewing a Pricing Plan:**
  - What a pricing plan contains and who may give discounts.
  - A price waterfall showing that Northgate keeps $88 of every $100 of list price.
  - Splitting a change in profit into price, volume, mix and cost, using Sam's June sales.
  - Monthly measures to watch and the yearly price review, ending with Hearth's plan for next year.
  - Business in Practice: Ledgerly a year after its price rise. 2 figures.
- **Unit 5 Review:** the main case is Cobalt & Thread's product lines.

**Checks:**
- The fresh reader recomputed every number and found every multiple-choice answer key correct. It flagged 8 serious problems, all now fixed. Most were clashes with earlier chapters:
  - Sam's cold brew numbers and timing didn't match the Ch 7 price test. I rebuilt that example as June last year against June this year.
  - Northgate's cost to serve a small order didn't match its own delivery and order rates.
  - The extra rye was meant for cafés, but its numbers used the shop price. It now goes to shop customers.
  - Hearth's plan for next year tested a bun price on a batch that the rye plan had already cut.
  - Two wrong facts in the text and a mismatch with how Ch 2 describes full cost.
- I also fixed about 20 smaller points.
- All check scripts pass, with no em dashes and no near-empty pages.

**One loose end:** in the contents, the Unit 5 heading sits alone at the bottom of a page. The contents will reflow when the back matter is added in Round 9, so I'll fix it then.

Next is Round 9: the appendices, answer key, glossary, official sources and index, then a final accuracy pass over the whole book. Files sent: `Pricing-and-Profit-Made-Clear-ch1-15.pdf` and `Margin-and-Model-backup.zip`.

## Human

start

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used Bash]_

Writing Appendix A (data sets) and Appendix B (worksheets).

**Claude created `appA.md`**

```markdown
This appendix collects the main figures for the businesses that run through the book, so you can rework any example or test a different decision. All the businesses are fictional, and every figure is made up for teaching. Each table names the chapters where the figures are used.

<div class="avoid setgrp" markdown="1">

## A.1 Sam's Coffee Cart

::table Table A.1 | Sam's coffee cart: drinks and costs
cols: l | n | n | n | l
head: Item | Price | Variable cost | Contribution | Chapters
row: 12-ounce latte | $5.00 | $1.65 | $3.35 | 1, 2, 6, 11, 15
row: 16-ounce large latte | $5.75 | $2.05 | $3.70 | 6
row: Cold brew (launched at $5.00) | $5.50 | $1.20 | $4.30 | 5, 7, 15
row: Pastry bought from Hearth at $2.00 | $3.50 | $2.00 | $1.50 | 9
row: Latte and pastry bundle (test) | $7.75 | $3.65 | $4.10 | 9
src: Source: Chapters 1 to 15. Latte variable cost is supplies $1.50 and a card fee of $0.15, set per item to keep the arithmetic simple. In chapter 15, milk adds $0.10 to the latte's variable cost.
::end

</div>

::table Table A.2 | Sam's coffee cart: first-year budget
cols: l | n
head: | Amount
row: Drinks sold | 24,000
row: Sales at $5.00 | $120,000
row: Variable costs at $1.65 | &minus;$39,600
sub: Contribution | $80,400
row: Fixed costs, including depreciation and interest | &minus;$42,000
total: Budget profit | $38,400
row: Break-even point | 12,538 drinks
row: Cost of the owner's time ($30,000 a year) | $1.25 a drink
src: Source: Chapters 1 and 2, from Book 1, chapter 13. Owner's pay and income tax are not included in budget profit.
::end

<div class="avoid setgrp" markdown="1">

## A.2 Hearth Bakery

::table Table A.3 | Hearth Bakery: four product lines, March
cols: l | n | n | n | n
head: | Sourdough | Seeded rye | Baguettes | Cinnamon buns
row: Units sold a month | 900 | 400 | 1,200 | 800
row: Price | $8.00 | $9.00 | $4.00 | $4.50
row: Variable cost per unit | $1.70 | $1.92 | $0.90 | $1.60
row: Direct fixed costs a month | $2,500 | $600 | $1,200 | $1,100
row: Oven hours a month | 104 | 40 | 60 | 50
row: Share of overhead a month | $2,746 | $1,305 | $1,778 | $1,362
total: Profit after overhead a month | $424 | $927 | $742 | &minus;$142
src: Source: Chapters 1, 2 and 14 and the Unit 1 Review. Overhead pools in March: kitchen $3,700, shared by 650 oven hours; shop and office $18,250, shared by $61,000 of sales; delivery driver $3,200, wholesale only.
::end

</div>

::table Table A.4 | Hearth Bakery: other prices and estimates
cols: l | l | l
head: Item | Figures | Chapters
row: Sourdough demand estimates | 1,050 loaves at $7.00; 980 at $7.50; 900 at $8.00; 830 at $8.50; 750 at $9.00 | 7, 12
row: Granola | Shelf price $10.00; variable cost $2.50; grocers' margin 35%; distributor's margin 20%; Hearth receives $5.20 through the distributor | 10, 11
row: Bread Club | $30 a month for four sourdough loaves; 60 members, 40 of them already weekly buyers | 9
row: Wholesale sandwich loaf | $5.00; variable cost $1.60, then $1.80 after a flour rise; about 2,400 loaves a month | Unit 4 Review
row: Postcard coupon | 2,000 cards at $0.40; $2 off $10 or more; 5% redeemed | 13
row: Planning model | Variable costs about 33% of sales; contribution about 67 cents per sales dollar | 13
src: Source: Hearth Bakery, a fictional business.
::end

<div class="avoid setgrp" markdown="1">

## A.3 Cobalt & Thread

::table Table A.5 | Cobalt & Thread: products
cols: l | n | n | n | l
head: Product | Price | Landed cost | Gross profit | Chapters
row: Scarf | $45 | $18 | $27 | 2, 3, 11
row: Waxed-cotton jacket | $92 | $55 | $37 | 3, 11, Unit 5 Review
row: Wool sweater | $60 | $24 | $36 | 13, Unit 5 Review
row: Tote bag | $12 | $3 | $9 | 11, Unit 5 Review
row: Wool coat | $160 | $70 | $90 | 13
src: Source: Cobalt & Thread, a fictional business. In chapter 12 the scarf's landed cost rises to $20.
::end

</div>

::table Table A.6 | Cobalt & Thread: the business as a whole, one year
cols: l | n
head: | Amount
row: Sales | $720,000
row: Cost of goods sold | &minus;$360,000
sub: Gross profit (50%) | $360,000
row: Operating expenses, including Priya's salary | &minus;$300,000
total: Operating income (8.3%) | $60,000
row: Gross margin needed for a 10% operating margin | 51.7%
src: Source: Chapter 3, with sales and cost of goods sold from Book 1, chapter 12.
::end

<div class="avoid setgrp" markdown="1">

## A.4 Ledgerly

::table Table A.7 | Ledgerly: plans
cols: l | n | n | n | n
head: Plan | Price a month | Cost to serve | Contribution | Share of customers
row: Basic | $15 | $3.00 | $12.00 | 30%
row: Standard (later $33) | $30 | $5.40 | $24.60 | 55%
row: Plus | $60 | $9.00 | $51.00 | 15%
src: Source: Chapters 9 and 12. Standard's contribution is $27.60 at $33.
::end

</div>

::table Table A.8 | Ledgerly: subscription measures for a Standard customer at $30
cols: l | n
head: Measure | Figure
row: Monthly cancellation rate | 4%
row: Customer lifetime value ($24.60 &divide; 0.04) | $615
row: Cost of winning a customer | $200
row: Payback period | 8.1 months
row: Annual plan | $300 a year
row: Trial conversion: $30 and $36 | 18% and 16%
src: Source: Chapters 7 and 9.
::end

<div class="avoid setgrp" markdown="1">

## A.5 Maria's Design Studio

::table Table A.9 | Maria's design studio: building the hourly rate
cols: l | n
head: | Amount
row: Target pay for Maria | $60,000
row: Fixed business costs a year | $40,800
row: Hours worked (48 weeks &times; 40) | 1,920
row: Billable share | 60%
row: Billable hours | 1,152
row: Rate needed | $97.50
row: Rate charged, later raised to $110 | $100
row: Variable cost per billable hour | $10
src: Source: Chapters 8 and 12. Retainer client: $1,700 a month for up to 20 hours, extra hours $95; later $1,870 and $105.
::end

</div>

<div class="avoid setgrp" markdown="1">

## A.6 Harbor Lighting

::table Table A.10 | Harbor Lighting: fixtures
cols: l | l | l
head: Item | Figures | Chapters
row: Commercial restaurant fixture | Landed cost $95; price $180; economic value to the customer $310 | 5, 10
row: Bayline dealer | Sells at $180 with a 25% margin, paying Harbor $135; about 600 fixtures a year | 10
row: Outdoor wall fixture | Landed cost $60; overhead $12; rivals $85 and $99; value to the customer $120; recommended price $100 | Unit 2 Review
src: Source: Harbor Lighting, a fictional business.
::end

</div>

<div class="avoid setgrp" markdown="1">

## A.7 Northgate Supply

::table Table A.11 | Northgate Supply: pricing figures
cols: l | l | l
head: Item | Figures | Chapters
row: Fasteners line | $400,000 a year at a 30% gross margin; ten largest contractors buy $160,000 | 6, 11
row: Price waterfall per $100 of list price | Invoice price $94; pocket price $88; goods cost $65.80 | 15
row: Costs to serve | $25 a delivery; $10 an order; $60 a sales visit; $30 a return; 8% a year to carry unpaid invoices | 14
row: Average collection period | About 38 days | 13
row: Operating income | $112,000 a year | 1, 14
src: Source: Northgate Supply, a fictional business, with yearly figures from Book 1.
::end

</div>

::table Table A.12 | Other businesses in the book
cols: l | l | l
head: Business | Main figures | Chapters
row: Cedar Joinery | Carpenter $45.86 a productive hour; overhead $22.98 an hour; 15% markup on full cost | 2, 4
row: Ridgeway Print | Paper and ink $80 a job, later $92; fixed costs $48,000 a quarter; simple jobs $260, later $275 | 4, 12
src: Source: Fictional businesses.
::end

```

**Claude created `appB.md`**

```markdown
These worksheets turn the main tools of the book into forms you can fill in for your own products. Print them, or copy their layout into a spreadsheet, where the totals will calculate themselves. Each worksheet names the chapter that explains it and the worked example to compare with.

<div class="wsec" markdown="1">

## B.1 Unit Cost

Use with chapters 1 and 2 (Table 2.4, Hearth's sourdough). Work out the cost of one unit layer by layer. Use a normal month's volume, not a busy or a slow one.

<div class="ws" markdown="1">

::table Table B.1 | Unit cost worksheet
cols: l | l | n
head: Step | How to calculate | Your figure
row: 1\. Units sold in a normal month | From your sales records |
row: 2\. Materials or landed cost per unit | Invoice plus freight, duties, fees and losses (chapter 2) |
row: 3\. Other variable costs per unit | Packaging, card fees, commissions, delivery per unit |
sub: 4\. Variable cost per unit | Line 2 + line 3 |
row: 5\. Direct fixed costs a month | Staff, equipment and space used only for this product |
row: 6\. Direct fixed cost per unit | Line 5 &divide; line 1 |
row: 7\. Share of overhead a month | Each overhead pool &times; this product's share of its base (chapter 2) |
row: 8\. Overhead per unit | Line 7 &divide; line 1 |
sub: 9\. Full cost per unit | Line 4 + line 6 + line 8 |
row: 10\. Cost of the owner's time per unit (optional) | Fair yearly pay &divide; yearly units (chapter 2) |
row: 11\. Price | From your price list |
row: 12\. Contribution per unit | Line 11 &minus; line 4 |
total: 13\. Profit per unit after full cost | Line 11 &minus; line 9 (&minus; line 10 if used) |
src: Line 4 is the short-run floor for a price. Line 9 is the long-run floor at normal volume. Do not raise a price only because volume fell and line 6 rose (chapter 4).
::end

</div>

</div>

<div class="wsec" markdown="1">

## B.2 Markup and Margin Converter

Use with chapter 3. Markup is measured on cost; margin is measured on price. Check which one a supplier, customer or distributor means before agreeing to any figure (chapter 10).

<div class="ws" markdown="1">

::table Table B.2 | Markup and margin worksheet
cols: l | l | n
head: Step | How to calculate | Your figure
row: 1\. Cost per unit | Landed cost or variable cost, as used in your business |
row: 2\. Price per unit | From your price list |
row: 3\. Gross profit per unit | Line 2 &minus; line 1 |
row: 4\. Markup on cost | Line 3 &divide; line 1 |
row: 5\. Margin on price | Line 3 &divide; line 2 |
row: 6\. Price for a target margin | Line 1 &divide; (1 &minus; target margin) |
row: 7\. Price for a target markup | Line 1 &times; (1 + target markup) |
row: 8\. Convert a markup to a margin | Markup &divide; (1 + markup) |
row: 9\. Convert a margin to a markup | Margin &divide; (1 &minus; margin) |
total: 10\. Required gross margin for the business | (Operating expenses + target operating profit) &divide; sales (chapter 3) |
src: Common pairs: 25% markup = 20% margin; 50% markup = 33.3% margin; 100% markup (keystone) = 50% margin; 150% markup = 60% margin.
::end

</div>

</div>

<div class="wsec" markdown="1">

## B.3 Discount Break-Even

Use with chapter 11 (Table 11.1, Cobalt & Thread's scarf sale, and Table 11.3). Fill in before a sale or promotion, and again afterward with actual figures.

<div class="ws" markdown="1">

::table Table B.3 | Discount break-even worksheet
cols: l | l | n
head: Step | How to calculate | Your figure
row: 1\. Normal price per unit | |
row: 2\. Variable cost per unit | |
row: 3\. Contribution per unit at the normal price | Line 1 &minus; line 2 |
row: 4\. Discount per unit | Normal price &times; discount percent, or the dollar amount |
row: 5\. Contribution per unit on sale | Line 3 &minus; line 4 |
row: 6\. Extra volume needed to stay even | Line 4 &divide; line 5 |
row: 7\. Normal units in the period (baseline) | Same period in recent weeks or last year |
row: 8\. Units needed to stay even | Line 7 &times; (1 + line 6) |
row: 9\. Units sold during the sale | After the sale |
row: 10\. Units that would have sold anyway or were bought early | Baseline plus any dip in the weeks after |
row: 11\. Truly extra units | Line 9 &minus; line 10 |
row: 12\. Cost of running the sale | Advertising, extra staff, signs |
total: 13\. Effect on contribution | Line 11 &times; line 5 &minus; line 10 &times; line 4 &minus; line 12 |
src: If line 4 is as large as line 3, the discount can never pay. For a promotion paid for through a channel, use the maker's own contribution per unit in line 3 (chapter 11).
::end

</div>

</div>

<div class="wsec" markdown="1">

## B.4 Price-Increase Check

Use with chapter 12 (Table 12.2, Priya's scarves, and Table 12.4, Ridgeway Print). Fill in one column for each price you are considering.

<div class="ws" markdown="1">

::table Table B.4 | Price-increase worksheet
cols: l | n | n | n
head: Line | Hold the price | Option 1 | Option 2
row: 1\. Price | | |
row: 2\. Variable cost per unit (after any cost rise) | | |
row: 3\. Contribution per unit (line 1 &minus; line 2) | | |
row: 4\. Units today | | |
row: 5\. Contribution at today's units (line 3 &times; line 4) | | |
row: 6\. Units needed to match holding the price | | |
row: 7\. Most units the rise can lose (line 4 &minus; line 6) | | |
row: 8\. Most sales lost, percent (line 7 &divide; line 4) | | |
row: 9\. Your estimate of units after the change | | |
total: 10\. Expected contribution (line 3 &times; line 9) | | |
src: Formula check: most sales a rise can lose = increase &divide; (contribution per unit + increase). For subscriptions, compare customer lifetime value instead: monthly contribution &divide; monthly cancellation rate (chapter 12).
::end

</div>

Notice to customers: new price $__________ from (date) __________. Reason in one or two sentences: ______________________________________________. What stays the same: ______________________________. Choice offered: ______________________________.

</div>

<div class="wsec" markdown="1">

## B.5 Product-Mix Margin

Use with chapters 3 and 14 (Table 14.1, Hearth's four lines, and Table 14.3). List each product or product line on its own row.

<div class="ws" markdown="1">

::table Table B.5 | Product-mix worksheet, one month
cols: l | n | n | n | n | n | n
head: Product | Sales | Contribution | Contribution margin | Direct fixed costs | Product margin | Contribution per unit of constraint
row: 1\. | | | | | |
row: 2\. | | | | | |
row: 3\. | | | | | |
row: 4\. | | | | | |
row: 5\. | | | | | |
row: 6\. | | | | | |
total: Total | | | | | |
src: Weighted contribution margin = total contribution &divide; total sales. Dropping a product loses its product margin; overhead stays. When capacity is full, give it to the products with the highest contribution per unit of the constraint, within the limits of demand.
::end

</div>

</div>

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Applying all final-pass fixes in one batch.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Pricing-and-Profit-Made-Clear.pdf, Margin-and-Model-backup.zip**

Book 2, *Pricing & Profit Made Clear*, is finished: 272 pages, 2.9 MB.

**Back matter added this round:**
- **Appendix A, Sample Data Sets:** the figures for every business in the examples.
- **Appendix B, Worksheets:** B.1 Unit Cost, B.2 Markup and Margin Converter, B.3 Discount Break-Even, B.4 Price-Increase Check, B.5 Product-Mix Margin.
- **Appendix C, Answer Key:** answers for all 15 chapters and 5 unit reviews.
- **Glossary** of 151 terms, **Official Sources**, and an **Index** of 174 entries.

**Final accuracy pass:** two separate fresh readers went over the whole book.
- Every multiple-choice answer was re-solved and all the letters are correct. All 798 index page references point to pages that mention the term. Every contents page number and every "chapter N" cross-reference checks out.
- They found 4 serious problems, all fixed:
  - Ch 2 had Maria hiring a junior designer, but Ch 8 has her working alone. Ch 2 now ends with her waiting to hire.
  - A title showed stray backslashes in print.
  - The blank lines on worksheet B.4 printed as broken italics.
  - The index left out large sections of the main running examples.
- About 30 smaller points were fixed, among them:
  - Sam is "he" in three late chapters but never gets a pronoun in Book 1 or the early chapters, so I removed the pronoun.
  - The copyright page claimed every fact was checked. It now says facts were checked against the listed official sources.
  - Ch 11 now has a not-legal-advice line next to its legal point.
- All check scripts pass, there are no em dashes, no near-empty pages and no stranded headings. The only fonts in the PDF are TeX Gyre Schola, Archivo Black and Liberation Sans.

**Length:** you hoped for about 275 pages. Without padding it came to 272, comfortably above your 200-page minimum.

**Next steps for publishing:**
1. Create the product page for Book 2 ($40, same settings as Book 1).
2. Make its 3D mockup image. The mockup source file is still missing from the backup, so please attach an older zip that has `site/mockup/mock.html`, or I can rebuild it.
3. Set the page-count wording for the website (real count minus 50, rounded down, so about "220+ pages").
4. Switch its homepage card from "Coming soon" to a link.

I haven't updated learn.md. If you want it updated before you close this chat, just ask.

Files sent: `Pricing-and-Profit-Made-Clear.pdf` and `Margin-and-Model-backup.zip`.

## Human

so the newest book is finished if so make the new learn.md so I can start making my third book if not say no

## Assistant

_[Claude used Bash]_

**Claude created `learn.md`**

```markdown
# Margin & Model: Project Summary (as of Dec 7, 2026)

## 0) START HERE: the next chat starts Book 3

**Job for the next chat: plan and write Book 3, "Funding & Investment Decisions Made Clear".** Books 1 and 2 are finished. Book 3's cover is already designed. Nothing else for Book 3 exists yet.

**First steps:**
1. Load the caveman and humanizer skills with the Skill tool (owner preference, every chat). Both stay on for all book writing: every sentence earns its place, no filler, no em dashes, no not-X-but-Y, no staged openers or aphoristic closers. Book prose stays in full, plain sentences for beginners.
2. The owner attaches the backup zip (Margin-and-Model-backup.zip). Unzip it into an empty folder, then move `book` and `book2` to /home/claude. `book` = Book 1 (finished), `book2` = Book 2 (finished).
3. Copy the fonts: `mkdir -p /root/.fonts/mm && cp /home/claude/book2/fonts/Schola-*.ttf /root/.fonts/mm/ && fc-cache -f`.
4. Check Book 2 still builds: `cd /home/claude/book2/build && python3 figs.py && python3 build.py`. Expect 272 pages ("front 11 body 259"). Every `checks/*_check.py` must print ALL PASS.
5. Set up Book 3 by copying the Book 2 pipeline: `cp -r book2 book3`, then in book3 delete src/ch*.md, unit*.md, answers/*, app*.md, glossary.md, index.md, sources.md, the checks/*_check.py and r*_reader.txt files, and the chNN() functions in build/figs.py (keep the helpers). Update build.py (BOOK_TITLE "Funding & Investment Decisions Made Clear", output Funding-and-Investment-Decisions-Made-Clear.pdf), style.css accent colour, backmatter.py (ORDER, output name, EXTRA and NAMES index lists), plan.json, front_title.html, front_copyright.html. Rebuild src/cover.html and src/endpage.html from the canvas artboards Book3-Funding.dc.html and End3-Funding.dc.html (section 8).
6. Read `book2/checks/book_facts.md` (all Book 2 running facts) and `book2/checks/book1_facts.md` (Book 1 facts) before planning. Book 3 must never contradict them. Start a new `book3/checks/book_facts.md`.
7. **Before writing:** propose the Book 3 outline (units, chapters, running examples, length plan) and ask the owner all open questions in one message (section 1). Write nothing until the outline is approved.
8. Then write in rounds of 2 to 4 chapters. After each round: send the full PDF and the updated backup zip (zip `book`, `book2` and `book3`, excluding build/tmp, out and __pycache__), plus a short report. Continue with the next round unless the owner says stop.
9. The owner watches usage limits. Keep chat replies brief.

## 1) Book 3 plan (to confirm with the owner)

- Title: **Funding & Investment Decisions Made Clear**. Subtitle: "How to raise money for a business and decide which spending will pay for itself." Topic line: Loans · Investors · Returns · Payback.
- Scope: loans and repayment, owner money vs outside investors, return on investment, payback period, and the time value of money (Book 2 promised that Book 3 covers it).
- Suggested shape (same as Books 1 and 2): 5 units, 15 chapters, about 275+ pages, length from content only. A possible outline to propose: Unit 1 Money Today and Later (why money has a time value, interest and compounding, present and future value); Unit 2 Borrowing (loan types, repayment schedules, the true cost of a loan, how lenders judge a business, leases vs buying); Unit 3 Owner Money and Investors (owner's equity, friends and family, angel and equity investors, ownership and dilution, keeping control); Unit 4 Judging an Investment (payback, return on investment, net present value, internal rate of return in plain terms, comparing projects); Unit 5 Funding Plans (matching funding to need, cash forecasts for a funding request, writing a funding plan, reviewing results).
- Open questions for the owner: approve or change the outline; which running examples to reuse (Sam, Hearth/Rosa, Maria, Cobalt & Thread/Priya, Harbor/Dev, Northgate, Ledgerly, Cedar Joinery, Ridgeway) and whether to add one new business; interior accent colour (cover is vermilion #E4572E with cream accent; the interior needs a readable accent, for example a darker vermilion, but chart decreases already use vermilion, so confirm a choice).
- Evergreen rule for Book 3 matters even more: no current interest rates, loan limits, SBA program amounts, tax rates or market returns. Use round, clearly fictional rates labelled as assumptions. Legal and securities points: lasting principle only, cite the official source (SEC, Investor.gov, SBA, FTC, IRS, CFPB where relevant), add the not-legal-advice line. Raising money from investors involves securities law: state only the principle that offering shares or investment contracts is regulated, point to SEC/Investor.gov, and advise a lawyer.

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
| 2 | Pricing & Profit Made Clear | **Finished Dec 6** (272 pages); product not created yet | Mustard ground, ink text, green accent, #C2410C logo arrow |
| 3 | Funding & Investment Decisions Made Clear | **Cover done; next to write** | Vermilion ground, ink text, cream accent, cream logo arrow |

- Book 2 subtitle: "How to set prices, read your margins and see how every price change affects profit." Topic line: Costs · Margins · Pricing · Discounts.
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
- **Page-count rule:** site shows real page count minus 50, rounded down to a round number, never the exact count. Pick a wording at random per book ("350+ pages", "over 350 pages", "more than 350 pages", "350-plus pages") and use it everywhere for that book. Book 1 uses "350+ pages". Book 2 is 272 pages, so about 220 (confirm the round number with the owner when creating its product).
- **Batches wording:** Home and About say "We publish our books in batches of three to five, so each one gets the attention it needs."

## 7) Site status (Dec 5)
- Whole site still in **Coming soon** mode (only logged-in admins see it). Watch WooCommerce option woocommerce_store_pages_only: must be "no". Check in incognito after WooCommerce setting changes.
- Pages live: Home, Shop, Cart, Checkout, My account, About, Contact, FAQ, Bundles, Request a refund, Privacy, Refund policy, Terms, Disclaimer.
- **Book 1 product (ID 81): PUBLISHED Dec 5.** $40, simple, virtual, downloadable, sold individually, featured, category Finance (27), 5 downloads, never expires. Reviews off. Five empty outline stars under the price (CSS, not ratings; fill only from real verified ratings).
  - Product image: media 103, a 3D book mockup (2000 x 2000 JPG).
  - Download: media 104, the Dec 5 PDF (3,685,818 bytes) in woocommerce_uploads.
  - Afterpay/Klarna message under the price shows correctly ("4 interest-free payments of $10.00"); kept.
  - Long description source in the zip: book/site/product1-description.html and book/site/product1.css.
  - Payment branding still old in WooPayments/Stripe. Owner to ask WooPayments support to set icon to media 56 and colours #16181B / #E4572E.
- **Book 2 product: not created yet** (section 13).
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
- **Missing from the backup:** site/mockup/mock.html (the 3D book mockup source used for product images). Ask the owner for an older zip that has it, or rebuild it (headless Chrome CSS 3D, 2000 x 2000 JPG, angled book, spine with title on the left, page edges at the bottom, soft shadow, #F3F1EC background).
- Screen recordings: owner can attach .webm; read frames with ffmpeg.

## 9) Constraints & voice
- Owner is a complete beginner: simple, step-by-step, no jargon. Ask all open questions together in one message.
- Tone professional. Brand voice plain, practical, no hype.
- Avoid paid tools; flag any cost.
- Customer quotes: real ones only.
- **Design bans:** purple/blue gradients, gradient text, grain, glassmorphism, glowing borders, emojis in headings, coloured left-border cards, low-contrast dark mode, rows of three icon boxes, badges above headlines, Lucide icons everywhere, untouched shadcn, fade-in on scroll, cursor effects, buttons that fade on hover, em dashes, buzzword copy, serif italics for accent words, Space Grotesk + Instrument Serif, Inter everywhere. Charts: no pastel defaults, no rounded dashboard bars.
- Design skills (taste, impeccable, img2threejs) only when the owner asks. Never DESIGN.md / design-SKILL.md.
- Book graphics: vector SVG so nothing blurs.
- **Do NOT write or update learn.md, book1-progress.md or the project progress doc unless the owner asks.** Only at the end of a chat, on request.
- Owner is on a Chromebook. Do not upload images into Claude Docs artifacts without asking.

## 10) How a book is written (rules from Books 1 and 2)
- Precision over speed. Owner's original instruction: "I want you to know it's a book, so I need page numbers at the bottom and stuff, and it needs to be organized good with subheadings and stuff. Please don't rush it when building the book. I want it precise, precision."
- **Length:** from content only, never pad. Minimum 200 pages; owner would like about 275 or more. No wasted space: no near-empty pages, no stranded headings or kickers, no blank pages.
- **Per-chapter routine:**
  1. Plan the numbers first in `checks/chNN_check.py` (every number in text, tables, CYU, BIP, MCQ, short answers; must print ALL PASS).
  2. Write `src/chNN.md` in the chapter format (section 11).
  3. Write `src/answers/chNN.md` (MCQ answers spread across a to d, no repeating pattern and not the same pattern as another chapter; short-answer model answers; no BIP answers).
  4. Check every real-world fact against an official source. Legal points: lasting principle only, cite the source, add the not-legal-advice line. Add each source to book_facts.md for src/sources.md.
  5. Humanizer pass (`grep -c "—\|–" src/*.md` must be 0; use "to" for number ranges in text).
  6. Add figures to build/figs.py as a `chNN()` function appended to CHAPTERS (helpers: hbars, grouped_bars with optional cat_colors, line_chart (None values skip points), waterfall_sub, seg_bar, price_scale, pos_map). Render with rsvg-convert and look at them; headlines and subtitles must not overflow.
  7. Build, extract the new chapters' text with pdfplumber to `checks/rN_reader.txt`, and run a fresh-reader subagent (general-purpose) that checks confusion, arithmetic (recompute everything, solve every MCQ), undefined terms, contradictions with earlier chapters and both earlier books (verify every cross-reference), AI-sounding writing, and dated or overstated legal claims. Fix everything real it finds.
  8. Rebuild. Scan for thin pages (fewer than 90 words, except front matter and closing page) and stranded headings; look at a contact sheet (pdftoppm -r 40). Watch for narrow table columns with long headers; restructure the table if labels wrap badly. Trim wording if a chapter's last lines spill onto a page of their own.
  9. Append new running facts to checks/book_facts.md.
- **Back matter round:** Appendix A sample data sets, Appendix B worksheets, Appendix C (`python3 backmatter.py answers`), Glossary (`glossary`; takes the first key-term definition, so keep the earliest definition complete), Official Sources (src/sources.md, kept to whole pages), Index (`index`; rerun after each build until page numbers settle; EXTRA, NAMES and ALIASES lists in backmatter.py). Then a final accuracy pass with two subagents: back matter accuracy and whole-book consistency.
- Keep running characters consistent across books. Sam has no pronoun. Maria works alone (did not hire). Facts files hold everything else.

## 11) Book format spec (Books 1 and 2)
- One PDF, US Letter 8.5 x 11 in. Markdown + directives → HTML/CSS → headless Chrome → pypdf/pdfplumber for TOC page numbers (two passes). build.py ends with a lossless shrink (pypdf + qpdf); keep the PDF under 3.8 MB. Trailing empty pages are dropped automatically.
- Chapter file format: `@chapter N | Title`, `@unit N`, `@intro ... @endintro`, objectives list, `## N.1 Topic` sections each with `::: box kq` (Key Question), body, `::: box cyu` (Check Your Understanding, 3 questions), `::: box terms` (dl of key terms; these feed the Glossary); one `::: box bip long "Title"` (Business in Practice, with **Questions**) and one `::: box tla long "Title"` (Think Like an Analyst) per chapter; `## Chapter Review` with `### Summary` (div class summary), `### Multiple-Choice Questions` (`::mcq ... ::end`, 8 to 9 questions), `### Short-Answer Questions` (3). Tables: `::table Table N.x | Title` / `cols:` / `head:` / `row:` / `sub:` / `total:` / `src:` / `::end`. Figures: `::figure figN_x`. Formulas: `::formula ...`. Use HTML entities (&minus; &times; &divide;). Do not escape quotes inside box titles.
- Unit files: unitN_overview.md (opener), unitN_review.md (Part A MCQ, Part B case, Part C explain), answers/unitN.md.
- Page 1 is the full-bleed cover; last page is the "Thanks for reading" closing page.
- Page numbers bottom outer edge, roman in front matter; running headers (book title left, chapter title right); chapters and units start on new pages; no blank pages; white pages.
- Feature boxes on sand #E8E4DB with ink label.
- Figures and tables numbered by chapter, with captions and source lines; figures are SVG from build/figs.py.
- Fonts: body TeX Gyre Schola ("BookSerif") 11 pt, #1A1A1A, 1.3 line spacing; headings Liberation Sans Bold; chapter and unit titles Archivo Black; tables, captions, headers, page numbers Liberation Sans. No Inter, Geist or Space Grotesk.
- Chart style: white background, ink for totals and text, green for increases, vermilion for decreases, grey for context, small caps "FIGURE N.x" label in vermilion, bold headline stating the finding, one-line subtitle, values on bars, square bars, small key, source line.
- Questions: adult level, applied, multi-step; correct MCQ answers spread across a to d; answers in src/answers/ feed Appendix C.

## 12) Books 1 and 2 contents (for reference; do not reteach)
**Book 1 (Business Finance & Cash Flow):** Ch 1 How Money Moves Through a Business; Ch 2 The Three Financial Statements; Ch 3 Income Statement; Ch 4 Cash vs Accrual; Ch 5 Costs; Ch 6 Gross, Operating and Net Profit; Ch 7 Break-Even; Ch 8 to 9 Balance Sheet; Ch 10 Cash Flow Statement; Ch 11 Why Profitable Businesses Run Out of Cash; Ch 12 Managing Cash Day to Day (incl. early-payment discount cost); Ch 13 Budgets; Ch 14 Key Ratios; Ch 15 Reading a Real Annual Report. Appendices A to C, Glossary, Official Sources, Index.

**Book 2 (Pricing & Profit):** Unit 1 Costs and Margins (Ch 1 Why Price Matters, Ch 2 Knowing Your Costs, Ch 3 Markup and Margin); Unit 2 Setting Prices (Ch 4 Cost-Plus, Ch 5 Value-Based, Ch 6 Competitive Pricing and Positioning, Ch 7 How Customers Respond to Price); Unit 3 Pricing Models (Ch 8 Pricing Services and Time, Ch 9 Bundles, Tiers and Subscriptions, Ch 10 Pricing Through Channels); Unit 4 Discounts and Price Changes (Ch 11 The True Cost of a Discount, Ch 12 Raising Prices, Ch 13 Promotions, Coupons and Payment Terms); Unit 5 Managing Profit (Ch 14 Product Mix and Customer Profitability, Ch 15 Building and Reviewing a Pricing Plan). Appendices A to C, Glossary (151 terms), Official Sources, Index (174 entries).

Book 3 may give a short reminder of any Book 1 or 2 topic plus a pointer ("Book 2, chapter 9"). Book 2 already covered: customer lifetime value and payback of acquisition cost (ch9), early-payment discount cost (Book 1 ch12, Book 2 ch13), cost of carrying receivables (ch13, ch14). Book 3 should build on these, not repeat them.

Running examples (all fictional; full figures in the facts files): Sam's coffee cart, Maria's design studio, Rosa's Hearth Bakery, Ledgerly (subscription software), Cobalt & Thread (Priya's clothing shop), Cedar Joinery, Ridgeway Print, Harbor Lighting (Dev), Northgate Supply. Book 1 facts already include loans and credit lines (Hearth oven loan at 7.5%, Cobalt line of credit at 9%, Northgate line of credit at 8%); reuse them consistently.

Official sources used so far: FTC Guides Against Deceptive Pricing (16 CFR 233); FTC "Free" guide (16 CFR 251); FTC antitrust guides (price fixing, price discrimination, manufacturer-imposed requirements); ROSCA (15 U.S.C. 8401 to 8405); IRS employment taxes; CBP importing; FAR Part 16.

## 13) Next steps
1. **Write Book 3** (section 0 and 1).
2. **Book 2 on the store** (can be done in a separate chat with Claude in Chrome): create its product ($40, same settings as product 81, category to choose), upload the PDF (2.9 MB) as the download, write its long description, make its 3D mockup image (needs mock.html, section 8), set its page-count wording (section 6), switch its homepage card from "Coming soon" to a link.
3. After Book 3: create its product the same way, then create the $90 money set bundle and fill the "[Bundle name]" brackets on Home and Bundles.
4. Early readers: free copies, real quotes with the free-copy line. If none at launch, hide the testimonials section.
5. Money and tax: confirm WooPayments verification and payouts; accountant to confirm sales tax; WooPayments support for branding.
6. Before launch: a real test purchase, Cloudflare (then test hello@ and admin@), every page on a phone, Google showing the new icon. Optional cleanup: media 91, order #89.
7. Launch: switch Coming soon to Live, email launch-list signups by hand, start ads at $10 to $20 a day.

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: learn.md, Margin-and-Model-backup.zip**

Yes, Book 2 is finished: 272 pages, checked from start to end. Here is the new `learn.md` for Book 3.

**To start Book 3:** open a new chat and attach both `learn.md` and `Margin-and-Model-backup.zip`. The zip holds Books 1 and 2 and the setup the next chat will copy for Book 3.

**What the next chat will do first:**
- Rebuild Book 2 to make sure the backup works.
- Set up a Book 3 folder from the Book 2 setup, using the Book 3 cover you already designed.
- Propose a Book 3 outline: 5 units and 15 chapters on loans, owner money versus investors, return on investment, payback and the time value of money.
- Ask you three questions together before writing anything: whether you approve the outline, which businesses from the earlier books to reuse, and which accent colour to use inside the book.

`learn.md` also keeps your rules for writing the books, all the store and website details, and the steps for putting Book 2 in the store.

**Still to do for Book 2 on the store:**
- Create its product page.
- Make its 3D cover image. The file that makes this image is still missing from the backup, so please look for an older zip that has `site/mockup/mock.html`.
- Set its page-count wording for the website. By your rule (real count minus 50, rounded down) that's about "220+ pages", which you can confirm when the product page is made.

[attachment: learn.md]

## Human

I don't have this

[attachment: excerpt_from_previous_claude_message.txt]

## Assistant

No problem. I'll rebuild the mockup file from scratch and make Book 2's product image with it.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `mock.html`**

```html
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Book mockup</title>
<!--
  Margin & Model 3D book mockup. Renders a 2000 x 2000 product image.
  Use: render.sh <cover.png> <spine colour> <spine text colour> "<spine title>" <output.jpg>
  The page reads these from the URL: ?cover=...&spine=%23E9C46A&ink=%2316181B&title=...
-->
<style>
@font-face { font-family: 'CoverDisplay'; src: url('file:///usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf'); }
@font-face { font-family: 'CoverSans'; src: url('file:///usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'); font-weight: 700; }
html, body { margin: 0; width: 2000px; height: 2000px; background: #F3F1EC; overflow: hidden; }
.stage { position: absolute; inset: 0; perspective: 4200px; perspective-origin: 50% 42%; }
/* Book: 8.5 x 11 page ratio, 1100 px tall */
.book { position: absolute; left: 50%; top: 50%; width: 850px; height: 1100px;
  margin-left: -390px; margin-top: -580px; transform-style: preserve-3d;
  transform: rotateX(4deg) rotateY(-28deg); }
.face { position: absolute; backface-visibility: hidden; }
.front { width: 850px; height: 1100px; background-size: cover; background-position: center;
  transform: translateZ(45px); box-shadow: inset 6px 0 10px rgba(0,0,0,0.18); }
.front::after { content: ""; position: absolute; inset: 0;
  background: linear-gradient(100deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 30%, rgba(0,0,0,0.05) 100%); }
.spine { width: 90px; height: 1100px; left: -45px; transform: rotateY(-90deg) translateZ(0px);
  display: flex; align-items: center; justify-content: center; }
.spine span { writing-mode: vertical-rl; transform: rotate(180deg); font-family: 'CoverDisplay'; font-size: 30px; letter-spacing: 0.02em; white-space: nowrap; }
.spine::after { content: ""; position: absolute; inset: 0; background: rgba(0,0,0,0.16); }
.pages { width: 850px; height: 90px; top: 1055px; background:
  repeating-linear-gradient(0deg, #FBFAF6 0px, #FBFAF6 3px, #E4E0D6 3px, #E4E0D6 4px);
  transform: rotateX(-90deg) translateZ(0px); transform-origin: top; }
.back { width: 850px; height: 1100px; background: #DCD7CB; transform: rotateY(180deg) translateZ(45px); }
.right { width: 90px; height: 1100px; left: 805px; background:
  repeating-linear-gradient(90deg, #FBFAF6 0px, #FBFAF6 3px, #E4E0D6 3px, #E4E0D6 4px);
  transform: rotateY(90deg); }
.shadow { position: absolute; left: 50%; top: 50%; width: 1050px; height: 140px; margin-left: -480px; margin-top: 470px;
  background: radial-gradient(ellipse at center, rgba(22,24,27,0.30) 0%, rgba(22,24,27,0.12) 45%, rgba(22,24,27,0) 72%);
  filter: blur(18px); }
</style></head>
<body>
<div class="stage">
  <div class="shadow"></div>
  <div class="book">
    <div class="face back"></div>
    <div class="face right"></div>
    <div class="face pages"></div>
    <div class="face spine" id="spine"><span id="title"></span></div>
    <div class="face front" id="front"></div>
  </div>
</div>
<script>
const q = new URLSearchParams(location.search);
document.getElementById('front').style.backgroundImage = "url('" + (q.get('cover') || 'cover.png') + "')";
const sp = document.getElementById('spine');
sp.style.background = q.get('spine') || '#E9C46A';
const t = document.getElementById('title');
t.textContent = q.get('title') || 'Pricing & Profit Made Clear';
t.style.color = q.get('ink') || '#16181B';
</script>
</body></html>

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude shared: book2-mockup.jpg, learn.md, Margin-and-Model-backup.zip**

You don't need that file. I rebuilt it from scratch and used it to make Book 2's product image.

- **`book2-mockup.jpg`:** Book 2's 3D product image, 2000 x 2000. It matches Book 1's look: the book is angled with the spine and title on the left, page edges show at the bottom, and it sits on the store's light background with a soft shadow.
- **`Margin-and-Model-backup.zip`:** now includes the rebuilt file in `book/site/mockup/`, so future books can get their product image the same way.
- **`learn.md`:** updated to point to the rebuilt file and the Book 2 image, and the note saying the file was missing is gone.

Use this new `learn.md` and zip when you start the Book 3 chat; they replace the copies I sent before.
