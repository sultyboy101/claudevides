#!/usr/bin/env python3
"""Two free calculators for the site (free-tools guide): markup and margin,
and the true cost of an add-on loan. Each is one self-contained HTML file
with the brand fonts embedded and no outside requests.

Usage: python3 tools/calculators.py   (writes output/site-tools/*.html)
"""
import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "videos/_brand/assets/fonts"
OUT = ROOT / "output/site-tools"
SITE = "https://marginandmodel.com"
CHAPTER = SITE + "/wp-content/uploads/2026/12/Margin-and-Model-Free-Chapter-Why-Profitable-Businesses-Run-Out-of-Cash.pdf"


def font(file, family, weight):
    b = base64.b64encode((FONTS / file).read_bytes()).decode()
    return f"@font-face{{font-family:'{family}';src:url(data:font/woff2;base64,{b}) format('woff2');font-weight:{weight};font-display:swap}}"


CSS = "\n".join([
    font("ArchivoWide-900.woff2", "Archivo Wide", 900),
    font("SourceSerif4-400.woff2", "Source Serif 4", 400),
    font("SourceSerif4-600.woff2", "Source Serif 4", 600),
]) + """
:root{--cream:#F3F1EC;--ink:#16181B;--red:#E4572E;--green:#2F5D50;--sand:#E8E4DB;--body:#2B2E33;--grey:#6B6E73}
*{box-sizing:border-box}
body{margin:0;background:var(--cream);color:var(--body);font:400 19px/1.5 'Source Serif 4',Georgia,serif}
.wrap{max-width:720px;margin:0 auto;padding:28px 20px 48px}
h1,h2,.big,.label,button,.btn{font-family:'Archivo Wide','Arial Black',system-ui,sans-serif}
h1{font-weight:900;color:var(--ink);font-size:clamp(34px,8vw,52px);line-height:1.04;margin:0 0 14px}
h2{font-weight:900;color:var(--ink);font-size:clamp(24px,5.5vw,32px);line-height:1.1;margin:40px 0 10px}
h1 em,h2 em{font-style:normal;color:var(--red)}
.label{display:block;font-weight:900;font-size:14px;color:var(--ink);margin:14px 0 6px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:end}
input{width:100%;font:600 22px 'Source Serif 4',Georgia,serif;padding:12px 14px;border:3px solid var(--ink);border-radius:0;background:#fff;color:var(--ink)}
input:focus{outline:3px solid var(--red);outline-offset:2px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:18px}
.card{background:var(--sand);padding:14px 16px}
.card .label{margin:0 0 4px;color:var(--grey)}
.big{font-weight:900;font-size:clamp(22px,5.6vw,34px);color:var(--ink);line-height:1.1;overflow-wrap:anywhere}
.big.red{color:var(--red)}.big.green{color:var(--green)}
.bar{display:flex;height:64px;margin-top:18px;border:3px solid var(--ink)}
.bar span{display:flex;align-items:center;padding:0 10px;font:900 15px 'Archivo Wide',sans-serif;white-space:nowrap;overflow:hidden}
.bar .a{background:var(--sand);color:var(--ink)}.bar .b{background:var(--green);color:var(--cream)}.bar .c{background:var(--red);color:var(--cream)}
.note{color:var(--grey);font-size:16px}
.err{color:var(--red);font-weight:600;min-height:1.5em}
.cta{background:var(--ink);color:var(--cream);padding:22px 22px 26px;margin-top:44px}
.cta h2{color:var(--cream);margin-top:0}
.cta p{margin:8px 0}
.btn{display:inline-block;background:var(--red);color:var(--cream);text-decoration:none;font-weight:900;font-size:18px;padding:14px 20px;margin:10px 10px 0 0}
.btn.ghost{background:transparent;box-shadow:inset 0 0 0 3px var(--cream)}
.small{font-size:15px;color:var(--grey);margin-top:28px}
"""

JS_COMMON = """
const $ = (id) => document.getElementById(id);
const money = (v) => v.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const dollars = (v) => v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const pct = (v, d = 1) => (v * 100).toFixed(d).replace(/\\.0+$/, '') + '%';
const num = (id) => parseFloat(String($(id).value).replace(/[$,%\\s]/g, ''));
"""


def page(title, desc, body, js):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<style>
{CSS}
</style>
</head>
<body>
<main class="wrap">
{body}
<p class="small">For education only. This is not financial advice. Calculations run in your browser; nothing you type is sent anywhere.</p>
</main>
<script>
{JS_COMMON}
{js}
</script>
</body>
</html>
"""


MARGIN_BODY = f"""<h1>Markup and margin <em>calculator</em></h1>
<p>Enter what a product costs you and what you sell it for. Markup is profit divided by cost. Margin is profit divided by price, so it is always the smaller number.</p>

<div class="row">
  <div><label class="label" for="cost">Cost ($)</label><input id="cost" inputmode="decimal" value="100"></div>
  <div><label class="label" for="price">Selling price ($)</label><input id="price" inputmode="decimal" value="140"></div>
</div>
<p class="err" id="err1"></p>
<div class="cards">
  <div class="card"><span class="label">Profit</span><div class="big" id="profit"></div></div>
  <div class="card"><span class="label">Markup</span><div class="big green" id="markup"></div></div>
  <div class="card"><span class="label">Margin</span><div class="big red" id="margin"></div></div>
</div>
<div class="bar" aria-hidden="true"><span class="a" id="barCost"></span><span class="b" id="barProfit"></span></div>

<h2>Price for the margin <em>you want</em></h2>
<div class="row">
  <div><label class="label" for="cost2">Cost ($)</label><input id="cost2" inputmode="decimal" value="100"></div>
  <div><label class="label" for="target">Target margin (%)</label><input id="target" inputmode="decimal" value="40"></div>
</div>
<p class="err" id="err2"></p>
<div class="cards">
  <div class="card"><span class="label">Charge</span><div class="big green" id="price2"></div></div>
  <div class="card"><span class="label">Profit</span><div class="big" id="profit2"></div></div>
  <div class="card"><span class="label">Markup needed</span><div class="big" id="markup2"></div></div>
</div>
<p class="note">Price = cost ÷ (1 − target margin). At a 40% margin, the cost is 60% of the price.</p>

<h2>The worked <em>example</em></h2>
<p>A product costs $100 and sells for $140. The $40 profit is 40% of the cost, so it looks like a 40% markup. As a share of the price it is only 28.6%. To keep a true 40% margin, the price has to be about $166.67.</p>

<div class="cta">
  <h2>The worked math, step by step</h2>
  <p>Pricing & Profit Made Clear covers markup and margin, cost-plus, value-based and competitive pricing, discounts and price rises. Its worksheets include a markup and margin converter.</p>
  <p><strong>$40 as a PDF</strong>, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee · Instant PDF download.</p>
  <a class="btn" href="{SITE}/product/pricing-profit-made-clear/">Get Pricing & Profit Made Clear</a>
  <a class="btn ghost" href="{SITE}/product/the-money-set/">See The Money Set</a>
</div>
"""

MARGIN_JS = """
function run() {
  const c = num('cost'), p = num('price');
  if (!(c >= 0) || !(p > 0)) { $('err1').textContent = 'Enter a cost and a selling price above zero.'; return; }
  $('err1').textContent = p < c ? 'The price is below the cost, so this sale loses money.' : '';
  const profit = p - c;
  $('profit').textContent = money(profit);
  $('markup').textContent = c > 0 ? pct(profit / c) : 'n/a';
  $('margin').textContent = pct(profit / p);
  const cw = Math.max(0, Math.min(1, c / p)) * 100;
  $('barCost').style.width = cw + '%'; $('barCost').textContent = 'Cost ' + money(c);
  $('barProfit').style.width = (100 - cw) + '%'; $('barProfit').textContent = profit > 0 ? money(profit) : '';
}
function run2() {
  const c = num('cost2'), m = num('target') / 100;
  if (!(c > 0) || !(m >= 0) || !(m < 1)) { $('err2').textContent = 'Enter a cost above zero and a margin from 0 to 99%.'; return; }
  $('err2').textContent = '';
  const price = c / (1 - m);
  $('price2').textContent = money(price);
  $('profit2').textContent = money(price - c);
  $('markup2').textContent = pct((price - c) / c);
}
['cost', 'price'].forEach((id) => $(id).addEventListener('input', run));
['cost2', 'target'].forEach((id) => $(id).addEventListener('input', run2));
run(); run2();
"""

LOAN_BODY = f"""<h1>Add-on loan <em>true cost</em> calculator</h1>
<p>Some loans quote an add-on rate. Enter the amount, the quoted add-on rate and the term to see the monthly payment, the total you pay back, and the rate on the money you actually owe as you pay it down.</p>

<div class="row">
  <div><label class="label" for="amount">Loan amount ($)</label><input id="amount" inputmode="decimal" value="100000"></div>
  <div><label class="label" for="rate">Add-on rate (% a year)</label><input id="rate" inputmode="decimal" value="5"></div>
</div>
<div class="row">
  <div><label class="label" for="years">Term (years)</label><input id="years" inputmode="decimal" value="5"></div>
  <div></div>
</div>
<p class="err" id="err"></p>
<div class="cards">
  <div class="card"><span class="label">Monthly payment</span><div class="big" id="pmt"></div></div>
  <div class="card"><span class="label">Total paid back</span><div class="big red" id="total"></div></div>
  <div class="card"><span class="label">Interest</span><div class="big" id="interest"></div></div>
</div>
<div class="bar" aria-hidden="true"><span class="a" id="barLoan"></span><span class="c" id="barInt"></span></div>
<div class="cards">
  <div class="card"><span class="label">APR</span><div class="big red" id="apr"></div></div>
  <div class="card"><span class="label">Effective annual rate</span><div class="big red" id="ear"></div></div>
</div>
<p class="note">APR is the yearly rate on the balance you still owe, with monthly payments, as lenders usually state it. The effective annual rate is the same cost with monthly compounding counted in. Both assume equal monthly payments and no fees.</p>

<h2>The worked <em>example</em></h2>
<p>In a worked example in Book 3, an online lender offers $100,000 over 5 years at "just 5% a year" add-on, with no fee. The monthly payment is $2,083.33 and the total paid is $125,000. The true cost is an effective annual rate of 9.55%, the most expensive of three offers, even though two bank loans were quoted at 8.0% and 7.25%.</p>

<div class="cta">
  <h2>Compare loans before you sign</h2>
  <p>Business Funding & Returns Made Clear covers loans and their true cost, how lenders decide, investors, payback and net present value. Its worksheets include a borrowing offer comparison and a loan affordability check.</p>
  <p><strong>$40 as a PDF</strong>, or $90 for all three books in The Money Set (save $30). 14-day money-back guarantee · Instant PDF download.</p>
  <a class="btn" href="{SITE}/product/business-funding-returns-made-clear/">Get Business Funding & Returns Made Clear</a>
  <a class="btn ghost" href="{SITE}/product/the-money-set/">See The Money Set</a>
</div>
"""

LOAN_JS = """
function monthlyRate(P, pmt, n) {
  let lo = 1e-9, hi = 1;
  for (let k = 0; k < 200; k++) {
    const i = (lo + hi) / 2;
    const pv = pmt * (1 - Math.pow(1 + i, -n)) / i;
    if (pv > P) lo = i; else hi = i;
  }
  return (lo + hi) / 2;
}
function run() {
  const P = num('amount'), r = num('rate') / 100, y = num('years');
  const n = Math.round(y * 12);
  if (!(P > 0) || !(r > 0) || !(n >= 1)) { $('err').textContent = 'Enter an amount, a rate above zero and a term of at least one month.'; return; }
  $('err').textContent = '';
  const total = P * (1 + r * (n / 12));
  const pmt = total / n;
  const i = monthlyRate(P, pmt, n);
  $('pmt').textContent = money(pmt);
  $('total').textContent = dollars(total);
  $('interest').textContent = dollars(total - P);
  $('apr').textContent = pct(12 * i, 2);
  $('ear').textContent = pct(Math.pow(1 + i, 12) - 1, 2);
  const w = P / total * 100;
  $('barLoan').style.width = w + '%'; $('barLoan').textContent = 'Borrowed ' + dollars(P);
  $('barInt').style.width = (100 - w) + '%'; $('barInt').textContent = (100 - w) > 18 ? '+' + dollars(total - P) : '';
}
['amount', 'rate', 'years'].forEach((id) => $(id).addEventListener('input', run));
run();
"""


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "markup-margin-calculator.html").write_text(page(
        "Markup and margin calculator | Margin & Model",
        "Work out markup and margin from cost and price, and the price that keeps the margin you want. Free, no sign-up.",
        MARGIN_BODY, MARGIN_JS))
    (OUT / "add-on-loan-calculator.html").write_text(page(
        "Add-on loan true cost calculator | Margin & Model",
        "See the monthly payment, total paid, APR and effective annual rate of an add-on loan. Free, no sign-up.",
        LOAN_BODY, LOAN_JS))
    print("wrote", sorted(p.name for p in OUT.glob("*.html")))


if __name__ == "__main__":
    main()
