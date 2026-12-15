# PDF font and page numbers

## Human

first load /caveman and /humanizer if not already on

[attachment: learn.md]

## Assistant

_[Claude used Skill]_

_[Claude used Skill]_

Both skills loaded. Next I'm starting the Book 1 build from section 0. First step: check the workspace fonts and Chrome, then pull the Chapter 1 draft.

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used mcp__Claude_Docs__read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

**Claude created `style.css`**

```css
/* Margin & Model book stylesheet. US Letter, mirrored margins. */
@page { size: 8.5in 11in; margin: 0.95in 0.85in 0.95in 1.0in; }
@page :left  { margin-left: 0.85in; margin-right: 1.0in; }
@page :right { margin-left: 1.0in;  margin-right: 0.85in; }

:root {
  --ink: #16181B; --body: #2B2E33; --accent: #E4572E; --green: #2F5D50;
  --mustard: #E9C46A; --sand: #E8E4DB; --grey: #6B6E73; --paper: #F3F1EC;
}
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  margin: 0; color: var(--body);
  font-family: 'Gelasio', serif; font-size: 11pt; line-height: 1.45;
  font-kerning: normal; hyphens: auto; -webkit-hyphens: auto;
  orphans: 3; widows: 3;
}
p { margin: 0 0 0.62em; text-align: left; }
strong { color: var(--ink); font-weight: 700; }
em { font-style: italic; }

/* ---------- headings ---------- */
h1, h2, h3, h4, h5, .label, .sans {
  font-family: 'Archivo Black', sans-serif; font-weight: 400; color: var(--ink);
  hyphens: manual; -webkit-hyphens: manual;
}
h2.topic { font-size: 17pt; line-height: 1.15; margin: 1.5em 0 0.5em; break-after: avoid; letter-spacing: -0.005em; }
h2.topic .num { color: var(--accent); margin-right: 0.35em; }
h3 { font-size: 12.5pt; line-height: 1.2; margin: 1.25em 0 0.4em; break-after: avoid; }
h4 { font-size: 10.5pt; line-height: 1.25; margin: 1.1em 0 0.3em; break-after: avoid; letter-spacing: 0.01em; }
h2.section { font-size: 20pt; margin: 0 0 0.5em; break-after: avoid; }
h3 + p, h4 + p, h2 + p { break-before: avoid; }

/* ---------- chapter opener ---------- */
.chapter-opener { break-before: page; padding-top: 1.2in; }
.chapter-opener .kicker {
  font-family: 'Source Sans 3', sans-serif; font-weight: 700; font-size: 10pt;
  letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.25in;
}
.chapter-opener .bignum {
  font-family: 'Archivo Black', sans-serif; font-size: 76pt; line-height: 0.9; color: var(--ink);
  margin-bottom: 0.18in;
}
.chapter-opener h1 { font-size: 27pt; line-height: 1.08; margin: 0 0 0.32in; max-width: 5.6in; letter-spacing: -0.01em; }
.chapter-opener .rule { height: 4pt; width: 1.1in; background: var(--accent); margin: 0 0 0.3in; }
.chapter-opener .intro p { font-size: 12pt; line-height: 1.5; }
.topics-list { margin-top: 0.3in; border-top: 1.2pt solid var(--ink); padding-top: 0.12in; break-inside: avoid; }
.topics-list .label { font-size: 9pt; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 0.08in; }
.topics-list ol { list-style: none; margin: 0; padding: 0; columns: 1; }
.topics-list li { font-family: 'Source Sans 3', sans-serif; font-size: 10.5pt; padding: 2.5pt 0; border-bottom: 0.5pt solid #cfcac0; }
.topics-list li b { color: var(--accent); font-weight: 700; display: inline-block; width: 0.42in; }

/* ---------- unit opener (full page) ---------- */
.unit-opener { break-before: page; break-after: page; height: 8.9in; display: flex; flex-direction: column; justify-content: flex-start; padding-top: 1.6in; }
.unit-opener .kicker { font-family: 'Source Sans 3', sans-serif; font-weight: 700; font-size: 11pt; letter-spacing: 0.22em; text-transform: uppercase; color: var(--accent); }
.unit-opener .bignum { font-family: 'Archivo Black', sans-serif; font-size: 120pt; line-height: 0.95; color: var(--ink); margin: 0.1in 0 0.25in; }
.unit-opener h1 { font-size: 34pt; line-height: 1.05; margin: 0 0 0.3in; max-width: 5.8in; }
.unit-opener .rule { height: 5pt; width: 1.4in; background: var(--accent); margin-bottom: 0.3in; }
.unit-opener .chapters { font-family: 'Source Sans 3', sans-serif; font-size: 12pt; line-height: 1.7; color: var(--body); }
.unit-opener .chapters b { color: var(--ink); }

/* ---------- lists ---------- */
ul, ol { margin: 0 0 0.7em; padding-left: 1.35em; }
li { margin: 0 0 0.3em; }
li::marker { color: var(--accent); }
ol li::marker { font-family: 'Source Sans 3', sans-serif; font-weight: 700; }

/* ---------- feature boxes: sand, ink label, no colored borders ---------- */
.box { background: var(--sand); padding: 0.17in 0.22in 0.12in; margin: 0.9em 0 1.1em; break-inside: avoid; }
.box.long { break-inside: auto; }
.box > .label {
  font-size: 8.5pt; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink);
  margin-bottom: 0.07in; display: block;
}
.box > .label .tag { color: var(--accent); }
.box h3 { margin-top: 0.15em; font-size: 13pt; }
.box p:last-child, .box ul:last-child, .box ol:last-child { margin-bottom: 0.08in; }
.box.kq p { font-family: 'Gelasio', serif; font-size: 12pt; font-weight: 600; color: var(--ink); line-height: 1.4; }
.box.terms dl { margin: 0; }
.box.terms dt { font-family: 'Source Sans 3', sans-serif; font-weight: 700; color: var(--ink); font-size: 10pt; display: inline; }
.box.terms dd { margin: 0 0 0.25em; display: inline; font-size: 10pt; }
.box.terms dd::after { content: ""; display: block; }
.box.terms .termlist { font-family: 'Source Sans 3', sans-serif; font-size: 10.5pt; color: var(--ink); line-height: 1.6; }

/* ---------- formula line ---------- */
.formula { font-family: 'Source Sans 3', sans-serif; font-weight: 700; font-size: 12pt; color: var(--ink); text-align: center; margin: 0.7em 0 0.9em; padding: 0.09in 0; border-top: 0.75pt solid var(--ink); border-bottom: 0.75pt solid var(--ink); break-inside: avoid; }

/* ---------- tables ---------- */
.tbl { margin: 1em 0 1.2em; break-inside: avoid; }
.tbl .cap { font-family: 'Source Sans 3', sans-serif; font-size: 9.5pt; margin-bottom: 0.06in; color: var(--ink); }
.tbl .cap b { color: var(--accent); letter-spacing: 0.1em; text-transform: uppercase; font-size: 8.5pt; margin-right: 0.5em; }
table { border-collapse: collapse; width: 100%; font-family: 'Source Sans 3', sans-serif; font-size: 10pt; line-height: 1.3; }
thead th { text-align: left; font-weight: 700; color: var(--ink); border-top: 1.5pt solid var(--ink); border-bottom: 0.75pt solid var(--ink); padding: 4pt 6pt; vertical-align: bottom; }
tbody td { padding: 3.5pt 6pt; border-bottom: 0.5pt solid #d6d1c6; vertical-align: top; }
tbody tr:last-child td { border-bottom: 1.5pt solid var(--ink); }
td.n, th.n { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
tr.total td { font-weight: 700; color: var(--ink); border-top: 0.75pt solid var(--ink); }
tr.sub td { font-weight: 700; color: var(--ink); }
td.ind { padding-left: 18pt; }
.tbl .src { font-family: 'Source Sans 3', sans-serif; font-size: 8.5pt; color: var(--grey); margin-top: 0.05in; }

/* ---------- figures ---------- */
figure { margin: 1.1em 0 1.3em; break-inside: avoid; }
figure svg { display: block; width: 100%; height: auto; }

/* ---------- review ---------- */
.review-head { break-before: page; border-top: 4pt solid var(--ink); padding-top: 0.14in; margin-bottom: 0.2in; }
.review-head .kicker { font-family: 'Source Sans 3', sans-serif; font-weight: 700; font-size: 9.5pt; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent); }
.review-head h2 { font-size: 22pt; margin: 0.04in 0 0; }
.mcq { margin: 0 0 0.8em; padding-left: 1.6em; }
.mcq > li { margin-bottom: 0.75em; break-inside: avoid; }
.mcq ol.opts { list-style: upper-alpha; padding-left: 1.4em; margin: 0.25em 0 0; }
.mcq ol.opts li { margin: 0.1em 0; }
.mcq ol.opts li::marker { font-family: 'Source Sans 3', sans-serif; font-weight: 700; color: var(--ink); }
.summary li { margin-bottom: 0.45em; }

/* ---------- front matter ---------- */
.title-page { height: 9.1in; display: flex; flex-direction: column; break-after: page; }
.title-page .series { font-family: 'Source Sans 3', sans-serif; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; font-size: 10pt; color: var(--accent); margin-top: 1.4in; }
.title-page h1 { font-size: 42pt; line-height: 1.02; margin: 0.25in 0 0.3in; max-width: 6in; letter-spacing: -0.01em; }
.title-page .rule { height: 6pt; width: 1.6in; background: var(--accent); }
.title-page .sub { font-size: 15pt; line-height: 1.4; margin-top: 0.35in; max-width: 5.2in; color: var(--body); }
.title-page .imprint { margin-top: auto; display: flex; align-items: center; gap: 10pt; font-family: 'Archivo Black', sans-serif; font-size: 14pt; color: var(--ink); }
.copyright { break-before: page; height: 9.0in; display: flex; flex-direction: column; justify-content: flex-end; font-size: 9pt; line-height: 1.5; }
.copyright p { margin-bottom: 0.7em; }
.fm-head { font-size: 26pt; margin: 0.8in 0 0.35in; }
.toc { font-family: 'Source Sans 3', sans-serif; font-size: 10.5pt; }
.toc .row { display: flex; align-items: baseline; padding: 1.6pt 0; break-inside: avoid; }
.toc .row .t { flex: 0 1 auto; }
.toc .row .dots { flex: 1 1 auto; border-bottom: 1pt dotted #8f9196; margin: 0 5pt; transform: translateY(-3pt); min-width: 0.3in; }
.toc .row .p { flex: 0 0 auto; font-variant-numeric: tabular-nums; color: var(--ink); }
.toc .unit { font-family: 'Archivo Black', sans-serif; font-size: 11.5pt; color: var(--ink); margin-top: 12pt; padding-top: 6pt; border-top: 1pt solid var(--ink); }
.toc .unit .t span { color: var(--accent); }
.toc .chap { font-weight: 700; color: var(--ink); margin-top: 5pt; font-size: 11pt; }
.toc .topic { padding-left: 0.42in; color: var(--body); font-size: 10pt; }
.toc .feat { padding-left: 0.42in; color: var(--grey); font-size: 10pt; font-style: italic; }
.toc .fm { font-weight: 700; color: var(--ink); }
.toc .unitpart { padding-left: 0.2in; color: var(--body); }

/* glossary / index */
.glossary dt { font-family: 'Source Sans 3', sans-serif; font-weight: 700; color: var(--ink); break-after: avoid; }
.glossary dd { margin: 0 0 0.55em 0; }
.cols2 { columns: 2; column-gap: 0.3in; }
.index { font-family: 'Source Sans 3', sans-serif; font-size: 9.5pt; line-height: 1.4; columns: 2; column-gap: 0.3in; }
.index .letter { font-family: 'Archivo Black', sans-serif; font-size: 12pt; color: var(--accent); margin: 8pt 0 2pt; break-after: avoid; }

.answer-ch { font-family: 'Source Sans 3', sans-serif; font-size: 10pt; }
.pb { break-before: page; }
.avoid { break-inside: avoid; }
.small { font-size: 9.5pt; }

```

**Claude created `build.py`**

```python
#!/usr/bin/env python3
"""Build 'Business Finance & Cash Flow Made Clear' to one PDF.

Pipeline: source .md parts -> HTML -> headless Chrome PDF per part ->
blank pages so chapters/units open on right-hand pages -> merge ->
stamp running headers and folios -> contents page numbers from the
built parts (front matter rebuilt with real numbers).
"""
import html, json, os, re, subprocess, sys
from pathlib import Path
import markdown
from pypdf import PdfReader, PdfWriter, PageObject, Transformation
import pdfplumber
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from io import BytesIO

ROOT = Path(__file__).resolve().parent.parent
SRC, BUILD, OUT, FIGS = ROOT / "src", ROOT / "build", ROOT / "out", ROOT / "figs"
TMP = BUILD / "tmp"
for d in (OUT, TMP): d.mkdir(parents=True, exist_ok=True)

BOOK_TITLE = "Business Finance & Cash Flow Made Clear"
W, H = 612, 792  # points

pdfmetrics.registerFont(TTFont("SS3", "/usr/share/fonts/truetype/google-fonts/ofl/sourcesans3/SourceSans3[wght].ttf"))

# ------------------------------------------------------------------ markup
def esc(s): return html.escape(s, quote=False)

def inline(s):
    return markdown.markdown(s, extensions=["smarty"]).removeprefix("<p>").removesuffix("</p>")

def table_block(lines):
    """::table Table 1.1 | caption ... ::end"""
    head = lines[0][len("::table"):].strip()
    num, cap = [x.strip() for x in head.split("|", 1)]
    cols, rows, src = [], [], ""
    for ln in lines[1:]:
        key, _, val = ln.partition(":")
        key = key.strip(); cells = [c.strip() for c in val.split("|")]
        if key == "cols": cols = cells
        elif key in ("head", "row", "total", "sub", "ind"): rows.append((key, cells))
        elif key == "src": src = val.strip()
    out = [f'<div class="tbl"><div class="cap"><b>{esc(num)}</b>{inline(cap)}</div><table>']
    for kind, cells in rows:
        tag = "th" if kind == "head" else "td"
        if kind == "head": out.append("<thead>")
        cls = {"total": "total", "sub": "sub"}.get(kind, "")
        out.append(f'<tr class="{cls}">')
        for i, c in enumerate(cells):
            al = cols[i] if i < len(cols) else "l"
            k = []
            if al == "n": k.append("n")
            if kind == "ind" and i == 0: k.append("ind")
            out.append(f'<{tag} class="{" ".join(k)}">{inline(c)}</{tag}>')
        out.append("</tr>")
        if kind == "head": out.append("</thead><tbody>")
    out.append("</tbody></table>")
    if src: out.append(f'<div class="src">{inline(src)}</div>')
    out.append("</div>")
    return "\n".join(out)

BOX_LABELS = {
    "kq": "Key Question", "cyu": "Check Your Understanding", "terms": "Key Terms",
    "bip": "Business in Practice", "tla": "Think Like an Analyst", "note": "Note",
}

def preprocess(text):
    out, lines, i = [], text.split("\n"), 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("::table"):
            j = i
            while not lines[j].startswith("::end"): j += 1
            out.append(table_block(lines[i:j])); i = j + 1; continue
        m = re.match(r"^::figure\s+(\S+)", ln)
        if m:
            svg = (FIGS / f"{m.group(1)}.svg").read_text()
            svg = re.sub(r"<\?xml[^>]*\?>", "", svg)
            out.append(f"<figure>{svg}</figure>"); i += 1; continue
        m = re.match(r"^:::\s*box\s+(\w+)(?:\s+(long))?\s*(?:\"(.*)\")?\s*$", ln)
        if m:
            kind, long_, title = m.groups()
            label = BOX_LABELS.get(kind, kind)
            out.append(f'<div class="box {kind} {long_ or ""}" markdown="1">')
            out.append(f'<span class="label">{esc(label)}</span>')
            if title: out.append(f"<h3>{esc(title)}</h3>")
            out.append(""); i += 1; continue
        if ln.strip() == ":::":
            out.append(""); out.append("</div>"); out.append(""); i += 1; continue
        m = re.match(r"^::formula\s+(.*)$", ln)
        if m:
            out.append(f'<div class="formula">{inline(m.group(1))}</div>'); i += 1; continue
        m = re.match(r"^::mcq$", ln)
        if m:  # questions: "1. stem" then "   a) opt"
            j = i + 1; qs = []
            while not lines[j].startswith("::end"):
                q = lines[j]
                if re.match(r"^\d+\.\s", q): qs.append([re.sub(r"^\d+\.\s", "", q), []])
                elif q.strip(): qs[-1][1].append(re.sub(r"^\s*[a-e]\)\s*", "", q))
                j += 1
            h = ['<ol class="mcq">']
            for stem, opts in qs:
                h.append(f"<li>{inline(stem)}<ol class=\"opts\">" + "".join(f"<li>{inline(o)}</li>" for o in opts) + "</ol></li>")
            h.append("</ol>"); out.append("\n".join(h)); i = j + 1; continue
        out.append(ln); i += 1
    return "\n".join(out)

def md(text):
    body = markdown.markdown(preprocess(text), extensions=["md_in_html", "smarty", "attr_list", "def_list", "sane_lists"])
    # topic headings: ## 1.1 Title
    body = re.sub(r"<h2>(\d+\.\d+)\s+(.*?)</h2>", r'<h2 class="topic"><span class="num">\1</span>\2</h2>', body)
    return body

def page_html(body, title="x"):
    css = (BUILD / "style.css").read_text()
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{esc(title)}</title>
<style>{css}</style></head><body>{body}</body></html>"""

# ------------------------------------------------------------------ parts
def parse_chapter(path):
    t = path.read_text()
    meta = dict(re.findall(r"^@(\w+)\s+(.*)$", t, re.M))
    intro = re.search(r"^@intro\n(.*?)^@endintro", t, re.S | re.M).group(1)
    body = t[re.search(r"^@endintro\n", t, re.M).end():]
    num, title = [x.strip() for x in meta["chapter"].split("|")]
    topics = re.findall(r"^## (\d+\.\d+)\s+(.+)$", body, re.M)
    feats = re.findall(r'^:::\s*box\s+(bip|tla)(?:\s+long)?\s*"(.*)"', body, re.M)
    return dict(num=num, title=title, intro=intro, body=body, topics=topics, feats=feats, unit=meta.get("unit"))

def chapter_html(ch):
    li = "".join(f"<li><b>{n}</b>{esc(t)}</li>" for n, t in ch["topics"])
    for kind, t in ch["feats"]:
        li += f"<li><b>&#8226;</b>{BOX_LABELS[kind]}: {esc(t)}</li>"
    li += f"<li><b>&#8226;</b>Chapter {ch['num']} Review</li>"
    opener = f"""<section class="chapter-opener" style="break-after:page">
<div class="kicker">Unit {ch['unit']}</div><div class="bignum">{ch['num']}</div>
<h1>{esc(ch['title'])}</h1><div class="rule"></div>
<div class="intro">{md(ch['intro'])}</div>
<div class="topics-list"><div class="label">Topics in this chapter</div><ol>{li}</ol></div></section>"""
    body = md(ch["body"])
    body = body.replace("<h2>Chapter Review</h2>",
        f'<div class="review-head"><div class="kicker">Chapter {ch["num"]}</div><h2>Chapter {ch["num"]} Review</h2></div>')
    return opener + body

def render(html_text, name):
    hp, pp = TMP / f"{name}.html", TMP / f"{name}.pdf"
    hp.write_text(html_text)
    subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
        "--no-pdf-header-footer", "--virtual-time-budget=4000", f"--print-to-pdf={pp}", hp.as_uri()],
        check=True, capture_output=True)
    return pp

def norm(s): return re.sub(r"[^a-z0-9]", "", s.lower().replace("’", "'"))

def find_pages(pdf_path, needles, skip_first=True):
    """Return {needle: page_index} for first page (after page 0) containing needle."""
    found = {}
    with pdfplumber.open(pdf_path) as pdf:
        texts = [norm(p.extract_text() or "") for p in pdf.pages]
    for nd in needles:
        k = norm(nd)
        for i, t in enumerate(texts):
            if skip_first and i == 0: continue
            if k in t: found[nd] = i; break
    return found

# ------------------------------------------------------------------ stamping
def roman(n):
    vals = [(10,"x"),(9,"ix"),(5,"v"),(4,"iv"),(1,"i")]; s = ""
    for v, r in vals:
        while n >= v: s += r; n -= v
    return s

def stamp_layer(folio, header, odd):
    buf = BytesIO(); c = canvas.Canvas(buf, pagesize=(W, H))
    ink = (0x16/255, 0x18/255, 0x1B/255); grey = (0x6B/255, 0x6E/255, 0x73/255)
    outer_x = W - 0.85*72 if odd else 0.85*72
    if folio:
        c.setFont("SS3", 9.5); c.setFillColorRGB(*ink)
        y = 0.52*72
        (c.drawRightString if odd else c.drawString)(outer_x, y, folio)
    if header:
        c.setFont("SS3", 8.5); c.setFillColorRGB(*grey)
        y = H - 0.55*72
        txt = header.upper()
        c._charSpace = 0.9
        (c.drawRightString if odd else c.drawString)(outer_x, y, txt)
        c.setStrokeColorRGB(0.82, 0.80, 0.76); c.setLineWidth(0.5)
        inner = 1.0*72; outer = 0.85*72
        x0, x1 = (inner, W - outer) if odd else (outer, W - inner)
        c.line(x0, y - 6, x1, y - 6)
    c.save(); buf.seek(0)
    return PdfReader(buf).pages[0]

# ------------------------------------------------------------------ main
def main(only=None):
    plan = json.loads((SRC / "plan.json").read_text())
    parts = []  # each: dict(name, pdf, kind, header_right, number_style, title_for_toc...)
    toc_entries = []

    # body parts
    for item in plan["body"]:
        kind = item["kind"]
        if kind == "unit_opener":
            u = item
            chs = "".join(f"<div><b>Chapter {c[0]}</b>&nbsp;&nbsp;{esc(c[1])}</div>" for c in u["chapters"])
            h = f"""<section class="unit-opener"><div class="kicker">Unit {u['num']}</div><div class="bignum">{u['num']}</div>
<h1>{esc(u['title'])}</h1><div class="rule"></div><div class="chapters">{chs}</div></section>"""
            ov = (SRC / u["overview"]).read_text() if u.get("overview") and (SRC / u["overview"]).exists() else "*Unit overview to come.*"
            h += f'<h2 class="section">Unit {u["num"]} Overview</h2>' + md(ov)
            pdf = render(page_html(h), f"unit{u['num']}")
            parts.append(dict(pdf=pdf, kind="unit", hdr=f"Unit {u['num']}: {u['title']}", no_hdr_first=True))
            toc_entries.append(("unit", f"<span>Unit {u['num']}</span>&nbsp;&nbsp;{esc(u['title'])}", len(parts)-1, 0))
            toc_entries.append(("unitpart", f"Unit {u['num']} Overview", len(parts)-1, 1))
        elif kind == "chapter":
            path = SRC / item["file"]
            if not path.exists(): continue
            ch = parse_chapter(path)
            pdf = render(page_html(chapter_html(ch)), f"ch{int(ch['num']):02d}")
            parts.append(dict(pdf=pdf, kind="chapter", hdr=f"Chapter {ch['num']}: {ch['title']}", no_hdr_first=True))
            idx = len(parts) - 1
            toc_entries.append(("chap", f"Chapter {ch['num']}: {esc(ch['title'])}", idx, 0))
            needles = [f"{n} {t}" for n, t in ch["topics"]] + [t for _, t in ch["feats"]] + [f"Chapter {ch['num']} Review"]
            pages = find_pages(pdf, needles)
            missing = [n for n in needles if n not in pages]
            if missing: print("WARN heading not found:", missing)
            for n, t in ch["topics"]:
                toc_entries.append(("topic", f"{n}&nbsp;&nbsp;{esc(t)}", idx, pages.get(f"{n} {t}", 0)))
            for k, t in ch["feats"]:
                toc_entries.append(("feat", f"{BOX_LABELS[k]}: {esc(t)}", idx, pages.get(t, 0)))
            toc_entries.append(("topic", f"Chapter {ch['num']} Review", idx, pages.get(f"Chapter {ch['num']} Review", 0)))
        elif kind == "unit_review":
            p = SRC / item["file"]
            if not p.exists(): continue
            h = f'<div class="review-head" style="break-before:auto"><div class="kicker">Unit {item["num"]}</div><h2>Unit {item["num"]} Review</h2></div>' + md(p.read_text())
            pdf = render(page_html(h), f"unitrev{item['num']}")
            parts.append(dict(pdf=pdf, kind="unitrev", hdr=f"Unit {item['num']} Review", no_hdr_first=False))
            toc_entries.append(("unitpart", f"Unit {item['num']} Review", len(parts)-1, 0))
        elif kind == "back":
            p = SRC / item["file"]
            if not p.exists(): continue
            h = f'<h1 class="fm-head">{esc(item["title"])}</h1>' + md(p.read_text())
            pdf = render(page_html(h), Path(item["file"]).stem)
            parts.append(dict(pdf=pdf, kind="back", hdr=item["title"], no_hdr_first=True))
            toc_entries.append(("fm", esc(item["title"]), len(parts)-1, 0))

    # paginate body: each part starts on odd page
    body_pages = []  # (page, folio_num or None, header or None)
    start_of = {}
    n = 1
    for i, p in enumerate(parts):
        if n % 2 == 0:
            body_pages.append(("blank", None, None)); n += 1
        start_of[i] = n
        r = PdfReader(p["pdf"])
        for k, pg in enumerate(r.pages):
            odd = n % 2 == 1
            hdr = None if (k == 0 and p["no_hdr_first"]) else (p["hdr"] if odd else BOOK_TITLE)
            if p["kind"] == "unit" and k == 0: hdr = None
            body_pages.append((pg, str(n), hdr)); n += 1

    # front matter with real page numbers
    rows = []
    for kind, label, idx, off in toc_entries:
        rows.append(f'<div class="row {kind}"><span class="t">{label}</span><span class="dots"></span><span class="p">{start_of[idx]+off}</span></div>')
    fm_parts = []
    for item in plan["front"]:
        if item["kind"] == "title":
            h = (SRC / "front_title.html").read_text()
            fm_parts.append(dict(pdf=render(page_html(h), "fm_title"), hdr=None, folio=False))
        elif item["kind"] == "copyright":
            h = (SRC / "front_copyright.html").read_text()
            fm_parts.append(dict(pdf=render(page_html(h), "fm_copy"), hdr=None, folio=True, same_sheet=True))
        elif item["kind"] == "contents":
            h = '<h1 class="fm-head">Contents</h1><div class="toc">' + "".join(item_rows for item_rows in rows) + "</div>"
            # front-matter rows inserted later (need roman numbers) -> simple: contents lists body only, preface/intro listed first
            fm_parts.append(dict(pdf=None, html=h, hdr="Contents", folio=True, toc=True))
        else:
            p = SRC / item["file"]
            h = f'<h1 class="fm-head">{esc(item["title"])}</h1>' + (md(p.read_text()) if p.exists() else "<p><em>To come.</em></p>")
            fm_parts.append(dict(pdf=render(page_html(h), Path(item["file"]).stem), hdr=item["title"], folio=True, title=item["title"]))

    # two passes for contents: first guess roman starts, render, recompute
    def lay_front(toc_pdf):
        pages, n, starts = [], 1, {}
        for j, f in enumerate(fm_parts):
            pdf = toc_pdf if f.get("toc") else f["pdf"]
            if n % 2 == 0 and not f.get("same_sheet"):
                pages.append(("blank", None, None)); n += 1
            starts[j] = n
            for k, pg in enumerate(PdfReader(pdf).pages):
                odd = n % 2 == 1
                folio = roman(n) if f["folio"] else None
                hdr = None if (k == 0 or not f["hdr"]) else (f["hdr"] if odd else BOOK_TITLE)
                pages.append((pg, folio, hdr)); n += 1
        return pages, starts
    toc_html = None; starts = {}
    for _pass in range(3):
        fmrows = "".join(f'<div class="row fm"><span class="t">{esc(f["title"])}</span><span class="dots"></span><span class="p">{roman(starts.get(j, 1))}</span></div>'
                         for j, f in enumerate(fm_parts) if f.get("title"))
        h = fm_parts[[j for j, f in enumerate(fm_parts) if f.get("toc")][0]]["html"].replace('<div class="toc">', '<div class="toc">' + fmrows, 1)
        if h == toc_html: break
        toc_html = h
        toc_pdf = render(page_html(h), "fm_contents")
        front_pages, new_starts = lay_front(toc_pdf)
        if new_starts == starts: break
        starts = new_starts
    front_pages, _ = lay_front(toc_pdf)

    # assemble
    w = PdfWriter()
    for pg, folio, hdr in front_pages + body_pages:
        if pg == "blank":
            w.add_blank_page(W, H); continue
        if folio or hdr:
            num = int(folio) if folio and folio.isdigit() else None
            odd = (num % 2 == 1) if num else True
            if folio and not folio.isdigit():
                # roman: parity from position in front matter
                odd = (len(w.pages) + 1) % 2 == 1
            pg.merge_page(stamp_layer(folio, hdr, odd))
        w.add_page(pg)
    w.add_metadata({"/Title": BOOK_TITLE, "/Author": "Margin & Model"})
    # page labels: roman for front matter, arabic from body
    out = OUT / "Business-Finance-and-Cash-Flow-Made-Clear.pdf"
    with open(out, "wb") as f: w.write(f)
    print("wrote", out, "front", len(front_pages), "body", len(body_pages))

if __name__ == "__main__":
    main()

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `figs.py`**

```python
#!/usr/bin/env python3
"""Brand-style SVG figures. Run: python3 figs.py  -> ../figs/*.svg"""
from pathlib import Path
from xml.sax.saxutils import escape as X

OUT = Path(__file__).resolve().parent.parent / "figs"; OUT.mkdir(exist_ok=True)
INK, BODY, ACC, GREEN, MUST, SAND, GREY, PAPER = "#16181B", "#2B2E33", "#E4572E", "#2F5D50", "#E9C46A", "#E8E4DB", "#6B6E73", "#FFFFFF"
HEAD = "font-family:'Archivo Black',sans-serif"
SANS = "font-family:'Source Sans 3',sans-serif"
VW = 680

def money(v, sign=False):
    s = f"${abs(v):,.0f}"
    if v < 0: return "−" + s
    return ("+" + s) if sign else s

class Fig:
    def __init__(self, num, headline, subtitle, height, source):
        self.num, self.headline, self.subtitle, self.h, self.source = num, headline, subtitle, height, source
        self.parts = []
        self.top = 78  # plotting starts here
    def add(self, s): self.parts.append(s)
    def text(self, x, y, s, size=12, color=BODY, weight=400, anchor="start", font=SANS, extra=""):
        self.add(f'<text x="{x}" y="{y}" style="{font};font-size:{size}px;font-weight:{weight}" fill="{color}" text-anchor="{anchor}" {extra}>{X(s)}</text>')
    def svg(self):
        H = self.h
        head = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VW} {H}" width="{VW}" height="{H}">',
                f'<rect width="{VW}" height="{H}" fill="{PAPER}"/>',
                f'<rect x="0" y="0" width="{VW}" height="1.5" fill="{INK}"/>',
                f'<text x="0" y="22" style="{SANS};font-size:11px;font-weight:700;letter-spacing:1.6px" fill="{ACC}">FIGURE {self.num}</text>',
                f'<text x="0" y="46" style="{HEAD};font-size:19px" fill="{INK}">{X(self.headline)}</text>',
                f'<text x="0" y="65" style="{SANS};font-size:13px" fill="{GREY}">{X(self.subtitle)}</text>']
        foot = [f'<rect x="0" y="{H-24}" width="{VW}" height="0.6" fill="#BDB8AE"/>',
                f'<text x="0" y="{H-8}" style="{SANS};font-size:10.5px" fill="{GREY}">{X(self.source)}</text></svg>']
        return "\n".join(head + self.parts + foot)
    def save(self, name): (OUT / f"{name}.svg").write_text(self.svg())

def key(f, x, y, items):
    for col, lab in items:
        f.add(f'<rect x="{x}" y="{y-9}" width="10" height="10" fill="{col}"/>')
        f.text(x + 15, y, lab, 11.5, BODY)
        x += 15 + len(lab) * 6.1 + 22

def waterfall(name, num, headline, subtitle, start, steps, end, source, h=400, labels=None):
    """start=(label,value); steps=[(label,delta)]; end=(label,value)."""
    f = Fig(num, headline, subtitle, h, source)
    bars = [(start[0], 0, start[1], "total")]
    run = start[1]
    for lab, d in steps:
        bars.append((lab, run, run + d, "up" if d > 0 else "down")); run += d
    assert abs(run - end[1]) < 0.5, (run, end)
    bars.append((end[0], 0, end[1], "total"))
    top_y, base_y = f.top + 40, h - 92
    vmax = max(max(a, b) for _, a, b, _ in bars) * 1.04
    sc = lambda v: base_y - (v / vmax) * (base_y - top_y)
    n = len(bars); left = 6; slot = (VW - left) / n; bw = slot * 0.62
    key(f, 0, f.top + 12, [(INK, "Total"), (GREEN, "Adds cash"), (ACC, "Takes away cash")])
    f.add(f'<line x1="0" x2="{VW}" y1="{base_y}" y2="{base_y}" stroke="{INK}" stroke-width="1"/>')
    for i, (lab, a, b, kind) in enumerate(bars):
        x = left + i * slot + (slot - bw) / 2
        y0, y1 = sc(max(a, b)), sc(min(a, b))
        col = {"total": INK, "up": GREEN, "down": ACC}[kind]
        f.add(f'<rect x="{x:.1f}" y="{y0:.1f}" width="{bw:.1f}" height="{max(y1-y0,1):.1f}" fill="{col}"/>')
        val = money(b - a, True) if kind != "total" else money(b)
        f.text(x + bw/2, y0 - 6, val, 12, INK if kind == "total" else col, 700, "middle")
        if i < n - 1:
            nxt_x = left + (i+1) * slot + (slot - bw) / 2
            f.add(f'<line x1="{x+bw:.1f}" x2="{nxt_x:.1f}" y1="{sc(b):.1f}" y2="{sc(b):.1f}" stroke="{INK}" stroke-width="0.7"/>')
        for k, ln in enumerate(lab.split("\n")):
            f.text(x + bw/2, base_y + 17 + k * 14, ln, 11.5, INK if kind == "total" else BODY, 700 if kind == "total" else 400, "middle")
    f.save(name)

def boxes_cycle(name, num, headline, subtitle, nodes, source, h=430, outside=None):
    """Four-node loop: nodes = [(title, sub)] clockwise from top-left."""
    f = Fig(num, headline, subtitle, h, source)
    bw, bh = 190, 62
    cx = [90, 400, 400, 90]; cy = [110, 110, 250, 250]
    for i, (t, s) in enumerate(nodes):
        x, y = cx[i], cy[i]
        f.add(f'<rect x="{x}" y="{y}" width="{bw}" height="{bh}" fill="{SAND}"/>')
        f.add(f'<rect x="{x}" y="{y}" width="{bw}" height="3" fill="{INK}"/>')
        f.text(x + 14, y + 27, t, 14, INK, 400, font=HEAD)
        f.text(x + 14, y + 47, s, 12, BODY)
    def arrow(x1, y1, x2, y2, label, lx, ly, anchor="middle"):
        f.add(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{INK}" stroke-width="1.6"/>')
        import math
        a = math.atan2(y2 - y1, x2 - x1); L = 9
        p1 = (x2 - L*math.cos(a - 0.4), y2 - L*math.sin(a - 0.4)); p2 = (x2 - L*math.cos(a + 0.4), y2 - L*math.sin(a + 0.4))
        f.add(f'<path d="M{x2},{y2} L{p1[0]:.1f},{p1[1]:.1f} L{p2[0]:.1f},{p2[1]:.1f} Z" fill="{INK}"/>')
        f.text(lx, ly, label, 11.5, GREY, 400, anchor)
    arrow(cx[0]+bw+4, cy[0]+bh/2, cx[1]-6, cy[1]+bh/2, "pays for", 345, cy[0]+bh/2-8)
    arrow(cx[1]+bw/2, cy[1]+bh+4, cx[2]+bw/2, cy[2]-6, "is sold to", cx[1]+bw/2+10, 216, "start")
    arrow(cx[2]-4, cy[2]+bh/2, cx[3]+bw+6, cy[3]+bh/2, "who pay", 345, cy[2]+bh/2-8)
    arrow(cx[3]+bw/2, cy[3]-4, cx[0]+bw/2, cy[0]+bh+6, "goes round again", cx[3]+bw/2-10, 216, "end")
    if outside:
        y = 352
        f.add(f'<line x1="0" x2="{VW}" y1="{y-22}" y2="{y-22}" stroke="#BDB8AE" stroke-width="0.6" stroke-dasharray="3 3"/>')
        f.text(0, y-4, "OUTSIDE THE LOOP", 10.5, ACC, 700, extra='letter-spacing="1.4"')
        for k, ln in enumerate(outside):
            f.text(0, y + 16 + k*17, ln, 12.5, BODY)
    f.save(name)

# ------------------------------------------------------------------ chapter 1
def ch1():
    boxes_cycle("fig1_1", "1.1", "Every business runs the same loop",
        "Cash goes out, something is made or delivered, customers pay, and cash comes back.",
        [("Cash", "money in the bank"), ("Inputs", "stock, staff, rent, tools"),
         ("Product or service", "what customers buy"), ("Sale", "the customer pays, now or later")],
        "Source: Margin & Model illustration.", h=420,
        outside=["Owners and lenders can add cash from outside the loop, and the business pays some back to them.",
                 "Sections 1.4 and 1.5 cover those flows."])
    waterfall("fig1_2", "1.2", "Profit of $33,300, cash of $17,300",
        "Sam's coffee cart, first year: how the profit figure turns into the cash in the bank.",
        ("Profit", 33300),
        [("Savings\nput in", 15000), ("Bank\nloan", 10000), ("Depreciation\nadded back", 3000),
         ("Office order\nnot paid", -4000), ("Cart and\nmachine", -18000), ("Loan\nprincipal", -2000), ("Owner's\ndraw", -20000)],
        ("Cash at\nyear end", 17300),
        "Source: Sam's coffee cart example, section 1.6. Fictional business; income tax left out.", h=410)

if __name__ == "__main__":
    ch1()
    print("figures written to", OUT)

```

**Claude created `ch01.md`**

```markdown
@chapter 1 | How Money Moves Through a Business
@unit 1
@intro
Every business, from a lemonade stand to a company with fifty thousand employees, does the same basic thing with money. It spends money to make something people want, sells it, and hopes to bring back more than it spent. The rest of finance is a set of ways to keep track of that loop, measure it and make it run better.

This chapter walks through the loop in plain terms. You will see where a business's money comes from, where it goes, and why a business can look healthy on paper and still struggle to pay its bills. There are no formulas yet beyond simple subtraction. The goal is a clear picture that the rest of the book can build on.
@endintro

By the end of this chapter you will be able to:

- describe how money moves into, through and out of a business;
- explain the difference between revenue, expenses and profit;
- explain why profit and cash are not the same thing;
- name the three places a business gets its money from;
- name the four main places that money goes;
- say what each of the three financial statements is for.

If you already run a business, keep it in mind as you read. Each idea here applies to your own numbers, and the Think Like an Analyst exercise near the end of the chapter asks you to try them on it. If you don't run a business, pick one you know well, such as a local coffee shop or a store you visit often, and picture it instead.

## 1.1 The Basic Money Loop

::: box kq
What happens to a business's money between the moment it is spent and the moment it comes back?
:::

At its simplest, a business is a loop. Cash goes out to buy what the business needs, the business makes or delivers something, customers buy it, and cash comes back. Then the business does it again. Figure 1.1 shows the loop.

::figure fig1_1

### A Clothing Store Goes Around the Loop

Take a small clothing store. The owner spends $2,000 on a batch of sweaters from a supplier and also pays the month's rent and staff wages. The sweaters go on the racks. Over the next six weeks, customers buy them for a total of $4,500. That cash goes back into the bank, and the owner uses some of it to order the next batch.

Every business runs some version of this loop. A restaurant buys ingredients, cooks meals and sells them. A plumber buys parts, does a repair and sends a bill. A software company pays programmers, builds an app and sells subscriptions. The details differ, but the shape is the same.

### Two Questions That Decide Whether the Loop Is Healthy

Two things decide whether the loop is working.

**Does more come back than went out?** Suppose the store spends $3,500 in total on the sweaters, the rent and the wages, and brings back $4,500. The loop added $1,000. If it brings back only $3,000, the loop lost $500. A loop that keeps losing money drains the business, however busy it looks.

**How long does one trip take?** The store's money was tied up for six weeks before it came back. A business whose loop takes three months needs more cash on hand than one whose loop takes three days, even if both make the same profit. Accountants call one trip around the loop the *operating cycle*. Chapter 12 shows how to measure it and how to shorten it.

### Money From Outside the Loop

The loop is not the only way money moves. Owners and lenders can put money into the business from outside, and the business pays some of it back to them later. Sections 1.4 and 1.5 cover those flows. Keep them separate in your mind from the loop itself. Money from a loan can keep a business going for a while, but only the loop can keep it going for good.

::: box cyu
1. The clothing store spends $3,500 in total and brings back $4,500. How much did the loop add?
2. Two shops make the same profit. One gets its money back in five days, the other in ninety days. Which one needs more cash on hand, and why?
:::

::: box terms
<div class="termlist">operating cycle</div>
:::

## 1.2 Revenue, Expenses and Profit

::: box kq
What do revenue, expenses and profit each measure, and why is it a mistake to confuse revenue with profit?
:::

Three words come up more than any others in business finance: revenue, expenses and profit. They are simple ideas, but people mix them up all the time, so it is worth pinning them down now.

### Revenue

**Revenue** is the money a business earns from selling what it sells. If a bakery sells 200 loaves of bread at $5 each in a week, its revenue for that week is $1,000. Revenue is also called *sales*. Some people call it the *top line*, because it sits at the top of the report that shows profit.

### Expenses

**Expenses** are the costs of running the business and making those sales. For the bakery, expenses include flour, butter, rent, electricity for the ovens, wages for the staff, insurance and the card processing fees on every sale. If all of those add up to $800 for the week, the bakery's expenses for that week are $800.

### Profit

**Profit** is what is left after you take the expenses away from the revenue:

::formula Profit = Revenue &minus; Expenses

For the bakery, that is $1,000 minus $800, which leaves $200 of profit for the week. Profit is also called *net income* or *earnings*. Because it sits at the bottom of the report, people call it the *bottom line*.

If expenses are bigger than revenue, the answer is negative, and the business has made a **loss**. A bakery with $1,000 of revenue and $1,150 of expenses made a loss of $150.

### Revenue Is Not the Same as Profit

The most common mistake new business owners make is treating revenue as if it were profit. A business that brings in $500,000 a year sounds impressive. If it spends $490,000 to do it, though, the owner is left with $10,000 for a full year of work. Another business with only $150,000 of revenue and $90,000 of expenses keeps $60,000. The smaller business is the more profitable one.

::table Table 1.1 | Two businesses: more revenue does not mean more profit
cols: l | n | n
head: | Business A | Business B
row: Revenue for the year | $500,000 | $150,000
row: Expenses for the year | $490,000 | $90,000
total: Profit for the year | $10,000 | $60,000
src: Source: Fictional example.
::end

When someone tells you how much a business "makes", ask whether they mean revenue or profit. The answer can change the whole story.

### Profit Is Measured Over a Period

Revenue, expenses and profit always belong to a stretch of time: a week, a month, a *quarter* (three months) or a year. "The bakery made $200 of profit" tells you little on its own. "The bakery made $200 of profit in the first week of March" is a fact you can use and compare. Most businesses look at their numbers every month and add them up for the full year. The stretch of time is called the **accounting period**.

::: box cyu
1. A shop has $42,000 of revenue and $45,500 of expenses in a quarter. Did it make a profit or a loss, and how much?
2. Why does the sentence "The bakery made $200 of profit" need a time period attached to it?
3. Give two other names for revenue and two other names for profit.
:::

::: box terms
<dl><dt>Revenue</dt> <dd>Money earned from sales during a period.</dd>
<dt>Expenses</dt> <dd>The costs of running the business and making sales during a period.</dd>
<dt>Profit</dt> <dd>Revenue minus expenses.</dd>
<dt>Loss</dt> <dd>The result when expenses are bigger than revenue.</dd>
<dt>Accounting period</dt> <dd>The stretch of time a set of numbers covers, such as a month or a year.</dd></dl>
:::

## 1.3 Why Cash and Profit Are Different

::: box kq
If a business makes a profit, why doesn't its bank balance go up by the same amount?
:::

If profit is revenue minus expenses, you might expect a business's bank balance to rise by exactly its profit. It almost never does. The reason is timing. A sale can be counted before the money arrives, and a cost can be counted before or after the money leaves.

### Maria's March

Maria runs a small graphic design studio. In March she finishes a $6,000 logo and branding job for a client. She sends the invoice on March 31, and the client has 30 days to pay. Her costs for March, including rent, software and a part-time assistant, come to $4,000, and she pays them all during the month. Table 1.2 shows March two ways.

::table Table 1.2 | Maria's March: the profit view and the cash view
cols: l | n | n
head: March | Profit view | Cash view
row: Money from the job | $6,000 | $0 (not paid yet)
row: Costs for the month | $4,000 | $4,000 (paid)
total: Result | $2,000 profit | $4,000 less in the bank
src: Source: Fictional example.
::end

On paper, March was a good month: Maria earned $2,000 of profit. Her bank account, though, went down by $4,000, because the client's money will not arrive until late April. If she had only $3,000 in the bank at the start of March, she would not have been able to pay all her bills, even though the business was profitable.

The gap can also run the other way. Suppose a customer pays Maria a $1,200 deposit in December for work she will do in January. Her bank balance goes up by $1,200 in December, but she has not earned that money yet. It counts toward January's revenue, when she does the work. Chapter 4 explains the rules behind this.

### Three Common Reasons Cash and Profit Drift Apart

**Customers pay later.** Many businesses sell *on credit*, which means the customer gets the product or service now and pays later, often in 30 or 60 days. The sale counts toward profit now. The cash arrives later.

**Big purchases are spread out.** When a business buys something that lasts for years, such as a $12,000 delivery van, the cash leaves all at once. For profit, the cost is spread over the years the van is used. Section 1.5 introduces the idea and chapter 9 explains it in full.

**Some cash movements are not revenue or expenses at all.** A bank loan puts cash in the account, but it is not revenue, because it has to be paid back. Paying back the loan takes cash out, but the repayment itself is not an expense. Only the interest on the loan is.

### Why Both Numbers Matter

The gap between profit and cash is one of the most important ideas in this book. Chapter 11 is about how profitable businesses run out of cash, and it happens more often than you might think. For now, remember this: profit tells you whether the business is earning more than it spends. Cash tells you whether it can pay its bills this month. A business needs both.

::: box cyu
1. In Table 1.2, why is Maria's profit for March positive while her bank balance went down?
2. A customer pays a $1,200 deposit in December for work done in January. In which month does the $1,200 count as revenue?
3. Name one cash movement that is not revenue and one that is not an expense.
:::

::: box terms
<dl><dt>On credit</dt> <dd>Selling now and letting the customer pay later.</dd>
<dt>Invoice</dt> <dd>A bill sent to a customer that lists what they owe and when it is due.</dd>
<dt>Deposit</dt> <dd>Money paid in advance for work or goods that will be delivered later.</dd></dl>
:::

## 1.4 Where Money Comes From

::: box kq
What are the three sources of a business's money, and what does each one cost?
:::

A business can get money from three places: its customers, its owners and its lenders. Each one comes with a different deal.

### Customers

Money from customers is the best kind. It is earned, it does not have to be paid back, and nobody gets a share of the business in return. Over time, a healthy business gets most of its money this way. A business that keeps needing money from owners or lenders to stay open usually has a problem underneath: its prices are too low, its costs are too high, or it does not sell enough.

### Owners

Owners put money into a business when they start it, and sometimes later when it needs more. This money is called **equity** or *owner's capital*. A person who opens a bakery with $20,000 of their own savings has put $20,000 of equity into the business.

Owners can also be investors who were not there at the start. A business might sell part of itself to an investor for cash. If an investor pays $50,000 for 25% of a bakery, the bakery gets $50,000 to spend, and the investor now owns a quarter of it. The bakery does not have to pay the $50,000 back. The investor shares in the future profits instead, and in the value of the business if it is ever sold.

Equity is patient money, but it has a price. Every share of the business you give away is a share of the future profits you no longer keep.

### Lenders

**Lenders** are banks, credit card companies and anyone else who gives a business money that must be paid back, usually with interest. This money is called **debt**. A business might take a $30,000 bank loan to buy equipment and agree to pay it back over five years, plus interest.

Debt has one big advantage over equity: once it is paid back, the lender has no further claim. The owner keeps all of the business and all of its future profits. The disadvantage is that repayments are due whether the business is doing well or badly. A slow month does not pause a loan payment.

::table Table 1.3 | The three sources of money compared
cols: l | l | l | l
head: Source | Has to be paid back? | Gives away ownership? | Main cost
row: Customers | No | No | None. It is earned.
row: Owners and investors (equity) | No | Yes | A share of future profits
row: Lenders (debt) | Yes | No | Interest, and fixed repayments
src: Source: Margin & Model summary.
::end

Most businesses use a mix. An owner might start with their own savings, add a bank loan for equipment, and then rely on customer sales to keep everything running. Chapter 8 shows how all three sources appear on a business's balance sheet.

::: box cyu
1. An investor pays $50,000 for 25% of a bakery. Does the bakery have to pay the money back? What does the investor get instead?
2. Give one advantage and one disadvantage of debt compared with equity.
:::

::: box terms
<dl><dt>Equity</dt> <dd>Money put in by owners, plus profits kept in the business. Also called owner's capital.</dd>
<dt>Investor</dt> <dd>Someone who puts money into a business in return for a share of it.</dd>
<dt>Lender</dt> <dd>A bank or other party that lends money that must be paid back.</dd>
<dt>Debt</dt> <dd>Money borrowed that must be paid back, usually with interest.</dd></dl>
:::

## 1.5 Where Money Goes

::: box kq
What are the four main ways money leaves a business, and which of them reduce profit?
:::

Money leaves a business in four main ways: running costs, long-lasting purchases, paying lenders and paying owners. Only the first one, plus part of the third, counts against profit in the period the cash is spent. That fact explains much of the gap you saw in section 1.3.

### 1. Running Costs

Running costs are the everyday expenses of doing business. They fall into two groups.

The first group is the cost of what you sell. For a bakery, that is the flour, sugar and butter that go into each loaf. For a clothing store, it is what the store paid for the clothes on its racks. These costs rise and fall with sales: sell more loaves, buy more flour. Chapter 5 calls them *variable costs*, and chapter 3 shows where they sit on the income statement.

The second group is the cost of keeping the doors open: rent, wages, insurance, utilities, software subscriptions, advertising and accounting fees. Many of these stay about the same each month whether sales are high or low. Chapter 5 calls them *fixed costs*.

Both groups are expenses. Both reduce profit in the period they belong to.

### 2. Long-Lasting Purchases

Some purchases are used for years: an oven, a delivery van, a computer, shop fittings. A business often pays for these in cash, all at once, but it does not count the whole price as an expense in the month it buys them. It spreads the cost over the years the item will be useful. This is called **depreciation**.

If a bakery buys a $9,000 oven it expects to use for six years, it might count $1,500 of the cost as an expense each year for six years ($9,000 &divide; 6 = $1,500). The cash left the bank on day one. The expense shows up a little at a time. Chapter 9 covers depreciation in detail.

### 3. Paying Lenders

A loan payment has two parts. The **interest** is the lender's charge for the use of the money, and it is an expense. The **principal** is the part that pays back what was borrowed, and it is not an expense, because the business is only returning money it received. Both parts take cash out of the bank, but only the interest reduces profit.

### 4. Paying Owners

Owners take money out of a profitable business. In a business owned by one person, this is often called an **owner's draw**. In a company with shareholders, it is called a **dividend**. Either way, it is a share of the business's money going to the people who own it. It is not an expense, so it does not reduce profit. It does reduce cash.

### A Note on Taxes

Businesses and their owners also pay taxes on profit, plus other taxes such as payroll taxes on wages. The rules depend on the country, the state, the type of business and the year, so this book does not give tax rates or limits. A qualified accountant, or the Internal Revenue Service (IRS) for federal taxes in the United States, can tell you which taxes apply to your business.

::table Table 1.4 | Where the money goes: effect on cash and on profit
cols: l | l | l
head: Where the money goes | Reduces cash? | Reduces profit?
row: Running costs | Yes | Yes
row: Long-lasting purchases | Yes, when bought | Yes, spread over its useful life
row: Loan interest | Yes | Yes
row: Loan principal | Yes | No
row: Paying owners | Yes | No
src: Source: Margin & Model summary.
::end

::: box cyu
1. A bakery pays $9,000 for an oven it expects to use for six years. How much of the cost might it count as an expense in the first year?
2. A loan payment of $500 is made up of $80 of interest and $420 of principal. How much of the payment reduces profit?
3. Does an owner's draw reduce profit? Does it reduce cash?
:::

::: box terms
<dl><dt>Depreciation</dt> <dd>Spreading the cost of a long-lasting item over the years it is used.</dd>
<dt>Interest</dt> <dd>A lender's charge for the use of borrowed money. It is an expense.</dd>
<dt>Principal</dt> <dd>The amount borrowed, and the part of a loan payment that repays it. It is not an expense.</dd>
<dt>Owner's draw</dt> <dd>Money an owner takes out of their own business. It is not an expense.</dd>
<dt>Dividend</dt> <dd>A share of profit paid to a company's shareholders. It is not an expense.</dd></dl>
:::

## 1.6 One Year of a Coffee Cart

::: box kq
How can one small business end the year with a healthy profit and much less cash than that profit?
:::

This section puts every idea from the chapter into one example. Sam opens a coffee cart near a busy train station. The numbers are made up but realistic, and they cover Sam's first full year. To keep things simple, they leave out income tax. You will meet Sam again in chapters 2, 8, 10 and 13.

### How Sam Starts

- Sam puts in $15,000 of personal savings. This is equity.
- Sam takes a $10,000 bank loan. This is debt.
- Sam spends $18,000 on the cart and an espresso machine, which should last six years.

Before selling a single coffee, Sam has $7,000 left in the bank ($15,000 + $10,000 &minus; $18,000).

### What Happens During the Year

- Sam sells 22,000 drinks at an average of $5 each. Customers pay on the spot, so that is $110,000 in the bank.
- In December, a local office orders $4,000 of coffee for its staff events. Sam does the work and sends an invoice, but the office will not pay until January.
- Running costs come to $77,000, all paid during the year: coffee, milk and cups ($33,000), a part-time employee ($28,000), a kitchen to prepare and store supplies ($6,000), card processing fees ($3,200), permits and licenses ($2,500), insurance ($1,800) and other small costs ($2,500).
- Sam pays the bank $2,700: $700 of interest and $2,000 of principal. That leaves $8,000 owed on the loan.
- Sam takes $20,000 out of the business to live on. This is an owner's draw.

### Sam's Profit for the Year

::table Table 1.5 | Sam's profit for the first year
cols: l | n
head: Item | Amount
row: Revenue: drink sales (22,000 &times; $5) | $110,000
row: Revenue: office order (earned, not yet paid) | $4,000
sub: Total revenue | $114,000
row: Running costs | &minus;$77,000
row: Depreciation on the cart and machine ($18,000 &divide; 6 years) | &minus;$3,000
row: Loan interest | &minus;$700
total: Profit | $33,300
src: Source: Sam's coffee cart, a fictional business. Income tax left out.
::end

### Sam's Cash for the Year

::table Table 1.6 | Sam's cash for the first year
cols: l | n
head: Item | Amount
row: Sam's savings put in | +$15,000
row: Bank loan received | +$10,000
row: Cart and machine bought | &minus;$18,000
row: Cash from customers | +$110,000
row: Running costs paid | &minus;$77,000
row: Loan interest paid | &minus;$700
row: Loan principal paid | &minus;$2,000
row: Owner's draw | &minus;$20,000
total: Cash in the bank at year end | $17,300
src: Source: Sam's coffee cart, a fictional business. Sam starts with $0 in the business account.
::end

### Why the Two Numbers Differ

Sam made $33,300 of profit but ended the year with $17,300 in the bank. Every dollar of that $16,000 difference has a reason you have already met:

- The $4,000 office order counts as revenue, but the cash has not arrived.
- The cart and machine took $18,000 of cash, but only $3,000 counted as an expense this year.
- The $15,000 of savings and the $10,000 loan brought in cash, but neither is revenue.
- The $2,000 of loan principal and the $20,000 draw took out cash, but neither is an expense.

Figure 1.2 walks from one number to the other. Start with the profit on the left. Each green bar adds cash that never showed up as profit, or adds back an expense that took no cash this year. Each red bar takes away cash that never counted as an expense, or revenue that has not been paid yet. You end at the cash in the bank on the right.

::figure fig1_2

Neither number is wrong. They answer different questions. The profit says Sam's cart earns well. The cash says how much Sam can spend right now.

::: box cyu
1. Using Table 1.5, how much would Sam's profit have been if the office order had never happened?
2. Why is the $3,000 of depreciation subtracted in the profit table but missing from the cash table?
3. List the four items that explain the $16,000 gap between Sam's profit and cash.
:::

## 1.7 Why Businesses Keep Records

::: box kq
What are the three financial statements, and which question does each one answer?
:::

Sam's year took two tables to explain, and Sam's business is about as simple as a business can be. A business with thousands of customers, dozens of suppliers and several loans needs a standard way to record all of this. That standard is the three **financial statements**.

### Three Statements, Three Questions

Each statement answers one question.

::table Table 1.7 | The three financial statements
cols: l | l | l | l
head: Statement | The question it answers | Covers | Sam's example
row: Income statement | Did the business earn more than it spent? | A period, such as a month or a year | The profit table: $33,300
row: Balance sheet | What does the business own and owe right now? | A single date, such as December 31 | The $17,300 cash, the cart, the $4,000 owed by the office, the $8,000 left on the loan
row: Cash flow statement | Where did the cash come from and where did it go? | A period, such as a month or a year | The cash table: from $0 to $17,300
src: Source: Margin & Model summary.
::end

The **income statement** is also called the *profit and loss statement*, or *P&L*. It lists revenue, takes away expenses and ends with profit. Chapters 3 to 7 are about it.

The **balance sheet** is a snapshot. It lists everything the business owns, called its **assets**, and everything it owes, called its **liabilities**. What is left over belongs to the owners, and that is the equity. Chapters 8 and 9 are about it.

The **cash flow statement** tracks real money in and out of the bank. It sorts every movement into one of three groups: cash from running the business, cash spent on or received from long-lasting items, and cash from owners and lenders. Those three groups line up with sections 1.4 and 1.5 of this chapter. Chapters 10 to 12 are about it.

### How the Statements Connect

The three statements are connected. Profit from the income statement adds to the owner's equity on the balance sheet. The change in cash on the cash flow statement matches the change in cash on the balance sheet. Chapter 2 shows exactly how they fit together.

### Records Serve More Than the Owner

Good records are not only for the owner. A bank asks for them before it lends. An investor asks for them before buying a share. The tax authorities expect a business to keep records that support what it reports. In the United States, the IRS publishes guidance on which records a small business should keep and for how long, and the Small Business Administration (SBA) offers free guides on managing a business's finances. Both are listed in the Official Sources at the back of this book.

You don't need to be an accountant to read the statements. If you understood Sam's coffee cart, you already understand what each statement is trying to tell you. The rest of the book shows you how to read them line by line.

::: box cyu
1. Which statement covers a single date rather than a period?
2. Sam's cart is worth something at year end. On which statement would it appear?
3. Name two groups of people outside the business who may ask to see its financial statements.
:::

::: box terms
<dl><dt>Financial statements</dt> <dd>Standard reports that summarize a business's money: the income statement, the balance sheet and the cash flow statement.</dd>
<dt>Income statement</dt> <dd>The report of revenue, expenses and profit for a period. Also called the profit and loss statement or P&amp;L.</dd>
<dt>Balance sheet</dt> <dd>The report of what a business owns and owes on a single date.</dd>
<dt>Cash flow statement</dt> <dd>The report of cash coming in and going out during a period.</dd>
<dt>Assets</dt> <dd>Things a business owns that have value, such as cash, equipment and money owed to it.</dd>
<dt>Liabilities</dt> <dd>What a business owes to others, such as loans and unpaid bills.</dd></dl>
:::

::: box bip long "A Busy Month With an Empty Bank Account"
Lena runs a small catering company. June is her best month ever. She caters six events and sends invoices totaling $18,000. Her clients pay within 30 days, so none of June's money arrives in June.

Her June costs are all paid during the month: food $6,500, extra staff $4,800, van rental $900 and kitchen rent $1,500. That is $13,700 in total.

Lena starts June with $5,000 in the bank. During the month, clients from May events pay her $7,000.

::table Table 1.8 | Lena's June: profit and cash
cols: l | n | n
head: | Profit view | Cash view
row: Starting cash | | $5,000
row: Revenue from June events | $18,000 | 
row: Cash collected from May events | | +$7,000
row: June costs | &minus;$13,700 | &minus;$13,700
total: Result | $4,300 profit | &minus;$1,700 cash
src: Source: Fictional example.
::end

On paper, June earned $4,300 of profit, the best result Lena has had. In the bank, she is $1,700 short. Her staff and suppliers want to be paid now, and her clients will not pay until July.

Lena has a few choices. She can ask clients for a deposit when they book, which brings cash in earlier. She can ask her food supplier for 30 days to pay, which pushes cash out later. Or she can arrange a small line of credit with her bank before the next busy month, so a timing gap does not turn into missed payments. Chapter 12 looks at each of these.

**Questions**

1. Why did Lena's best month for profit leave her short of cash?
2. Which of Lena's three choices changes the timing of cash coming in, and which changes the timing of cash going out?
3. If every June client had paid a 25% deposit when booking in May, how much more cash would Lena have had at the start of June?
:::

::: box tla long "Map Your Own Money Loop"
Pick a business you run or know well. Using rough guesses, answer these questions on paper.

1. **What goes out first?** List the five biggest things the business spends money on before it gets paid. Mark each one *R* if it rises when sales rise.
2. **What comes back, and when?** Roughly how much revenue does the business bring in each month? Do customers pay on the spot, or later? If later, how many days do they usually take?
3. **How long is one trip?** Estimate the number of days between paying for inputs and collecting from customers. That is a rough operating cycle.
4. **What is outside the loop?** Where did the money to start the business come from: the owner, investors, a loan, or a mix? Does it make regular loan payments?
5. **What lasts for years?** List any equipment, vehicles or furniture. Roughly what did each cost, and how many years will it last? Divide to find a rough yearly depreciation.
6. **Find a gap.** Think of a month when the business was busy but money still felt tight. Using section 1.3, which of the three reasons best explains it?

*Example answer for item 5:* a food truck bought for $42,000 that should last 7 years has rough depreciation of $6,000 a year ($42,000 &divide; 7).

Keep your answers. In chapter 2 you will use them to sketch your business's three financial statements.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A business spends money to make or buy what it sells, sells it, and collects money from customers. Each trip around this loop should bring back more than went out, and a shorter trip needs less cash on hand. (1.1)
- Revenue is what a business earns from sales. Expenses are the costs of earning it. Profit is revenue minus expenses, measured over an accounting period. (1.2)
- Profit and cash are different because of timing. Sales can be counted before customers pay, long-lasting purchases are spread over the years they are used, and loans and owner money move cash without being revenue or expenses. (1.3)
- Money comes from three places: customers, owners (equity) and lenders (debt). (1.4)
- Money goes four ways: running costs, long-lasting purchases, paying lenders and paying owners. Running costs, depreciation and interest reduce profit. Loan principal and owner's draws do not. (1.5)
- Sam's coffee cart earned $33,300 of profit and ended the year with $17,300 of cash. Every dollar of the difference has a reason. (1.6)
- The income statement shows profit over a period. The balance sheet shows what a business owns and owes on one date. The cash flow statement shows where cash came from and went. (1.7)

</div>

### Multiple-Choice Questions

::mcq
1. A bakery sells 300 loaves at $4 each in a week and has $950 of expenses that week. What is its profit for the week?
   a) $1,200
   b) $950
   c) $250
   d) $300
2. Which statement about revenue and profit is correct?
   a) A business with more revenue always has more profit.
   b) Revenue is what is left after expenses are taken away.
   c) Profit is revenue minus expenses for a period.
   d) Profit and revenue are two names for the same thing.
3. Maria finishes a $6,000 job on March 31 and is paid in late April. Under the approach used in this chapter, in which month does the $6,000 count toward profit?
   a) March
   b) April
   c) Half in March and half in April
   d) Neither, because it is a deposit
4. Which of these brings cash into a business but is NOT revenue?
   a) A customer paying for a meal
   b) A client paying an invoice for finished work
   c) A $10,000 bank loan
   d) Selling a gift card that is used the same day
5. A $600 loan payment is made up of $90 of interest and $510 of principal. How much of the payment reduces profit?
   a) $0
   b) $90
   c) $510
   d) $600
6. A business buys a $12,000 van it expects to use for 4 years. If it spreads the cost evenly, how much depreciation does it count each year?
   a) $12,000
   b) $4,000
   c) $3,000
   d) $48,000
7. What is the main disadvantage of debt compared with equity?
   a) The lender takes a share of ownership.
   b) Repayments are due whether business is good or bad.
   c) The money never has to be paid back.
   d) It reduces the owner's share of future profits forever.
8. An owner's draw of $20,000 has what effect?
   a) It reduces both profit and cash.
   b) It reduces profit but not cash.
   c) It reduces cash but not profit.
   d) It reduces neither profit nor cash.
9. Which financial statement shows what a business owns and owes on a single date?
   a) Income statement
   b) Balance sheet
   c) Cash flow statement
   d) Profit and loss statement
10. In Sam's first year, which item helps explain why cash ended LOWER than profit?
    a) The $10,000 bank loan
    b) The $3,000 of depreciation
    c) The $15,000 of savings Sam put in
    d) The $20,000 owner's draw
::end

### Short-Answer Questions

1. Explain in your own words why a business can be profitable and still run short of cash. Use one example from this chapter.
2. A friend says, "My shop brought in $300,000 last year, so I made $300,000." What would you ask, and why?
3. Ravi starts a dog-grooming business. He puts in $8,000 of savings, borrows $5,000 and spends $9,000 on a van fit-out that should last 6 years. In his first year, customers pay him $64,000, all collected. His running costs are $41,000, all paid, and he pays $400 of loan interest and $1,000 of principal. He takes no draw. Calculate his profit and his cash at year end, ignoring tax, and explain the difference between the two numbers.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf**

I loaded both skills, set up the book build, and finished Chapter 1. Chapters 2 to 15 aren't written yet, so the PDF is a checkpoint so you can check the look before I write the rest. Units 2 to 5 are just placeholder openers for now.

**What's built:**
- **Book format:** US Letter pages with wider inside margins. Page numbers at the bottom outer edge, roman numerals in the front matter, and page 1 starts at Unit 1. Title and blank pages have no number.
- **Headers:** the book title on left pages and the chapter title on right pages, with none on opener pages.
- **Chapter starts:** chapters and units always begin on a right-hand page.
- **Contents:** page numbers come from the built PDF automatically, so they stay correct as chapters are added.
- **Chapter 1:** your approved draft, now in the textbook structure. It has a Key Question for each topic, Check Your Understanding questions, Key Terms, the Business in Practice case (Lena's catering month), Think Like an Analyst, and a Chapter Review with 10 multiple-choice and 3 short-answer questions. It comes to about 20 pages, which keeps the book on track for roughly 300.
- **Figures:** both are redrawn in the brand style: the money loop (Figure 1.1) and Sam's profit-to-cash waterfall (Figure 1.2).
- **Checks:** I re-ran every number in Chapter 1 in code, including Sam's $33,300 profit and $17,300 cash, the waterfall bars and the answer key. They all add up.

**Things you should know:**
- **Fonts:** the exact website fonts aren't available here. Headings use Archivo Black (the heavy version of Archivo) and body text uses Gelasio instead of Source Serif 4.
- **Copyright page:** I added a line saying the book was written with AI help and that every fact was checked and the book reviewed. This follows your rule never to imply the books are written by hand. Tell me if you want it worded differently or removed.

Next is Chapter 2, then the rest of the chapters in order, checking each one before moving on. Say "continue" and I'll start it.

## Human

the page numbers are way to small the font is way to small and its very blurry or will that change when I download ir

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf**

I fixed all three problems, and the updated PDF is ready to open.

**Blurriness:** this wasn't only the preview. The fonts were being saved into the PDF in a low-quality format that many PDF viewers show fuzzy. I rebuilt the fonts so the text is real, sharp text that stays crisp at any zoom. The preview inside the chat still shows each page as a small picture, so it can look soft there. Download the PDF and open it at 100% to see what it really looks like.

**Text size:** I made everything bigger.
- **Body text:** 12 pt (was 11).
- **Section headings:** 19 pt (was 17).
- **Tables and feature boxes:** 11 to 13 pt (were 10 to 12).
- **Chart labels:** about 20% larger.

**Page numbers:** now 11.5 pt and bolder (were 9.5). The book title and chapter title at the top of each page are also bigger and darker.

A full page is 8.5 x 11 inches, so on a Chromebook screen a whole page always looks smaller than it will on paper. At 12 pt the printed book reads like a normal textbook. The bigger text makes Chapter 1 about two pages longer, which keeps the book on track for about 300 pages.

Tell me if the sizes look right now. Then I'll start Chapter 2.

## Human

thats great but are you using the /humanizer skill when typing the book?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Not properly, until now. I loaded it at the start of the chat, but I didn't run a separate humanizer pass on the Chapter 1 text. So I just went through all of Chapter 1 against it and fixed the AI-sounding spots:

- **Empty closing lines:** "The answer can change the whole story" is now a concrete point from Table 1.1. A business with $500,000 of revenue made only $10,000 of profit.
- **Clichés:** "Equity is patient money, but it has a price" now states the fact plainly. Equity never has to be repaid, but selling part of the business means a smaller share of future profits.
- **Hype and filler:** I cut "one of the most important ideas in this book", "it happens more often than you might think", "remember this:" and "it is worth pinning them down".
- **Contrasts that only add drama:** "Neither number is wrong" and "Good records are not only for the owner" are now direct statements.
- **Repeated sentences:** I removed two sentences that just restated the heading above them.
- **Dashes:** there are no em dashes anywhere in the book.

The facts, numbers and textbook structure didn't change, and the PDF is rebuilt.

For every chapter from now on, the humanizer pass is a fixed step before the chapter counts as done: write, check the math in code, check the facts, then the humanizer pass.

Ready for Chapter 2 when you say go.

## Human

use the /humanizer and /doc-coauthoring I don't know if doc coauthoring will work but if you find it beneficial do use of it  skill(s) when making the pdf and use this Body Text: Use Century Schoolbook (fallback: Georgia or Lora), 11 pt, dark gray/black (#1A1A1A), with 1.3 line spacing and first-line paragraph indents.
• Major Section Headings: Use Helvetica Neue Bold (fallback: Arial or Inter), 15 pt, dark gray/black (#1A1A1A), with extra spacing above.
• Subheadings: Use Helvetica Neue Bold Italic (fallback: Arial or Inter), 12.5 pt, dark gray/black (#1A1A1A).
• Key Terms: Bold important business concepts and vocabulary inline using the body font so readers can easily scan for takeaways.

## Assistant

_[Claude used Skill]_

_[Claude used Skill]_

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

_[Claude used Bash]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf**

I used both skills, switched the book to your type spec, and rebuilt the PDF.

**Type spec now in the book**
- **Body text:** 11 pt, color #1A1A1A, 1.3 line spacing. Each paragraph's first line is indented, except the first paragraph after a heading, list, table or box, which is how printed books do it.
  - Century Schoolbook itself isn't available here, so I used TeX Gyre Schola. It's a free copy of Century Schoolbook with the same letter shapes and widths.
- **Major section headings** (1.1, 1.2 ...): 15 pt bold sans, #1A1A1A, with extra space above.
  - Helvetica Neue isn't available either, so headings use Liberation Sans. It's built to the same measurements as Arial, your first fallback.
- **Subheadings:** 12.5 pt bold italic in the same sans font.
- **Key terms:** bold in the body font, so readers can scan for them.
- **Rest of the book:** page numbers, headers, tables and charts now use the same sans font, so everything matches.

Both fonts are embedded as proper TrueType fonts, so the text stays sharp at any zoom.

**Doc co-authoring**

Most of that skill is a question-and-answer process for planning a document. Your project summary has already settled the plan. Its third stage is the useful part here: a fresh reader with no background reads the chapter and reports what's wrong or confusing. I ran that on Chapter 1. All the math checked out. It found 2 accuracy problems, 1 unclear test question, 6 terms used before they were explained, and 9 filler sentences. All of them are fixed:
- **Accuracy:**
  - Clothes still on the racks aren't an expense until they're sold. The text now says so.
  - The catering case said Lena paid all her June bills and also that she couldn't pay them. It now says she has $12,000 to cover $13,700 of bills.
- **Test question:** one multiple-choice option used a gift-card example the chapter never teaches, so it could be read two ways. It's now a plain haircut sale.
- **Explained on first use:** accrual and cash basis (the two ways of counting income and costs), line of credit, shareholders, operating cycle, and what the balance sheet and income statement are.
- **Filler:** I cut or rewrote 9 sentences that sounded AI-written.

**From now on, every chapter goes through these steps:** write it, check every number in code, check facts against official sources, run a humanizer pass, run the fresh-reader test and fix what it finds, then rebuild and check the pages.

Say go and I'll start Chapter 2.

## Human

page 5 and 6 are empty  same for 8 like the starting pages not the actual page numbers in book I mean pdf pages and at the start of the book theres so much empty space like Roman numeral pages  and the questions are like kiddie questions we have grown adults  there's a ton of blank pages

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Now the layout: remove forced blank pages, put each unit overview on the unit opener page, skip unwritten units, and write the preface and introduction so those pages aren't empty.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf**

I removed every blank page and made Chapter 1's questions harder. The book is now 29 PDF pages instead of 42.

**Blank and empty pages**
- **Blank pages:** these came from a print-book rule I had applied: every section starts on a right-hand page, so a blank goes in wherever needed. I dropped the rule, and now each part starts on the next page with no blanks.
- **Empty Roman-numeral pages:** the Preface and Introduction only said "To come." I've written both:
  - **Preface:** who the book is for, how the units and chapter features work, and what the book doesn't cover.
  - **Introduction:** the three questions finance answers, and who reads financial statements and why.
- **Unit opener:** the Unit 1 Overview now sits on the same page as the opener, so there's no half-empty page.
- **Unwritten units:** the placeholder pages for Units 2 to 5 are gone. They'll appear when their chapters are written.

Some space is still on purpose. The title page has room at the bottom, and the Chapter Review starts on a fresh page.

**Questions written for adults**

The Check Your Understanding questions, the Lena case questions and the Chapter Review are all rewritten. They now ask readers to apply the ideas, run the numbers and make judgment calls. Some examples:
- A contractor finishes a $25,000 job with 60 days to pay and spends $18,000 in June. What is June's profit, and what happens to the bank balance?
- Compare an $80,000 investor offer for 20% of the business with an $80,000 loan, over ten years of expected profit.
- Ana takes her pay as an owner's draw, and Ben pays himself a salary. Why does the same $60,000 reduce profit only in Ben's business?
- In a short-answer question, your co-owner thinks $80,000 of profit means $80,000 is available to spend. Write the reply.

I checked every new calculation in code, and the answer key is updated to match.

Questions in the later chapters will be at this same level. Say go and I'll start Chapter 2.

## Human

sub  subheading are still small use humanizer skill when writing and docartiugh if you forgot

## Assistant

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf**

I made all the headings bigger:

| Element | Was | Now |
| --- | --- | --- |
| Section headings (1.1, 1.2 ...) | 15 pt | 17 pt |
| Subheadings (bold italic) | 12.5 pt | 14 pt |
| Smaller subheadings | 11 pt | 12.5 pt |
| Box labels (Key Question, Check Your Understanding, Key Terms) | 9.5 pt | 10.5 pt |
| Chapter Review heading | 22 pt | 24 pt |

Body text stays at 11 pt, as in your spec. Each term in the Key Terms boxes now has a colon after it, so the term and its definition read as separate.

I haven't forgotten either skill. I loaded both earlier in this chat, and both are part of the steps for every chapter:
- **Humanizer:** every passage gets a pass to remove AI-sounding writing before the chapter counts as done.
- **Doc co-authoring:** I use its reader test. A fresh reader with no background reads each finished chapter, checks the math, and flags anything unclear, wrong or AI-sounding. I fix what it finds before moving on.

Say go and I'll start Chapter 2.

## Human

ok good can you make the full book in one go or will it get sloppy

## Assistant

Not in one go. It would get sloppy. The full book is about 75,000 words plus around 40 charts and tables. In one continuous push, the checks are what slip: the math, the facts, the reader test. Those are the parts you said matter most. Each working session also has a limit on how much I can hold at once, so details from Chapter 2 (Sam's numbers, defined terms, cross-references) could drift by Chapter 12.

**What I recommend: one unit per round.**
- **Round 1:** Chapter 2 and the Unit 1 Review.
- **Round 2:** Unit 2, chapters 3 to 7. This is the biggest unit, so it may take two rounds.
- **Round 3:** Unit 3, chapters 8 and 9.
- **Round 4:** Unit 4, chapters 10 to 12.
- **Round 5:** Unit 5, chapters 13 to 15. Chapter 15 uses a real company's 10-K.
- **Round 6:** the back matter (appendices, answer key, glossary, sources, index), then a final accuracy pass over the whole book.

That's about 6 to 8 rounds. Every chapter gets all the steps: write it, check every number in code, check facts against official sources, run the humanizer pass, run the fresh-reader test and fix what it finds, then rebuild and look at the pages. You get an updated PDF after each round, so problems get caught early and don't spread through the rest of the book.

Each round you just say "go" or "continue," and I keep a running file of the book's facts (Sam's numbers, terms, page references) so every chapter stays consistent.

Say go and I'll start Round 1.

## Human

how will I combine them?

## Assistant

You won't need to combine anything. I do it for you.

All the chapters live in one book project in my workspace. Each round I add the new chapters and rebuild the whole book from the start. The PDF I send at the end of a round is always the complete book up to that point:

- After Round 1: front matter plus Unit 1.
- After Round 2: front matter plus Units 1 and 2.
- After the last round: the finished book, one PDF.

Each rebuild also updates the table of contents, the page numbers and the running headers. You can delete the older PDFs and keep only the newest one.

One thing to keep in mind: the workspace stays as long as we work in this chat. If you start a new chat, the next session won't have these files. So keep going in this same conversation until the book is done.

Say go and I'll start Round 1.

## Human

and you wont get lazy?

## Assistant

I can't promise that by saying so, so the safeguards are built into the process.

- **The math is checked by code.** Every number in every chapter goes into a check script, and the chapter isn't done until the script passes. A wrong total stops the chapter.
- **A fresh reader checks each chapter.** It hasn't seen my work, so it isn't grading itself. It redoes the math, flags errors and unclear spots, and quotes any AI-sounding sentences. I fix what it finds before moving on.
- **The rules are the same for every chapter.** Chapter 12 gets the same structure as Chapter 1: Key Questions, adult-level questions, Business in Practice, Think Like an Analyst, and a full review. The table of contents is generated from what's actually in each chapter, so a missing piece shows up there.
- **Each round ends with a short report.** It lists what I checked, what the reader test found and what I fixed, so you can see the work and not just a PDF.
- **One unit at a time.** Smaller rounds are where quality holds up.

You can also spot-check me. Pick any example in a chapter and redo it with a calculator, or ask me to show the check script for a chapter. If something looks thin, say so and I'll redo it.

Say go and I'll start Round 1: Chapter 2 and the Unit 1 Review.

## Human

when combing them will you get lazy that's my question because I  can take all the PDFs go to another chat and ask you to combine them

## Assistant

No. Combining isn't writing, so there's nothing to get lazy about. The program rebuilds the whole book from the saved chapter files exactly as they are. Nothing gets retyped, summarized or shortened. Chapter 2 in the final book is the same text that passed its checks.

I'd advise against combining the PDFs in another chat. Each round's PDF is already the complete book so far, so there's nothing to merge. Stapling separate PDFs together would also break things: the page numbers would restart, and the table of contents wouldn't match the pages.

**If you ever need to switch chats:** at the end of each round I'll also send you a backup file with the whole book project (chapter texts, charts, check scripts and build program). In a new chat you'd upload that file, and I could rebuild the exact same book from it and pick up where we stopped. Your work can't get lost or watered down.

Say go and I'll start Round 1.

## Human

ok what is round 1

## Assistant

Round 1 finishes Unit 1 of the book. It has two parts.

**1. Chapter 2: The Three Financial Statements and How They Connect**
- 2.1 What a Financial Statement Is and Who Reads It
- 2.2 The Income Statement at a Glance
- 2.3 The Balance Sheet at a Glance
- 2.4 The Cash Flow Statement at a Glance
- 2.5 How the Three Statements Link Together
- 2.6 Sam's Coffee Cart: All Three Statements, built from the same numbers as Chapter 1
- Business in Practice: Why a Bank Asks for All Three
- Think Like an Analyst: Sketch Your Three Statements
- Chapter 2 Review

Like Chapter 1, it has Key Questions, adult-level Check Your Understanding questions, Key Terms and 1 to 3 charts in the brand style.

**2. Unit 1 Review**

Mixed questions that connect Chapters 1 and 2. For example, one asks the reader to build Sam's statements again after a change, such as a bigger loan or a customer who pays late.

**Every piece goes through all the checks:** the math checked in code, facts checked against official sources, the humanizer pass, the fresh-reader test, then a page-by-page look at the rebuilt PDF.

**At the end you get:**
- the full book PDF so far (front matter plus all of Unit 1);
- the backup file of the whole project;
- a short report of what was checked, found and fixed.

Say go and I'll start.

## Human

should you do chapter 1 again so I can scroll up without having to see all my questions and only the pdfs

## Assistant

_[Claude used Bash]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf, Margin-and-Model-Book1-backup.zip**

Chapter 1 doesn't need to be written again. It's already final, with all your changes in it. I've just sent the latest PDF here so it's at the bottom of the chat. Only the newest PDF matters, and every older one in the chat is out of date.

From now on, the end of each round will be easy to spot. One PDF (the complete book so far) and one backup file, with a short report. You can scroll straight to the last PDF.

I also sent the first backup file, **Margin-and-Model-Book1-backup.zip**. Keep it somewhere safe. If you ever want a cleaner chat, you can start a new one, upload that file, and I'll rebuild the same book from it and carry on. If you do that, re-attach your project summary (learn.md) too.

Say go and I'll start Round 1.

## Human

also the pages are little bright no or is that normal

## Assistant

It's normal. The pages are pure white, like printer paper. On a bright screen, especially in a dark room, a white page can feel glaring. Turning the screen brightness down helps a lot.

I can also tint the page background a soft warm off-white, close to your website's cream color. That's easier on the eyes on screen.

The catch is printing. Your buyers are allowed to print, and a tinted background:
- uses a lot more printer ink;
- prints with a white border, because most home printers can't print to the edge of the page.

You have three options:
1. **Keep white.** This is the standard for printable ebooks.
2. **Very light warm tint.** It barely shows on screen but softens the glare. It still costs some ink when printed.
3. **Two versions.** A tinted copy for reading on screen and a white copy for printing, built from the same files. Buyers would get both in one download.

I'd recommend option 3. It costs nothing extra to make, and it gives buyers the best of both. Which do you want?

## Human

ok good so keep white now just resend the pdf then we do round 2

## Assistant

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf**

Here's the current book with white pages. It has the front matter, the Unit 1 opener and Chapter 1.

The next round is Chapter 2 plus the Unit 1 Review. That's what I called Round 1 earlier, since Chapter 1 was already done. Say go and I'll start it.

## Human

round 1 I meant*

## Assistant

Starting Round 1: Chapter 2 and the Unit 1 Review. First, a few facts to check against official sources.

_[Claude used TaskCreate]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

**Claude created `ch02.md`**

```markdown
@chapter 2 | The Three Financial Statements and How They Connect
@unit 1
@intro
Chapter 1 described Sam's first year twice: once as profit and once as cash. Real businesses do the same thing in a fixed, standard form. They prepare an income statement, a balance sheet and a cash flow statement, and they prepare them so that the three fit together. A number that appears on one statement shows up again, or explains a change, on another.

This chapter introduces each statement at a glance and then shows the connections between them. The last topic builds a complete set of statements for Sam's coffee cart from the numbers you already know. Later units take each statement apart line by line. Here the aim is to see the whole system at once.
@endintro

By the end of this chapter you will be able to:

- say what a financial statement is, who reads it, and what each reader looks for;
- read the basic layout of an income statement, a balance sheet and a cash flow statement;
- explain why a balance sheet always balances;
- sort cash movements into operating, investing and financing activities;
- trace how net income, cash, depreciation, unpaid invoices and loans connect the three statements;
- build a simple set of three statements for a small business.

## 2.1 What a Financial Statement Is and Who Reads It

::: box kq
What makes a report a financial statement, and why do so many different people ask for the same three reports?
:::

A **financial statement** is a formal summary of a business's money, prepared in a standard layout for a stated date or period. "Formal" means it follows agreed rules for what goes where. "Standard layout" means a reader who knows the format can find revenue, debt or cash in any business's statements without a guide.

The three main statements each cover a different question:

::table Table 2.1 | The three statements and the questions they answer
cols: l | l | l
head: Statement | Main question | Time covered
row: Income statement | Did the business earn more than it spent? | A period, such as a year
row: Balance sheet | What does it own, what does it owe, and what is left for the owners? | One date, such as December 31
row: Cash flow statement | Where did cash come from, and where did it go? | A period, such as a year
src: Source: Margin & Model summary.
::end

### Periods and Dates

Two of the statements cover a **period**, and one covers a single **date**. The income statement and the cash flow statement are like a video of the year: they add up everything that happened between the first day and the last. The balance sheet is a photograph taken at one moment, usually the last day of the period. This is why a balance sheet heading reads "as of December 31" while an income statement heading reads "for the year ended December 31."

The period a business uses for its main reports is its **fiscal year**. Many businesses use the calendar year. Others end their year in a quieter month; a retailer, for example, might end its year after the holiday season. The choice does not change how the statements work.

### Who Reads Them and What They Look For

The same statements serve readers with very different concerns.

**Owners and managers** read them to run the business. They look at whether margins are holding, whether costs are rising faster than sales, and whether the business has enough cash for the next few months.

**Lenders** read them to decide whether to lend and on what terms. A lender's main question is whether the business will produce enough cash to make its payments. For loans guaranteed by the U.S. Small Business Administration (SBA) under its 7(a) program, the SBA's submission checklist calls for a current income statement and balance sheet, year-end statements (or business tax returns) for the most recent three years, and a month-by-month cash flow projection for new businesses.

**Investors** read them to decide whether to buy a share of the business and at what price. They look for growth, for steady profits and for signs of risk such as heavy debt. Companies whose shares trade publicly in the United States must file audited annual statements with the Securities and Exchange Commission (SEC) in a report called the Form 10-K.

**Suppliers, landlords and major customers** read them before extending credit, signing a long lease or depending on the business for something important.

**Tax authorities** rely on the same underlying records. Taxable income is calculated under tax rules, which differ in places from the accounting rules in this book, so the profit on a tax return and the profit on an income statement are often not the same number. An accountant reconciles the two.

### Rules Behind the Statements

In the United States, the rules for preparing financial statements are called **generally accepted accounting principles (GAAP)**, set by the Financial Accounting Standards Board (FASB). Public companies must follow GAAP. Many small private businesses prepare simpler statements, sometimes on the cash basis described in chapter 4, but they use the same three statements and the same basic vocabulary. Public companies also present a fourth statement, which shows the changes in owners' equity during the year, and a set of **notes** that explain the numbers. Section 2.5 shows the equity link in its simplest form, and chapter 15 covers the notes.

::: box cyu
1. A balance sheet heading says "as of June 30" and an income statement heading says "for the six months ended June 30." Explain why the two headings are worded differently.
2. A lender and an investor both read the same company's statements. Name one thing each is likely to focus on, and explain why their focus differs.
3. A business owner notices that the profit on her tax return is lower than the profit on her income statement. Is that necessarily an error? Explain.
:::

::: box terms
<dl><dt>Financial statement</dt> <dd>A formal summary of a business's money in a standard layout, for a stated period or date.</dd>
<dt>Fiscal year</dt> <dd>The twelve-month period a business uses for its main financial reports.</dd>
<dt>GAAP</dt> <dd>Generally accepted accounting principles: the U.S. rules for preparing financial statements, set by the FASB.</dd>
<dt>Notes</dt> <dd>Explanations attached to the financial statements that give detail behind the numbers.</dd></dl>
:::

## 2.2 The Income Statement at a Glance

::: box kq
How is an income statement laid out, and what does each part tell a reader?
:::

The **income statement** reports revenue, expenses and the resulting profit or loss for a period. It is also called the profit and loss statement (P&L) or the statement of operations. Its layout follows the formula from chapter 1: revenue at the top, expenses beneath, net income at the bottom.

### Sam's Income Statement

Table 2.2 shows Sam's first year in standard form. The numbers are the same as in chapter 1. What has changed is the arrangement.

::table Table 2.2 | Sam's Coffee Cart: Income Statement for the Year Ended December 31, Year 1
cols: l | n | n
head: | | Amount
sub: Revenue | | $114,000
row: Operating expenses | |
ind: Coffee, milk and cups | $33,000 |
ind: Wages | $28,000 |
ind: Kitchen rent | $6,000 |
ind: Card processing fees | $3,200 |
ind: Depreciation | $3,000 |
ind: Permits and licenses | $2,500 |
ind: Insurance | $1,800 |
ind: Other | $2,500 |
sub: Total operating expenses | | $80,000
sub: Operating income | | $34,000
row: Interest expense | | $700
total: Net income | | $33,300
src: Source: Sam's coffee cart, a fictional business. Income tax left out.
::end

### Reading the Layout

The statement has three layers.

**Revenue** comes first. Sam's $114,000 includes the $4,000 office order that was earned in December but not yet paid. On the accrual basis, revenue is recorded when it is earned.

**Operating expenses** are the costs of running the business day to day. Depreciation is listed here because the cart and machine are used to run the business, even though no cash was spent on them this year. Revenue minus operating expenses gives **operating income**, the profit from the business's main activity: $34,000.

**Other items** come last. Interest is separated from operating expenses because it depends on how the business is financed, not on how well it sells coffee. Two carts with identical sales and costs would have identical operating income, but different net income if one had borrowed and the other had not. Subtracting interest from operating income gives **net income** of $33,300.

Larger businesses add more layers. A business that sells goods usually shows the cost of the goods it sold right after revenue, giving a **gross profit** line. A business that owes income tax shows tax near the bottom. Chapter 3 walks through the full layout, and chapter 6 explains gross, operating and net profit and the margins built from them.

### What the Income Statement Does Not Show

The income statement says nothing about how much cash Sam has, how much Sam owes, or what the cart is worth. It does not show the $18,000 spent on the cart, the $10,000 loan, the $2,000 of principal repaid or the $20,000 Sam took out. Those are not revenue or expenses. They appear on the other two statements.

::: box cyu
1. A second coffee cart has exactly the same sales and operating costs as Sam's but was paid for entirely with the owner's savings. Which lines of Table 2.2 would be different, and by how much?
2. Sam's statement lists depreciation among operating expenses even though no cash left the business for it this year. Why does it belong on the income statement?
3. A manager says, "Our income statement shows $80,000 of operating expenses, so we spent $80,000 of cash on operations." What is wrong with that statement in Sam's case?
:::

::: box terms
<dl><dt>Operating expenses</dt> <dd>The costs of running the business's main activity during a period.</dd>
<dt>Operating income</dt> <dd>Revenue minus operating expenses: the profit from the main activity, before interest and taxes.</dd>
<dt>Net income</dt> <dd>The final profit for the period, after all expenses, interest and taxes.</dd>
<dt>Gross profit</dt> <dd>Revenue minus the cost of the goods sold. Covered in chapters 3 and 6.</dd></dl>
:::

## 2.3 The Balance Sheet at a Glance

::: box kq
What does a balance sheet show, and why must its two sides always be equal?
:::

The **balance sheet** lists what a business owns and what it owes on a single date. It is also called the statement of financial position. It rests on one equation, called the **accounting equation**:

::formula Assets = Liabilities + Equity

**Assets** are things the business owns or controls that have value: cash, money customers owe it, stock on its shelves, equipment and buildings. **Liabilities** are what the business owes to others: loans, unpaid bills to suppliers, wages earned by staff but not yet paid. **Equity** is the owners' claim on the business: what would be left for them if every asset were turned into cash at its recorded value and every liability paid.

### Why It Always Balances

The equation holds because both sides describe the same thing from two directions. The left side lists everything the business has. The right side says who has a claim on it: lenders and suppliers first, owners with whatever remains. Every transaction changes both sides by the same amount, or moves value within one side.

When Sam takes the $10,000 loan, cash (an asset) rises by $10,000 and the loan (a liability) rises by $10,000. When Sam spends $18,000 on the cart, cash falls by $18,000 and equipment rises by $18,000; total assets do not change. When Sam earns profit, assets rise and so does equity, because profit belongs to the owner. If a balance sheet does not balance, something has been recorded wrongly.

### Sam's Balance Sheet

Table 2.3 shows Sam's balance sheet on the first day, after the loan, savings and cart purchase, and again at the end of the year.

::table Table 2.3 | Sam's Coffee Cart: Balance Sheets
cols: l | n | n
head: | Day one | December 31, Year 1
row: **Assets** | |
ind: Cash | $7,000 | $17,300
ind: Accounts receivable (office order) | $0 | $4,000
ind: Cart and espresso machine, at cost | $18,000 | $18,000
ind: Less accumulated depreciation | $0 | &minus;$3,000
sub: Total assets | $25,000 | $36,300
row: **Liabilities** | |
ind: Bank loan | $10,000 | $8,000
row: **Owner's equity** | |
ind: Owner's equity | $15,000 | $28,300
total: Total liabilities and owner's equity | $25,000 | $36,300
src: Source: Sam's coffee cart, a fictional business.
::end

Three lines need a word of explanation.

**Accounts receivable** is money customers owe the business for sales already made. The office's unpaid $4,000 invoice is Sam's only receivable.

**Accumulated depreciation** is the total depreciation recorded on an asset so far. The cart is shown at its original cost of $18,000, and the $3,000 of depreciation recorded this year is subtracted beneath it. The result, $15,000, is the cart's **book value**. Book value is an accounting figure. It is not what the cart would sell for.

**Owner's equity** grew from $15,000 to $28,300. Section 2.5 shows exactly why.

### Current and Long-Term Items

Most balance sheets sort items by how soon they turn into cash or must be paid. **Current assets** are cash and items expected to become cash within a year, such as receivables. **Long-term assets** are used for longer, such as equipment. Liabilities are split the same way into **current liabilities**, due within a year, and **long-term liabilities**. Sam's statement is small enough to skip the split, but a lender would want the part of the loan due in the next twelve months shown separately. Chapter 8 covers the full layout.

::: box cyu
1. Sam buys $1,500 of supplies on 30-day credit from a wholesaler and has not used them yet. Which two balance sheet lines change, and does total equity change?
2. A friend points to Sam's balance sheet and says, "The cart is worth $15,000." What would you tell your friend?
3. A business shows total assets of $240,000 and total liabilities of $265,000. What is its equity, and what does that figure tell a lender?
:::

::: box terms
<dl><dt>Accounting equation</dt> <dd>Assets = Liabilities + Equity. The balance sheet is built on it.</dd>
<dt>Accounts receivable</dt> <dd>Money customers owe the business for sales already made.</dd>
<dt>Accumulated depreciation</dt> <dd>The total depreciation recorded on an asset since it was bought.</dd>
<dt>Book value</dt> <dd>An asset's cost minus its accumulated depreciation.</dd>
<dt>Current assets and current liabilities</dt> <dd>Items expected to turn into cash, or to be paid, within one year.</dd></dl>
:::

## 2.4 The Cash Flow Statement at a Glance

::: box kq
How does the cash flow statement sort cash coming in and going out, and why does the sorting matter?
:::

The **cash flow statement** explains how the cash balance changed during a period. It sorts every movement of cash into one of three groups, called **activities**.

**Operating activities** are the cash effects of running the business: cash collected from customers and cash paid to suppliers, employees and landlords. Under U.S. GAAP, interest paid on loans also belongs here.

**Investing activities** are cash spent on, or received from, long-lasting assets: buying equipment, vehicles or buildings, or selling them.

**Financing activities** are cash exchanged with the people who fund the business: money put in by owners, loans received, loan principal repaid, and money paid out to owners as draws or dividends.

### Sam's Cash Flow Statement

::table Table 2.4 | Sam's Coffee Cart: Cash Flow Statement for the Year Ended December 31, Year 1
cols: l | n | n
head: | | Amount
row: **Operating activities** | |
ind: Net income | $33,300 |
ind: Add back depreciation | $3,000 |
ind: Less increase in accounts receivable | &minus;$4,000 |
sub: Net cash from operating activities | | $32,300
row: **Investing activities** | |
ind: Purchase of cart and espresso machine | &minus;$18,000 |
sub: Net cash used in investing activities | | &minus;$18,000
row: **Financing activities** | |
ind: Owner's investment | $15,000 |
ind: Bank loan received | $10,000 |
ind: Loan principal repaid | &minus;$2,000 |
ind: Owner's draws | &minus;$20,000 |
sub: Net cash from financing activities | | $3,000
sub: Net increase in cash | | $17,300
row: Cash at beginning of year | | $0
total: Cash at end of year | | $17,300
src: Source: Sam's coffee cart, a fictional business.
::end

### Two Ways to Show Operating Cash

The operating section in Table 2.4 starts with net income and adjusts it. This is the **indirect method**. It adds back depreciation, because depreciation reduced profit but used no cash this year, and it subtracts the $4,000 increase in receivables, because that revenue was counted in profit but not collected.

The **direct method** lists the actual cash received and paid instead: $110,000 collected from customers, minus $77,000 paid for running costs, minus $700 of interest, which gives the same $32,300. U.S. accounting rules encourage the direct method but allow either, and most businesses use the indirect method. Chapter 10 explains both in detail.

Figure 2.1 shows the three groups side by side.

::figure fig2_1

### Why the Sorting Matters

The three totals tell three different stories. Sam's operating cash of $32,300 says the cart itself produces cash. The investing outflow of $18,000 says Sam spent heavily on equipment, which is normal in a first year. The small financing total of $3,000 hides two large movements that nearly cancel: $25,000 came in from Sam and the bank, and $22,000 went back out as principal and draws.

A reader who saw only "cash rose $17,300" would miss all of this. A business whose cash rose because it borrowed heavily is in a very different position from one whose cash rose because customers paid more than the business spent. Chapter 10 shows how to read these patterns.

::: box cyu
1. Classify each item as operating, investing or financing: (a) paying a supplier for coffee beans; (b) buying a second espresso machine; (c) paying loan interest; (d) repaying loan principal; (e) an owner's draw; (f) selling an old van.
2. A company reports net income of $90,000 and net cash from operating activities of $40,000. Give two possible reasons for the gap.
3. Why does the indirect method add depreciation back to net income?
:::

::: box terms
<dl><dt>Operating activities</dt> <dd>Cash flows from running the business, including interest paid under U.S. GAAP.</dd>
<dt>Investing activities</dt> <dd>Cash flows from buying or selling long-lasting assets.</dd>
<dt>Financing activities</dt> <dd>Cash flows with owners and lenders: investments, loans, principal repayments, draws and dividends.</dd>
<dt>Indirect method</dt> <dd>Showing operating cash by starting with net income and adjusting for non-cash items and timing differences.</dd>
<dt>Direct method</dt> <dd>Showing operating cash as the actual cash received and paid.</dd></dl>
:::

## 2.5 How the Three Statements Link Together

::: box kq
Which numbers connect the three statements, and how can one transaction appear on all three?
:::

The three statements are not separate reports that happen to share a business. They are one system. Figure 2.2 shows the two main links.

::figure fig2_2

### Link 1: Net Income Flows Into Equity

Profit belongs to the owners, so the net income on the income statement adds to owner's equity on the balance sheet. Draws or dividends paid to owners reduce it, and new money the owners put in increases it. For Sam:

::table Table 2.5 | Sam's owner's equity for Year 1
cols: l | n
head: | Amount
row: Owner's equity at the start | $0
row: Add owner's investment | $15,000
row: Add net income for the year | $33,300
row: Less owner's draws | &minus;$20,000
total: Owner's equity at December 31 | $28,300
src: Source: Sam's coffee cart, a fictional business.
::end

In a corporation, the profits kept in the business after dividends build up in an equity account called **retained earnings**. In a business owned by one person, they are usually combined with the owner's investment in a single owner's equity figure, as here. Chapter 8 covers both.

### Link 2: Ending Cash Matches the Balance Sheet

The last line of the cash flow statement, cash at the end of the year, must equal the cash on the year-end balance sheet. Sam's cash flow statement ends at $17,300, and so does the cash line in Table 2.3. The cash flow statement is, in effect, a detailed explanation of how one line of the balance sheet changed from one date to the next.

### Other Links

Several other items connect the statements:

- **Depreciation** appears three times. It is an expense on the income statement ($3,000), it builds accumulated depreciation on the balance sheet ($3,000), and it is added back on the cash flow statement ($3,000).
- **Accounts receivable** links revenue to cash. The $4,000 office order is revenue on the income statement, an asset on the balance sheet, and a $4,000 subtraction in operating cash.
- **The loan** appears on all three. Interest is an expense on the income statement. The balance falls on the balance sheet as principal is repaid. Principal repaid is a financing outflow on the cash flow statement.

### One Transaction, Three Statements

Following a single transaction is the best way to see the system work. Table 2.6 follows Sam's $2,700 loan payment, which was $700 of interest and $2,000 of principal.

::table Table 2.6 | Sam's $2,700 loan payment on each statement
cols: l | l
head: Statement | Effect
row: Income statement | Interest expense of $700 reduces net income by $700.
row: Balance sheet | Cash falls $2,700. The loan balance falls $2,000. Owner's equity falls $700, through the lower net income. Both sides fall by $2,700.
row: Cash flow statement | $700 is inside operating activities (through net income). $2,000 appears in financing activities as principal repaid.
src: Source: Sam's coffee cart, a fictional business.
::end

Every transaction can be traced this way. Some touch only the balance sheet and the cash flow statement, like the loan principal. Some touch only the income statement and the balance sheet, like depreciation. Many touch all three. This tracing is how accountants check their work, and it is how analysts find what a business is not saying.

::: box cyu
1. Sam pays $1,200 for a full year of insurance in advance on December 31. Describe the effect on each of the three statements for Year 1.
2. A corporation earns $500,000 of net income and pays $200,000 of dividends. By how much do its retained earnings change?
3. A cash flow statement ends with cash of $48,200, but the balance sheet for the same date shows cash of $45,800. What does the difference tell you?
:::

::: box terms
<dl><dt>Retained earnings</dt> <dd>The profits a corporation has kept in the business since it began, after dividends.</dd>
<dt>Owner's equity</dt> <dd>The owner's claim on a business: money invested plus profits kept, minus draws.</dd></dl>
:::

## 2.6 Sam's Coffee Cart: All Three Statements

::: box kq
How do the three statements look side by side for one business, and how can a reader check that they agree?
:::

This topic puts the full set together. You have now seen each of Sam's statements separately. Read them as a set, the way a lender or an investor would.

### The Complete Set

Sam's Year 1 statements, in summary:

::table Table 2.7 | Sam's Coffee Cart: the three statements for Year 1, in summary
cols: l | n
head: | Amount
row: **Income statement, Year 1** |
ind: Revenue | $114,000
ind: Operating expenses (including $3,000 depreciation) | &minus;$80,000
ind: Interest expense | &minus;$700
sub: Net income | $33,300
row: **Balance sheet, December 31** |
ind: Total assets (cash $17,300, receivable $4,000, cart $15,000) | $36,300
ind: Liabilities (bank loan) | $8,000
ind: Owner's equity | $28,300
row: **Cash flow statement, Year 1** |
ind: Operating activities | $32,300
ind: Investing activities | &minus;$18,000
ind: Financing activities | $3,000
total: Change in cash | $17,300
src: Source: Sam's coffee cart, a fictional business.
::end

Figure 2.3 shows the year-end balance sheet as two columns of equal height: what Sam's business has, and who has a claim on it.

::figure fig2_3

### Three Checks a Reader Can Run

Before trusting any set of statements, run three checks.

**Does the balance sheet balance?** Sam's assets of $36,300 equal liabilities of $8,000 plus equity of $28,300.

**Does cash agree?** The cash flow statement ends at $17,300, and the balance sheet shows $17,300 of cash.

**Does equity reconcile?** Opening equity of $0, plus $15,000 invested, plus $33,300 of net income, minus $20,000 of draws, gives $28,300, the figure on the balance sheet.

If any check fails, at least one statement contains an error. Bookkeeping software runs these checks automatically, but statements prepared by hand or copied into a spreadsheet can easily break one.

### What the Set Tells You About Sam

Read together, the statements say more than any one of them can. The cart is profitable: $33,300 of net income on $114,000 of revenue. It produces cash: $32,300 from operations, nearly matching profit. Its debt is small: $8,000 against $28,300 of owner's equity. And Sam's draws of $20,000 took most of the cash the business produced after paying for the cart, which is why Sam ends the year with $17,300 rather than more. None of those four conclusions comes from one statement alone.

::: box cyu
1. Suppose Sam had taken a $12,000 loan instead of $10,000, with the same $2,000 of principal repaid and the same interest. Which figures in Table 2.7 change, and do the three checks still pass?
2. Using Table 2.7, explain in two sentences why Sam's cash rose by $17,300 even though operations produced $32,300.
3. A business's balance sheet balances, but its cash flow statement's ending cash does not match the balance sheet. Can the balance sheet still be trusted? Explain.
:::

::: box bip long "Why a Bank Asks for All Three"
Early in Year 2, Sam asks a local bank for a $20,000 loan to buy a second cart. On the same day, Jordan, who runs a food truck in the same town, applies for a loan of the same size. Both report almost the same net income for the year. The loan officer asks each of them for all three statements.

::table Table 2.8 | Two loan applicants, one year of results
cols: l | n | n
head: | Sam's coffee cart | Jordan's food truck
row: Net income | $33,300 | $33,000
row: Depreciation | $3,000 | $5,000
row: Increase in accounts receivable | &minus;$4,000 | &minus;$30,000
sub: Net cash from operating activities | $32,300 | $8,000
row: Loan payments due each year (interest and principal) | $2,700 | $9,000
row: Total loans owed at year end | $8,000 | $40,000
row: Owner's equity at year end | $28,300 | $12,000
src: Source: Fictional examples.
::end

On the income statement alone, the two businesses look the same. The other two statements separate them.

Jordan's cash flow statement shows that $30,000 of the year's revenue is still owed by customers, mostly event organizers who booked catering. Operating activities produced only $8,000 of cash, which is less than the $9,000 Jordan already owes the bank each year. Sam's operations produced $32,300, about twelve times Sam's yearly loan payments.

The balance sheets tell a similar story. Jordan's business owes $40,000 against $12,000 of owner's equity, so lenders have far more at stake in it than Jordan does. Sam owes $8,000 against $28,300 of equity.

The bank approves Sam's loan. It asks Jordan for a list of unpaid invoices and how old each one is, and suggests that Jordan collect the overdue amounts before borrowing more.

**Questions**

1. Calculate, for each applicant, how many times operating cash covers the yearly loan payments. What does the result mean for a lender?
2. Jordan argues that the $30,000 of receivables will be collected soon, so the cash problem is temporary. What evidence should the bank ask for before accepting that argument?
3. If Sam's new $20,000 loan adds $4,500 a year of payments, what would Sam's total yearly payments be, and how many times would Year 1 operating cash cover them?
:::

::: box tla long "Sketch Your Three Statements"
Use the business you described in the chapter 1 exercise. Rough, rounded numbers are fine; the point is the structure.

1. **Income statement for one year.** Write down yearly revenue. List the main expenses, including a rough yearly depreciation for any equipment or vehicles (cost divided by years of use). Add any loan interest. Subtract to find net income.
2. **Balance sheet at year end.** List assets: cash in the bank, money customers owe, stock on hand, and equipment at cost minus depreciation so far. List liabilities: loan balances and unpaid bills. Calculate equity as assets minus liabilities.
3. **Cash flow statement for the year.** Start with net income. Add back depreciation. Subtract any increase in money owed by customers. Then list cash spent on equipment (investing), and cash from or to owners and lenders (financing).
4. **Run the three checks.** Does your balance sheet balance? Does the change in cash on your cash flow statement match your cash at the start and end of the year? Does equity at year end equal equity at the start, plus money invested, plus net income, minus draws?
5. **Find what did not reconcile.** If a check fails, find the item you missed. The most common misses are owner's draws, loan principal and money customers still owe.

Keep your sketch. Chapters 3, 8 and 10 return to each statement, and you can refine your numbers as you go.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A financial statement is a formal summary of a business's money in a standard layout. Owners, managers, lenders, investors, suppliers and tax authorities all rely on the same statements but look for different things. (2.1)
- The income statement covers a period and reports revenue, operating expenses, operating income, other items such as interest, and net income. It says nothing about cash balances or debts. (2.2)
- The balance sheet covers one date and rests on the accounting equation: assets equal liabilities plus equity. Every transaction keeps the two sides equal. (2.3)
- The cash flow statement covers a period and sorts cash movements into operating, investing and financing activities. Operating cash can be shown by the indirect method or the direct method; both give the same total. (2.4)
- The statements are linked. Net income flows into equity, ending cash matches the balance sheet, and items such as depreciation, receivables and loans appear on more than one statement. (2.5)
- Three checks confirm a set of statements agrees: the balance sheet balances, cash agrees, and equity reconciles. Sam's statements pass all three. (2.6)

</div>

### Multiple-Choice Questions

::mcq
1. Which heading is correctly worded for a balance sheet?
   a) For the year ended December 31
   b) As of December 31
   c) For the quarter ended December 31
   d) From January 1 to December 31
2. A business has total assets of $410,000 and owner's equity of $150,000. What are its total liabilities?
   a) $150,000
   b) $260,000
   c) $410,000
   d) $560,000
3. Under U.S. GAAP, where does interest paid on a bank loan appear on the cash flow statement?
   a) Operating activities
   b) Investing activities
   c) Financing activities
   d) It does not appear, because it is an expense
4. A retailer pays $60,000 in cash for new shelving. In the year of purchase, which statement shows the full $60,000 as an outflow?
   a) The income statement, as an operating expense
   b) The balance sheet, as a reduction in equity
   c) The cash flow statement, in investing activities
   d) The cash flow statement, in operating activities
5. A company's net income is $75,000, depreciation is $12,000, and accounts receivable increased by $20,000. Using the indirect method, what is its net cash from operating activities, assuming nothing else changed?
   a) $43,000
   b) $67,000
   c) $83,000
   d) $107,000
6. An owner starts the year with $40,000 of equity, invests another $10,000, earns $25,000 of net income and takes $30,000 of draws. What is equity at year end?
   a) $35,000
   b) $45,000
   c) $55,000
   d) $105,000
7. Which item appears on all three statements in some form?
   a) Owner's draws
   b) Depreciation
   c) The original cost of equipment
   d) Cash received from a new loan
8. A business borrows $50,000 from a bank. What is the immediate effect?
   a) Assets and liabilities each rise $50,000; net income does not change.
   b) Revenue rises $50,000 and net income rises $50,000.
   c) Assets rise $50,000 and equity rises $50,000.
   d) Cash rises $50,000 and expenses fall $50,000.
9. A cash flow statement shows operating cash of &minus;$15,000, investing cash of &minus;$40,000 and financing cash of +$70,000. Which reading is most reasonable?
   a) The business generated strong cash from customers.
   b) The business funded its operations and equipment mainly by raising money from owners or lenders.
   c) The business sold most of its equipment during the year.
   d) The business repaid most of its debt.
10. Two companies report the same net income. Company A's operating cash is close to its net income. Company B's operating cash is much lower because customers owe it large amounts. What should a lender conclude?
    a) The companies carry the same repayment risk.
    b) Company B's profit has not yet turned into cash, so its ability to repay is weaker until those amounts are collected.
    c) Company A must have made an accounting error.
    d) Company B is more profitable than Company A.
::end

### Short-Answer Questions

1. A business owner says, "I only look at my income statement. The other two are for accountants." Using Sam and Jordan from this chapter, write a short reply explaining what the owner would miss.
2. Trace this transaction through all three statements: on December 31, a business buys a $24,000 delivery van, paying $4,000 in cash and borrowing $20,000 from the bank. No depreciation is recorded this year. State the effect on each line that changes.
3. At the start of Year 2, Sam's balance sheet is the December 31 balance sheet in Table 2.3. During January, the office pays its $4,000 invoice, Sam sells $8,000 of drinks for cash, and Sam pays $6,000 of running costs and $250 of depreciation is recorded. Ignoring loan payments and draws, calculate Sam's net income for January and cash at January 31. Explain why the $4,000 collection affects cash but not January's net income.

```

_[Claude used Bash]_

_[Claude used Bash]_

Now the Chapter 2 figures.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Figures look right. Now the math check for every Chapter 2 number.

_[Claude used Bash]_

Now the Chapter 2 answer key and the Unit 1 Review, with its numbers checked first.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Humanizer pass on Chapter 2 and the Unit 1 Review:

_[Claude used Bash]_

_[Claude used Bash]_

Reader test on Chapter 2 and the Unit 1 Review:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

While the reader test runs, I'm checking the Chapter 2 pages visually.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf, Margin-and-Model-Book1-backup.zip**

Round 1 is done. Unit 1 is complete, and the book is now 53 pages: the front matter, Chapter 1, Chapter 2 and the Unit 1 Review.

**What's new**
- **Chapter 2: The Three Financial Statements and How They Connect.** It has six topics. The case builds Sam's income statement, balance sheet and cash flow statement from his Chapter 1 numbers.
  - **Business in Practice:** two loan applicants report the same profit. The cash flow statement and balance sheet show why the bank approves only one of them.
  - **Charts:** cash by type of activity, how the three statements link to each other, and what Sam owns next to who has a claim on it.
  - **Review:** 10 multiple-choice questions and 3 short-answer questions.
- **Unit 1 Review.** It has 8 multiple-choice questions. The main problem has the reader build all three of Sam's statements for his second year, after he buys a second cart. Two written questions ask the reader to explain what the numbers mean.

**What was checked**
- **Math:** I checked every number in code, including tables, charts, questions, answer keys and the full Year 2 problem. Chapter 1's checks still pass too.
- **Facts:** I checked these against official sources. The SBA's loan checklist covers which financial statements an SBA-backed loan needs. The U.S. accounting rules for cash flow statements (FASB's ASC 230) cover where interest, loans and owner draws go.
- **Writing:** I ran the humanizer pass, and there are no em dashes.

**What the reader test found, all fixed**
- **Three false statements:**
  - One sentence said no cash was spent on Sam's cart in Year 1. He spent $18,000.
  - One sentence said Sam's draws used "most" of his leftover cash. In fact they were more than it, and his savings and loan covered the gap.
  - The SBA checklist was described too loosely.
- **Contradiction:** one passage said depreciation appears on two statements, after an earlier passage said three.
- **Mismatch:** Sam's loan payments differed between a Business in Practice question and the Unit Review.
- **Answer key:** two explanations were misleading.
- **Questions:** three recall-only questions were replaced with applied ones, and two questions now explain terms they relied on.
- **Filler:** I cut 8 AI-sounding sentences.

I also spread the correct multiple-choice answers across a, b, c and d. Too many answers were "b".

The newest PDF is the one to keep, and the backup file is updated. Next is Round 2, Unit 2 (chapters 3 to 7). It's the biggest unit, so it will probably take two rounds. Say go when ready.

## Human

round 2 if you need another round for extra precision and laziness please do so because you said this is the biggest

## Assistant

Round 2 will be split in two for precision:
- **Round 2a:** Chapter 3 (the income statement) and Chapter 4 (cash basis vs accrual basis).
- **Round 2b:** Chapters 5, 6 and 7 (costs, the three kinds of profit, break-even) and the Unit 2 Review.

Starting 2a by checking facts against official sources.

_[Claude used TaskCreate]_

_[Claude used WebFetch]_

_[Claude used WebSearch]_

_[Claude used Bash]_

All Chapter 3 numbers check out. Writing Chapter 3.

**Claude created `ch03.md`**

```markdown
@chapter 3 | The Income Statement: From Sales to Profit
@unit 2
@intro
Chapter 2 showed Sam's income statement in its simplest form: revenue, a list of expenses and net income. Most businesses present more detail than that, because the detail answers questions owners and lenders care about. How much did customers return? How much did the goods themselves cost? Is the business making money from its main activity, or from a one-time sale of equipment?

This chapter works through the income statement from the top line to the bottom line. The main example is Northgate Supply, Inc., a fictional distributor of hardware and building supplies with about $2.4 million of yearly sales. Its statement has every common line, so once you can read it you can read the income statement of most small and mid-sized businesses.
@endintro

By the end of this chapter you will be able to:

- read a multi-step income statement from net sales to net income;
- calculate net sales from gross sales, returns, allowances and discounts;
- calculate cost of goods sold for a business that holds inventory;
- separate operating expenses from other income and expenses;
- explain how income taxes appear for corporations and for pass-through businesses;
- compare several periods using growth rates and percentages of sales.

## 3.1 The Layout, Line by Line

::: box kq
What are the main sections of a detailed income statement, and what does each subtotal tell a reader?
:::

Sam's statement in chapter 2 had one subtotal, operating income, between revenue and net income. A **multi-step income statement** has several subtotals, each answering a different question about the business. A **single-step income statement** lists all revenue, then all expenses, and shows only the final result. Both arrive at the same net income. Lenders and analysts prefer the multi-step form because its subtotals show where profit is made or lost.

### Northgate Supply's Income Statement

Table 3.1 shows Northgate's income statement for its third year. Read it from the top, one section at a time. The rest of this chapter explains each section in detail.

::table Table 3.1 | Northgate Supply, Inc.: Income Statement for the Year Ended December 31, Year 3
cols: l | n | n
head: | | Amount
row: Gross sales | | $2,460,000
ind: Less sales returns and allowances | $38,000 |
ind: Less sales discounts | $22,000 |
sub: Net sales | | $2,400,000
row: Cost of goods sold | | $1,608,000
sub: Gross profit | | $792,000
row: **Operating expenses** | |
ind: Selling expenses | $348,000 |
ind: General and administrative expenses | $332,000 |
sub: Total operating expenses | | $680,000
sub: Operating income | | $112,000
row: **Other income and expenses** | |
ind: Interest income | $2,000 |
ind: Gain on sale of delivery truck | $3,000 |
ind: Interest expense | &minus;$17,000 |
sub: Total other income and expenses | | &minus;$12,000
sub: Income before income taxes | | $100,000
row: Income tax expense | | $23,000
total: Net income | | $77,000
src: Source: Northgate Supply, a fictional business. The tax figure is illustrative and is not based on any tax rate.
::end

### Five Subtotals, Five Questions

Each subtotal answers a question.

**Net sales** ($2,400,000) answers: how much did customers actually agree to pay, after returns and discounts?

**Gross profit** ($792,000) answers: how much is left after paying for the goods that were sold? This is the money available to pay for everything else.

**Operating income** ($112,000) answers: does the main business make money, after the cost of the goods and the cost of running the business?

**Income before income taxes** ($100,000) answers: what did the business earn once interest and one-time items are included?

**Net income** ($77,000) answers: what is left for the owners after every expense, including income tax?

Figure 3.1 shows how $2.4 million of net sales narrows to $77,000 of net income.

::figure fig3_1

### What the Shape Says

The figure makes Northgate's situation plain. Most of each sales dollar goes to buy the goods it resells. Operating expenses take most of what remains. A distributor like Northgate usually works on thin margins and relies on volume, which is why a small change in what it pays suppliers, or a small rise in its expenses, can wipe out a large share of its profit. Chapter 6 measures this with margins, and chapter 5 explains which costs move with sales and which do not.

::: box cyu
1. Using Table 3.1, how much of each dollar of net sales was left as gross profit, as operating income, and as net income? Round to the nearest cent.
2. Northgate's managers want to show the bank that the core business improved. Which subtotal should they point to, and why might the bank look past net income for this purpose?
3. A single-step income statement for Northgate would show the same $77,000 of net income. What information would a reader lose?
:::

::: box terms
<dl><dt>Multi-step income statement</dt> <dd>An income statement with several subtotals, such as gross profit and operating income.</dd>
<dt>Single-step income statement</dt> <dd>An income statement that lists all revenue, then all expenses, with no subtotals before net income.</dd>
<dt>Income before income taxes</dt> <dd>Operating income plus or minus other income and expenses. Also called pretax income.</dd></dl>
:::

## 3.2 Revenue: Sales, Returns and Discounts

::: box kq
Why does the top line of an income statement often start with gross sales, and what reduces it to net sales?
:::

**Gross sales** is the total value of everything sold during the period at the prices charged. Three things can reduce it.

### Returns and Allowances

A **sales return** happens when a customer sends goods back for a refund or credit. A **sales allowance** is a price reduction the customer accepts in place of a return, often because goods arrived damaged or late. Northgate gave $38,000 of returns and allowances in Year 3: contractors returning unused materials, and credits for damaged deliveries.

Returns and allowances are shown separately, rather than simply leaving them out of sales, because their size is useful information. A rising level of returns can point to quality problems, wrong orders or a sales team pushing goods customers do not want.

### Sales Discounts

A **sales discount** is a reduction offered for paying early. A common term is "2/10, net 30": the customer may take 2% off if it pays within 10 days, and otherwise owes the full amount within 30 days. Northgate's contractor customers took $22,000 of these discounts in Year 3.

Businesses offer early-payment discounts because cash received sooner is worth something. Chapter 12 shows how to judge whether a discount is worth its cost.

::formula Net sales = Gross sales &minus; Returns and allowances &minus; Sales discounts

### Revenue for Services and Other Businesses

A business that sells services uses the same idea with different labels: fees, service revenue or subscription revenue. Many small businesses simply call the top line *revenue* or *sales* and show only the net figure. Public companies often label it *net revenues*.

Two items are commonly mistaken for revenue. **Sales tax** collected from customers is not revenue under the usual presentation, because the business is collecting it on behalf of the state and must pay it over. And money received in advance for work not yet done is not yet revenue. Chapter 4 explains how it is recorded until it is earned.

::: box cyu
1. A furniture store has gross sales of $860,000, returns of $41,000, allowances of $9,000 and early-payment discounts of $6,000. What are its net sales, and what share of gross sales was given back as returns and allowances?
2. A customer owes $15,000 on terms of 2/10, net 30 and pays on day 8. How much does the customer pay, and how much is recorded as a sales discount?
3. Northgate's returns rose from 1.0% of gross sales to 1.5% over two years while sales grew. What questions should management ask?
:::

::: box terms
<dl><dt>Gross sales</dt> <dd>The total value of goods or services sold in a period, before returns, allowances and discounts.</dd>
<dt>Sales returns and allowances</dt> <dd>Refunds or credits for goods sent back, and price reductions accepted in place of a return.</dd>
<dt>Sales discount</dt> <dd>A reduction given to a customer for paying early.</dd>
<dt>Net sales</dt> <dd>Gross sales minus returns, allowances and discounts.</dd></dl>
:::

## 3.3 Cost of Goods Sold

::: box kq
How does a business work out the cost of the goods it sold, and why is that different from what it bought?
:::

**Cost of goods sold (COGS)** is the cost of the products a business sold during the period. For a retailer or distributor such as Northgate, that is mainly what it paid suppliers for those products, plus the cost of getting them ready for sale, such as freight to bring them in. For a manufacturer, it includes the materials, the wages of the people who make the product and the factory costs of making it. A service business may show a similar line called **cost of revenue** or **cost of services**, covering the direct cost of delivering its services.

### Sold Is Not the Same as Bought

What a business buys in a period and what it sells are rarely the same. Some goods bought this year stay on the shelf at year end; some goods sold this year were bought last year. Goods held for sale are **inventory**, an asset on the balance sheet. They become an expense only when they are sold.

For a business that counts its inventory at the start and end of the period, cost of goods sold is found with a simple calculation:

::formula Cost of goods sold = Beginning inventory + Purchases &minus; Ending inventory

A clothing store starts the year with $30,000 of inventory, buys $85,000 of clothes during the year and counts $35,000 of inventory at year end. Its cost of goods sold is $30,000 + $85,000 &minus; $35,000 = $80,000. It bought $85,000 of goods but sold only $80,000 worth at cost; the other $5,000 went to build up stock.

Many businesses track inventory continuously with software, so each sale records its own cost as it happens. The result is the same idea: the cost of goods reaches the income statement when the goods are sold, not when they are bought. Chapter 9 covers inventory in more depth.

### Gross Profit

Subtracting cost of goods sold from net sales gives **gross profit**:

::formula Gross profit = Net sales &minus; Cost of goods sold

Northgate's gross profit is $2,400,000 &minus; $1,608,000 = $792,000, which is 33.0% of net sales. That percentage, the **gross margin**, is one of the most watched numbers in any business that sells goods. If Northgate's suppliers raise prices and Northgate cannot pass the increase on to customers, gross margin falls even if sales hold steady.

::: box cyu
1. A hardware store begins the year with $120,000 of inventory, buys $410,000 of goods and ends with $95,000 of inventory. Net sales are $640,000. Calculate cost of goods sold, gross profit and gross margin.
2. The same store's owner says, "We spent $410,000 on stock, so that is our cost of goods sold." Explain the error and its effect on reported profit.
3. A consulting firm has no inventory. What might appear on its "cost of revenue" line?
:::

::: box terms
<dl><dt>Cost of goods sold (COGS)</dt> <dd>The cost of the products sold during a period.</dd>
<dt>Inventory</dt> <dd>Goods held for sale, or materials used to make them. An asset until sold.</dd>
<dt>Cost of revenue</dt> <dd>The direct cost of delivering a business's goods or services; the service-business version of COGS.</dd>
<dt>Gross margin</dt> <dd>Gross profit as a percentage of net sales.</dd></dl>
:::

## 3.4 Operating Expenses

::: box kq
Which costs count as operating expenses, and how are they usually grouped?
:::

**Operating expenses** are the costs of running the business that are not part of cost of goods sold. They are often grouped into two or three categories.

### Selling Expenses

**Selling expenses** are the costs of finding customers, making sales and delivering goods: sales staff salaries and commissions, advertising, delivery and shipping to customers, and trade show costs. Northgate's selling expenses were $348,000: $228,000 of sales salaries and commissions, $96,000 of delivery costs and $24,000 of advertising.

### General and Administrative Expenses

**General and administrative (G&A) expenses** are the costs of running the business as a whole: office staff, rent, utilities, insurance, accounting and legal fees, software and depreciation on office equipment and vehicles. Northgate's G&A was $332,000.

::table Table 3.2 | Northgate Supply: operating expenses for Year 3
cols: l | n | n
head: | | Amount
row: **Selling expenses** | |
ind: Sales salaries and commissions | $228,000 |
ind: Delivery costs | $96,000 |
ind: Advertising | $24,000 |
sub: Total selling expenses | | $348,000
row: **General and administrative expenses** | |
ind: Office salaries | $156,000 |
ind: Rent | $84,000 |
ind: Utilities | $22,000 |
ind: Insurance | $18,000 |
ind: Professional fees | $14,000 |
ind: Depreciation | $30,000 |
ind: Other | $8,000 |
sub: Total general and administrative | | $332,000
total: Total operating expenses | | $680,000
src: Source: Northgate Supply, a fictional business.
::end

Public companies often combine the two groups into one line, **selling, general and administrative expenses (SG&A)**. Companies that develop products may show **research and development (R&D)** as a separate line, because it is large and investors want to see it.

### Where a Cost Goes Matters

The same kind of cost can belong in different places. Wages for warehouse staff who pick and pack orders might be treated as part of cost of goods sold at one company and as a selling expense at another. Depreciation on a delivery truck might sit in selling expenses, while depreciation on office computers sits in G&A. These choices do not change operating income, but they do change gross profit and gross margin. When you compare two businesses, check that they classify costs the same way before drawing conclusions from their gross margins.

### Operating Income

::formula Operating income = Gross profit &minus; Operating expenses

Northgate's operating income is $792,000 &minus; $680,000 = $112,000, or 4.7% of net sales. Operating income is the best single measure of how well the core business performs, because it leaves out how the business is financed (interest) and how it is taxed. Many analysts also call it **operating profit**, and it is close to, though not always the same as, a figure often called **EBIT** (earnings before interest and taxes). Chapter 6 covers the differences.

::: box cyu
1. A software company moves $400,000 of customer-support salaries from operating expenses into cost of revenue. What happens to its gross profit, its operating income and its net income?
2. Northgate is considering a $60,000 marketing campaign it expects to raise net sales by $150,000 at its usual 33% gross margin. What would the campaign do to operating income, assuming no other costs change?
3. Why do analysts often prefer operating income to net income when comparing two businesses in the same industry?
:::

::: box terms
<dl><dt>Selling expenses</dt> <dd>Costs of finding customers, making sales and delivering goods.</dd>
<dt>General and administrative (G&amp;A) expenses</dt> <dd>Costs of running the business as a whole, such as office staff, rent and insurance.</dd>
<dt>SG&amp;A</dt> <dd>Selling, general and administrative expenses, shown as one line.</dd>
<dt>Operating income</dt> <dd>Gross profit minus operating expenses. Also called operating profit.</dd></dl>
:::

## 3.5 Other Income and Expenses

::: box kq
Which items fall outside operating income, and why are they kept separate?
:::

Below operating income, most statements show a section called **other income and expenses** (or *non-operating items*). It holds gains, losses, income and costs that do not come from the business's main activity.

### Interest

**Interest expense** is the cost of borrowing. Northgate paid $17,000 of interest on its bank loan and line of credit. **Interest income** is what the business earns on cash it holds in interest-bearing accounts: $2,000 for Northgate. Interest is kept out of operating income because it reflects how the business is financed. Two identical stores, one funded by its owners and one funded with a loan, should show the same operating income.

### Gains and Losses on Selling Assets

When a business sells an asset it no longer needs, such as a vehicle, it compares the price received with the asset's book value (cost minus accumulated depreciation, from chapter 2). If the price is higher, the difference is a **gain**. If it is lower, the difference is a **loss**.

Northgate sold an old delivery truck with a book value of $4,000 for $7,000, a gain of $3,000. The gain is real, but it does not come from selling hardware. It will not recur every year, so it is kept below operating income where readers can see it and set it aside.

Note what the gain is not: it is not the $7,000 of cash received. The cash from selling the truck appears in investing activities on the cash flow statement. Only the difference between price and book value reaches the income statement.

### Unusual Items

Some businesses have large one-time items: a lawsuit settlement, a loss from a fire, the cost of closing a location. Public companies describe material unusual items in the notes to their statements. When you see one, ask whether it is truly one-time. A company that reports a "one-time" restructuring charge every year has a recurring cost.

::: box cyu
1. A landscaping company sells a mower with a cost of $12,000 and accumulated depreciation of $9,500 for $1,800. Calculate the gain or loss and say where it appears on the income statement.
2. A company's net income rose 40% this year, but its operating income fell 5%. What might explain the difference, and which figure better describes the core business?
3. Northgate's interest expense will rise next year because it plans to borrow more. Will this change its operating income? Its net income?
:::

::: box terms
<dl><dt>Other income and expenses</dt> <dd>Items outside the main business activity, such as interest and gains or losses on selling assets.</dd>
<dt>Gain on sale</dt> <dd>The amount by which the price received for an asset exceeds its book value.</dd>
<dt>Loss on sale</dt> <dd>The amount by which an asset's book value exceeds the price received for it.</dd></dl>
:::

## 3.6 Taxes and Net Income

::: box kq
How does income tax appear on an income statement, and why do some businesses show none at all?
:::

The last expense on many income statements is **income tax expense**. Whether it appears depends on how the business is organized for tax purposes.

### Corporations

A **C corporation** is taxed as a separate entity. It calculates its taxable income, owes income tax on it, and shows **income tax expense** on its income statement, usually in a single line below income before income taxes. Northgate Supply is a C corporation. Its accountant calculated income tax expense of $23,000 for Year 3, which leaves net income of $77,000.

The amount on the income statement is not always the amount paid in the year. Some tax is paid in later years, and accounting rules and tax rules sometimes count income and expenses in different years. Public companies explain these differences in a note on income taxes. For reading the statement, the key point is simpler: income tax expense is a real cost of doing business as a corporation, and it sits below operating income.

### Pass-Through Businesses

Many small businesses are **pass-through entities**: sole proprietorships, partnerships, most limited liability companies (LLCs) and S corporations. The business itself generally does not pay federal income tax. Its profit "passes through" to the owners, who report it on their personal tax returns and pay any tax there. A pass-through business's income statement therefore usually ends at income before taxes, with no income tax line. Sam's coffee cart, a sole proprietorship, is an example.

This matters when you compare businesses. A C corporation's net income is after its own income tax; a pass-through's net income is before its owners' personal taxes. Comparing the two net income figures directly compares unlike things. Operating income avoids the problem.

This book does not give tax rates or rules, because they depend on the country, state, type of business and year. For your own business, ask a qualified accountant. The IRS publishes guidance for each type of business organization; see the Official Sources at the back of the book.

### Net Income and What Happens to It

**Net income** is the bottom line: the profit that belongs to the owners for the period. In a corporation, net income is added to retained earnings, and the board decides how much to pay out as dividends. Public companies also report **earnings per share (EPS)**, which is net income divided by the number of shares outstanding. Chapter 15 shows where to find it in an annual report.

::: box cyu
1. Two businesses each have operating income of $250,000 and no interest. One is a C corporation that records $55,000 of income tax expense. The other is an LLC taxed as a partnership. What net income does each report, and why is comparing them misleading?
2. A corporation reports net income of $1.2 million and has 400,000 shares outstanding. What is its earnings per share?
3. A friend's S corporation shows net income of $180,000 and no income tax line. Does that mean no tax is owed on the profit? Explain.
:::

::: box terms
<dl><dt>Income tax expense</dt> <dd>The income tax a C corporation records for the period's profit.</dd>
<dt>C corporation</dt> <dd>A corporation taxed as a separate entity on its own profits.</dd>
<dt>Pass-through entity</dt> <dd>A business whose profit is taxed on its owners' personal returns, such as a sole proprietorship, partnership, most LLCs and S corporations.</dd>
<dt>Earnings per share (EPS)</dt> <dd>Net income divided by the number of shares outstanding.</dd></dl>
:::

## 3.7 Reading Several Periods Side by Side

::: box kq
How do you compare income statements from different periods to see what is improving and what is slipping?
:::

One income statement shows a single period. Its real meaning comes from comparison: with last year, with last month, with a budget, or with similar businesses. Two simple tools make comparisons fair.

### Growth Rates

A **growth rate** shows how much a figure changed, as a percentage of where it started:

::formula Growth rate = (This period &minus; Last period) &divide; Last period

Table 3.3 shows Northgate's last three years. Net sales grew from $2,050,000 to $2,250,000 in Year 2, a growth rate of 9.8%, and to $2,400,000 in Year 3, a growth rate of 6.7%.

::table Table 3.3 | Northgate Supply: three years of income statements
cols: l | n | n | n
head: | Year 1 | Year 2 | Year 3
row: Net sales | $2,050,000 | $2,250,000 | $2,400,000
row: Cost of goods sold | $1,353,000 | $1,496,250 | $1,608,000
sub: Gross profit | $697,000 | $753,750 | $792,000
row: Operating expenses | $610,000 | $650,000 | $680,000
sub: Operating income | $87,000 | $103,750 | $112,000
row: Other income and expenses | &minus;$10,000 | &minus;$11,000 | &minus;$12,000
row: Income tax expense | $17,700 | $21,300 | $23,000
total: Net income | $59,300 | $71,450 | $77,000
src: Source: Northgate Supply, a fictional business.
::end

### Percentages of Sales

Raw numbers grow with the business, which makes them hard to compare. Converting each line to a **percentage of net sales** removes the effect of size. This is often called a *common-size* income statement.

::table Table 3.4 | Northgate Supply: each line as a percentage of net sales
cols: l | n | n | n
head: | Year 1 | Year 2 | Year 3
row: Net sales | 100.0% | 100.0% | 100.0%
row: Cost of goods sold | 66.0% | 66.5% | 67.0%
sub: Gross profit (gross margin) | 34.0% | 33.5% | 33.0%
row: Operating expenses | 29.8% | 28.9% | 28.3%
sub: Operating income (operating margin) | 4.2% | 4.6% | 4.7%
total: Net income (net margin) | 2.9% | 3.2% | 3.2%
src: Source: Calculated from Table 3.3. Percentages are rounded, so some columns do not add exactly.
::end

Figure 3.2 shows the same breakdown visually: where each dollar of Northgate's sales went in each year.

::figure fig3_2

### What the Comparison Shows

Two trends are moving in opposite directions. Gross margin fell half a point each year, from 34.0% to 33.0%: Northgate is keeping less of each sales dollar after paying for its goods, perhaps because suppliers raised prices or because it cut prices to win business. At the same time, operating expenses fell as a share of sales, from 29.8% to 28.3%, because costs such as rent and office salaries did not rise as fast as sales.

So far the second trend has outweighed the first, and operating margin has improved. But growth slowed from 9.8% to 6.7%, and net income grew only 7.8% in Year 3 after growing 20.5% in Year 2. If sales growth slows further and the gross margin keeps slipping, the gains from spreading fixed costs will run out. A manager reading Table 3.4 would start by asking why gross margin is falling.

### Rules for Fair Comparison

- Compare periods of the same length. A five-week month and a four-week month are not equal.
- Watch for seasonality. A garden center's April and November will always differ; compare April with last April.
- Look for one-time items, such as the truck sale in 3.5, and set them aside.
- Check that the business has not changed how it classifies costs between periods.

::: box cyu
1. Using Table 3.3, calculate the growth rate of Northgate's operating expenses in Year 2 and Year 3. How does it compare with sales growth?
2. Gross margin fell from 34.0% to 33.0%. On Year 3 net sales of $2,400,000, how much more gross profit would Northgate have earned at Year 1's gross margin?
3. A seasonal business compares December sales with November and reports 60% growth. What comparison would be more meaningful?
:::

::: box terms
<dl><dt>Growth rate</dt> <dd>The change in a figure as a percentage of its earlier value.</dd>
<dt>Percentage of sales (common-size statement)</dt> <dd>Each line of the income statement shown as a percentage of net sales.</dd>
<dt>Seasonality</dt> <dd>A regular pattern in which sales or costs rise and fall at the same times each year.</dd></dl>
:::

::: box bip long "A Bakery's Monthly Income Statement"
Hearth Bakery sells bread and pastries from a shop and supplies several local cafés on account. It is organized as an LLC taxed as a partnership, so its statement has no income tax line. The owner, Rosa, reviews a monthly income statement with her bookkeeper. Table 3.5 shows March, with February for comparison.

::table Table 3.5 | Hearth Bakery: income statements for February and March
cols: l | n | n
head: | February | March
row: Gross sales | | $62,000
ind: Less returns and allowances (refunds on wrong orders) | | $400
ind: Less sales discounts (cafés paying within 10 days) | | $600
sub: Net sales | $54,500 | $61,000
row: Cost of goods sold (ingredients $15,250, packaging $1,830, baking staff $7,320 in March) | $22,345 | $24,400
sub: Gross profit | $32,155 | $36,600
row: Operating expenses (counter and delivery staff $12,800, rent $6,500, utilities $2,100, card fees $1,350, marketing $900, accounting and software $600, insurance $650, repairs $450, depreciation $1,250 in March) | $25,900 | $26,600
sub: Operating income | $6,255 | $10,000
row: Other income (storage space sublet) and interest expense, net | &minus;$280 | &minus;$270
total: Net income | $5,975 | $9,730
src: Source: Hearth Bakery, a fictional business.
::end

March net sales rose 11.9% over February. Operating expenses rose only 2.7%, because rent, insurance and most staff hours did not change. As a result, operating income rose from $6,255 to $10,000. Gross margin also improved, from 59.0% to 60.0%, because Rosa reduced waste on the pastry line.

Rosa is weighing two proposals. Her bookkeeper suggests ending the early-payment discount for cafés, which cost $600 in March. Her head baker wants to add a bakery assistant at $3,200 a month to support a new wholesale bread line that would add about $8,000 of net sales a month at the shop's current gross margin.

**Questions**

1. Calculate gross margin and operating margin for February and March. Which improvement contributed more to the rise in operating income: higher sales or a better gross margin?
2. If the wholesale bread line adds $8,000 of net sales at a 60% gross margin and the assistant costs $3,200 a month, by how much would monthly operating income change? Assume the assistant's wages are an operating expense and nothing else changes.
3. Before ending the café discount, what would you want to know about how quickly those cafés pay without it, and why does that matter to the bakery's cash rather than its profit?
:::

::: box tla long "Spot the Trend"
A neighborhood café reports the following quarterly results for its most recent year.

::table Table 3.6 | A café's quarterly results
cols: l | n | n | n | n
head: | Q1 | Q2 | Q3 | Q4
row: Net sales | $96,000 | $104,000 | $118,000 | $112,000
row: Cost of goods sold | $31,700 | $34,800 | $40,700 | $40,300
row: Operating expenses | $52,000 | $53,500 | $56,000 | $58,800
src: Source: Fictional example.
::end

1. Calculate gross profit and operating income for each quarter.
2. Express cost of goods sold, operating expenses and operating income as a percentage of net sales for each quarter.
3. Calculate the growth rate of net sales from each quarter to the next.
4. Write three findings, each in one or two sentences, as you would for the owner. At least one should be a concern, and each should cite a number.
5. Name one piece of information that is not in the table but would help explain the Q4 result.

Then do the same with your own business, or one you know, using whatever monthly or quarterly figures you can gather.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- A multi-step income statement has subtotals for net sales, gross profit, operating income, income before taxes and net income. Each answers a different question about the business. (3.1)
- Net sales equal gross sales minus returns, allowances and early-payment discounts. Sales tax collected and payments for work not yet done are not revenue. (3.2)
- Cost of goods sold is the cost of what was sold, not of what was bought: beginning inventory plus purchases minus ending inventory. Net sales minus cost of goods sold is gross profit. (3.3)
- Operating expenses are usually grouped as selling expenses and general and administrative expenses. Gross profit minus operating expenses is operating income, the best single measure of the core business. (3.4)
- Interest, gains and losses on asset sales and unusual items sit below operating income so readers can see them separately. (3.5)
- C corporations record income tax expense; pass-through businesses usually do not, because their owners pay the tax. Compare operating income, not net income, across the two. (3.6)
- Growth rates and percentages of net sales make periods comparable and reveal trends that raw totals hide. (3.7)

</div>

### Multiple-Choice Questions

::mcq
1. A store has gross sales of $500,000, returns and allowances of $18,000 and sales discounts of $7,000. What are net sales?
   a) $500,000
   b) $482,000
   c) $475,000
   d) $493,000
2. A distributor's beginning inventory is $80,000, purchases are $310,000 and ending inventory is $95,000. What is cost of goods sold?
   a) $295,000
   b) $310,000
   c) $325,000
   d) $485,000
3. Net sales are $900,000 and gross profit is $360,000. What is the gross margin?
   a) 60%
   b) 36%
   c) 40%
   d) 25%
4. A business sells equipment with a book value of $6,000 for $4,500. How does this appear on the income statement?
   a) As $4,500 of revenue
   b) As a $1,500 loss in other income and expenses
   c) As a $1,500 operating expense
   d) It does not appear on the income statement
5. Which change would raise gross profit but leave operating income unchanged?
   a) Moving delivery-driver wages from cost of goods sold into selling expenses
   b) Raising prices with no change in costs
   c) Cutting rent
   d) Paying off a loan early
6. A company's operating income is flat, but its net income doubled. Which explanation is most likely?
   a) Its sales doubled.
   b) Its gross margin improved sharply.
   c) It recorded a large gain on selling a building.
   d) Its operating expenses fell by half.
7. Two shops each have $300,000 of operating income and no interest. Shop A is a C corporation with $63,000 of income tax expense. Shop B is an LLC taxed as a partnership. Which statement is accurate?
   a) Shop B is more profitable because its net income is higher.
   b) Shop A is more profitable because it pays tax.
   c) Shop B's owners still owe tax on its profit personally, so the two net incomes are not directly comparable.
   d) Neither business owes any income tax.
8. A company's net sales rose from $4.0 million to $4.6 million. What is the growth rate?
   a) 13.0%
   b) 15.0%
   c) 6.0%
   d) 0.6%
9. Cost of goods sold rose from 58% to 62% of net sales while operating expenses stayed at 30% of net sales. What happened to operating margin?
   a) It rose from 8% to 12%.
   b) It fell from 12% to 8%.
   c) It stayed at 12%.
   d) It cannot be determined.
10. A manager reports that "operating expenses fell from 31% to 28% of sales." Which is the most cautious interpretation?
    a) The business must have cut costs.
    b) Costs may have stayed the same or risen while sales grew faster; the totals are needed to know.
    c) Profit must have fallen.
    d) Gross margin must have improved.
::end

### Short-Answer Questions

1. Using Table 3.4, write a short memo to Northgate's owners explaining what the three years show. Include the two opposing trends, what has offset what, and the one question you would want answered first.
2. A retailer's owner says gross margin "doesn't matter as long as sales keep growing." Using a numerical example of your own, show how a falling gross margin can reduce operating income even when sales grow.
3. Hearth Bakery sells an old oven with a cost of $9,000 and accumulated depreciation of $7,500 for $2,200 in April. Explain how the sale affects April's income statement and its cash flow statement, and why Rosa should leave it out when judging whether April was a good month for the business.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Figures look right. Now the Chapter 3 answer key, then Chapter 4's numbers checked in code before writing.

_[Claude used Bash]_

Writing Chapter 4.

**Claude created `ch04.md`**

```markdown
@chapter 4 | When Money Counts: Cash Basis and Accrual Basis
@unit 2
@intro
Every business has to decide when a sale counts as revenue and when a cost counts as an expense. There are two main answers. The cash basis counts money when it is received or paid. The accrual basis counts revenue when it is earned and expenses when they are incurred, whatever the timing of the cash.

The choice changes what the income statement says, month by month. A busy month can look like a loss under one method and a profit under the other. This chapter explains both methods, the rules for recognizing revenue and matching expenses under the accrual basis, and how a business decides which method to use. It returns to Maria's design studio from chapter 1 to show the same three months both ways.
@endintro

By the end of this chapter you will be able to:

- prepare a simple income statement on the cash basis and on the accrual basis;
- apply the five steps for recognizing revenue to common situations;
- match expenses to the period in which they help earn revenue;
- record prepaid expenses and customer deposits correctly;
- explain which businesses use each method and why;
- convert a month of cash-basis records to the accrual basis.

## 4.1 The Cash Basis

::: box kq
How does the cash basis decide when revenue and expenses count, and what are its strengths and blind spots?
:::

Under the **cash basis**, revenue is recorded when cash is received, and expenses are recorded when cash is paid. The income statement for a month is close to a summary of the bank account: money in, money out.

### Maria's March on the Cash Basis

In chapter 1, Maria finished a $6,000 branding job and invoiced it on March 31. The client paid in late April. Her March costs of $4,000 were all paid in March. On the cash basis, March shows no revenue from the job, because no cash arrived, and $4,000 of expenses. March is a $4,000 loss. April shows the $6,000 as revenue when the client pays.

### Strengths

The cash basis is simple. The records follow the bank statement, so a sole owner can keep them with little training. It also reflects the cash position directly: if the cash-basis statement shows a profit, the bank balance rose by roughly that amount, apart from items such as equipment purchases, loans and owner's draws.

### Blind Spots

The cash basis can give a false picture of performance. Maria's March was a productive month that made her $2,000, but the cash basis reports a $4,000 loss. April, when the client paid, will look better than it was. A business can also change its reported profit simply by timing payments: paying a large supplier bill on December 31 instead of January 2 moves an expense from one year to the next.

The cash basis also hides obligations. A business that owes suppliers $30,000 for goods already received shows nothing of it on a pure cash-basis income statement. Nor does the cash basis show money customers owe. A lender reading cash-basis statements sees neither what is coming in nor what is about to go out.

::: box cyu
1. A plumber on the cash basis finishes $18,000 of jobs in December. Clients pay $11,000 in December and $7,000 in January. He pays $9,500 of December costs in December and a $2,000 parts bill for December jobs on January 10. What profit does the cash basis show for December?
2. The same plumber wants to lower his reported profit for the year. Describe two ways he could do it under the cash basis without changing how much work he does, and explain why a lender would distrust the result.
:::

::: box terms
<dl><dt>Cash basis</dt> <dd>Recording revenue when cash is received and expenses when cash is paid.</dd></dl>
:::

## 4.2 The Accrual Basis

::: box kq
How does the accrual basis decide when revenue and expenses count, and what does it add to the picture?
:::

Under the **accrual basis**, revenue is recorded when it is **earned**, usually when the business delivers the goods or performs the service. Expenses are recorded when they are **incurred**, meaning when the business uses the goods or services it pays for, whether or not it has paid yet. The word *accrue* means to build up: revenue and expenses build up as the work happens.

The IRS describes the difference in plain terms in Publication 538: under the cash method, income is generally reported in the year it is received and expenses in the year they are paid; under an accrual method, income is generally reported in the year it is earned and expenses in the year they are incurred, regardless of when payment is made.

### Maria's March on the Accrual Basis

On the accrual basis, Maria earned the $6,000 in March, when she finished the work. It counts as March revenue, and the unpaid invoice becomes an asset: an **account receivable**. Her $4,000 of costs also belong to March. March shows a $2,000 profit, which matches what actually happened. When the client pays in April, the receivable turns into cash. No new revenue is recorded, because the revenue was already counted in March.

### Receivables and Payables

The accrual basis needs two accounts that the cash basis does not. **Accounts receivable** is money customers owe for work done or goods delivered. **Accounts payable** is money the business owes suppliers for goods or services it has already received. Both appear on the balance sheet. When Maria's illustrator sends a bill for work done in May that Maria will pay in June, the cost is a May expense and an account payable until it is paid.

### What the Accrual Basis Adds

The accrual basis lines up revenue with the work that earned it, and costs with the revenue they helped produce. Month-to-month results reflect performance rather than the timing of payments. The balance sheet shows what customers owe and what the business owes. For these reasons, U.S. GAAP requires the accrual basis, lenders and investors expect it, and nearly every business above a small size uses it.

The trade-off is that accrual profit and cash can drift apart, which is exactly the gap chapter 1 described. That is why accrual-basis businesses also need a cash flow statement.

::: box cyu
1. Rework the plumber from 4.1 on the accrual basis. What is December's profit, and what are December 31's accounts receivable and accounts payable?
2. A wholesaler's sales on the accrual basis rose 25% this year, but its cash collected from customers rose only 5%. What has happened on its balance sheet, and why should management care?
3. Maria pays her illustrator's May bill in June. On the accrual basis, which month shows the expense, and which month shows the cash leaving?
:::

::: box terms
<dl><dt>Accrual basis</dt> <dd>Recording revenue when it is earned and expenses when they are incurred, whatever the timing of cash.</dd>
<dt>Accounts receivable</dt> <dd>Money customers owe for goods delivered or work done.</dd>
<dt>Accounts payable</dt> <dd>Money the business owes suppliers for goods or services already received.</dd></dl>
:::

## 4.3 When a Sale Counts: Recognizing Revenue

::: box kq
Under the accrual basis, how does a business decide exactly when, and how much, revenue to record?
:::

Deciding when revenue is earned is called **revenue recognition**. For simple sales the answer is obvious: a café earns revenue when it hands over the coffee. For contracts that run over months, bundle several things together or are paid in advance, the answer needs rules.

In the United States, those rules are in the FASB standard *Revenue from Contracts with Customers* (Topic 606 of the FASB's Accounting Standards Codification). Its core idea is that a business recognizes revenue when it transfers goods or services to the customer, in the amount it expects to be entitled to in exchange.

### The Five Steps

The standard sets out five steps:

1. **Identify the contract** with the customer.
2. **Identify the performance obligations** in the contract: each distinct good or service the business has promised.
3. **Determine the transaction price**: the amount the business expects to receive.
4. **Allocate the transaction price** to the performance obligations.
5. **Recognize revenue when (or as) each performance obligation is satisfied.**

For most small-business sales, steps 1 to 4 take a moment's thought and step 5 does the work. The steps matter most when a single contract includes more than one promise.

### At a Point in Time or Over Time

Some obligations are satisfied **at a point in time**: when goods are delivered or a one-off service is completed. Northgate Supply recognizes revenue when its trucks deliver materials. Others are satisfied **over time**: a monthly bookkeeping service, a year of gym membership or a twelve-month maintenance contract. For these, revenue is recognized as the service is provided, often in equal monthly amounts.

### A Bundled Contract

Maria sells a website package for $8,100. It includes building the site, which she normally sells for $7,500, and twelve months of hosting and updates, which she normally sells for $1,500. Separately, the two would cost $9,000; the bundle gives a 10% discount.

Following the steps, the contract has two performance obligations. The $8,100 price is split between them in proportion to their normal prices, called **standalone selling prices**:

::table Table 4.1 | Allocating Maria's $8,100 website package
cols: l | n | n | n
head: Obligation | Standalone price | Share | Revenue allocated
row: Website build | $7,500 | 83.3% | $6,750
row: Twelve months of hosting | $1,500 | 16.7% | $1,350
total: Total | $9,000 | 100.0% | $8,100
src: Source: Fictional example. $8,100 &times; $7,500 &divide; $9,000 = $6,750.
::end

Maria recognizes $6,750 when the site goes live, a point in time. She recognizes the hosting revenue over time: $1,350 &divide; 12 = $112.50 a month for twelve months. If the client pays the full $8,100 up front, the part not yet earned is a liability, as section 4.5 explains.

### Why the Detail Matters

Revenue recognition is where most accounting manipulation happens, which is why the rules are detailed. Recording revenue before it is earned, by shipping goods customers did not order or counting a whole multi-year contract in its first month, inflates profit for a while and then reverses. When you read a company's statements, its revenue recognition note tells you how it applies these steps.

::: box cyu
1. A software company sells a three-year subscription for $36,000, billed and paid up front on January 1. On the accrual basis, how much revenue does it recognize in the first year, and what happens to the rest?
2. A furniture store sells a sofa for $2,400 including delivery, which it normally charges $150 for, and the sofa normally sells for $2,400 on its own. Using standalone selling prices, how much of the $2,400 is allocated to delivery? Round to the nearest dollar.
3. A sales manager wants to record a two-year service contract as revenue in full on the day it is signed, to meet a quarterly target. Which of the five steps does this violate, and what would happen to revenue in the following quarters?
:::

::: box terms
<dl><dt>Revenue recognition</dt> <dd>The rules for deciding when, and how much, revenue to record.</dd>
<dt>Performance obligation</dt> <dd>A promise in a contract to transfer a distinct good or service to the customer.</dd>
<dt>Transaction price</dt> <dd>The amount a business expects to receive under a contract.</dd>
<dt>Standalone selling price</dt> <dd>The price at which a business would sell a good or service on its own; used to split a bundled price.</dd></dl>
:::

## 4.4 Matching Expenses to Revenue

::: box kq
How does the accrual basis decide which period an expense belongs to?
:::

The accrual basis records an expense in the period the business uses what it paid for. Often that is also the period in which the related revenue is earned. This idea is called **matching**: the costs of earning revenue are reported alongside that revenue.

### Costs That Follow Sales

Some costs follow sales directly. Cost of goods sold is the clearest example: the cost of a product becomes an expense when the product is sold, not when it is bought (chapter 3). Sales commissions work the same way. A commission earned on a December sale is a December expense even if it is paid in January.

### Costs That Follow Time

Other costs follow time: rent, insurance, salaries and software subscriptions belong to the months they cover. Rent for March is a March expense whether it was paid in February, March or April. Depreciation spreads the cost of long-lasting assets over their useful lives, as chapter 1 introduced.

### Accrued Expenses

An **accrued expense** is a cost the business has incurred but not yet paid or been billed for at the end of a period. Common examples:

- **Wages** for the last days of a month, paid on the first payday of the next month.
- **Utilities** used in December, billed in January.
- **Interest** that has built up on a loan since the last payment.
- **A contractor's work** done this month and invoiced next month.

At month end, the business records these as expenses and as liabilities. If staff earn $1,800 in the last week of December and are paid on January 4, December's income statement includes the $1,800 and December 31's balance sheet shows a $1,800 liability for accrued wages.

### Getting Matching Wrong

Without matching, results swing for no reason. A business that records its annual insurance premium as an expense in the month it pays shows a bad January and eleven slightly better months. A business that forgets to accrue December wages shows a strong December and a weak January. Over a full year the totals may even out, but monthly decisions based on those numbers will be wrong.

::: box cyu
1. A shop pays its staff every two weeks. On December 31, staff have worked eight days since the last payday, earning $4,800, which will be paid on January 7. What does the shop record for December, and why?
2. A company pays a $90,000 sales commission in March for contracts signed and delivered in the fourth quarter of the previous year. In which period should the expense appear, and what is the effect on each year's profit if it is recorded when paid instead?
3. A business skips all month-end accruals. Its accountant says annual profit is "about right anyway." Why might the owner still be misled?
:::

::: box terms
<dl><dt>Matching</dt> <dd>Recording expenses in the same period as the revenue they help earn, or in the period they cover.</dd>
<dt>Accrued expense</dt> <dd>A cost incurred but not yet paid or billed at the end of a period; recorded as an expense and a liability.</dd></dl>
:::

## 4.5 Prepaid Expenses and Customer Deposits

::: box kq
How are payments made or received in advance recorded under the accrual basis?
:::

Cash often moves before the work happens. Two items handle this: prepaid expenses, when the business pays in advance, and customer deposits, when customers pay in advance.

### Prepaid Expenses

A **prepaid expense** is a payment for goods or services the business will use in a future period. Until the business uses them, the payment is an asset, because the business has a right to something it has paid for.

Maria pays $2,400 on January 1 for a year of professional liability insurance. On January 1, cash falls $2,400 and prepaid insurance, an asset, rises $2,400. At the end of each month, one month of coverage has been used: $2,400 &divide; 12 = $200 moves from prepaid insurance to insurance expense. By December 31, the prepaid balance is zero and the full $2,400 has been expensed, $200 in each month.

Other common prepaid expenses include rent paid in advance, annual software subscriptions and deposits paid to suppliers.

### Customer Deposits and Unearned Revenue

When a customer pays before the business has done the work, the business has the cash but has not earned it. The payment is recorded as a liability, usually called **unearned revenue**, **deferred revenue** or **customer deposits**. The business owes the customer either the work or the money back.

In chapter 1, a client paid Maria a $1,200 deposit in December for work she would do in January. On the accrual basis:

::table Table 4.2 | Maria's $1,200 deposit, month by month
cols: l | l | l
head: | December | January
row: Cash | Rises $1,200 when the deposit arrives | No change
row: Unearned revenue (liability) | Rises $1,200 | Falls $1,200 when the work is done
row: Revenue | None | $1,200
src: Source: Maria's design studio, a fictional business.
::end

Figure 4.1 shows the same sequence.

::figure fig4_1

Gift cards, annual subscriptions paid up front, event tickets sold in advance and retainers paid to consultants all work the same way. A business that sells many gift cards in December carries a large unearned revenue balance into the new year and records the revenue as the cards are used.

### Why These Items Matter to a Reader

A large prepaid balance means cash has already gone out for costs that will hit future income statements. A large unearned revenue balance means cash has already come in for revenue that will appear later, along with the cost of doing the work. Both explain differences between cash and profit, and both show up on the cash flow statement as adjustments to operating cash.

::: box cyu
1. A landscaping company sells $48,000 of annual maintenance contracts in March, each covering April through March of the next year, paid in full up front. How much revenue does it record in March? In April? What is its unearned revenue balance at the end of April?
2. A bakery pays $15,600 on July 1 for a year of oven maintenance. How much of this is an expense in July, and what is the prepaid balance on December 31?
3. A gym's cash rose sharply in January because of New Year membership sales, but its January revenue rose only modestly. Explain the gap using this section.
:::

::: box terms
<dl><dt>Prepaid expense</dt> <dd>A payment for goods or services to be used in a future period; an asset until used.</dd>
<dt>Unearned revenue</dt> <dd>Money received for goods or services not yet delivered; a liability until earned. Also called deferred revenue or customer deposits.</dd></dl>
:::

## 4.6 Which Method a Business Uses and Why

::: box kq
What decides whether a business keeps its books on the cash basis or the accrual basis?
:::

The choice depends on who reads the statements, the size and type of business, and tax rules.

### Financial Reporting

Financial statements prepared under U.S. GAAP must use the accrual basis. Any business that must provide GAAP statements, because it is publicly traded, because a lender or investor requires it, or because it is applying for certain loans or contracts, uses the accrual basis for those statements.

### Tax Rules

For federal income tax, the IRS allows many small businesses to use the cash method, but not all. According to IRS Publication 538, C corporations, partnerships that have a C corporation as a partner, and tax shelters generally cannot use the cash method, with exceptions. The main exception is a gross receipts test: a corporation or partnership whose average annual gross receipts for the three prior tax years are at or below a threshold, which is adjusted each year for inflation, may generally use the cash method. Businesses that keep inventories face additional rules. Whatever the method, the IRS requires that it clearly reflect income and that it be used consistently.

Changing methods is not a casual decision. Publication 538 says a business must generally get IRS approval to change its accounting method, by filing Form 3115. This book does not give the dollar thresholds or detailed tax rules, because they change. Your accountant can tell you which method your tax return must use.

### Practice in Small Businesses

Many very small service businesses, such as freelancers, consultants and sole proprietors with few unpaid invoices, use the cash basis because it is simple and their cash and accrual results are close. Some use a **modified cash basis**, which follows the cash basis for most items but records long-lasting assets and depreciation as the accrual basis does.

A business on the cash basis can still produce accrual-basis statements when it needs them, for a loan application or a sale of the business, by adding receivables, payables, accrued expenses, prepaid expenses and unearned revenue to its cash records. The Think Like an Analyst exercise at the end of this chapter practices exactly that conversion.

::table Table 4.3 | Cash basis and accrual basis compared
cols: l | l | l
head: | Cash basis | Accrual basis
row: Revenue recorded | When cash is received | When earned
row: Expenses recorded | When cash is paid | When incurred
row: Shows receivables and payables | No | Yes
row: Required for GAAP statements | No | Yes
row: Best suited to | Very small businesses with simple, quick-paying sales | Businesses with credit sales, inventory, lenders or investors
row: Main risk | Misleading monthly results and hidden obligations | Profit can drift far from cash
src: Sources: IRS Publication 538; Margin & Model summary.
::end

::: box cyu
1. A freelance translator invoices every client on completion and is always paid within a week. A building contractor has $400,000 of unpaid invoices and $250,000 owed to suppliers at year end. Which business's results would change more if it switched from cash to accrual, and why?
2. A small manufacturer has kept cash-basis books for years and now wants a bank loan that requires accrual-basis statements. What items will its accountant need to add?
3. An owner plans to switch from accrual to cash for next year's tax return because it would lower taxable income. What does Publication 538 say about changing methods?
:::

::: box terms
<dl><dt>Modified cash basis</dt> <dd>A hybrid that uses the cash basis for most items but records long-lasting assets and depreciation as under the accrual basis.</dd>
<dt>Form 3115</dt> <dd>The IRS form used to request a change in accounting method.</dd></dl>
:::

::: box bip long "Maria's Design Studio, Both Ways"
Maria's studio is a sole proprietorship that keeps cash-basis books. She is applying for a small business credit card with a higher limit, and the bank has asked for accrual-basis results for her last quarter. Here is what happened from March through May:

- **March.** She completes a $6,000 branding job and invoices it on March 31. The client pays on April 28. She pays $4,000 of March costs in March.
- **April.** She completes and is paid for a $3,500 job. She collects the $6,000 March invoice. A new client pays a $2,000 deposit for a $5,000 job to be done in May. She pays $4,000 of April costs.
- **May.** She completes the $5,000 job and invoices the $3,000 balance, which the client pays on June 15. May costs are $4,200: she pays $3,700 in May, and an illustrator's $500 bill for May work is paid in June.

::table Table 4.4 | Maria's quarter on each basis
cols: l | n | n | n | n
head: | March | April | May | Quarter
row: **Cash basis** | | | |
ind: Revenue (cash received) | $0 | $11,500 | $0 | $11,500
ind: Expenses (cash paid) | $4,000 | $4,000 | $3,700 | $11,700
sub: Cash-basis profit | &minus;$4,000 | $7,500 | &minus;$3,700 | &minus;$200
row: **Accrual basis** | | | |
ind: Revenue (earned) | $6,000 | $3,500 | $5,000 | $14,500
ind: Expenses (incurred) | $4,000 | $4,000 | $4,200 | $12,200
total: Accrual-basis profit | $2,000 | &minus;$500 | $800 | $2,300
src: Source: Maria's design studio, a fictional business.
::end

Figure 4.2 compares the two monthly patterns.

::figure fig4_2

The two methods tell almost opposite stories. On the cash basis, April was a great month and the quarter lost money. On the accrual basis, April was the only losing month, because Maria finished just one small job, and the quarter made a profit. The cash basis rewarded April for collecting money earned in March and received in advance for May.

The quarterly totals differ by $2,500. At May 31, the client still owes Maria $3,000 (an account receivable), and Maria owes her illustrator $500 (an account payable). The $2,000 deposit was received and earned within the quarter, so it affects the timing of each month but not the quarterly total.

**Questions**

1. Explain in two sentences why April looks strong on the cash basis and weak on the accrual basis.
2. Show that the $2,500 difference in quarterly profit equals the receivable minus the payable at May 31.
3. On the accrual basis, what liability did Maria have at April 30, and what happened to it in May?
4. The bank reviewer sees the accrual results. What would she conclude about Maria's April, and what question might she ask?
:::

::: box tla long "Convert a Month From Cash to Accrual"
A small renovation contractor keeps cash-basis books. For June, the records show cash received of $42,000 and cash paid of $31,000, a cash-basis profit of $11,000. You also learn:

- $9,000 of the cash received was payment for May invoices.
- $6,000 of the cash received was a deposit for a job that starts in July.
- Clients owe $7,500 for work completed in June and invoiced on June 30.
- $2,400 of the cash paid was the annual insurance premium, covering June through the following May.
- $3,000 of the cash paid settled a supplier's bill for materials used on May jobs.
- A supplier's $2,200 bill for materials used in June has not been paid.
- Crew wages of $1,800 for the last week of June will be paid on July 3.

1. Calculate June's revenue on the accrual basis. For each adjustment, say whether you add or subtract it and why.
2. Calculate June's expenses on the accrual basis in the same way. (Hint: one month of the insurance belongs to June.)
3. Calculate accrual-basis profit for June and compare it with the cash-basis $11,000.
4. List the balance sheet items the accrual basis would show at June 30 that the cash basis would not.
5. Repeat the exercise with one month of records from a business you know, even if you have to estimate.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- The cash basis records revenue when cash is received and expenses when cash is paid. It is simple and tracks the bank balance, but it can distort monthly results and hides what customers and suppliers are owed. (4.1)
- The accrual basis records revenue when earned and expenses when incurred. It needs accounts receivable and accounts payable, and it is required for GAAP statements. (4.2)
- Under FASB's revenue standard, a business identifies the contract and its performance obligations, determines and allocates the price, and recognizes revenue when or as each obligation is satisfied. (4.3)
- Matching records expenses in the period they help earn revenue or the period they cover. Accrued expenses record costs incurred but not yet paid. (4.4)
- Prepaid expenses are assets until used. Customer deposits are liabilities, called unearned revenue, until the work is done. (4.5)
- GAAP requires the accrual basis. IRS rules allow many small businesses to use the cash method for taxes, with limits; changing methods generally requires IRS approval on Form 3115. (4.6)

</div>

### Multiple-Choice Questions

::mcq
1. A consultant on the accrual basis finishes a $12,000 project on June 28 and is paid on August 2. In which month is the revenue recognized?
   a) June
   b) July
   c) August
   d) Split equally between June and August
2. A retailer pays $36,000 on January 1 for twelve months of rent in advance. Under the accrual basis, what is the rent expense for March?
   a) $36,000
   b) $0
   c) $9,000
   d) $3,000
3. A theater sells $50,000 of tickets in May for a show in July. How should it record the May sales under the accrual basis?
   a) As $50,000 of revenue in May
   b) As a $50,000 liability (unearned revenue) in May, becoming revenue in July
   c) As a $50,000 asset in May
   d) As revenue split equally over May, June and July
4. Employees earn $6,000 in the last week of December, paid on January 5. Under the accrual basis, what does the business record on December 31?
   a) Nothing until January 5
   b) A $6,000 prepaid expense
   c) $6,000 of revenue
   d) $6,000 of wage expense and a $6,000 liability
5. A company sells equipment for $20,000 together with two years of maintenance. Sold separately, the equipment is $19,000 and the maintenance $3,000. How much of the $20,000 is allocated to the equipment? (Round to the nearest dollar.)
   a) $17,273
   b) $19,000
   c) $20,000
   d) $18,182
6. On the cash basis, a business showed a large profit in December. Which accrual adjustment would most likely REDUCE that December profit?
   a) Customers owe it for December work.
   b) It received payment in December for work done in November.
   c) It prepaid January rent in December.
   d) It paid a November supplier bill in December.
7. Which of these generally may NOT use the cash method for federal tax under IRS Publication 538, unless it meets an exception such as the gross receipts test?
   a) A sole proprietor
   b) A C corporation
   c) An S corporation
   d) A partnership whose partners are all individuals
8. A business on the accrual basis has net income of $200,000, but its unearned revenue rose by $80,000 during the year. Compared with net income, its operating cash flow is most likely:
   a) $80,000 higher, all else equal
   b) $80,000 lower, all else equal
   c) Equal to net income
   d) Impossible to estimate
9. A small business wants to stop recording depreciation and expense equipment when paid, but keep everything else on the accrual basis for its lender. Which statement is accurate?
   a) This is the modified cash basis and is required by GAAP.
   b) This is allowed under GAAP if disclosed.
   c) Expensing equipment when paid is a cash-basis practice and would not meet GAAP's accrual requirement.
   d) This makes no difference to reported profit.
10. Maria's quarter shows accrual profit of $2,300 and cash-basis profit of &minus;$200. At quarter end she has $3,000 of receivables and $500 of payables, and no other timing items. Which statement is correct?
    a) The difference is caused by depreciation.
    b) The accrual profit is wrong because it does not match cash.
    c) The $2,500 difference equals receivables minus payables at quarter end.
    d) The difference equals the deposit received in April.
::end

### Short-Answer Questions

1. A friend who runs a cash-basis catering business shows you a year of monthly profits that swing from large losses to large profits. Explain how the cash basis could cause this pattern even if the business is steady, and suggest how to get a clearer picture.
2. A fitness studio sells a $1,200 annual membership on September 1, paid up front, with the year running September through August. Show the effect on revenue, cash and the balance sheet for September and for the studio's year ending December 31.
3. A company's revenue recognition note says it records revenue "when products are shipped." A former employee claims the company shipped unordered products to customers at quarter end. Using the five steps, explain why this would overstate revenue and what you would expect to see in the next quarter's results.

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Figures done. Writing the Unit 2 overview (the opener appears once Chapter 3 exists), then building.

_[Claude used Bash]_

_[Claude used Bash]_

Running the fresh-reader test on Chapters 3 and 4 in parallel:

_[Claude used Agent]_

_[Claude used Agent]_

Two fresh readers are now testing Chapters 3 and 4. While they run, I'm checking the new pages visually.

_[Claude used Bash]_

_[Claude used Read]_

Chapters 3 and 4 are written, the math passes, and the pages look clean. The two fresh-reader tests are still running. When they come back, I'll fix what they find, rebuild, and send the Round 2a PDF, backup and report.

## Assistant

Chapter 4's reader test is back. No math errors, but it found 6 misleading wordings, 4 recall-only questions, missing definitions and a few filler lines. Applying the fixes while Chapter 3's test finishes.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf, Margin-and-Model-Book1-backup.zip**

Round 2a is done. The book is now 94 pages: front matter, Unit 1, the Unit 2 opener, and Chapters 3 and 4.

**What's new**
- **Chapter 3: The Income Statement: From Sales to Profit.** It follows a hardware distributor's income statement line by line, from total sales down to net income. The case reads a bakery's monthly statement, the exercise asks readers to find trends in a café's quarterly results, and there are two charts.
- **Chapter 4: When Money Counts: Cash Basis and Accrual Basis.** It covers the two ways of timing revenue and costs and the official rules for when revenue counts. The case shows Maria's quarter both ways: a $200 loss under one method and a $2,300 profit under the other. The exercise converts a month of a contractor's records from one method to the other, and there are two charts.

**What was checked**
- **Math:** every number is checked in code, and all earlier chapters still pass.
- **Facts:** I checked these against official sources:
  - **IRS Publication 538:** the cash and accrual methods, which businesses can't use the cash method, and the Form 3115 rule for switching methods. No dollar thresholds are printed.
  - **FASB's revenue rules (ASC 606):** the five steps for deciding when revenue counts.
- **Writing:** I ran the humanizer pass and the fresh-reader test on both chapters.

**What the reader tests found, all fixed**
- **Tax rates you could work out:** in several examples you could divide the tax by the profit and get a rate. One example came out to exactly 21%, the current federal corporate rate. All the tax amounts are now uneven, so no rate can be worked out.
- **Legal setup:** the bakery was described as a one-owner company taxed as a partnership, which isn't possible. It's now correctly a single-owner LLC.
- **Accounting rules:**
  - U.S. accounting rules usually count a gain from selling equipment as part of operating income. The text now explains that.
  - A statement about how sorting costs changes profit was partly wrong.
  - The description of the tax-shelter exception was misleading.
  - One example read backwards.
- **A double-counted cost:** a bakery question counted labor twice. It's rebuilt so the numbers are consistent.
- **Questions:** eight recall-only questions were replaced with applied, multi-step ones.
- **Clarity:** I added definitions for terms used too early (operating margin, fixed costs, shares outstanding, restructuring charge) and cut 10 filler lines.

The newest PDF is the one to keep, and the backup file is updated. Next is Round 2b: Chapters 5 to 7 (costs, the three kinds of profit, break-even) and the Unit 2 Review. Say go when ready.

## Human

go

## Assistant

Round 2b gets split for precision too:
- **Round 2b:** Chapter 5 (costs) and Chapter 6 (the three kinds of profit).
- **Round 2c:** Chapter 7 (break-even) and the Unit 2 Review.

Starting with Chapter 5. Its example numbers get checked in code first.

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used Bash]_

All Chapter 5 numbers verified. Writing Chapter 5.

**Claude created `ch05.md`**

```markdown
@chapter 5 | Costs: Fixed, Variable, Direct and Overhead
@unit 2
@intro
The income statement groups costs by what they are for: goods sold, selling, administration. Managers need a second way of grouping them: by how they behave when the business gets busier or quieter. Some costs rise with every sale. Others stay the same whether the business sells a little or a lot. Knowing which is which lets you predict profit at a different level of sales, price a product sensibly and judge whether a part of the business is worth keeping.

This chapter sorts costs four ways: fixed, variable, mixed, and direct versus overhead. It then shows how cost per unit changes with volume and what happens to costs as a business grows. The main example is Hearth Bakery from chapter 3. The tools here lead straight into margins in chapter 6 and break-even in chapter 7.
@endintro

By the end of this chapter you will be able to:

- classify a business's costs as fixed, variable or mixed;
- split a mixed cost into its fixed and variable parts;
- separate direct costs from overhead and explain how overhead allocation can mislead;
- calculate variable cost per unit and full cost per unit at different volumes;
- explain step costs, the relevant range and economies of scale;
- rebuild an income statement by cost behavior to predict profit at a new sales level.

## 5.1 Fixed Costs

::: box kq
Which costs stay the same when sales rise or fall, and why does that matter for profit?
:::

A **fixed cost** stays the same in total over a period, whatever the level of sales, within a normal range of activity. Rent is the standard example. Hearth Bakery pays $6,500 a month for its shop and kitchen whether it sells 4,000 loaves or 8,000.

### Hearth's Fixed Costs

Table 5.1 lists Hearth's fixed costs for March. Most come straight from the income statement in chapter 3.

::table Table 5.1 | Hearth Bakery: fixed costs for March
cols: l | n
head: | Amount
row: Counter and delivery staff (scheduled hours) | $12,800
row: Baking staff (scheduled hours) | $7,320
row: Rent | $6,500
row: Depreciation on ovens and fit-out | $1,250
row: Marketing | $900
row: Insurance | $650
row: Accounting and software | $600
row: Repairs | $450
total: Total fixed costs | $30,470
src: Source: Hearth Bakery, a fictional business. Utilities, a mixed cost, are covered in 5.3.
::end

Notice that baking staff wages appear here even though chapter 3 placed them in cost of goods sold. The two groupings answer different questions. The income statement asks what a cost is *for*: baking staff make the product, so their wages are part of the cost of goods sold. Cost behavior asks how a cost *moves*: Rosa schedules the same baking shifts each week whether the shop has a busy or a slow week, so in the short run those wages behave as a fixed cost. The same dollar can be a product cost on the income statement and a fixed cost in a planning model.

### Why Fixed Costs Matter

Fixed costs must be paid before the business earns any profit. In a slow month, every dollar of fixed cost still comes due. In a busy month, the same fixed costs are spread over more sales, so profit rises faster than sales. Chapter 3 saw this at Northgate: operating expenses fell as a share of sales because rent and office salaries grew more slowly than sales.

### Fixed Is Not Forever

"Fixed" describes behavior over a period and a range of activity. Rent is fixed for the term of a lease, but the landlord can raise it at renewal. Staff hours are fixed only as long as the owner keeps the same schedule. Over a long enough period, almost every cost can change. Section 5.6 returns to this.

::: box cyu
1. A dental practice pays $9,000 a month in rent, $3,500 for equipment leases and $14,000 in salaries for two hygienists who work fixed hours. In a slow month, patient visits fall 20%. What happens to these costs in total, and to the cost per patient visit?
2. Rosa says, "Baking wages are in cost of goods sold, so they must be variable." Explain why she is mixing up two different ways of grouping costs.
:::

::: box terms
<dl><dt>Fixed cost</dt> <dd>A cost that stays the same in total over a period, within a normal range of activity, whatever the level of sales.</dd></dl>
:::

## 5.2 Variable Costs

::: box kq
Which costs rise and fall with sales, and how do you measure them per unit and as a share of sales?
:::

A **variable cost** changes in total in direct proportion to activity. If sales double, the cost roughly doubles. Ingredients are the clearest example at a bakery: each loaf needs its flour, salt and starter, so more loaves mean more ingredients.

### Hearth's Variable Costs

In March, Hearth's variable costs were ingredients ($15,250), packaging ($1,830) and card processing fees ($1,350), which are charged as a percentage of each card sale. Together they total $18,430, or 30.2% of net sales of $61,000. That percentage is the **variable cost ratio**. As long as prices and recipes stay the same, Rosa can expect about 30 cents of every sales dollar to go to variable costs.

### Variable Cost Per Unit

For a single product, variable cost is easiest to see per unit. Hearth's sourdough loaf sells for $8.00. Its variable costs are:

::table Table 5.2 | Variable cost of one sourdough loaf
cols: l | n
head: | Per loaf
row: Flour, starter and other ingredients | $1.40
row: Bag and label | $0.12
row: Card processing fee (average) | $0.18
total: Variable cost per loaf | $1.70
src: Source: Hearth Bakery, a fictional business.
::end

Each loaf sold adds $8.00 of revenue and $1.70 of variable cost, leaving $6.30. That $6.30 is the loaf's **contribution margin**: the amount each sale contributes toward fixed costs and then profit. Chapter 7 builds on this idea to find the break-even point.

### Variable Costs in Other Businesses

What counts as variable depends on the business. For a retailer, it is mainly the cost of the goods sold. For a restaurant, food and packaging. For a delivery company, fuel and driver pay per delivery. For a software company, variable costs per customer are often small, such as hosting and payment fees, which is one reason software businesses can earn high margins once they cover their fixed costs. Sales commissions paid as a percentage of each sale are variable in almost any business.

::: box cyu
1. A print shop's variable cost is $0.035 per page for paper and toner and $0.015 per page for machine wear charged by the leasing company. It charges $0.12 per page. What is the contribution margin per page and per 10,000-page job?
2. Hearth's flour supplier raises prices so that ingredients for a sourdough loaf rise from $1.40 to $1.70. What is the new contribution margin per loaf, and by what percentage has it fallen?
3. A consultant says her business has "no variable costs." Name two costs that might be variable for a consulting firm that bills by the hour.
:::

::: box terms
<dl><dt>Variable cost</dt> <dd>A cost that changes in total in proportion to sales or activity.</dd>
<dt>Variable cost ratio</dt> <dd>Variable costs as a percentage of net sales.</dd>
<dt>Contribution margin</dt> <dd>Price minus variable cost per unit; the amount each sale contributes toward fixed costs and profit.</dd></dl>
:::

## 5.3 Mixed Costs

::: box kq
How do you handle a cost that is partly fixed and partly variable?
:::

A **mixed cost** has a fixed part that is owed regardless of activity and a variable part that rises with activity. A phone plan with a monthly base fee plus charges for extra use is mixed. So is a salesperson paid a base salary plus commission.

### Hearth's Utilities

Hearth's utilities bill is mixed. Part covers lighting, refrigeration and heating the shop, which run whether or not the ovens are busy. The rest depends on how many hours the ovens run. Rosa's bills for two months show:

::table Table 5.3 | Hearth Bakery: utilities and oven hours
cols: l | n | n
head: | January | March
row: Oven hours | 1,050 | 1,300
row: Utilities bill | $1,780 | $2,100
src: Source: Hearth Bakery, a fictional business.
::end

### Splitting a Mixed Cost: The High-Low Method

The **high-low method** uses the months with the highest and lowest activity to estimate the two parts.

**Step 1: find the variable rate.** Divide the change in cost by the change in activity: ($2,100 &minus; $1,780) &divide; (1,300 &minus; 1,050) = $320 &divide; 250 = $1.28 per oven hour.

**Step 2: find the fixed part.** Take either month's bill and subtract the variable part: $2,100 &minus; ($1.28 &times; 1,300) = $2,100 &minus; $1,664 = $436. Check with January: $1,780 &minus; ($1.28 &times; 1,050) = $436.

Hearth's utilities are therefore about $436 a month plus $1.28 per oven hour. Figure 5.1 shows the line that formula describes.

::figure fig5_1

### Limits of the Method

The high-low method uses only two data points, so one unusual month can distort it. A cold January with high heating costs would make the fixed part look larger than it is. With a year of data, a spreadsheet can fit a line through all the months, a method called *regression*, which gives a more reliable estimate. For planning, though, high-low is often close enough, and it is quick to explain to anyone.

### Hearth's March, Sorted by Behavior

With utilities split, every March cost has a behavior. Table 5.4 rebuilds March's operating income by behavior instead of by function. It reaches the same $10,000 of operating income as the income statement in chapter 3.

::table Table 5.4 | Hearth Bakery: March sorted by cost behavior
cols: l | n | n
head: | | Amount
row: Net sales | | $61,000
ind: Variable costs (ingredients, packaging, card fees) | $18,430 |
ind: Variable part of utilities ($1.28 &times; 1,300 hours) | $1,664 |
sub: Total variable costs | | $20,094
sub: Contribution margin | | $40,906
ind: Fixed costs (Table 5.1) | $30,470 |
ind: Fixed part of utilities | $436 |
sub: Total fixed costs | | $30,906
total: Operating income | | $10,000
src: Source: Hearth Bakery, a fictional business. Matches Table 3.5.
::end

This layout, with a contribution margin subtotal, is called a **contribution format** income statement. Managers use it for planning because it shows directly what happens to profit when sales change.

::: box cyu
1. A delivery company's vehicle costs were $18,400 in a month with 32,000 miles and $14,200 in a month with 20,000 miles. Use the high-low method to estimate the cost per mile and the fixed monthly cost.
2. A salesperson earns $3,000 a month plus 5% of sales. Write the formula for her monthly pay and calculate it at sales of $40,000 and $90,000.
3. Using Table 5.4, explain why Hearth's contribution margin ($40,906) is a more useful planning figure than its gross profit ($36,600) from chapter 3.
:::

::: box terms
<dl><dt>Mixed cost</dt> <dd>A cost with a fixed part and a variable part.</dd>
<dt>High-low method</dt> <dd>Estimating the fixed and variable parts of a mixed cost from the periods with the highest and lowest activity.</dd>
<dt>Contribution format income statement</dt> <dd>An income statement that subtracts variable costs first to show contribution margin, then fixed costs.</dd></dl>
:::

## 5.4 Direct Costs and Overhead

::: box kq
Which costs belong to a particular product or part of the business, which are shared, and how can sharing them out mislead?
:::

A second way to sort costs asks whether a cost can be traced to one product, customer, location or department. A **direct cost** can be traced: it exists because of that part of the business and would disappear without it. **Overhead** (also called an *indirect cost*) is shared: it supports several parts of the business and cannot be traced to any one of them without making an assumption.

Direct and overhead are not the same as variable and fixed. A store manager's salary is fixed but direct to that store. A business's accounting software is fixed and overhead. Ingredients are variable and direct to the product that uses them.

### Hearth's Two Channels

Hearth sells through two **channels**: its own shop and wholesale deliveries to cafés. In March the shop brought in $43,000 of net sales and wholesale $18,000. Some costs belong clearly to one channel: the ingredients, packaging and card fees for each channel's sales, counter staff for the shop and the delivery driver for wholesale. Everything else, such as rent, the bakers, the ovens, utilities and insurance, is shared overhead.

::table Table 5.5 | Hearth Bakery: March results by channel, before sharing overhead
cols: l | n | n | n
head: | Shop | Wholesale | Total
row: Net sales | $43,000 | $18,000 | $61,000
row: Variable costs | &minus;$12,600 | &minus;$5,830 | &minus;$18,430
row: Direct staff (counter; delivery) | &minus;$9,600 | &minus;$3,200 | &minus;$12,800
sub: Channel contribution | $20,800 | $8,970 | $29,770
row: Shared overhead | | | &minus;$19,770
total: Operating income | | | $10,000
src: Source: Hearth Bakery, a fictional business.
::end

### Allocation Changes the Picture

Rosa's bookkeeper wants a profit figure for each channel, so she **allocates** the $19,770 of overhead: she shares it out using a rule. The rule chosen changes the answer a great deal.

::table Table 5.6 | Wholesale channel profit under two allocation rules
cols: l | n | n
head: | By share of sales | By share of oven hours
row: Wholesale share of overhead | 29.5% | 45.0%
row: Overhead allocated to wholesale | $5,834 | $8,897
row: Wholesale channel contribution | $8,970 | $8,970
total: Wholesale "profit" after allocation | $3,136 | $73
src: Source: Hearth Bakery, a fictional business. Wholesale uses 45% of oven hours because café orders are large batches of bread.
::end

Allocated by sales, wholesale earns $3,136. Allocated by oven hours, it earns $73 and looks almost worthless. The bookkeeper suggests dropping wholesale.

Look at what would actually happen. If Hearth stopped wholesale, it would lose $18,000 of sales, $5,830 of variable costs and the $3,200 delivery driver: a net loss of $8,970 of channel contribution. The rent, bakers, ovens and insurance would remain. Hearth's operating income would fall from $10,000 to $20,800 &minus; $19,770 = $1,030.

The lesson is one of the most important in cost analysis: **when judging whether to keep or drop part of a business, compare the revenue you would lose with the costs that would actually go away.** Allocated overhead that would stay anyway does not belong in that decision. Allocation has legitimate uses, such as setting prices that cover all costs over time, but an allocated "loss" is not a reason, on its own, to close something that covers its direct costs.

::: box cyu
1. Using Table 5.5, what would Hearth's operating income be if it closed the shop and kept only wholesale, assuming all overhead remained?
2. A restaurant group allocates head-office costs to each location by sales. One location shows a $15,000 annual loss after a $60,000 allocation. Should the group close it? What would you want to know first?
3. Give one fixed cost that is direct to Hearth's wholesale channel and one variable cost that is direct to the shop.
:::

::: box terms
<dl><dt>Direct cost</dt> <dd>A cost that can be traced to one product, customer, location or department and would disappear without it.</dd>
<dt>Overhead</dt> <dd>A cost shared by several parts of the business. Also called indirect cost.</dd>
<dt>Allocation</dt> <dd>Sharing out overhead among parts of a business using a chosen rule.</dd>
<dt>Channel</dt> <dd>A route by which a business sells to customers, such as its own shop or wholesale.</dd></dl>
:::

## 5.5 Cost Per Unit

::: box kq
Why does the cost of making one unit depend on how many units you make?
:::

Owners often ask, "What does one of these cost us?" The answer depends on whether fixed costs are included and on volume.

### Variable Cost Per Unit and Full Cost Per Unit

**Variable cost per unit** stays the same at any volume. For Hearth's sourdough it is $1.70 a loaf.

**Full cost per unit** adds a share of fixed costs. Rosa runs a dedicated sourdough shift costing $2,400 a month and the depreciation on a mixer used only for sourdough, $100 a month: $2,500 of fixed costs that exist only because of the sourdough line. Spread over the loaves produced, the fixed cost per loaf changes with volume:

::table Table 5.7 | Sourdough cost per loaf at two volumes
cols: l | n | n
head: | 1,000 loaves a month | 2,000 loaves a month
row: Variable cost per loaf | $1.70 | $1.70
row: Fixed cost per loaf ($2,500 &divide; loaves) | $2.50 | $1.25
total: Full cost per loaf | $4.20 | $2.95
src: Source: Hearth Bakery, a fictional business. Shared bakery overhead is left out.
::end

At 1,000 loaves, each loaf costs $4.20. At 2,000 loaves, it costs $2.95. Nothing about the loaf has changed. The fixed costs are simply spread over more units. Figure 5.2 shows how fixed cost per loaf falls as volume rises.

::figure fig5_2

### The Cost Per Unit Trap

Because full cost per unit depends on volume, it can lead to bad decisions in two ways.

**Pricing in a slump.** If sales fall to 1,000 loaves and Rosa raises the price to cover a "cost" of $4.20, she may lose more customers, raise the cost per loaf further and repeat the cycle.

**Accepting special orders.** A café offers to buy 300 extra loaves a month at $4.00 each. Against a full cost of $4.20, the order looks like a loss. Against a variable cost of $1.70, each loaf contributes $2.30, or $690 a month, because the sourdough shift and mixer are already paid for. If the bakers have spare capacity and the order does not undercut Hearth's regular prices, it adds profit.

Both mistakes come from treating a fixed cost as if it rose with each unit. The rule: **for short-term decisions, compare price with variable cost; over the long run, prices must cover full cost.**

::: box cyu
1. A furniture maker has $48,000 a month of fixed workshop costs and a variable cost of $210 per table. What is the full cost per table at 200 tables a month and at 320 tables a month?
2. The same maker is offered a one-time order for 40 tables at $300 each. It has spare capacity. Should it accept, based on cost alone? What non-cost risks should it consider?
3. Explain why a manufacturer that bases its prices on full cost per unit might raise prices exactly when demand is weakest.
:::

::: box terms
<dl><dt>Variable cost per unit</dt> <dd>The variable cost of producing or selling one unit; constant at any volume.</dd>
<dt>Full cost per unit</dt> <dd>Variable cost per unit plus a share of fixed costs; falls as volume rises.</dd></dl>
:::

## 5.6 How Costs Change as a Business Grows

::: box kq
What happens to fixed and variable costs when a business grows beyond its current size?
:::

The cost behaviors in this chapter hold within a **relevant range**: the band of activity a business can handle with its current space, equipment and staff. Outside that range, the rules change.

### Step Costs

Many "fixed" costs are really **step costs**: fixed over a range of activity, then jumping to a new level. Hearth's two ovens and current baking staff can handle up to about $80,000 of monthly sales. Above that, Rosa would need to lease a larger oven and add a baker, raising fixed costs from about $30,900 to about $36,000 a month.

### Rosa's Planning Model

Rosa uses a simple model rounded from Table 5.4: variable costs are about 33% of net sales, and fixed costs are about $30,900 a month up to $80,000 of sales and about $36,000 above that.

::table Table 5.8 | Hearth Bakery: modeled monthly operating income at different sales levels
cols: n | n | n | n | n
head: Net sales | Variable costs (33%) | Contribution margin (67%) | Fixed costs | Operating income
row: $50,000 | $16,500 | $33,500 | $30,900 | $2,600
row: $61,000 | $20,130 | $40,870 | $30,900 | $9,970
row: $75,000 | $24,750 | $50,250 | $30,900 | $19,350
row: $80,000 | $26,400 | $53,600 | $30,900 | $22,700
row: $82,000 | $27,060 | $54,940 | $36,000 | $18,940
row: $90,000 | $29,700 | $60,300 | $36,000 | $24,300
src: Source: Hearth Bakery, a fictional business. The model gives $9,970 at $61,000 because of rounding; actual March operating income was $10,000.
::end

Three patterns stand out. First, between $50,000 and $80,000 of sales, operating income rises more than eight times while sales rise 60%, because fixed costs stay the same. Second, crossing $80,000 lowers profit: $82,000 of sales earns less than $80,000 did, because the step in fixed costs arrives before the extra sales to pay for it. Third, once sales climb well past the step, profit growth resumes. Rosa should add capacity only when she expects sales to stay comfortably above the new level.

### Economies of Scale

As a business grows, it can sometimes lower its costs per unit, not only by spreading fixed costs but also through better purchase prices, more efficient equipment and more specialized staff. These savings are called **economies of scale**. A bakery buying flour by the truckload pays less per pound than one buying by the bag.

Growth can also bring **diseconomies of scale**: more managers, more coordination, more waste. A bakery that adds a second location may find that its costs per loaf rise at first, because it is paying for two sets of rent and staff while each shop is still building sales.

### Operating Leverage

A business with high fixed costs and low variable costs has high **operating leverage**: each extra dollar of sales adds a lot of profit, and each lost dollar of sales removes a lot. Software companies and hotels tend to have high operating leverage. Businesses with mostly variable costs, such as a reseller paid on commission, have low operating leverage: profit moves more gently with sales. Neither is better. High operating leverage rewards growth and punishes declines. Chapter 6 measures its effect on margins, and chapter 7 measures how far sales can fall before a business loses money.

::: box cyu
1. Using Rosa's model, how much would operating income change if sales fell from $61,000 to $55,000? What percentage change in operating income is that?
2. Rosa expects sales of about $84,000 next month during a festival, then about $70,000 after. Should she lease the larger oven now? Use Table 5.8 to support your answer.
3. Two businesses each have $1 million of sales and $100,000 of operating income. Business A's costs are 80% fixed; Business B's are 80% variable. If sales fall 10%, which loses more profit, and roughly how much?
:::

::: box terms
<dl><dt>Relevant range</dt> <dd>The range of activity over which a business's cost behavior holds without new space, equipment or staff.</dd>
<dt>Step cost</dt> <dd>A cost that is fixed over a range of activity, then jumps to a new level.</dd>
<dt>Economies of scale</dt> <dd>Lower costs per unit that come from operating at a larger size.</dd>
<dt>Operating leverage</dt> <dd>The degree to which profit changes faster than sales because of fixed costs.</dd></dl>
:::

::: box bip long "A Food Truck's Cost Structure"
Jordan, the food truck owner from chapter 2, wants to understand why some months are so much better than others. Jordan's truck sells about 1,500 meals in a typical summer month at an average price of $14.

Jordan sorts the truck's costs by behavior:

::table Table 5.9 | Jordan's food truck: monthly costs by behavior
cols: l | n
head: | Amount
row: **Variable costs per meal** |
ind: Food and packaging | $4.90
ind: Card fees (3% of $14) | $0.42
ind: Propane and generator fuel, variable part | $0.40
sub: Variable cost per meal | $5.72
row: **Fixed costs per month** |
ind: Helper's wages (scheduled shifts) | $3,200
ind: Commissary kitchen rent | $1,400
ind: Truck depreciation | $417
ind: Insurance | $380
ind: Propane and fuel, fixed part | $300
ind: Loan interest | $250
ind: Phone and marketing | $223
ind: Permits and licenses | $210
ind: Point-of-sale software | $120
sub: Total fixed costs | $6,500
src: Source: Jordan's food truck, a fictional business. Interest is included here because Jordan is planning cash and profit together; on an income statement it would sit below operating income.
::end

Each meal contributes $14.00 &minus; $5.72 = $8.28 toward the $6,500 of fixed costs. At 1,500 meals, revenue is $21,000, variable costs are $8,580, and profit before tax is $5,920. In a slow month of 900 meals, the fixed costs are the same, and profit drops to $952.

Jordan has three ideas:

- **Raise the average price to $15.** Jordan worries that sales would fall.
- **Cut the helper's shifts** in slow months, turning part of a fixed cost into a cost that follows demand.
- **Book more catering events,** which bring large orders but, as chapter 2 showed, are often paid late.

**Questions**

1. Calculate profit at 1,200 meals a month. Why does profit fall faster than meals as volume drops?
2. If the price rises to $15 (card fees become $0.45), how many meals would Jordan need to sell to earn the same $5,920 profit as at 1,500 meals at $14? Round up to the nearest meal.
3. Jordan cuts the helper to $1,600 a month in slow months. What is profit at 900 meals now? What risk does this create for customer service?
4. Full cost per meal is $10.05 at 1,500 meals and $12.94 at 900 meals. A corporate client offers $11 a meal for a 200-meal order in a slow month. Should Jordan accept, based on cost? Explain using variable cost.
:::

::: box tla long "Sort Your Costs"
Choose a business you run or know well, and list at least ten of its monthly costs.

1. Mark each cost as fixed (F), variable (V) or mixed (M). For each variable cost, name what drives it: units sold, hours worked, miles driven, sales dollars.
2. For one mixed cost, find two months with different activity levels and use the high-low method to split it.
3. Mark each cost as direct (D) to one product, location or channel, or as overhead (O).
4. Total your fixed costs and estimate your variable cost ratio. Using these, rebuild one month in the contribution format of Table 5.4.
5. Using your numbers, estimate operating income if sales were 20% higher and 20% lower. Which way does profit move more, and why?
6. Identify one step cost the business would face if it grew by half. At what level of sales would it arrive?
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Fixed costs stay the same in total within a normal range of activity. They must be paid before any profit, and they make profit rise faster than sales when sales grow. (5.1)
- Variable costs change in proportion to activity. Price minus variable cost per unit is the contribution margin, the amount each sale adds toward fixed costs and profit. (5.2)
- Mixed costs have fixed and variable parts. The high-low method splits them using the highest and lowest activity periods. A contribution format income statement sorts costs by behavior for planning. (5.3)
- Direct costs can be traced to one product, channel or location; overhead is shared. Allocated overhead can make a profitable part of the business look unprofitable; decisions to keep or drop should compare lost revenue with costs that would actually go away. (5.4)
- Variable cost per unit is constant, but full cost per unit falls as volume rises. Short-term decisions compare price with variable cost; long-run prices must cover full cost. (5.5)
- Costs behave predictably only within a relevant range. Step costs, economies and diseconomies of scale, and operating leverage shape what happens to profit as a business grows. (5.6)

</div>

### Multiple-Choice Questions

::mcq
1. A gym's monthly costs include rent, front-desk wages for fixed shifts, towel laundry charged per member visit, and card fees on each payment. Which are variable?
   a) Rent and front-desk wages
   b) Laundry and card fees
   c) Rent and card fees
   d) All four
2. A company's shipping costs were $41,000 in a month with 9,000 orders and $29,000 in a month with 5,000 orders. Using the high-low method, what is the fixed monthly part?
   a) $14,000
   b) $8,000
   c) $3,000
   d) $11,000
3. A product sells for $45 and has a variable cost of $18 per unit. What is its contribution margin per unit, and its contribution margin as a percentage of price?
   a) $27 and 60%
   b) $18 and 40%
   c) $27 and 40%
   d) $45 and 100%
4. A business has fixed costs of $90,000 a month. At 6,000 units the fixed cost per unit is $15. What is it at 9,000 units?
   a) $15
   b) $22.50
   c) $10
   d) $9
5. A retailer is considering closing a store that shows a $20,000 annual loss after $50,000 of allocated head-office costs. If the store closes, head-office costs will not change. What happens to the company's total operating income?
   a) It rises by $20,000.
   b) It falls by $30,000.
   c) It does not change.
   d) It falls by $50,000.
6. Which statement about a store manager's salary at one of several locations is correct?
   a) It is variable and direct.
   b) It is fixed and overhead.
   c) It is fixed and direct to that store.
   d) It is variable and overhead.
7. A factory has spare capacity. A customer offers $62 a unit for a one-time order. Variable cost is $48 per unit; full cost, including fixed overhead, is $70. On cost grounds alone, what should the factory do?
   a) Reject, because $62 is below full cost.
   b) Accept, because each unit adds $14 toward fixed costs and profit.
   c) Reject, because fixed costs will rise.
   d) Accept only if the price covers full cost plus 10%.
8. A bakery's fixed costs rise from $30,900 to $36,000 when sales exceed $80,000 a month. Its contribution margin ratio is 67%. Compared with sales of $80,000, operating income at $82,000 is:
   a) higher by $1,340
   b) lower by $3,760
   c) higher by $5,100
   d) the same
9. Which business is likely to have the highest operating leverage?
   a) A staffing agency that pays workers only for hours billed
   b) A software company with large development costs and small costs per customer
   c) A reseller paid entirely on commission
   d) A consultant who subcontracts all work
10. A mixed cost was estimated with the high-low method using one unusually cold January. What is the most likely problem?
    a) The variable rate will be exactly right.
    b) The estimate will ignore fixed costs.
    c) The estimates of the fixed part and variable rate may be distorted by one unusual month.
    d) The method cannot be used for utilities.
::end

### Short-Answer Questions

1. Rosa's bookkeeper insists that the wholesale channel "barely breaks even" and should be closed. Using Tables 5.5 and 5.6, write a short reply explaining what would happen to operating income and why allocation misled the bookkeeper.
2. A furniture maker prices every product at full cost per unit plus 25%. Sales fall by a third in a recession. Explain, with a numerical example of your own, what this pricing rule will do to its prices and why that may make the problem worse.
3. Using Rosa's planning model, explain to Rosa why her profit at $82,000 of sales would be lower than at $80,000, and recommend a sales level she should be confident of reaching before adding the new oven and baker.

```

_[Claude used Bash]_

Now the Chapter 5 figures.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Chapter 5 is done. Next, Chapter 6's numbers checked in code.

_[Claude used Bash]_

Chapter 6 numbers verified. Writing Chapter 6.

**Claude created `ch06.md`**

```markdown
@chapter 6 | Gross, Operating and Net Profit
@unit 2
@intro
A profit figure on its own says little. Northgate Supply's $112,000 of operating income would be excellent for a corner shop and poor for a company with $50 million of sales. To judge profit, you need to compare it with the sales that produced it. That comparison is a **margin**: profit as a percentage of net sales.

This chapter measures profit at three levels: gross, operating and net. Each level has its own margin and tells you something different about how a business makes money. You will learn how to compare margins fairly across businesses, what pushes each margin up or down, and which levers a business can pull to improve them.
@endintro

By the end of this chapter you will be able to:

- calculate gross margin, operating margin and net margin;
- explain what each margin reveals and what it hides;
- explain EBIT and EBITDA and when to be careful with them;
- compare margins across businesses and periods fairly;
- separate the effects of price, volume, mix and costs on each margin;
- evaluate practical ways to improve margins and their risks.

## 6.1 Gross Profit and Gross Margin

::: box kq
What does gross margin measure, and what makes it different from one business to another?
:::

**Gross profit** is net sales minus cost of goods sold, as chapter 3 explained. **Gross margin** expresses it as a share of net sales:

::formula Gross margin = Gross profit &divide; Net sales

Northgate Supply's gross margin is $792,000 &divide; $2,400,000 = 33.0%. Hearth Bakery's March gross margin is $36,600 &divide; $61,000 = 60.0%.

### What Gross Margin Tells You

Gross margin measures how much the business keeps from each sales dollar after paying for the product itself. It reflects two things: the price customers pay and the cost of what they buy. A high gross margin means customers value the product well above its direct cost. A low gross margin means the business adds less on top of what it pays, and it must sell in volume to cover its other costs.

### Why Gross Margins Differ So Much

Hearth's gross margin is nearly twice Northgate's, and neither is wrong. Northgate resells hardware made by others. Its customers can compare prices across distributors, and it adds value mainly through stock, delivery and credit. Hearth turns cheap ingredients into fresh bread and pastries that customers cannot buy elsewhere in quite the same form, and much of its labor is spent making the product. Different business models produce different gross margins.

For that reason, a gross margin is most useful in two comparisons: with the same business in other periods, and with similar businesses. A distributor whose gross margin falls from 34% to 33%, as Northgate's did over three years, has a real issue. A distributor whose gross margin is lower than a bakery's does not.

### What Gross Margin Hides

Gross margin says nothing about the costs below it. A business can have a high gross margin and still lose money if its rent, staff and marketing are too large. It also depends on how the business classifies costs, as chapter 3 warned: moving warehouse wages into or out of cost of goods sold changes gross margin without changing anything real.

::: box cyu
1. A furniture retailer sells a table for $1,200 that it buys for $660. What is its gross margin on the table? If it offers a 15% discount, what is the gross margin on the discounted sale?
2. Two clothing stores have gross margins of 52% and 38%. List two possible explanations other than one store being better run.
3. Northgate's gross margin fell one percentage point over two years. On Year 3 sales of $2.4 million, how many dollars of gross profit does one point represent, and what share of Year 3 operating income is that?
:::

::: box terms
<dl><dt>Margin</dt> <dd>A profit figure expressed as a percentage of net sales.</dd>
<dt>Gross margin</dt> <dd>Gross profit divided by net sales.</dd>
<dt>Percentage point</dt> <dd>The arithmetic difference between two percentages: a fall from 34% to 33% is one percentage point.</dd></dl>
:::

## 6.2 Operating Profit and Operating Margin

::: box kq
What does operating margin show about the core business, and how do EBIT and EBITDA relate to it?
:::

**Operating profit**, or operating income, is gross profit minus operating expenses. **Operating margin** is operating profit as a share of net sales:

::formula Operating margin = Operating income &divide; Net sales

Northgate's operating margin is $112,000 &divide; $2,400,000 = 4.7%. Hearth's March operating margin is $10,000 &divide; $61,000 = 16.4%.

### What Operating Margin Tells You

Operating margin shows how much of each sales dollar the business keeps after paying for its products and for running the business, before financing and taxes. It is the best margin for judging how well managers run day-to-day operations, because it includes every operating cost but leaves out decisions about borrowing and tax structure.

The gap between gross margin and operating margin shows how heavy the business's operating costs are. Northgate keeps 33.0 cents of each sales dollar after buying goods, then spends 28.3 cents running the business. Hearth keeps 60.0 cents and spends 43.6 cents. Hearth's operating costs are much heavier relative to sales, but its gross margin more than covers them.

### EBIT

**EBIT** stands for *earnings before interest and taxes*. For most businesses it is close to operating income. The difference is that EBIT usually includes other income and expenses that are not interest, such as Northgate's $3,000 gain on its truck sale. Analysts use EBIT to compare businesses with different amounts of debt. When you see EBIT in a report, check how it was calculated, because companies define it in slightly different ways.

### EBITDA

**EBITDA** stands for *earnings before interest, taxes, depreciation and amortization*. It adds depreciation and amortization (the equivalent of depreciation for intangible assets, covered in chapter 9) back to operating income or EBIT. Northgate's depreciation is $30,000 in general and administrative expenses plus $12,000 on its delivery trucks, included in delivery costs: $42,000 in all. Its EBITDA is about $112,000 + $42,000 = $154,000, an EBITDA margin of 6.4%.

EBITDA is popular with lenders and buyers of businesses because it approximates the cash the operations produce before spending on equipment. It has a serious weakness: depreciation is a real cost. Trucks, ovens and computers wear out and must be replaced. A business that reports a healthy EBITDA but must spend heavily on equipment every year may have little cash left. Treat EBITDA as one view of the business, never as profit.

::: box cyu
1. A restaurant has net sales of $1.8 million, gross profit of $1.17 million and operating income of $108,000. Calculate its gross margin and operating margin. How many cents of each sales dollar go to operating expenses?
2. A company highlights EBITDA of $5 million in its investor presentation. Its depreciation is $4.5 million a year, and it spends about that much each year replacing equipment. What would you tell a friend considering an investment?
3. Northgate's EBIT includes the $3,000 gain on the truck sale. Why might an analyst want to remove it before comparing Northgate's EBIT with another distributor's?
:::

::: box terms
<dl><dt>Operating margin</dt> <dd>Operating income divided by net sales.</dd>
<dt>EBIT</dt> <dd>Earnings before interest and taxes; close to operating income, but usually including other non-interest items.</dd>
<dt>EBITDA</dt> <dd>Earnings before interest, taxes, depreciation and amortization.</dd>
<dt>Amortization</dt> <dd>Spreading the cost of an intangible asset, such as a purchased patent, over its useful life.</dd></dl>
:::

## 6.3 Net Profit and Net Margin

::: box kq
What does net margin add to the picture, and why must it be read with care?
:::

**Net margin** is net income as a share of net sales:

::formula Net margin = Net income &divide; Net sales

Northgate's net margin is $75,370 &divide; $2,400,000 = 3.1%. Hearth's March net margin is $9,730 &divide; $61,000 = 16.0%.

### What Net Margin Adds

Net margin is the share of each sales dollar that belongs to the owners after every cost: the product, the operations, interest, one-time items and, for a corporation, income tax. It is the figure owners and investors ultimately care about, because it is what the business earns for them.

The gap between operating margin and net margin shows the effect of financing and taxes. Northgate's operating margin of 4.7% becomes a net margin of 3.1%: interest and other items take 0.5 points, and income tax takes 1.0 point. A business with heavy debt can have a strong operating margin and a weak net margin, because interest consumes much of its operating profit.

### Reading Net Margin With Care

Three cautions apply.

**Business structure.** As chapter 3 explained, a C corporation's net income is after its own income tax, while a pass-through business such as Hearth shows no income tax because its owner pays it personally. Hearth's 16.0% net margin is before Rosa's personal tax; Northgate's 3.1% is after the company's tax. Comparing them directly is misleading.

**Owner pay.** A sole proprietor's own pay is not an expense; it comes out of profit. A corporation's payroll includes its owner-managers' salaries. A small business that seems to earn a high net margin may simply be paying its owner nothing on the income statement.

**One-time items.** A large gain or loss can swing net margin in a single year. Look at operating margin alongside net margin, and read the description of any unusual item.

Figure 6.1 compares the three margins for Northgate and Hearth.

::figure fig6_1

::: box cyu
1. A company has net sales of $8 million, operating income of $640,000, interest expense of $280,000 and income tax expense of $79,000. Calculate operating margin and net margin. What explains most of the gap?
2. A sole proprietor's landscaping business shows a 30% net margin on $250,000 of revenue. The owner works 60 hours a week and pays herself nothing through payroll. What would you adjust before comparing her net margin with a corporation's?
3. Why might a business with a 12% operating margin and a 2% net margin worry its lender more than one with a 6% operating margin and a 4% net margin?
:::

::: box terms
<dl><dt>Net margin</dt> <dd>Net income divided by net sales.</dd></dl>
:::

## 6.4 Comparing Margins Across Businesses

::: box kq
When is it fair to compare one business's margins with another's, and what must you check first?
:::

Margins invite comparison, and comparisons can mislead. Table 6.1 shows four fictional businesses with roughly similar operating margins built in very different ways.

::table Table 6.1 | Four business models, four margin profiles
cols: l | n | n | n | l
head: Business | Gross margin | Operating margin | Net margin | How it makes money
row: Corner grocery | 28% | 4% | 3% | High volume, low markup on goods bought from suppliers
row: Northgate Supply (distributor) | 33.0% | 4.7% | 3.1% | Volume, stock availability and delivery
row: Hearth Bakery | 60.0% | 16.4% | 16.0% | Makes its own product; heavy staff and rent costs
row: Ledgerly, a small software firm | 82% | 14% | 10% | Low cost per customer; heavy spending on developers and sales
src: Source: Fictional examples. Real margins vary widely within every industry.
::end

The grocery and the software firm differ by more than 50 points of gross margin, yet their operating margins are far closer. High gross margins often come with high operating costs: the software firm pays developers and salespeople, and the bakery pays bakers and counter staff. Low gross margins often come with lean operations and large volume.

### Five Checks Before Comparing

1. **Same industry and business model.** A bakery-café and a wholesale bakery are both bakeries but have different margin structures.
2. **Similar size.** Larger businesses often have economies of scale (chapter 5) and different cost structures.
3. **Same period length and season.** Compare a full year with a full year, or March with March.
4. **Same classification.** Check that costs are grouped the same way, especially between cost of goods sold and operating expenses.
5. **Same treatment of owners and taxes.** Adjust for owner pay and for C corporation versus pass-through taxes before comparing net margins.

### Where to Find Comparisons

For public companies, margins can be calculated from the annual reports filed with the SEC and available free on its EDGAR website; chapter 15 shows how. Industry associations, trade publications and some banks publish average margins for small businesses by industry. When using any average, read how it was built: which businesses were included, how large they were, and how the figures were defined.

::: box cyu
1. A friend says software companies are "better businesses" than grocery stores because their gross margins are higher. Using Table 6.1, explain what this misses.
2. A small consulting firm owned by two partners reports a 25% net margin; a public consulting company reports 9%. List the checks you would apply before concluding the small firm is more profitable.
3. Name one reason a bakery with two shops might have a higher operating margin than a bakery with one shop, and one reason it might have a lower one.
:::

::: box terms
<dl><dt>Business model</dt> <dd>How a business makes money: what it sells, to whom, at what price and with what kind of costs.</dd></dl>
:::

## 6.5 What Moves Each Margin

::: box kq
Which changes in a business push each margin up or down, and by how much?
:::

Each margin responds to different forces. Understanding which force is at work is the first step in any margin analysis.

### Forces on Gross Margin

**Price.** Raising prices with no change in the cost of goods raises gross margin directly. Discounts lower it.

**Cost of goods.** Supplier price increases, freight costs, waste and spoilage all raise cost of goods sold and lower gross margin.

**Mix.** Most businesses sell several products with different margins. A shift in the **sales mix** toward higher-margin products raises the overall gross margin even if no price or cost changes. Hearth's bread earns a 70% gross margin and its cakes 41%. In March, bread sales were $40,000 and cake sales $21,000. If $5,000 of sales shifted from cakes to bread, Hearth's overall gross margin would rise from 60.0% to about 62.4% with no change in prices or costs.

### Forces on Operating Margin

Everything that moves gross margin moves operating margin too. In addition:

**Volume and fixed costs.** Because many operating costs are fixed (chapter 5), more sales spread them further and raise operating margin; fewer sales do the reverse. This is operating leverage at work.

**Operating cost changes.** A rent increase, a new hire or a marketing campaign changes operating margin directly.

### Price Versus Volume

A small price change usually moves profit more than the same percentage change in volume. Table 6.2 compares two ways Northgate could grow sales by 2%, assuming operating expenses stay the same.

::table Table 6.2 | Northgate Supply: a 2% price increase versus a 2% volume increase
cols: l | n | n | n
head: | Year 3 actual | 2% higher prices | 2% more volume
row: Net sales | $2,400,000 | $2,448,000 | $2,448,000
row: Cost of goods sold | $1,608,000 | $1,608,000 | $1,640,160
sub: Gross profit | $792,000 | $840,000 | $807,840
row: Operating expenses | $680,000 | $680,000 | $680,000
sub: Operating income | $112,000 | $160,000 | $127,840
total: Operating margin | 4.7% | 6.5% | 5.2%
src: Source: Northgate Supply, a fictional business. Assumes customers buy the same quantity at the higher price, and operating expenses do not change.
::end

A 2% price increase, if customers accept it, adds $48,000 of operating income, a 42.9% rise, because every extra dollar falls straight to profit. A 2% volume increase adds $15,840, a 14.1% rise, because the extra goods must be bought. Figure 6.2 shows the comparison.

::figure fig6_2

The same arithmetic works in reverse, and it is why discounting is dangerous for low-margin businesses. If Northgate cut prices 2%, its gross margin would fall to about 31.6%, and it would need about 6.5% more volume just to earn the same gross profit.

### Forces on Net Margin

Everything above, plus **interest** (which rises with debt and interest rates), **income taxes** for corporations, and **one-time items**.

::: box cyu
1. Hearth raises the price of all bread by 5% and loses no customers. Bread sales were $40,000 with cost of goods sold of $12,000. What are the new bread sales, bread gross profit and overall gross margin, if cakes are unchanged?
2. A retailer's gross margin fell two points while its sales mix stayed the same and its suppliers did not raise prices. What else could explain the fall?
3. Using Table 6.2, explain to Northgate's sales manager why a 2% discount to win business would need much more than 2% extra volume to pay for itself.
:::

::: box terms
<dl><dt>Sales mix</dt> <dd>The proportions of different products or services in total sales.</dd></dl>
:::

## 6.6 Ways to Improve Margins

::: box kq
What can a business do to improve its margins, and what are the risks of each approach?
:::

There are only a few levers, and each has a cost or a risk.

### Levers on Gross Margin

- **Pricing.** Raise prices where customers value the product, remove unprofitable discounts, and charge for extras such as delivery or rush orders. *Risk:* lost customers if competitors do not follow.
- **Purchasing.** Negotiate with suppliers, buy in larger quantities, consolidate suppliers or switch to equivalent materials. *Risk:* lower quality, or cash tied up in larger stock (chapter 12).
- **Waste and shrinkage.** Reduce spoilage, theft, breakage and production errors. *Risk:* few, but it needs steady management attention.
- **Mix.** Promote higher-margin products, train staff to suggest them, or drop products that earn too little. *Risk:* low-margin products sometimes bring in customers who then buy other things.

### Levers on Operating Margin

- **Productivity.** Get more sales from the same staff, space and equipment: better scheduling, better layout, simple automation.
- **Overhead control.** Review recurring costs such as subscriptions, insurance, rent and professional fees at least once a year.
- **Growth within the relevant range.** Selling more while fixed costs stay flat raises operating margin, as long as the extra sales do not need a new step of fixed costs (chapter 5).

*Risk:* cutting operating costs too far can damage service, staff morale or the business's ability to grow.

### Levers on Net Margin

- **Financing costs.** Refinance expensive debt, pay down high-interest balances, or avoid borrowing for things the business can fund from operations.
- **Tax planning** with a qualified accountant, within the law.

### Choosing the Right Lever

Start with the margin that has moved. If gross margin fell, look at prices, costs of goods and mix. If gross margin held but operating margin fell, look at operating costs and volume. If operating margin held but net margin fell, look at interest, taxes and one-time items. Margin analysis tells you where to look; it does not tell you what to do. That still takes knowledge of the customers, the competition and the people in the business.

::: box cyu
1. A coffee roaster's gross margin is steady at 48%, but its operating margin fell from 11% to 6% over a year in which sales were flat. Which lever would you examine first, and what specific costs would you review?
2. A gift shop wants to raise its gross margin. The owner proposes stopping a popular low-margin greeting card line. What should she find out before deciding?
3. A business can either cut $30,000 of annual overhead or raise prices 1% on $2 million of sales with no loss of customers. Which adds more operating income, and what risks come with each?
:::

::: box terms
<dl><dt>Shrinkage</dt> <dd>Loss of inventory through theft, damage, spoilage or recording errors.</dd></dl>
:::

::: box bip long "Two Shops, Same Sales, Different Profits"
Two garden and hardware shops in neighboring towns each had $800,000 of net sales last year. Both are pass-through businesses, so neither records income tax. Their owners meet at a trade show and compare results.

::table Table 6.3 | Two shops with the same sales
cols: l | n | n
head: | Greenway Garden Center | ValueYard Supply
row: Net sales | $800,000 | $800,000
row: Gross profit | $360,000 | $240,000
row: Operating expenses | $304,000 | $208,000
sub: Operating income | $56,000 | $32,000
row: Interest expense | $4,000 | $16,000
total: Income before taxes | $52,000 | $16,000
src: Source: Fictional examples.
::end

Greenway sells plants, garden design services and premium tools. Its staff are experienced gardeners who give advice, and it charges for delivery and planting. ValueYard competes on price with large chains. It carries basic hardware and seasonal goods, has a small staff and financed its building expansion with a bank loan.

**Questions**

1. Calculate gross margin, operating margin and pretax margin for each shop. Where does each shop's profit advantage or disadvantage come from?
2. ValueYard's owner wants to match Greenway's profit. Using the levers in 6.6, propose two changes for ValueYard and estimate the effect of each in dollars. For example, what would a two-point improvement in gross margin add?
3. Greenway's operating expenses are 38% of sales, against ValueYard's 26%. Is Greenway's higher spending a problem? Explain using its gross margin.
4. If interest rates rise and ValueYard's interest expense increases by $6,000, what happens to its pretax margin? What does this say about the risk of combining a low margin with debt?
:::

::: box tla long "Calculate Three Margins"
Table 6.4 gives simplified results for two businesses. For each one:

::table Table 6.4 | Two businesses for margin practice
cols: l | n | n
head: | Company X (equipment distributor, C corporation) | Company Y (design agency, LLC)
row: Net sales | $1,500,000 | $640,000
row: Cost of goods sold or cost of revenue | $975,000 | $192,000
row: Operating expenses | $420,000 | $371,200
row: Interest expense | $30,000 | $0
row: Income tax expense | $17,800 | none recorded
src: Source: Fictional examples. The tax figure is illustrative and does not reflect any tax rate.
::end

1. Calculate gross profit, operating income and net income, then gross margin, operating margin and net margin.
2. Explain the difference between each company's operating margin and net margin.
3. List the adjustments you would make before claiming that one company is "more profitable" than the other.
4. Calculate the three margins for Sam's coffee cart (chapter 2), treating coffee, milk and cups as cost of goods sold. Why is Sam's net margin so high, and what is missing from it?
5. If you know a business's figures, calculate its three margins and write two sentences on what they show.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Gross margin (gross profit &divide; net sales) shows what is left after paying for the product. It reflects price and cost of goods and varies widely between business models. (6.1)
- Operating margin (operating income &divide; net sales) shows how well the core business is run. EBIT is close to operating income; EBITDA adds back depreciation and amortization and must not be mistaken for profit. (6.2)
- Net margin (net income &divide; net sales) shows what the owners keep after interest, one-time items and, for corporations, income tax. Compare it carefully across business structures. (6.3)
- Compare margins only after checking industry, size, period, cost classification and the treatment of owner pay and taxes. (6.4)
- Price, cost of goods and mix move gross margin; volume and operating costs also move operating margin; interest, taxes and one-time items also move net margin. Small price changes usually move profit more than the same change in volume. (6.5)
- Margins improve through pricing, purchasing, waste reduction, mix, productivity, overhead control and financing. Each lever carries a risk. (6.6)

</div>

### Multiple-Choice Questions

::mcq
1. A business has net sales of $2,000,000, cost of goods sold of $1,300,000 and operating expenses of $520,000. What is its operating margin?
   a) 35%
   b) 26%
   c) 9%
   d) 18%
2. A company's gross margin rose from 40% to 42%, but its operating margin fell from 10% to 8%. Which explanation fits?
   a) Its suppliers raised prices.
   b) Operating expenses rose from 30% to 34% of sales.
   c) It took on more debt.
   d) Its income tax rate rose.
3. Which statement about EBITDA is accurate?
   a) It equals net income plus income taxes.
   b) It measures the cash a business has in the bank.
   c) It ignores the cost of equipment wearing out, so it can overstate the cash a business can spend freely.
   d) It is required on every income statement under GAAP.
4. A shop sells two products. Product A has a 60% gross margin and Product B a 30% gross margin. Last year sales were split 50/50; this year 70% of sales are Product B. Prices and costs are unchanged. What happened to the overall gross margin?
   a) It rose from 45% to 51%.
   b) It stayed at 45%.
   c) It fell from 45% to 30%.
   d) It fell from 45% to 39%.
5. A distributor with a 20% gross margin cuts prices by 5%. Its cost of goods per unit does not change. Approximately how much more volume does it need to earn the same gross profit as before?
   a) 5%
   b) 10%
   c) 33%
   d) 20%
6. Two companies have identical operating income of $500,000 on $5 million of sales. Company A has no debt; Company B pays $300,000 of interest. Ignoring taxes, what are their pretax margins?
   a) A 10%, B 10%
   b) A 10%, B 4%
   c) A 4%, B 10%
   d) A 6%, B 4%
7. Which comparison is MOST likely to be fair?
   a) A bakery's net margin with a software company's net margin
   b) A sole proprietorship's net margin with a C corporation's net margin, unadjusted
   c) A distributor's gross margin this March with the same distributor's gross margin last March
   d) A start-up's first-quarter margin with an established competitor's full-year margin
8. A retailer has $3 million of sales, a 35% gross margin and operating expenses of $930,000. If it raised prices 1% with no change in quantities sold or costs, by how much would operating income rise?
   a) $10,500
   b) $19,500
   c) $93,000
   d) $30,000
9. A business's operating margin is steady, but its net margin fell sharply this year. Where should an analyst look first?
   a) Supplier prices
   b) Sales mix
   c) Interest expense, income taxes and one-time items
   d) Rent and wages
10. A company's gross margin is 70%, but its operating margin is &minus;5%. What is the most likely description?
    a) Its product costs are too high.
    b) It has a very low price strategy.
    c) Its operating expenses exceed its gross profit, often because of heavy spending on staff, sales or development.
    d) It must have large interest costs.
::end

### Short-Answer Questions

1. Using Table 6.2, write a short note to Northgate's owners explaining why protecting price matters more to a 33% gross margin distributor than to Hearth Bakery with its 60% gross margin. Support your answer with the effect of a 2% price cut on each business's gross profit, assuming the same quantities are sold.
2. A business owner proudly reports EBITDA of $400,000 on $3 million of sales. Its income statement shows depreciation of $250,000 and interest of $90,000, and it spends about $250,000 a year on new equipment. Calculate its operating income and pretax income, and explain what the EBITDA figure leaves out.
3. Choose one lever from section 6.6 for each of the three margins. For each, describe a specific change a small business could make, estimate its effect using numbers of your own, and name its main risk.

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

Running the fresh-reader tests on Chapters 5 and 6 in parallel:

_[Claude used Agent]_

_[Claude used Agent]_

Chapters 5 and 6 are written, every number passes its code check, and the humanizer pass is done. The book is now 131 pages. Two fresh readers are testing the chapters now. When they report back, I'll fix what they find, rebuild, and send the Round 2b PDF, backup and report.

## Assistant

Chapter 5's test is back. The math is all correct, but the reader found reasoning problems:
- **Oven hours:** the oven hours given were more than two ovens could actually run in a month.
- **Utility costs:** the "close wholesale" analysis ignored the utility costs that would go away.
- **Price example:** the pricing-in-a-slump example didn't work with the actual loaf price.
- **Wrong example:** the diseconomies-of-scale example was the wrong kind of example.
- **Questions:** two multiple-choice questions just repeated the text.

Fixing these while Chapter 6's test finishes.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used TaskUpdate]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf, Margin-and-Model-Book1-backup.zip**

Round 2b is done. The book is now 131 pages: front matter, Unit 1, and Chapters 3 to 6.

**What's new**
- **Chapter 5: Costs: Fixed, Variable, Direct and Overhead.** It sorts Hearth Bakery's costs by how they behave and splits its utility bill into fixed and variable parts. It also shows how sharing overhead can make a profitable part of the business look worthless, and why the cost of one loaf depends on how many are made. The case breaks down Jordan's food truck costs, and there are two charts.
- **Chapter 6: Gross, Operating and Net Profit.** It covers the three margins, plus EBIT and EBITDA (two common versions of profit before certain costs) and how to compare margins fairly. It also explains why a 2% price rise adds about three times as much profit as 2% more sales. The case compares two shops with the same sales and very different profits, and there are two charts.

**What was checked**
- **Math:** every number is checked in code, and all earlier chapters still pass.
- **Writing:** I ran the humanizer pass and the fresh-reader test on both chapters.

**What the reader tests found, all fixed**
- **Physically impossible numbers:** Hearth's ovens were logging more hours than two ovens can run in a month. I lowered the hours and kept every dollar figure consistent.
- **A flawed analysis:** the "close the wholesale side" example ignored utility costs that would go away. Corrected, dropping wholesale cuts operating income to $1,779 (the earlier figure was $1,030).
- **Examples that didn't work:**
  - The pricing-in-a-slump example failed at the bakery's actual loaf price.
  - The diseconomies-of-scale example was the wrong kind.
  - A café order was charged card fees the café wouldn't pay.
- **Tax rates you could work out:** one example tax figure divided out to about 21.9%, close to the 21% federal rate. It's changed.
- **An unfair comparison:** a chart compared the bakery's net margin, which is before its owner's personal tax, with an after-tax figure.
- **Questions:** four that repeated the text were replaced with numeric scenarios.
- **Definitions:** pretax margin, contribution margin ratio and product cost are now defined.
- **Filler:** I cut about 10 filler lines.

The newest PDF is the one to keep, and the backup file is updated. Next is Round 2c: Chapter 7 (break-even, including the bakery's Sunday-opening decision) and the Unit 2 Review. Say go when ready.

## Human

next and how much more rounds

## Assistant

About 6 more rounds after this one, so 7 in total including this one:

| Round | Contents |
| --- | --- |
| 2c (now) | Chapter 7 (break-even) and the Unit 2 Review |
| 3 | Chapters 8 and 9 (the balance sheet) and the Unit 3 Review |
| 4a | Chapters 10 and 11 (the cash flow statement, why profitable businesses run out of cash) |
| 4b | Chapter 12 (managing cash day to day) and the Unit 4 Review |
| 5a | Chapters 13 and 14 (budgets and forecasts, key ratios) |
| 5b | Chapter 15 (a real company's annual report, using its actual filing) and the Unit 5 Review |
| 6 | Back matter (appendices, answer key, glossary, official sources, index), then a final accuracy pass over the whole book |

Starting Round 2c now, with Chapter 7's numbers checked in code first.

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used Bash]_

All Chapter 7 numbers verified. Writing Chapter 7.

**Claude created `ch07.md`**

```markdown
@chapter 7 | Break-Even: How Much You Need to Sell
@unit 2
@intro
Every business owner eventually asks the same question: how much do we need to sell just to cover our costs? The answer is the **break-even point**, the level of sales at which revenue exactly covers all costs and profit is zero. Below it, the business loses money. Above it, every sale adds profit.

This chapter builds on the cost behavior from chapter 5. It shows how to find the break-even point in units and in dollars, how much to sell to reach a profit target, and how far sales can fall before the business slips into a loss. It then adapts the method for service businesses and sets out the limits of the method. The chapter ends with a real decision: whether Hearth Bakery should open on Sundays.
@endintro

By the end of this chapter you will be able to:

- calculate contribution margin per unit and as a ratio;
- find the break-even point in units and in sales dollars;
- calculate the sales needed to reach a target profit;
- measure the margin of safety;
- apply break-even analysis to a service business that sells hours;
- explain the assumptions and limits of break-even analysis, including cash break-even and sales mix.

## 7.1 Contribution Margin

::: box kq
How much does each sale contribute toward fixed costs and profit, and how is that measured?
:::

Chapter 5 introduced the **contribution margin**: price minus variable cost. It is the amount each sale contributes first toward fixed costs and then, once they are covered, toward profit. Break-even analysis rests entirely on this figure.

### Per Unit

For a single product, contribution margin is easiest to read per unit.

::table Table 7.1 | Contribution margin per unit
cols: l | n | n | n | n
head: Product | Price | Variable cost | Contribution margin | Contribution margin ratio
row: Hearth sourdough loaf | $8.00 | $1.70 | $6.30 | 78.75%
row: Jordan's food truck meal | $14.00 | $5.72 | $8.28 | 59.1%
src: Sources: Tables 5.2 and 5.9. Fictional businesses.
::end

### As a Ratio

The **contribution margin ratio** is contribution margin divided by price, or total contribution margin divided by net sales. It tells you how many cents of each sales dollar are left after variable costs. When a business sells many products, the ratio is often more useful than a per-unit figure, because it works with total sales.

Hearth sells hundreds of items, so Rosa works with a ratio. In March, Hearth's contribution margin was $40,906 on net sales of $61,000, a ratio of 67.1%. Her planning model from chapter 5 rounds this to 67%: about 67 cents of each sales dollar are left to cover fixed costs and earn profit.

### Contribution Margin Versus Gross Margin

The two sound alike but measure different things. Gross margin subtracts cost of goods sold, which can include fixed costs such as salaried bakers. Contribution margin subtracts only variable costs, wherever they appear on the income statement, including variable selling costs such as card fees. For predicting what happens when sales change, contribution margin is the right tool.

::: box cyu
1. A bike shop sells a model for $640. Its variable costs are $410 for the bike, $19 in card fees and a $25 commission to the salesperson. What are the contribution margin and contribution margin ratio?
2. A café's contribution margin ratio is 64%. A competitor's gross margin is 68%. Can you conclude the competitor earns more on each sale? Explain.
3. Jordan's food supplier raises prices so that food and packaging cost $5.40 a meal instead of $4.90. What happens to the contribution margin per meal and the contribution margin ratio?
:::

::: box terms
<dl><dt>Break-even point</dt> <dd>The level of sales at which revenue equals total costs and profit is zero.</dd>
<dt>Contribution margin ratio</dt> <dd>Contribution margin divided by price, or total contribution margin divided by net sales.</dd></dl>
:::

## 7.2 Break-Even Point in Units

::: box kq
How many units must a business sell to cover its fixed costs?
:::

Each unit sold contributes its contribution margin toward fixed costs. The business breaks even when the total contribution equals the fixed costs:

::formula Break-even units = Fixed costs &divide; Contribution margin per unit

### Jordan's Food Truck

Jordan's fixed costs are $6,500 a month, and each meal contributes $8.28. The break-even point is $6,500 &divide; $8.28 = 785.0 meals. Because Jordan cannot sell part of a meal, the break-even point is rounded up to 786 meals a month. At 785 meals, Jordan loses 20 cents; at 786, Jordan earns $8.08.

### Checking the Answer

Always check a break-even result by building the income statement at that volume:

::table Table 7.2 | Jordan's food truck at 786 meals a month
cols: l | n
head: | Amount
row: Revenue (786 &times; $14.00) | $11,004.00
row: Variable costs (786 &times; $5.72) | &minus;$4,495.92
sub: Contribution margin (786 &times; $8.28) | $6,508.08
row: Fixed costs | &minus;$6,500.00
total: Profit | $8.08
src: Source: Jordan's food truck, a fictional business.
::end

### Reading the Result

Jordan sells about 1,500 meals in a summer month, nearly twice the break-even point. In a slow month of 900 meals, the truck is only 114 meals above break-even. In winter, when sales can fall below 786 meals, the truck loses money. Knowing the number lets Jordan plan: schedule fewer helper shifts in winter, book catering to fill quiet weeks, or build cash in summer to cover winter losses.

::: box cyu
1. A yoga studio's fixed costs are $14,400 a month. Each class pass sells for $22 and has variable costs of $4 (card fees and a per-class instructor bonus). How many passes must it sell to break even each month?
2. Jordan is considering a new commissary kitchen that costs $600 more a month. What is the new break-even point in meals?
3. Hearth's sourdough line has $2,500 of monthly fixed costs that exist only for that line (chapter 5). How many loaves must it sell to cover them?
:::

## 7.3 Break-Even Point in Dollars

::: box kq
How do you find the break-even point when a business sells many different products?
:::

A business like Hearth sells bread, pastries, cakes and drinks at many prices. Counting "units" makes little sense. Instead, divide fixed costs by the contribution margin ratio to find the break-even point in sales dollars:

::formula Break-even sales = Fixed costs &divide; Contribution margin ratio

### Hearth Bakery

Using Rosa's model, Hearth's fixed costs are $30,900 a month and its contribution margin ratio is 67%. Break-even sales are $30,900 &divide; 0.67 = $46,119 a month, which Rosa rounds to about $46,100.

The same method works for Jordan: $6,500 &divide; 0.591 = about $10,990 of monthly sales, which matches 786 meals at $14 within a few dollars of rounding.

### The Break-Even Chart

Figure 7.1 plots Hearth's revenue and total costs at different levels of monthly sales. Total costs start at $30,900, the fixed costs, and rise by 33 cents for each dollar of sales. Revenue starts at zero and rises a dollar for each dollar of sales. The lines cross at the break-even point. To the left, costs exceed revenue and the gap is a loss. To the right, revenue exceeds costs and the gap is profit.

::figure fig7_1

This picture is often called a **cost-volume-profit (CVP) chart**, and the method behind it **cost-volume-profit analysis**. It is one of the most practical tools in business finance, because it turns a cost structure into a single number an owner can track every week.

::: box cyu
1. A print shop has fixed costs of $42,000 a month and a contribution margin ratio of 48%. What are its break-even sales?
2. Hearth's landlord raises the rent by $900 a month. What are the new break-even sales, and by how much did they rise?
3. Why does a business with a high contribution margin ratio reach break-even with fewer sales dollars than a business with the same fixed costs and a low ratio?
:::

::: box terms
<dl><dt>Cost-volume-profit (CVP) analysis</dt> <dd>The study of how costs and profit change as sales volume changes, including the break-even point.</dd></dl>
:::

## 7.4 Selling Enough for a Target Profit

::: box kq
How much must a business sell to earn a specific profit?
:::

Break-even is the minimum. Owners usually want more. To find the sales needed for a **target profit**, treat the profit as if it were one more fixed cost that the contribution margin must cover:

::formula Required sales = (Fixed costs + Target profit) &divide; Contribution margin ratio

::formula Required units = (Fixed costs + Target profit) &divide; Contribution margin per unit

### Hearth's Target

Rosa wants Hearth to earn $15,000 of operating income a month. Required sales are ($30,900 + $15,000) &divide; 0.67 = $68,507 a month, or about $68,500. In March, Hearth sold $61,000, so she needs about $7,500 more each month, a 12% increase.

### Jordan's Target

Jordan wants at least $4,000 of profit even in a slower month. Required meals are ($6,500 + $4,000) &divide; $8.28 = 1,268.1, rounded up to 1,269 meals.

### Targets Before Tax and After Tax

For a C corporation, a target for net income after tax must first be converted into a target before tax, using the corporation's expected income tax. For pass-through businesses like Hearth and Jordan's truck, the target is usually set before the owner's personal taxes. Ask an accountant how much to set aside for taxes on a given level of profit.

::: box cyu
1. A landscaping company has fixed costs of $25,000 a month and a contribution margin ratio of 40%. What monthly sales does it need to earn $9,000 of operating income?
2. Rosa's target is $15,000 a month. If she could raise her contribution margin ratio to 69% through better purchasing, what sales would she need?
3. Jordan's target of $4,000 requires 1,269 meals. Jordan can serve at most about 70 meals a day and works 22 days a month. Is the target achievable? What else could Jordan change?
:::

::: box terms
<dl><dt>Target profit</dt> <dd>A planned profit figure used to calculate the sales needed to reach it.</dd></dl>
:::

## 7.5 Margin of Safety

::: box kq
How far can sales fall before a business starts to lose money?
:::

The **margin of safety** measures how far actual or expected sales are above the break-even point. It answers the question every lender and owner asks: how much room is there before things go wrong?

::formula Margin of safety = Actual sales &minus; Break-even sales

::formula Margin of safety ratio = Margin of safety &divide; Actual sales

### Hearth and Jordan

Hearth's March sales were $61,000 against break-even sales of $46,119. Its margin of safety is $14,881, or 24.4% of sales. Sales could fall almost a quarter before Hearth lost money.

Jordan's summer month of 1,500 meals against a break-even of 786 gives a margin of safety of 714 meals, or 47.6%. In a slow month of 900 meals, the margin of safety is only 114 meals, or 12.7%.

### Margin of Safety and Operating Leverage

Margin of safety and operating leverage (chapter 5) are linked. A business close to its break-even point has a small margin of safety, and its profit swings sharply with small changes in sales. At 900 meals, a 10% drop in Jordan's sales would remove most of the month's profit; at 1,500 meals, the same 10% drop would remove about a fifth. The further a business sits above break-even, the less each change in sales matters in percentage terms.

::: box cyu
1. A gym has monthly sales of $72,000 and break-even sales of $63,000. What are its margin of safety and margin of safety ratio? Is that comfortable for a business with seasonal sales?
2. Calculate Jordan's profit at 900 meals and at 810 meals (a 10% drop). By what percentage does profit fall?
3. A lender is considering two bakeries with the same profit. One has a 35% margin of safety, the other 12%. Which is the safer borrower, and why?
:::

::: box terms
<dl><dt>Margin of safety</dt> <dd>The amount by which actual or expected sales exceed break-even sales.</dd>
<dt>Margin of safety ratio</dt> <dd>The margin of safety as a percentage of actual or expected sales.</dd></dl>
:::

## 7.6 Break-Even for a Service Business

::: box kq
How does break-even analysis work for a business that sells time rather than products?
:::

Service businesses such as design studios, accounting firms, consultancies and repair services often sell hours. The unit in their break-even calculation is a **billable hour**: an hour of work charged to a client.

### Maria's Design Studio

Maria charges $100 an hour. Her studio's costs fall into two groups. Rent, software subscriptions and her part-time assistant cost $3,400 a month whatever she bills. Stock images, fonts and other licensed materials bought for client work cost about $10 for each billable hour. In March, she billed 60 hours, so her costs were $3,400 + (60 &times; $10) = $4,000, which matches the March costs in chapter 1.

Each billable hour contributes $100 &minus; $10 = $90. Her break-even point is $3,400 &divide; $90 = 37.8 hours, rounded up to 38 billable hours a month.

### Paying the Owner

Maria is a sole proprietor. Her own pay is not an expense on her income statement; it comes from profit. So break-even, for her, means the studio covers its costs but pays her nothing. To plan properly, she treats her own pay as a target profit. If she needs $5,000 a month to live on, she needs ($3,400 + $5,000) &divide; $90 = 93.3, rounded up to 94 billable hours a month.

### Utilization

Not every working hour is billable. Maria also spends time finding clients, writing proposals, sending invoices and learning new tools. If she works 160 hours a month, she must bill 94 of them, or 58.8%, to reach her target. That share is her **utilization rate**. Service firms watch it closely, because a fall in utilization works like a fall in sales: costs stay the same while revenue drops.

### Raising the Rate or the Hours

Maria has two main levers: bill more hours or charge more per hour. At $110 an hour, each billable hour contributes $100, and her target drops to 84 hours. Chapter 6 showed why price changes often move profit more than volume changes. For a service business with a fixed number of hours in a month, the rate often matters even more, because hours run out.

::: box cyu
1. An accountant charges $150 an hour, has fixed costs of $9,600 a month and variable costs of $15 per billable hour. She wants to pay herself $7,000 a month. How many billable hours does she need?
2. If the same accountant works 170 hours a month, what utilization rate does her target require? Is that realistic, given that she also handles marketing and administration?
3. Maria is offered a large project at $80 an hour for 40 hours this month. She has spare time. Using contribution margin, should she accept? What longer-term risk should she weigh?
:::

::: box terms
<dl><dt>Billable hour</dt> <dd>An hour of work charged to a client.</dd>
<dt>Utilization rate</dt> <dd>Billable hours as a percentage of total hours worked.</dd></dl>
:::

## 7.7 The Limits of Break-Even

::: box kq
What does break-even analysis assume, and when can those assumptions lead you astray?
:::

Break-even analysis is simple because it makes simplifying assumptions. Each one can fail.

### Straight Lines

The method assumes price and variable cost per unit stay the same at every volume, and fixed costs stay fixed. In reality, a business may need discounts to sell more, may get better supplier prices at higher volumes, and will hit step costs outside its relevant range (chapter 5). Use break-even results within the range of sales you have actually seen, and recalculate when the business changes.

### Sales Mix

A break-even point in dollars uses a single contribution margin ratio for all sales. That ratio is an average across products, and it holds only if the mix stays the same. Suppose 60% of Hearth's sales are bread with a contribution margin ratio of 75% and 40% are pastries with a ratio of 55%. The overall ratio is 0.6 &times; 75% + 0.4 &times; 55% = 67%. If the mix reversed to 40% bread and 60% pastries, the ratio would fall to 63%, and break-even sales would rise from about $46,100 to about $49,000 with no change in prices or costs.

### Profit Break-Even Versus Cash Break-Even

The break-even point in this chapter is a profit measure. It includes depreciation, which uses no cash, and it excludes loan principal, which does. A business can be above its profit break-even point and still run short of cash. A **cash break-even point** adjusts the fixed costs for this: remove depreciation and add the cash needed for loan principal.

Jordan's fixed costs include $417 of truck depreciation. If Jordan also repays $600 of loan principal a month, the fixed cash outflow is $6,500 &minus; $417 + $600 = $6,683. The cash break-even point is $6,683 &divide; $8.28 = 807.1, rounded up to 808 meals, which is 22 meals higher than the profit break-even point. Chapter 11 looks at why profitable businesses run out of cash.

### Timing

Break-even analysis treats a month as if all sales and costs happen together. A business with seasonal sales may be well above break-even for the year and below it for several months in a row. Plan cash for the bad months, not just the year as a whole. Chapter 12 shows how.

### Using Break-Even Well

None of these limits makes the method less useful. They mean break-even is a planning estimate, not a precise forecast. It is most useful for comparing options: a price change, a new cost, a new location or, as the next case shows, opening one more day a week.

::: box cyu
1. A shop's break-even analysis assumes a 60% contribution margin ratio. Over the holidays, it sells more low-margin gift items, and the ratio falls to 52%. If fixed costs are $39,000 a month, how do its break-even sales change?
2. A business has fixed costs of $20,000 a month, including $3,000 of depreciation, and repays $4,000 of loan principal a month. Its contribution margin ratio is 50%. Calculate profit break-even sales and cash break-even sales.
3. Jordan's annual sales are comfortably above break-even, but the truck loses money from December through February. Why doesn't the annual break-even analysis reveal this problem?
:::

::: box terms
<dl><dt>Cash break-even point</dt> <dd>The sales needed to cover fixed cash outflows: fixed costs minus non-cash costs such as depreciation, plus loan principal repayments.</dd>
<dt>Sales mix</dt> <dd>The proportions of different products in total sales; changes in it change the overall contribution margin ratio.</dd></dl>
:::

::: box bip long "Should the Bakery Open on Sundays?"
Hearth Bakery is closed on Sundays. Several customers have asked Rosa to open, and a farmers' market two blocks away now runs on Sunday mornings. Rosa estimates:

- **Sunday sales** of about $3,800, based on a busy Saturday morning and the market crowd.
- **Variable costs** of 33% of sales, as on other days.
- **Extra fixed costs** of $880 each Sunday: $820 for two counter staff and one baker for a seven-hour shift, and $60 for extra cleaning. Rent, insurance and the ovens are already paid for.
- **Cannibalization:** about 15% of Sunday sales would come from customers who now shop on Saturday or Monday and would simply switch days. Those sales are not new.

Rosa works through the numbers for one Sunday.

::table Table 7.3 | Hearth Bakery: the effect of opening one Sunday
cols: l | n
head: | Per Sunday
row: Sunday sales | $3,800
row: Contribution margin at 67% | $2,546
row: Less contribution lost from other days (15% of Sunday sales) | &minus;$382
sub: New contribution margin | $2,164
row: Extra fixed costs | &minus;$880
total: Extra operating income per Sunday | $1,284
src: Source: Hearth Bakery, a fictional business. Figures rounded to the nearest dollar.
::end

Over a year of 52 Sundays, that is about $5,564 a month on average. Figure 7.2 shows the Sunday break-even point.

Because only 85% of Sunday sales are new, each dollar of Sunday sales adds 0.67 &times; 0.85 = 57 cents of new contribution. Sunday break-even sales are $880 &divide; 0.5695 = about $1,545. Rosa's estimate of $3,800 gives a margin of safety of about 59%.

::figure fig7_2

The numbers look good, but Rosa has other questions. She works six days already, and Sunday would either take her last day off or require a manager she trusts. Her baker is not sure he wants Sunday shifts. And she does not know whether the market crowd will still come in winter.

She decides to open on Sundays from April to October as a trial, track Sunday sales and Saturday and Monday sales each week, and decide in October whether to continue.

**Questions**

1. Show how Rosa calculated the $382 of lost contribution and the Sunday break-even sales of about $1,545.
2. Suppose Sunday sales are only $2,600 and cannibalization is 30%. What is the extra operating income per Sunday? Is opening still worthwhile?
3. What weekly figures should Rosa track during the trial to test her two biggest assumptions?
4. Name one cost or risk of Sunday opening that does not appear in Table 7.3, and explain how Rosa might put a number on it.
:::

::: box tla long "Find Your Break-Even Point"
Use the cost sorting you did for the chapter 5 exercise, or gather new figures for a business you know.

1. Total the monthly fixed costs. Estimate the variable costs and calculate the contribution margin ratio (or the contribution margin per unit, if the business sells one main product).
2. Calculate the break-even point in sales dollars (or units). Build a one-line income statement at that level to check it.
3. Choose a realistic monthly profit target, including fair pay for the owner if the owner's pay is not already an expense. Calculate the sales needed to reach it.
4. Calculate the margin of safety at the business's current or expected sales.
5. Calculate the cash break-even point: remove depreciation from fixed costs and add any monthly loan principal.
6. Test one decision: a price rise of 5%, a new fixed cost, or a change in mix. How do the break-even point and margin of safety change?
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Contribution margin is price minus variable cost. The contribution margin ratio is contribution margin divided by sales; it is the right measure for predicting how profit changes with sales. (7.1)
- Break-even units equal fixed costs divided by contribution margin per unit, rounded up. Check the answer by building the income statement at that volume. (7.2)
- Break-even sales equal fixed costs divided by the contribution margin ratio. A cost-volume-profit chart shows the break-even point where the revenue and total cost lines cross. (7.3)
- Sales needed for a target profit equal fixed costs plus the target, divided by the contribution margin ratio or per-unit margin. (7.4)
- The margin of safety is the amount by which sales exceed break-even. The smaller it is, the more sharply profit swings with sales. (7.5)
- Service businesses can measure break-even in billable hours. Sole proprietors should treat their own pay as a target profit. Utilization rate measures the share of hours billed. (7.6)
- Break-even analysis assumes straight-line costs, a constant sales mix and even timing. Cash break-even removes depreciation and adds loan principal. Use break-even for comparing options. (7.7)

</div>

### Multiple-Choice Questions

::mcq
1. A product sells for $60 and has variable costs of $36. Fixed costs are $48,000 a month. What is the monthly break-even point in units?
   a) 800
   b) 1,333
   c) 2,000
   d) 1,200
2. A business has fixed costs of $84,000 a month and a contribution margin ratio of 35%. What are its break-even sales?
   a) $129,231
   b) $240,000
   c) $113,400
   d) $29,400
3. A company's fixed costs are $120,000 a month and its contribution margin ratio is 40%. What sales does it need to earn $30,000 of operating income a month?
   a) $300,000
   b) $375,000
   c) $150,000
   d) $360,000
4. A store's sales are $500,000 and its break-even sales are $410,000. What is its margin of safety ratio?
   a) 82%
   b) 22%
   c) 18%
   d) 90%
5. A consultant charges $200 an hour, has fixed costs of $12,000 a month and variable costs of $20 per billable hour. She wants to earn $9,000 a month. How many billable hours does she need?
   a) 105
   b) 117
   c) 67
   d) 60
6. A business with a 60% contribution margin ratio raises prices 10% with no change in variable cost per unit or units sold. What happens to its break-even sales, assuming the same fixed costs?
   a) They rise by 10%.
   b) They stay the same.
   c) They fall, because the contribution margin ratio rises to about 64%.
   d) They fall by exactly 10%.
7. Fixed costs are $50,000 a month, including $8,000 of depreciation. Loan principal repayments are $6,000 a month. The contribution margin ratio is 50%. What is cash break-even sales?
   a) $100,000
   b) $96,000
   c) $84,000
   d) $112,000
8. A bakery's overall contribution margin ratio is 67% when 60% of its sales are bread (75%) and 40% are pastries (55%). If the mix shifts to 50% bread and 50% pastries, what is the new ratio?
   a) 67%
   b) 63%
   c) 70%
   d) 65%
9. Hearth expects $3,800 of Sunday sales, 15% of which would have been made on other days, with a 67% contribution margin ratio and $880 of extra fixed costs. Which statement is correct?
   a) Opening adds $1,666 a Sunday, because cannibalization does not affect profit.
   b) Opening adds about $1,284 a Sunday, because only 85% of the sales are new.
   c) Opening loses money, because fixed costs exceed sales.
   d) Opening adds $3,800 a Sunday.
10. Which situation most limits the reliability of a break-even estimate?
    a) Fixed costs are stable and the business sells one product.
    b) The business plans to double its volume, which will require a new building and discounts to win large customers.
    c) Variable cost per unit has been stable for two years.
    d) The business has a 50% margin of safety.
::end

### Short-Answer Questions

1. Using Table 7.3, write a one-page recommendation to Rosa on Sunday opening. Include the extra profit, the break-even Sunday sales, the margin of safety, the main risks and how the trial should be judged.
2. Jordan's profit break-even is 786 meals and cash break-even is 808 meals. Explain the difference to Jordan in plain language and say which number matters more in January, when the truck sells about 700 meals.
3. Maria is choosing between raising her rate from $100 to $115 an hour or taking on enough work to bill 20 more hours a month at $100. Using her cost figures from section 7.6, compare the effect of each option on her monthly profit if she currently bills 80 hours. Which would you recommend, and why?

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Numbers check out. Now the Unit 2 Review, the answer keys and the Chapter 7 figures.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Figures look right. Building, then the humanizer scan and reader test.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

Chapter 7 and the Unit 2 Review are written, every number passes its code check, and the humanizer pass is done. The book is now 151 pages. A fresh reader is testing both now. When it reports back, I'll fix what it finds, rebuild, and send the Round 2c PDF, backup and report.

## Assistant

The reader test on Chapter 7 and the Unit 2 Review is back. Almost all the math checks out. The fixes:
- **A question with two right answers:** one Unit Review multiple-choice question had two defensible answers.
- **A tax amount:** one tax figure could be divided out to a rate.
- **A timeline clash:** the Sunday trial was set in the same April as the Unit Review month, but April's numbers had no Sunday costs.
- **A loan figure:** Jordan's loan principal didn't quite match his Chapter 2 payments.

Fixing all of these and the wording notes now.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used TaskUpdate]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf, Margin-and-Model-Book1-backup.zip**

Round 2c is done, which means Units 1 and 2 are complete. The book is 151 pages, about halfway to the 300-page target.

**What's new**
- **Chapter 7: Break-Even: How Much You Need to Sell.**
  - **Topics:** contribution margin (what each sale adds after its own costs), break-even in units and in dollars, sales needed for a profit target, and margin of safety (how far sales can fall before a loss). It also covers break-even for a service business, where the unit is billable hours and the owner's own pay counts as a profit target. It closes with the method's limits: changes in the mix of products sold, and cash break-even compared with profit break-even.
  - **Case:** should Hearth Bakery open on Sundays? Each Sunday adds about $1,284 of profit and breaks even at about $1,545 of sales.
  - **Charts:** two, a classic break-even chart and the Sunday decision.
- **Unit 2 Review.**
  - **Multiple choice:** 8 questions.
  - **Main problem:** a full month of the bakery's results. The reader builds the income statement, works out the three margins, sorts costs by how they behave, finds break-even and margin of safety, and corrects two bookkeeping errors.
  - **Written questions:** two.

**What was checked**
- **Math:** every number is checked in code, and all earlier chapters still pass.
- **Writing:** I ran the humanizer pass and the fresh-reader test.

**What the reader test found, all fixed**
- **A question with two right answers:** one Unit Review question had two defensible answers, and I rewrote one option.
- **A tax amount:** one tax figure could be divided out to a rate, so the amount is gone.
- **A timeline clash:** the Sunday trial was set in the same April as the Unit Review month, but April's numbers had no Sunday costs. The trial now runs next year.
- **A loan figure:** Jordan's loan principal is now $500 a month, which matches his Chapter 2 payments. His cash break-even is updated to 796 meals.
- **Weak options:** three questions had obvious throwaway options, which are now replaced with realistic wrong answers.
- **Filler:** I cut 8 filler lines.

The newest PDF is the one to keep, and the backup file is updated. Next is Round 3: Chapters 8 and 9 (the balance sheet, and assets and debts up close, including a full loan repayment schedule) and the Unit 3 Review. Say go when ready.

## Human

next round

## Assistant

Starting Round 3: Chapters 8 and 9 and the Unit 3 Review. First, the facts that need official sources: the lease accounting rules, how private companies may treat goodwill, and IRS depreciation guidance.

_[Claude used TaskCreate]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used Bash]_

The Unit 1 fix is done, and the remaining $36,300 figures are Sam's Year 1 total assets, which are correct. Now Chapter 8's numbers.

_[Claude used Bash]_

All Chapter 8 numbers verified. Writing Chapter 8.

**Claude created `ch08.md`**

```markdown
@chapter 8 | The Balance Sheet: What a Business Owns and Owes
@unit 3
@intro
The income statement tells you how a business performed over a period. The balance sheet tells you where it stands on a single day: what it owns, what it owes, and what is left for its owners. Lenders read it first when they decide whether to lend. Buyers read it to see what they would be taking on. Owners use it to check whether profit is turning into cash or being tied up in unpaid invoices and stock.

This chapter builds the balance sheet from the accounting equation, explains each section, shows the standard layout and introduces the first measures of financial strength. The main example is Northgate Supply, whose income statement you read in chapter 3. The chapter returns to Sam's coffee cart for its second year and ends with Hearth Bakery deciding whether to borrow to buy a larger oven.
@endintro

By the end of this chapter you will be able to:

- apply the accounting equation to everyday transactions;
- classify assets and liabilities as current or long-term;
- explain owner's equity for sole proprietorships, partnerships, LLCs and corporations;
- read a classified balance sheet line by line;
- calculate working capital, the current ratio, the quick ratio and debt-to-equity;
- explain how borrowing changes a balance sheet.

## 8.1 The Accounting Equation

::: box kq
Why must assets always equal liabilities plus equity, and how does each transaction keep the two sides in balance?
:::

Chapter 2 introduced the equation every balance sheet rests on:

::formula Assets = Liabilities + Equity

The left side lists what the business owns or controls. The right side shows who has a claim on those things: lenders and suppliers (liabilities) and the owners (equity). Because both sides describe the same resources, they must be equal.

Rearranged, the equation defines equity:

::formula Equity = Assets &minus; Liabilities

Equity is what would be left for the owners if every asset were turned into cash at the amount shown on the balance sheet and every liability were paid. It is sometimes called **net assets** or **net worth**. It is a residual: it is whatever is left after liabilities, and it can be negative if a business owes more than it owns.

### Transactions and the Equation

Every transaction changes at least two items, and the equation stays in balance after each one. Table 8.1 follows Sam's first five transactions.

::table Table 8.1 | Sam's first transactions and the accounting equation
cols: l | n | n | n
head: Transaction | Assets | Liabilities | Owner's equity
row: 1. Sam invests $15,000 of savings | +$15,000 cash | | +$15,000
row: 2. Sam borrows $10,000 from the bank | +$10,000 cash | +$10,000 loan |
row: 3. Sam buys the cart and machine for $18,000 | &minus;$18,000 cash; +$18,000 equipment | |
row: 4. Sam buys $1,200 of supplies on 30-day credit | +$1,200 supplies | +$1,200 accounts payable |
row: 5. Sam sells $2,500 of drinks for cash, using $750 of supplies | +$2,500 cash; &minus;$750 supplies | | +$1,750 (profit)
total: Totals after five transactions | $27,950 | $11,200 | $16,750
src: Source: Sam's coffee cart, a fictional business. These first days are a simplified start to the year described in chapter 1.
::end

Notice what each transaction does. Transaction 3 swaps one asset for another and changes no total. Transaction 4 adds an asset and a liability together. Transaction 5 brings in $2,500 of revenue and uses $750 of supplies as an expense; the $1,750 difference is profit, which belongs to the owner and so increases equity. After all five, assets of $27,950 equal liabilities of $11,200 plus equity of $16,750.

### Why This Matters

Bookkeeping software applies this logic automatically, using a system called **double-entry bookkeeping**: every transaction is recorded in at least two accounts so that the equation always balances. You do not need to keep books by hand to use the idea. When you wonder how a decision will affect a business, ask what it does to each side of the equation. Borrowing adds an asset and a liability. Buying equipment with cash swaps one asset for another. Paying a supplier reduces an asset and a liability. Only revenue, expenses and transactions with owners change equity.

::: box cyu
1. A business pays $4,000 of an existing supplier bill. Which items change, and does equity change?
2. An owner takes $3,000 out of her business as a draw. Show the effect on assets, liabilities and equity.
3. A business has assets of $180,000 and liabilities of $205,000. What is its equity, and what would a supplier deciding whether to extend credit make of it?
:::

::: box terms
<dl><dt>Net assets</dt> <dd>Assets minus liabilities; another name for equity.</dd>
<dt>Double-entry bookkeeping</dt> <dd>A system that records every transaction in at least two accounts so the accounting equation always balances.</dd></dl>
:::

## 8.2 Assets: Current and Long-Term

::: box kq
What counts as an asset, and why are assets split into current and long-term?
:::

An **asset** is something a business owns or controls that is expected to bring it an economic benefit. Cash, money owed by customers, stock to sell and equipment are all assets. A skilled employee or a good reputation may be valuable, but they are not recorded as assets unless the business paid for them in a transaction, as chapter 9 explains for intangible assets.

### Current Assets

**Current assets** are cash and other assets expected to be turned into cash, sold or used up within one year, or within the business's operating cycle if that is longer. They are listed in order of **liquidity**: how quickly they turn into cash.

- **Cash and cash equivalents:** money in the bank and short-term, very safe investments that can be turned into cash almost immediately.
- **Accounts receivable:** money customers owe for sales already made, shown after subtracting an estimate of what will never be collected (chapter 9).
- **Inventory:** goods held for sale and the materials used to make them.
- **Prepaid expenses:** payments made in advance for insurance, rent or subscriptions not yet used (chapter 4).

### Long-Term Assets

**Long-term assets**, also called *non-current assets*, are expected to benefit the business for more than a year.

- **Property, plant and equipment (PP&E):** land, buildings, vehicles, machinery, computers and fit-out. Shown at cost, minus accumulated depreciation (chapter 2). Land is not depreciated.
- **Intangible assets:** purchased patents, trademarks, software and customer lists, and goodwill from buying another business (chapter 9).
- **Long-term investments and deposits:** for example, a security deposit held by a landlord.

### Recorded at Cost

Most assets are recorded at what the business paid for them, not at what they would sell for today. A building bought for $400,000 twenty years ago stays on the balance sheet at $400,000 less depreciation, even if it would now sell for far more. Inventory and receivables are reduced if they are worth less than recorded, but most assets are not written up when they rise in value. This makes balance sheets reliable and checkable, but it also means book values can differ a great deal from market values, as Sam's cart showed in chapter 2.

::: box cyu
1. Classify each as a current or long-term asset: (a) a delivery van; (b) a customer's invoice due in 45 days; (c) a three-year software license bought outright; (d) twelve months of prepaid insurance; (e) flour in the storeroom.
2. A company's balance sheet shows land at $250,000, bought in 1998. A real estate agent says it would sell for $1.1 million. Which figure appears on the balance sheet, and why might a lender care about the other?
3. Why does the order of current assets, from cash to prepaid expenses, matter to someone judging whether a business can pay its bills?
:::

::: box terms
<dl><dt>Asset</dt> <dd>Something a business owns or controls that is expected to bring it an economic benefit.</dd>
<dt>Current assets</dt> <dd>Cash and assets expected to be turned into cash, sold or used within one year or the operating cycle.</dd>
<dt>Liquidity</dt> <dd>How quickly an asset can be turned into cash without losing value.</dd>
<dt>Long-term assets</dt> <dd>Assets expected to benefit the business for more than one year. Also called non-current assets.</dd>
<dt>Property, plant and equipment (PP&amp;E)</dt> <dd>Physical long-term assets such as land, buildings, vehicles and machinery.</dd></dl>
:::

## 8.3 Liabilities: Current and Long-Term

::: box kq
What does a business owe, and why does it matter when each debt is due?
:::

A **liability** is an obligation to pay money, deliver goods or provide services in the future because of something that has already happened. Liabilities are split by when they are due.

### Current Liabilities

**Current liabilities** are due within one year, or within the operating cycle if longer.

- **Accounts payable:** amounts owed to suppliers for goods and services already received.
- **Accrued expenses:** costs incurred but not yet billed or paid, such as wages earned at month end, interest and utilities (chapter 4).
- **Short-term borrowing:** amounts drawn on a line of credit and other loans due within a year.
- **Current portion of long-term debt:** the part of a longer loan that must be repaid in the next twelve months.
- **Unearned revenue:** customer deposits and advance payments for work not yet done (chapter 4).
- **Taxes payable:** income tax, sales tax collected from customers, and payroll taxes withheld from employees' pay that the business must pass on to the government.

### Long-Term Liabilities

**Long-term liabilities** are due after more than a year: the remaining part of bank loans and equipment financing, long-term lease obligations (chapter 9) and, for larger companies, bonds.

### The Current Portion

A five-year loan is split between the two groups. The principal due in the next twelve months is a current liability; the rest is long-term. As time passes, part of the long-term balance moves into current liabilities each year. This split matters to anyone judging whether a business can meet its obligations in the coming year, because next year's loan principal must come from next year's cash.

### Liabilities Not on the Balance Sheet

Some obligations do not appear as liabilities. A signed order with a supplier for goods not yet delivered is a commitment, not a liability, because nothing has been received yet. A lawsuit the business might lose appears only if a loss is probable and can be estimated; otherwise it may be described in the notes. Public companies disclose significant commitments and possible losses in their notes, so read them alongside the balance sheet (chapter 15).

::: box cyu
1. A business has a $90,000 loan that requires $18,000 of principal to be repaid each year. How is the loan shown on today's balance sheet?
2. A restaurant sells $12,000 of gift cards in December. How do they appear on its December 31 balance sheet, and why?
3. A business signs a contract to buy $50,000 of equipment to be delivered in March. Does the contract create a liability on December 31? Explain.
:::

::: box terms
<dl><dt>Liability</dt> <dd>An obligation to pay money or provide goods or services in the future because of a past event.</dd>
<dt>Current liabilities</dt> <dd>Obligations due within one year or the operating cycle.</dd>
<dt>Current portion of long-term debt</dt> <dd>The part of a longer loan due to be repaid in the next twelve months.</dd>
<dt>Long-term liabilities</dt> <dd>Obligations due after more than one year.</dd></dl>
:::

## 8.4 Equity: Owner's Capital, Retained Earnings and Draws

::: box kq
How is equity recorded in different kinds of businesses, and what makes it grow or shrink?
:::

Equity is the owners' claim. It grows when owners put money in and when the business earns profit, and it shrinks when owners take money out and when the business makes losses. How it is presented depends on the type of business.

### Sole Proprietorships

A sole proprietorship usually shows a single **owner's capital** account (often just "owner's equity"), as Sam's balance sheet does. It changes like this:

::formula Ending owner's equity = Beginning equity + Owner investments + Net income &minus; Owner's draws

### Partnerships and LLCs

A partnership keeps a separate capital account for each partner. An LLC usually calls its equity **members' equity** and may keep an account for each member. Each account rises with that owner's investments and share of profit and falls with that owner's withdrawals and share of losses, according to the agreement between the owners.

### Corporations

A corporation splits equity into two main parts:

- **Contributed capital:** the money shareholders paid the corporation for its shares. It is often shown as **common stock** plus **additional paid-in capital**, a split based on a legal figure called par value that has little meaning for most readers. Add the two together.
- **Retained earnings:** all the net income the corporation has earned since it began, minus all the dividends it has paid. Retained earnings are profit kept in the business, not a pile of cash. Most of it has usually been spent on inventory, equipment or loan repayments.

Northgate Supply's retained earnings grew from $354,000 to $418,000 in Year 3: $354,000 plus net income of $75,370, minus dividends of $11,370.

Some corporations also buy back their own shares. The cost of shares bought back, called **treasury stock**, is subtracted from equity.

### Negative Equity

If a business's losses and owner withdrawals exceed everything the owners have put in and earned, equity becomes negative: the business owes more than its assets are recorded at. A corporation in this position shows an **accumulated deficit**. Negative equity is a serious warning sign for lenders and suppliers, although a few large, steady companies show it because they have borrowed to buy back shares.

::: box cyu
1. An LLC with two members starts the year with members' equity of $120,000. It earns $64,000 of net income, and the members withdraw $50,000. What is members' equity at year end?
2. A corporation reports retained earnings of $2.4 million but only $150,000 of cash. Is that a contradiction? Explain.
3. A sole proprietor's equity fell during a profitable year. What must have happened?
:::

::: box terms
<dl><dt>Owner's capital</dt> <dd>The equity account of a sole proprietorship, or of each partner or member in a partnership or LLC.</dd>
<dt>Members' equity</dt> <dd>The equity of an LLC.</dd>
<dt>Contributed capital</dt> <dd>Money shareholders have paid a corporation for its shares, usually shown as common stock and additional paid-in capital.</dd>
<dt>Treasury stock</dt> <dd>A corporation's own shares that it has bought back; subtracted from equity.</dd>
<dt>Accumulated deficit</dt> <dd>Negative retained earnings.</dd></dl>
:::

## 8.5 The Layout, Line by Line

::: box kq
How is a classified balance sheet arranged, and what should you read first?
:::

A **classified balance sheet** groups assets and liabilities into current and long-term sections and shows subtotals for each. Most show two dates side by side so readers can see what changed. Table 8.2 shows Northgate Supply's balance sheet at the end of Years 2 and 3.

::table Table 8.2 | Northgate Supply, Inc.: Balance Sheets at December 31
cols: l | n | n
head: | Year 2 | Year 3
row: **Current assets** | |
ind: Cash | $72,000 | $86,000
ind: Accounts receivable, net | $221,000 | $248,000
ind: Inventory | $368,000 | $402,000
ind: Prepaid expenses | $12,000 | $14,000
sub: Total current assets | $673,000 | $750,000
row: **Property and equipment** | |
ind: Property and equipment, at cost | $470,000 | $486,000
ind: Less accumulated depreciation | &minus;$180,000 | &minus;$213,000
sub: Property and equipment, net | $290,000 | $273,000
total: Total assets | $963,000 | $1,023,000
row: **Current liabilities** | |
ind: Accounts payable | $176,000 | $198,000
ind: Accrued expenses | $38,000 | $41,000
ind: Line of credit | $50,000 | $60,000
ind: Current portion of long-term debt | $40,000 | $40,000
ind: Income tax payable | $5,000 | $6,000
sub: Total current liabilities | $309,000 | $345,000
row: Long-term debt, less current portion | $200,000 | $160,000
sub: Total liabilities | $509,000 | $505,000
row: **Shareholders' equity** | |
ind: Common stock and paid-in capital | $100,000 | $100,000
ind: Retained earnings | $354,000 | $418,000
sub: Total shareholders' equity | $454,000 | $518,000
total: Total liabilities and shareholders' equity | $963,000 | $1,023,000
src: Source: Northgate Supply, a fictional business. Northgate rents its warehouse month to month, so no long-term lease appears (chapter 9).
::end

### Reading Order

Start with the totals and the structure, then look at what moved.

**Size and mix.** Northgate has just over $1 million of assets. Three-quarters are current assets, mostly receivables and inventory, as you would expect for a distributor that holds stock and sells on credit. Its equipment is a small share.

**Who funds it.** About half the assets are funded by liabilities and half by shareholders' equity.

**What changed.** Receivables rose $27,000 and inventory $34,000, together much more than Northgate's $14,000 increase in cash. Long-term debt fell $40,000 as Northgate repaid its loan. Retained earnings rose $64,000: net income kept in the business.

### Connecting to the Other Statements

The balance sheet links to the other two statements, as chapter 2 showed. Net income of $75,370 and dividends of $11,370 explain the change in retained earnings. Depreciation of $42,000 for the year, less the $9,000 of accumulated depreciation removed when Northgate sold its old truck, explains the rise in accumulated depreciation from $180,000 to $213,000. The change in cash will be explained line by line by the cash flow statement in chapter 10.

Figure 8.1 shows Northgate's Year 3 balance sheet as two columns of equal height.

::figure fig8_1

::: box cyu
1. Using Table 8.2, what share of Northgate's total assets in Year 3 is inventory? Why might a lender pay close attention to that figure?
2. Northgate's equipment at cost rose $16,000, but net equipment fell $17,000. Explain how both can be true.
3. Northgate's long-term debt fell $40,000 in Year 3, yet the current portion stayed at $40,000. What does that tell you about its loan?
:::

::: box terms
<dl><dt>Classified balance sheet</dt> <dd>A balance sheet that groups assets and liabilities into current and long-term sections with subtotals.</dd></dl>
:::

## 8.6 Reading a Balance Sheet for Strength

::: box kq
How can a reader judge from the balance sheet whether a business can pay its bills and how much debt it carries?
:::

A few simple measures turn the balance sheet into answers. Chapter 14 covers ratios in depth; these four are the starting point.

### Working Capital

**Working capital** is current assets minus current liabilities: the cushion of short-term resources over short-term obligations.

::formula Working capital = Current assets &minus; Current liabilities

Northgate's working capital is $750,000 &minus; $345,000 = $405,000 in Year 3, up from $364,000.

### Current Ratio

The **current ratio** compares the two directly:

::formula Current ratio = Current assets &divide; Current liabilities

Northgate's current ratio is $750,000 &divide; $345,000 = 2.17 in Year 3, close to Year 2's 2.18. It has $2.17 of current assets for every dollar of obligations due within a year. A ratio below 1.0 means current liabilities exceed current assets, which can signal trouble paying bills, though some businesses that collect cash quickly from customers operate safely below 1.0.

### Quick Ratio

Inventory may take months to sell, and prepaid expenses cannot be turned into cash at all. The **quick ratio**, sometimes called the *acid-test ratio*, leaves them out:

::formula Quick ratio = (Cash + Accounts receivable) &divide; Current liabilities

Northgate's quick ratio is ($86,000 + $248,000) &divide; $345,000 = 0.97. Without selling any inventory, Northgate could cover 97% of its current liabilities. Its comfortable current ratio depends heavily on inventory.

### Debt-to-Equity

**Debt-to-equity** compares what the business owes with what its owners have in it:

::formula Debt-to-equity = Total liabilities &divide; Total equity

Northgate's debt-to-equity is $505,000 &divide; $518,000 = 0.97, down from 1.12 a year earlier. For every dollar of shareholders' equity, the business owes 97 cents. Some analysts use only interest-bearing debt in this ratio; chapter 14 shows both versions.

### What the Measures Say Together

Northgate is in reasonable health. Its working capital grew, its debt-to-equity fell as it repaid its loan and kept profits, and its current ratio is steady. The quick ratio is the point to watch: much of the business's short-term strength sits in inventory, and inventory grew faster than sales in Year 3 (9.2% against 6.7%). If it keeps growing faster than sales, Northgate will tie up more cash in stock (chapter 11).

::table Table 8.3 | Northgate Supply: four balance sheet measures
cols: l | n | n
head: | Year 2 | Year 3
row: Working capital | $364,000 | $405,000
row: Current ratio | 2.18 | 2.17
row: Quick ratio | 0.95 | 0.97
row: Debt-to-equity | 1.12 | 0.97
src: Source: Calculated from Table 8.2.
::end

::: box cyu
1. A retailer has current assets of $480,000, of which $310,000 is inventory, and current liabilities of $300,000. Calculate its current ratio and quick ratio. What do the two together suggest?
2. A software company has a current ratio of 0.8, but most of its current liabilities are unearned revenue from annual subscriptions paid in advance. Should a lender be worried? Explain.
3. Northgate's debt-to-equity fell from 1.12 to 0.97 while total liabilities fell only $4,000. What else caused the fall?
:::

::: box terms
<dl><dt>Working capital</dt> <dd>Current assets minus current liabilities.</dd>
<dt>Current ratio</dt> <dd>Current assets divided by current liabilities.</dd>
<dt>Quick ratio</dt> <dd>Cash plus accounts receivable, divided by current liabilities. Also called the acid-test ratio.</dd>
<dt>Debt-to-equity</dt> <dd>Total liabilities divided by total equity.</dd></dl>
:::

## 8.7 Sam's Balance Sheet

::: box kq
How does a small business's balance sheet change from one year to the next, and what does the change reveal?
:::

At the end of Year 1, Sam's balance sheet was simple (Table 2.3). In Year 2, Sam bought a second cart with a new $20,000 loan, as the Unit 1 Review described. Table 8.4 shows both year-ends as classified balance sheets.

::table Table 8.4 | Sam's Coffee Cart: classified balance sheets at December 31
cols: l | n | n
head: | Year 1 | Year 2
row: **Current assets** | |
ind: Cash | $17,300 | $36,240
ind: Accounts receivable | $4,000 | $3,000
sub: Total current assets | $21,300 | $39,240
row: **Equipment** | |
ind: Carts and machines, at cost | $18,000 | $42,000
ind: Less accumulated depreciation | &minus;$3,000 | &minus;$10,000
sub: Equipment, net | $15,000 | $32,000
total: Total assets | $36,300 | $71,240
row: **Current liabilities** | |
ind: Current portion of bank loans | $2,000 | $5,408
row: **Long-term liabilities** | |
ind: Bank loans, less current portion | $6,000 | $17,392
sub: Total liabilities | $8,000 | $22,800
row: **Owner's equity** | $28,300 | $48,440
total: Total liabilities and owner's equity | $36,300 | $71,240
src: Source: Sam's coffee cart, a fictional business. The Year 2 current portion is $2,000 on the original loan plus $3,408 of principal due on the new loan in Year 3, from its repayment schedule (chapter 9).
::end

### What Changed

Sam's total assets nearly doubled, from $36,300 to $71,240. Two-thirds of the increase came from the second cart, funded mostly by the new loan, and the rest from cash. Liabilities nearly tripled to $22,800, but owner's equity grew by $20,140 because Sam's profit of $50,140 exceeded draws of $30,000.

### Strength Measures

Sam's current ratio is $39,240 &divide; $5,408 = 7.26, and every current asset is cash or a receivable, so the quick ratio is the same. Debt-to-equity rose from 0.28 to 0.47. Sam carries more debt than a year ago but has ample cash to meet the next year's loan payments.

::: box cyu
1. Calculate Sam's working capital, current ratio and debt-to-equity at the end of Year 1. Compare them with Year 2.
2. Sam's cash nearly doubled while profit rose about 50%. Using the balance sheets, give two reasons.
3. If Sam took a $25,000 draw in early Year 3, what would happen to the current ratio? Recalculate it.
:::

::: box bip long "A Balance Sheet Before and After a Loan"
Rosa is thinking about buying a larger oven for $45,000 instead of leasing one as her plan in chapter 5 assumed. Her bank offers a $50,000 five-year equipment loan: $45,000 for the oven and $5,000 to keep as a cash cushion. Hearth's bookkeeper prepares the balance sheet at March 31, then shows how it would look the day after the loan is taken and the oven is bought. Like many small businesses, Hearth prepares its statements for its own use and its bank, and they do not record the shop lease as GAAP would (chapter 9 explains the difference).

::table Table 8.5 | Hearth Bakery: balance sheet at March 31, before and after the oven loan
cols: l | n | n
head: | Before | After
row: **Current assets** | |
ind: Cash | $22,000 | $27,000
ind: Accounts receivable (cafés) | $9,500 | $9,500
ind: Inventory (ingredients and packaging) | $4,200 | $4,200
ind: Prepaid expenses | $1,800 | $1,800
sub: Total current assets | $37,500 | $42,500
row: **Long-term assets** | |
ind: Equipment and fit-out, at cost | $96,000 | $141,000
ind: Less accumulated depreciation | &minus;$28,000 | &minus;$28,000
ind: Rent deposit | $6,500 | $6,500
total: Total assets | $112,000 | $162,000
row: **Current liabilities** | |
ind: Accounts payable | $7,800 | $7,800
ind: Accrued wages | $3,100 | $3,100
ind: Current portion of loans | $6,000 | $14,000
sub: Total current liabilities | $16,900 | $24,900
row: Loans, less current portion | $24,000 | $66,000
sub: Total liabilities | $40,900 | $90,900
row: **Owner's equity** | $71,100 | $71,100
total: Total liabilities and owner's equity | $112,000 | $162,000
src: Source: Hearth Bakery, a fictional business. About $8,000 of the new loan's principal is due in the first year.
::end

Taking the loan does not change equity at all: assets and liabilities both rise by $50,000. But the measures of strength shift. The current ratio falls from 2.22 to 1.71 because $8,000 of the loan is due within a year while only $5,000 of the cash stays. Debt-to-equity more than doubles, from 0.58 to 1.28: Hearth would owe more than its owner has in the business.

None of this means the loan is a bad idea. The larger oven would let Hearth grow past the $80,000 sales limit in chapter 5. Whether it pays depends on whether the extra contribution margin covers the loan payments, which the cash flow statement and a forecast must show (chapters 10 and 13).

**Questions**

1. Calculate Hearth's working capital before and after the loan. Why did it fall when cash rose?
2. Rosa's bank requires her to keep a current ratio of at least 1.5 and debt-to-equity below 1.5 while the loan is outstanding. Does the "after" balance sheet meet both conditions? How much room is left on each?
3. Suppose Rosa leased the oven instead and the lease did not appear on her balance sheet. How would the two measures compare with the loan? Does that make the lease less risky? Explain.
4. A year after the loan, the oven will have been depreciated by $7,500 and the loan balance reduced by $8,000. Assuming everything else stayed the same, what would happen to Hearth's equity? (Hint: depreciation is an expense.)
:::

::: box tla long "Build a Balance Sheet"
The following items come from the records of a small printing business, Ridgeway Print, at December 31. They are in no particular order.

::table Table 8.6 | Ridgeway Print: account balances at December 31
cols: l | n
head: Item | Amount
row: Accounts payable | $14,200
row: Printing equipment, at cost | $96,000
row: Cash | $11,600
row: Customer deposits for January jobs | $3,800
row: Accumulated depreciation on equipment | $41,000
row: Accounts receivable | $22,400
row: Paper and ink inventory | $8,300
row: Equipment loan, total balance | $30,000
row: Prepaid insurance | $1,500
row: Accrued wages | $2,600
row: Delivery van, at cost | $28,000
row: Accumulated depreciation on van | $12,000
src: Source: Fictional example. $7,500 of the equipment loan is due next year.
::end

1. Prepare a classified balance sheet. Calculate owner's equity as the balancing figure.
2. Calculate working capital, the current ratio, the quick ratio and debt-to-equity.
3. Write two sentences on Ridgeway's financial strength for its owner.
4. If you can, build a simple balance sheet for a business you know, using estimates where needed.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Assets equal liabilities plus equity. Every transaction changes at least two items and keeps the equation in balance. Equity is what remains for the owners after liabilities. (8.1)
- Assets are current if they will be turned into cash or used within a year or the operating cycle, and long-term otherwise. Most are recorded at cost, so book values can differ from market values. (8.2)
- Liabilities are current if due within a year. The current portion of long-term debt is the principal due in the next twelve months. Commitments for future deliveries are not liabilities. (8.3)
- Equity rises with owner investment and profit and falls with withdrawals and losses. Corporations split it into contributed capital and retained earnings, which are profit kept in the business, not cash. (8.4)
- A classified balance sheet groups items into current and long-term sections. Read the size and mix, who funds the assets, and what changed. (8.5)
- Working capital, the current ratio, the quick ratio and debt-to-equity are the first measures of financial strength. (8.6)
- Sam's Year 2 balance sheet shows a business that nearly doubled in size, took on more debt and still grew its equity. (8.7)

</div>

### Multiple-Choice Questions

::mcq
1. A business has total assets of $640,000 and total equity of $260,000. What are its total liabilities?
   a) $260,000
   b) $900,000
   c) $380,000
   d) $640,000
2. A business buys $25,000 of equipment, paying $5,000 in cash and financing the rest with a loan. What is the immediate effect?
   a) Assets rise $20,000; liabilities rise $20,000.
   b) Assets rise $25,000; equity rises $25,000.
   c) Assets do not change; liabilities rise $20,000.
   d) Assets fall $5,000; equity falls $5,000.
3. A corporation begins the year with retained earnings of $800,000, earns net income of $190,000 and pays $70,000 of dividends. What are ending retained earnings?
   a) $990,000
   b) $730,000
   c) $1,060,000
   d) $920,000
4. A company has current assets of $520,000, of which $200,000 is inventory and $20,000 prepaid expenses, and current liabilities of $400,000. What is its quick ratio?
   a) 1.30
   b) 0.75
   c) 0.80
   d) 0.50
5. A $120,000 bank loan requires $24,000 of principal to be repaid each year. How should it appear on today's balance sheet?
   a) $120,000 as a current liability
   b) $24,000 as a current liability and $96,000 as a long-term liability
   c) $120,000 as a long-term liability
   d) $96,000 as a current liability and $24,000 as a long-term liability
6. Which of these is NOT a liability on December 31?
   a) Wages earned by staff in the last week of December, paid on January 3
   b) A customer's deposit for a job to be done in February
   c) A signed contract to buy materials to be delivered in March
   d) Sales tax collected from customers in December, due to the state in January
7. A business's equity fell during a year in which it reported net income of $45,000 and the owner made no new investment. Which explains it?
   a) The business repaid a loan.
   b) The owner withdrew more than $45,000.
   c) Depreciation was higher than expected.
   d) Inventory increased.
8. A business borrows $100,000 and keeps it as cash. What happens to its current ratio, which was 2.0 with $300,000 of current assets, if $20,000 of the loan is due within a year?
   a) It rises to about 2.5.
   b) It stays at 2.0.
   c) It falls to about 1.6.
   d) It falls to 1.0.
9. A building bought for $500,000 in 2005 has accumulated depreciation of $260,000 and would sell today for $1.3 million. What is its book value?
   a) $1,300,000
   b) $240,000
   c) $500,000
   d) $760,000
10. Two businesses each have a current ratio of 2.0. Business A's current assets are mostly cash and receivables; Business B's are mostly slow-moving inventory. Which statement is correct?
    a) They are equally able to pay their bills.
    b) Business B has more working capital.
    c) Business A has a stronger quick ratio and is better placed to pay short-term bills.
    d) Business B's debt-to-equity must be higher.
::end

### Short-Answer Questions

1. Using Table 8.2 and Table 8.3, write a short note to Northgate's bank summarizing its financial position at the end of Year 3. Include one strength, one point to watch and the figures that support each.
2. Trace these three transactions through the accounting equation, showing the effect on each item: (a) a business collects $6,000 from a customer who owed it; (b) it buys $9,000 of inventory on credit; (c) it pays $2,500 of interest on a loan.
3. Rosa's banker says, "Your equity didn't change when you borrowed, so the loan doesn't make you any riskier." Write a reply explaining what did change on Hearth's balance sheet and why it matters.

```

_[Claude used Bash]_

Chapter 8 is written. Next, its figure and Chapter 9's numbers: receivables aging, inventory methods, depreciation schedules, goodwill, and two loan schedules.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Now the lease figures for section 9.7, computed before I write the chapter.

_[Claude used Bash]_

Writing Chapter 9.

**Claude created `ch09.md`**

```markdown
@chapter 9 | Assets and Debts Up Close
@unit 3
@intro
Chapter 8 read the balance sheet from the top. This chapter looks closely at the lines that need the most judgment. Accounts receivable depends on how much customers will actually pay. Inventory depends on which costs are assigned to the goods still on the shelf. Equipment depends on estimates of how long it will last. Intangible assets and goodwill depend on what was paid for them. On the other side, loans and leases depend on schedules of payments that stretch years ahead.

Each of these items can be measured in more than one acceptable way, and each choice changes the numbers. Knowing the choices lets you read a balance sheet with the right amount of trust, and ask the right questions when something looks too good.
@endintro

By the end of this chapter you will be able to:

- estimate uncollectible receivables with an aging schedule and explain the allowance;
- calculate cost of goods sold and ending inventory under FIFO, LIFO and weighted average;
- calculate depreciation by the straight-line, declining-balance and units-of-production methods;
- explain how intangible assets and goodwill are recorded and amortized;
- describe accounts payable, accrued expenses and other short-term obligations;
- build a loan repayment schedule and split each payment into interest and principal;
- explain how leases appear on a balance sheet under U.S. GAAP.

## 9.1 Accounts Receivable: Unpaid Invoices

::: box kq
How does a business decide how much of the money customers owe it will actually be collected?
:::

When a business sells on credit, it records revenue and an **account receivable**. Not every customer pays. Some pay late, some dispute invoices, and a few go out of business. The balance sheet shows receivables at the amount the business expects to collect, not the total invoiced.

### The Allowance for Doubtful Accounts

Under the accrual basis, a business estimates its likely losses on receivables at the end of each period and records them as an **allowance for doubtful accounts**, a reduction from receivables. The estimate is also recorded as an expense, usually called **bad debt expense** or *credit loss expense*, in the same period as the sales. This follows the matching idea from chapter 4: the cost of customers who will not pay belongs with the sales made to them.

When the business later gives up on a specific invoice, it **writes it off**: it removes the invoice from receivables and from the allowance. The write-off does not reduce profit at that point, because the loss was already expected and expensed through the allowance.

### The Aging Schedule

Most businesses estimate the allowance with an **aging schedule**, which sorts unpaid invoices by how long they have been outstanding. The older an invoice, the less likely it is to be paid. Northgate Supply's terms are 30 days. Its aging schedule at the end of Year 3:

::table Table 9.1 | Northgate Supply: accounts receivable aging at December 31, Year 3
cols: l | n | n | n
head: Days since invoice | Amount owed | Estimated uncollectible | Allowance
row: 0 to 30 days | $170,000 | 1% | $1,700
row: 31 to 60 days | $60,000 | 4% | $2,400
row: 61 to 90 days | $20,000 | 15% | $3,000
row: Over 90 days | $10,200 | 50% | $5,100
total: Total | $260,200 | | $12,200
src: Source: Northgate Supply, a fictional business. Estimated percentages are based on Northgate's own collection history.
::end

Northgate expects to collect $260,200 &minus; $12,200 = $248,000, the "accounts receivable, net" on its balance sheet in Table 8.2.

### Days Sales Outstanding

A quick way to judge how fast customers pay is **days sales outstanding (DSO)**: receivables divided by annual sales, multiplied by 365. Northgate's DSO is $248,000 &divide; $2,400,000 &times; 365 = 37.7 days. On 30-day terms, customers are paying about a week late on average. Chapter 12 shows how to bring this down, and chapter 14 covers DSO with the other efficiency ratios.

### What to Watch

A growing share of old invoices is an early warning sign. So is an allowance that shrinks while receivables grow. A business under pressure to show profit can be tempted to lower its loss estimates, which raises profit today and creates larger write-offs later.

::: box cyu
1. A wholesaler has $90,000 of receivables under 30 days old, $25,000 between 31 and 60 days and $8,000 over 60 days. It estimates losses of 2%, 6% and 40% respectively. What allowance should it record, and what is net receivables?
2. A company writes off a $3,500 invoice from a customer that has closed. What happens to net receivables and to profit at the moment of the write-off?
3. A distributor's DSO rose from 38 to 51 days over a year while sales were flat. What might explain it, and what does it do to cash?
:::

::: box terms
<dl><dt>Allowance for doubtful accounts</dt> <dd>An estimate of receivables that will not be collected, subtracted from accounts receivable.</dd>
<dt>Bad debt expense</dt> <dd>The expense recorded for expected credit losses on receivables. Also called credit loss expense.</dd>
<dt>Write-off</dt> <dd>Removing a specific uncollectible invoice from receivables and from the allowance.</dd>
<dt>Aging schedule</dt> <dd>A list of unpaid invoices sorted by how long they have been outstanding.</dd>
<dt>Days sales outstanding (DSO)</dt> <dd>Accounts receivable divided by annual sales, times 365: the average number of days customers take to pay.</dd></dl>
:::

## 9.2 Inventory: Stock on Hand

::: box kq
When identical goods are bought at different prices, which cost goes to the income statement and which stays on the balance sheet?
:::

Inventory is often a business's largest current asset, as it is for Northgate. Chapter 3 showed that cost of goods sold equals beginning inventory plus purchases minus ending inventory. When prices change during the year, the business must decide which costs belong to the units sold and which to the units still on hand. The choice is called a **cost flow assumption**.

### Three Methods

Northgate stocks a case of contractor screws. During the year it starts with 100 cases bought at $40, buys 300 more at $44 and later 200 more at $47. It sells 450 cases at $60 each. Goods available for sale cost $26,600 in total. The question is how to split that $26,600 between the 450 cases sold and the 150 cases left.

**First-in, first-out (FIFO)** assumes the oldest units are sold first. Cost of goods sold is 100 &times; $40 + 300 &times; $44 + 50 &times; $47 = $19,550. The 150 cases left are the newest, at $47 each: $7,050.

**Last-in, first-out (LIFO)** assumes the newest units are sold first. Cost of goods sold is 200 &times; $47 + 250 &times; $44 = $20,400. The 150 cases left are the oldest: 50 at $44 and 100 at $40, or $6,200.

**Weighted average** spreads the total cost evenly: $26,600 &divide; 600 cases = $44.33 a case. Cost of goods sold is $19,950, and ending inventory is $6,650.

::table Table 9.2 | Contractor screws under three cost flow assumptions
cols: l | n | n | n
head: | FIFO | LIFO | Weighted average
row: Sales (450 &times; $60) | $27,000 | $27,000 | $27,000
row: Cost of goods sold | $19,550 | $20,400 | $19,950
sub: Gross profit | $7,450 | $6,600 | $7,050
row: Ending inventory (150 cases) | $7,050 | $6,200 | $6,650
src: Source: Northgate Supply, a fictional example. Weighted-average figures use the unrounded average cost.
::end

### What the Choice Changes

The physical goods and the cash are the same under every method. Only the split of costs between the income statement and the balance sheet changes. When prices are rising, FIFO reports higher profit and a higher inventory value, because the cheaper old costs go to cost of goods sold. LIFO reports lower profit, closer to current costs, and an inventory figure based on old prices. Weighted average falls between.

U.S. GAAP allows all three. International accounting standards do not allow LIFO. Tax rules on inventory methods have their own requirements, so a business choosing or changing a method should consult its accountant. Once chosen, a method must be used consistently, so results can be compared from year to year.

### Writing Inventory Down

Inventory must not be carried at more than it can be sold for. If goods are damaged, out of date or no longer in demand, the business reduces their recorded cost to the amount it expects to receive, less the costs of selling them, and records the reduction as an expense. If Northgate's 150 remaining cases (FIFO cost $7,050) could now be sold for only $39 each after selling costs, it would write them down to $5,850, an expense of $1,200.

### Shrinkage and Counts

The inventory in the records and the inventory on the shelves are not always the same. Theft, damage, spoilage and recording errors create **shrinkage** (chapter 6). Businesses count their stock at least once a year and adjust the records to match; the difference is an expense.

### Inventory Turnover

**Inventory turnover** shows how many times a business sells through its average stock in a year: cost of goods sold divided by average inventory. Northgate's average inventory in Year 3 was ($368,000 + $402,000) &divide; 2 = $385,000, so its turnover was $1,608,000 &divide; $385,000 = 4.18 times, or about every 87 days. Chapter 12 shows why this matters for cash.

::: box cyu
1. A shop starts with 40 units at $10, buys 60 at $12 and sells 70. Calculate cost of goods sold and ending inventory under FIFO and LIFO.
2. In a year when supplier prices fell sharply, which method would report the higher gross profit, and why?
3. A clothing store's inventory turnover fell from 5.0 to 3.5 times a year. What could explain it, and what are the consequences for cash and for the risk of markdowns?
:::

::: box terms
<dl><dt>Cost flow assumption</dt> <dd>The rule a business uses to assign costs to units sold and units remaining when prices change.</dd>
<dt>FIFO</dt> <dd>First-in, first-out: the oldest costs go to cost of goods sold first.</dd>
<dt>LIFO</dt> <dd>Last-in, first-out: the newest costs go to cost of goods sold first. Allowed under U.S. GAAP but not under international standards.</dd>
<dt>Weighted average</dt> <dd>Assigning the average cost of all units available to each unit sold and remaining.</dd>
<dt>Inventory turnover</dt> <dd>Cost of goods sold divided by average inventory.</dd></dl>
:::

## 9.3 Equipment and Depreciation

::: box kq
How does a business choose how fast to depreciate its equipment, and what difference does the choice make?
:::

Chapter 1 introduced depreciation as spreading the cost of a long-lasting asset over the years it is used. Three estimates and one method choice determine the yearly amount.

### The Estimates

- **Cost:** the purchase price plus what it takes to get the asset ready for use, such as delivery and installation.
- **Useful life:** how long the business expects to use the asset, in years or in units of use.
- **Salvage value** (or *residual value*): what the business expects to get for the asset at the end of its useful life.

Cost minus salvage value is the **depreciable amount**, the total that will be expensed over the asset's life.

### Three Methods

A florist buys a delivery van for $48,000, expects to use it for five years and to sell it then for $8,000. The depreciable amount is $40,000.

**Straight-line** spreads the depreciable amount evenly: $40,000 &divide; 5 = $8,000 a year. This is the most common method and the one used in Sam's and Northgate's examples.

**Declining balance** charges more depreciation early and less later. The common *double-declining-balance* method applies twice the straight-line rate to the asset's remaining book value each year: here 2 &times; 20% = 40%. Depreciation stops when book value reaches salvage value.

**Units of production** ties depreciation to use. Hearth's new oven costs $9,000, has a salvage value of $600 and is expected to run 14,000 hours. That is ($9,000 &minus; $600) &divide; 14,000 = $0.60 an hour. In a year of 2,400 hours, depreciation is $1,440.

::table Table 9.3 | The florist's $48,000 van: straight-line and double-declining-balance depreciation
cols: l | n | n | n | n
head: Year | Straight-line | Book value | Double-declining | Book value
row: 1 | $8,000 | $40,000 | $19,200 | $28,800
row: 2 | $8,000 | $32,000 | $11,520 | $17,280
row: 3 | $8,000 | $24,000 | $6,912 | $10,368
row: 4 | $8,000 | $16,000 | $2,368 | $8,000
row: 5 | $8,000 | $8,000 | $0 | $8,000
total: Total | $40,000 | | $40,000 |
src: Source: Fictional example. Double-declining depreciation in Year 4 is limited to $2,368 so book value does not fall below the $8,000 salvage value.
::end

Both methods expense the same $40,000 in total. They differ only in timing. Figure 9.1 shows the two paths of book value.

::figure fig9_1

### Repairs Versus Improvements

Spending on an existing asset is either a **repair**, which keeps it working as before and is an expense, or an **improvement**, which extends its life or makes it more capable and is added to its cost and depreciated. A new set of tires on the van is a repair. Fitting it with refrigeration for flowers is an improvement.

### Depreciation for Taxes

The depreciation rules for tax returns are separate from the accounting methods above. In the United States, the IRS explains them in Publication 946, *How to Depreciate Property*, which covers the Modified Accelerated Cost Recovery System (MACRS), the Section 179 deduction and special depreciation allowances. Tax depreciation is often faster than accounting depreciation. This book does not give the tax rules or limits; ask an accountant.

### Book Value Is Not Market Value

Depreciation allocates cost; it does not measure what an asset would sell for. A van can lose market value faster or slower than its book value falls. When an asset is sold, the difference between price and book value is a gain or loss (chapter 3).

::: box cyu
1. A bakery buys a mixer for $12,500, pays $500 to install it, and expects to use it for 8 years with a $1,000 salvage value. What is straight-line depreciation a year?
2. Using Table 9.3, what would the florist report as a gain or loss if it sold the van at the end of Year 3 for $23,000 under each method?
3. A company switches its delivery fleet from straight-line to double-declining-balance depreciation. What happens to its reported profit in the next two years, and does its cash change?
:::

::: box terms
<dl><dt>Useful life</dt> <dd>The period or amount of use over which an asset is expected to serve the business.</dd>
<dt>Salvage value</dt> <dd>The expected value of an asset at the end of its useful life. Also called residual value.</dd>
<dt>Straight-line depreciation</dt> <dd>Spreading cost minus salvage value evenly over the useful life.</dd>
<dt>Declining-balance depreciation</dt> <dd>Applying a fixed rate to the remaining book value each year, so depreciation is highest early.</dd>
<dt>Units-of-production depreciation</dt> <dd>Depreciation based on actual use, such as hours or miles.</dd></dl>
:::

## 9.4 Intangible Assets

::: box kq
Which non-physical assets appear on a balance sheet, and how are they recorded?
:::

An **intangible asset** has value but no physical form: a patent, a trademark, a software license, a customer list, a franchise right. Whether it appears on the balance sheet depends mainly on how the business got it.

### Bought Versus Built

Intangibles a business **buys** are recorded at their cost. Intangibles a business **builds** itself, such as its brand, its research or its customer relationships, are generally not recorded as assets; the costs of building them are expensed as they are incurred, with limited exceptions such as some software development costs. This is why a famous brand built over decades may not appear on its owner's balance sheet at all, while a smaller brand bought from someone else does.

### Amortization

Intangibles with a limited life are **amortized**: their cost is spread over their useful life, just as depreciation spreads the cost of equipment (chapter 6 introduced the term). A customer list bought for $15,000 and expected to be useful for five years is amortized at $3,000 a year. Intangibles with no foreseeable end to their life, such as some trademarks, are not amortized but are checked regularly for a fall in value, called **impairment**.

### Goodwill

When one business buys another, it often pays more than the fair value of the identifiable assets it acquires, less the liabilities it takes on. The excess is **goodwill**: the value of things such as the acquired business's reputation, location, staff and expected future earnings that cannot be separated and recorded on their own.

Suppose Rosa buys a smaller bakery across town for $180,000. Its ovens and equipment are worth $70,000, its inventory $5,000 and its customer list $15,000, and Rosa takes on no liabilities. The identifiable assets total $90,000, so goodwill is $180,000 &minus; $90,000 = $90,000.

U.S. GAAP treats goodwill differently depending on the business. Public companies do not amortize goodwill; they test it for impairment. Private companies may instead choose an accounting alternative introduced by the FASB in 2014 (ASU 2014-02), under which goodwill is amortized on a straight-line basis over 10 years, or less if another useful life is more appropriate. If Hearth used that alternative, it would amortize the $90,000 of goodwill at $9,000 a year, in addition to $3,000 a year on the customer list.

### Reading Intangibles With Care

Large goodwill balances deserve attention. They mean the business paid a premium for an acquisition, and if the acquired business performs worse than expected, a large impairment charge can wipe out a year's profit. Lenders often subtract goodwill and other intangibles from equity when judging a borrower's strength, because they usually cannot be sold separately to repay a loan.

::: box cyu
1. A company buys a competitor for $2.4 million. The fair value of the competitor's identifiable assets is $1.9 million and its liabilities are $350,000. Calculate goodwill.
2. Why might two otherwise similar companies show very different intangible assets if one grew by acquisition and the other built its brand itself?
3. A lender calculates a borrower's equity "excluding intangibles." Northgate has no intangibles. If a borrower had equity of $500,000, including $180,000 of goodwill, what would the lender's figure be, and why might it use it?
:::

::: box terms
<dl><dt>Intangible asset</dt> <dd>An asset without physical form, such as a patent, trademark, license or customer list.</dd>
<dt>Amortization</dt> <dd>Spreading the cost of an intangible asset over its useful life.</dd>
<dt>Impairment</dt> <dd>A fall in an asset's value below its recorded amount, which must be recorded as a loss.</dd>
<dt>Goodwill</dt> <dd>The amount paid for a business above the fair value of its identifiable net assets.</dd></dl>
:::

## 9.5 Accounts Payable and Accrued Expenses

::: box kq
What short-term obligations does a business carry, and how are they managed?
:::

The current liabilities section of most balance sheets is dominated by a few items.

### Accounts Payable

**Accounts payable** is what the business owes suppliers for goods and services it has received. It is, in effect, short-term financing that suppliers provide free of interest, as long as the business pays within the agreed terms. Northgate owes its suppliers $198,000 at the end of Year 3.

A common measure is **days payable outstanding (DPO)**: accounts payable divided by cost of goods sold, multiplied by 365. Northgate's DPO is $198,000 &divide; $1,608,000 &times; 365 = 44.9 days. Northgate collects from customers in about 38 days and pays suppliers in about 45: suppliers fund part of its receivables. Chapter 12 shows how DSO, DPO and inventory days combine into the cash conversion cycle.

### Accrued Expenses

**Accrued expenses** are costs incurred but not yet billed or paid at the balance sheet date (chapter 4): wages for the last days of the period, interest building up on loans, utilities used but not yet billed. Northgate's accrued expenses are $41,000.

### Payroll and Sales Tax Liabilities

When a business pays employees, it withholds income tax and the employees' share of payroll taxes from their pay and owes those amounts, plus its own share of payroll taxes, to the government. Until it pays them over, they are liabilities. Sales tax collected from customers is likewise owed to the state and is a liability until remitted, not revenue (chapter 3). These amounts belong to the government; using them to pay other bills is a serious mistake, and the penalties for not paying them over can be severe. Ask an accountant or the relevant tax agency about the deadlines that apply.

### Unearned Revenue and Other Items

Customer deposits, gift cards and subscriptions paid in advance are liabilities until earned (chapter 4). Other current liabilities can include income tax owed and amounts due to owners.

::: box cyu
1. A retailer's cost of goods sold is $3.65 million a year and its accounts payable is $250,000. Calculate its DPO. If its suppliers offer 30-day terms, is it paying on time?
2. A business owner, short of cash, uses $8,000 of payroll taxes withheld from employees to pay rent, planning to catch up next month. Why is this dangerous?
3. Why might a supplier look at a customer's DPO before extending credit?
:::

::: box terms
<dl><dt>Days payable outstanding (DPO)</dt> <dd>Accounts payable divided by cost of goods sold, times 365: the average number of days a business takes to pay suppliers.</dd>
<dt>Payroll tax liabilities</dt> <dd>Taxes withheld from employees' pay and the employer's own payroll taxes, owed to the government until paid.</dd></dl>
:::

## 9.6 Loans: Principal, Interest and Repayment Schedules

::: box kq
How does a loan payment split between interest and principal, and how does that split change over time?
:::

Most business loans are repaid in regular installments. Each payment covers the interest built up since the last payment and repays some principal. As the principal falls, the interest portion shrinks and the principal portion grows. A table of payments showing this split is called a **repayment schedule** or *amortization schedule*.

### Hearth's Equipment Loan

Rosa's bank offers the $50,000 equipment loan from chapter 8 at 7.5% a year for five years, repaid in 60 equal monthly payments. The monthly interest rate is 7.5% &divide; 12 = 0.625%. The payment that repays the loan exactly in 60 months is $1,001.90. (Banks calculate this with a standard formula, which spreadsheet programs provide as the PMT function: here, PMT(0.075/12, 60, -50000).)

::table Table 9.4 | Hearth Bakery: first months of the $50,000 equipment loan
cols: n | n | n | n | n
head: Month | Payment | Interest | Principal | Balance after payment
row: 1 | $1,001.90 | $312.50 | $689.40 | $49,310.60
row: 2 | $1,001.90 | $308.19 | $693.71 | $48,616.89
row: 3 | $1,001.90 | $303.86 | $698.04 | $47,918.85
row: 12 | $1,001.90 | $263.59 | $738.31 | $41,436.82
src: Source: Fictional example. Interest each month is the previous balance &times; 0.625%, rounded to the cent.
::end

In month 1, interest is $50,000 &times; 0.625% = $312.50, so $689.40 of the payment reduces principal. By month 12, interest has fallen to $263.59.

::table Table 9.5 | Hearth Bakery: the equipment loan by year
cols: n | n | n | n
head: Year | Interest | Principal repaid | Balance at year end
row: 1 | $3,459.62 | $8,563.18 | $41,436.82
row: 2 | $2,794.82 | $9,227.98 | $32,208.84
row: 3 | $2,078.45 | $9,944.35 | $22,264.49
row: 4 | $1,306.43 | $10,716.37 | $11,548.12
row: 5 | $474.50 | $11,548.12 | $0.00
total: Total | $10,113.82 | $50,000.00 |
src: Source: Fictional example. The final payment is $1,001.72, slightly less than the others, because of rounding.
::end

Over five years Rosa pays $10,113.82 of interest on top of the $50,000 borrowed. Figure 9.2 shows how the split shifts from year to year.

::figure fig9_2

### Reading the Schedule

The schedule answers questions every borrower faces. The **current portion** on the balance sheet is next year's principal: $8,563 at the start of the loan, which is the figure in chapter 8's Table 8.5. **Interest expense** on the income statement is the interest column for the year. And the cash leaving the business is the full payment, $12,022.80 a year, of which only the interest is an expense.

### Other Loan Features

- **Fixed or variable rate.** A fixed rate stays the same; a variable rate moves with a benchmark rate, so payments can rise.
- **Collateral.** Assets the lender can take if the loan is not repaid, often the equipment the loan paid for.
- **Personal guarantee.** Lenders often ask small-business owners to guarantee a business loan personally, which puts their own assets at risk if the business cannot pay.
- **Covenants.** Conditions in the loan agreement, such as the minimum current ratio and maximum debt-to-equity in Rosa's bank offer. Breaking a covenant can let the lender demand early repayment.
- **Balloon payment.** A large final payment on a loan whose regular payments do not repay all the principal.
- **Line of credit.** Unlike a term loan, a line of credit lets the business borrow and repay as needed up to a limit, paying interest only on what it uses (chapter 12).

::: box cyu
1. A business borrows $24,000 at 6% a year, repaid in 24 monthly payments of $1,063.68. What are the interest and principal in the first payment, and the balance after it?
2. Using Table 9.5, what share of Rosa's total payments in Year 1 is interest? In Year 5?
3. Why is the current portion of a loan larger each year, even though the payment stays the same?
:::

::: box terms
<dl><dt>Repayment schedule</dt> <dd>A table showing each loan payment split into interest and principal, and the balance after each payment. Also called an amortization schedule.</dd>
<dt>Collateral</dt> <dd>Assets a lender can claim if a loan is not repaid.</dd>
<dt>Personal guarantee</dt> <dd>An owner's promise to repay a business loan personally if the business cannot.</dd>
<dt>Covenant</dt> <dd>A condition in a loan agreement that the borrower must meet.</dd>
<dt>Balloon payment</dt> <dd>A large final loan payment that repays the remaining principal.</dd></dl>
:::

## 9.7 Leases

::: box kq
How do leases appear on a balance sheet, and why do lenders care about them?
:::

Many businesses lease rather than buy: shops, offices, warehouses, vehicles and equipment. For many years, most leases did not appear on the balance sheet at all. That changed with the FASB's leasing standard, Topic 842.

### Leases Under U.S. GAAP

Under Topic 842, a business that leases an asset (the **lessee**) records two items for each lease longer than twelve months: a **right-of-use asset**, representing its right to use the leased item, and a **lease liability**, representing its obligation to make the lease payments. Lessees may elect not to record leases with a term of twelve months or less, provided there is no purchase option the lessee is reasonably certain to use. The payments on those short-term leases are simply expensed.

The lease liability is measured as the **present value** of the future lease payments: their value today after allowing for the time value of money, using an interest rate called the *discount rate*. Present value is less than the total of the payments because money paid in the future is worth less than money paid today.

### Operating and Finance Leases

Topic 842 sorts leases into two types. A **finance lease** is in effect a purchase financed over time, for example when the lease runs for most of the asset's life or ownership passes at the end. The lessee records amortization of the right-of-use asset and interest on the lease liability, much like owning the asset with a loan. An **operating lease** is everything else. The lessee usually records a single, even lease cost each period. Both types appear on the balance sheet.

### Hearth's Shop Lease

Suppose Hearth signs a new five-year lease on its shop at $6,500 a month. Using a discount rate of 7% a year, the present value of the 60 payments is $328,263. Under Topic 842, Hearth would record a right-of-use asset and a lease liability of $328,263. About $56,822 of the liability would be current: the part of next year's $78,000 of payments that reduces the liability, with the rest representing interest.

As chapter 8 noted, Hearth's own statements do not record its lease this way. Many small businesses that do not need GAAP statements leave leases off their balance sheets and simply expense the rent. Adding the lease would change Hearth's picture dramatically: total liabilities would rise from $40,900 to $369,163, and debt-to-equity from 0.58 to 5.19, with no change in the business itself.

### Why Lenders Care

A long lease is a fixed obligation much like a loan. A business with heavy lease commitments has less room to absorb a downturn, whether or not the leases appear on its balance sheet. Lenders and analysts therefore look for lease obligations in the notes to the statements and often count them as debt when comparing borrowers. When you compare two businesses, check whether both record their leases the same way.

::: box cyu
1. A business leases a delivery van for 9 months and a warehouse for 10 years. Under Topic 842, which lease must appear on the balance sheet, and which may be left off?
2. Why is the lease liability for Hearth's shop ($328,263) less than the total of its lease payments ($390,000)?
3. Two retailers have identical sales and profits. One owns its stores with mortgages; the other leases its stores. Before Topic 842, which would have looked less indebted, and why was that misleading?
:::

::: box terms
<dl><dt>Lessee</dt> <dd>The business that leases and uses an asset owned by another party (the lessor).</dd>
<dt>Right-of-use asset</dt> <dd>An asset representing a lessee's right to use a leased item over the lease term.</dd>
<dt>Lease liability</dt> <dd>The present value of a lessee's future lease payments.</dd>
<dt>Present value</dt> <dd>The value today of future payments, after allowing for the time value of money at a chosen interest rate.</dd>
<dt>Finance lease and operating lease</dt> <dd>The two types of lease under Topic 842; both are recorded on the lessee's balance sheet, but their costs are presented differently.</dd></dl>
:::

::: box bip long "The Van That Lost Value Every Year"
Bloom & Stem, a florist owned by two partners, bought a $48,000 refrigerated delivery van. The partners expected to use it for five years and sell it for $8,000. Their bookkeeper chose straight-line depreciation: $8,000 a year.

Three years later, a new route plan means the business needs a larger van. A dealer offers $23,000 for the old one. The partners compare that with what their books say.

::table Table 9.6 | Bloom & Stem's van after three years
cols: l | n
head: | Amount
row: Original cost | $48,000
row: Accumulated depreciation (3 &times; $8,000) | $24,000
row: Book value | $24,000
row: Dealer's offer | $23,000
total: Loss on sale | $1,000
src: Source: Fictional example.
::end

One partner is unhappy: "We've been told for three years that the van was worth more than it is. Our profit was overstated." The other points out that the loss is small, and that the van's market value was never what the books were measuring.

They ask their accountant what would have happened under double-declining-balance depreciation. Book value after three years would have been $10,368, so the same $23,000 sale would have produced a gain of $12,632. Over the three years, profit would have been $14,632 lower in total, because depreciation would have been $38,632 instead of $24,000. Over the van's whole life, from purchase to sale, the total cost charged against profit is the same under both methods: $25,000, the price paid minus the price received.

**Questions**

1. Show the calculation of the $12,632 gain under double-declining-balance depreciation.
2. Explain why the total cost of the van charged against profit over its life is $25,000 under either method.
3. The dealer's offer for the van at the end of each year would have been about $36,000, $29,000 and $23,000. Which depreciation method's book values came closer to these market values? Does that make it the "right" method?
4. The partners' bank requires their debt-to-equity to stay below 1.0. How could the choice of depreciation method affect whether they meet it?
:::

::: box tla long "Build a Loan Repayment Schedule"
In chapter 8, Sam's Year 2 balance sheet showed $3,408 of the new loan's principal due in Year 3. Build the schedule that produced that figure.

Sam's new loan was $20,000 at 6.5% a year, repaid in annual payments of $4,500 at the end of each year until the balance is paid; the last payment is whatever is left plus that year's interest.

1. Set up a table with columns for year, payment, interest, principal and balance.
2. For each year, calculate interest as the opening balance &times; 6.5%, rounded to the cent. Principal is $4,500 minus interest. Subtract principal from the balance.
3. Continue until the balance is less than a full year's principal. Calculate the final payment.
4. Check: total principal should equal $20,000. How much interest does Sam pay in total?
5. Using your schedule, what are the current and long-term parts of the loan at the end of Year 3?
6. If you have a loan or a lease, find its terms and build its schedule, in a spreadsheet if you can. Compare your figures with the lender's statement.
:::

## Chapter Review

### Summary

<div class="summary" markdown="1">

- Receivables are shown net of an allowance for doubtful accounts, usually estimated with an aging schedule. Bad debt expense is matched to the period of the sales. DSO measures how fast customers pay. (9.1)
- FIFO, LIFO and weighted average split the same total cost differently between cost of goods sold and ending inventory. Inventory is written down if it is worth less than cost. Turnover measures how fast stock sells. (9.2)
- Depreciation depends on cost, useful life, salvage value and method. Straight-line, declining-balance and units-of-production methods change the timing, not the total. Tax depreciation follows separate IRS rules. (9.3)
- Bought intangibles are recorded at cost and amortized if their life is limited. Goodwill is the excess paid for a business over its identifiable net assets; private companies may amortize it over up to 10 years. (9.4)
- Accounts payable, accrued expenses and payroll and sales tax liabilities make up most current liabilities. DPO measures how fast a business pays suppliers. (9.5)
- Each loan payment covers interest on the balance and repays some principal. A repayment schedule gives interest expense, the current portion and the cash cost. (9.6)
- Under Topic 842, leases longer than twelve months appear on the lessee's balance sheet as a right-of-use asset and a lease liability measured at present value. (9.7)

</div>

### Multiple-Choice Questions

::mcq
1. A company has $400,000 of receivables and estimates that $14,000 will not be collected. It then writes off a $3,000 invoice. What is net receivables after the write-off?
   a) $383,000
   b) $386,000
   c) $397,000
   d) $400,000
2. Prices rose steadily all year. Which method reports the lowest cost of goods sold?
   a) LIFO
   b) Weighted average
   c) FIFO
   d) All three report the same
3. A machine costs $66,000, has a salvage value of $6,000 and a useful life of 4 years. What is first-year depreciation under the double-declining-balance method?
   a) $15,000
   b) $30,000
   c) $33,000
   d) $16,500
4. A company pays $5 million for another business whose identifiable assets have a fair value of $4.2 million and whose liabilities are $900,000. What is goodwill?
   a) $800,000
   b) $1,700,000
   c) $5,000,000
   d) $3,300,000
5. A $100,000 loan at 6% a year is repaid monthly. In the first month, interest is closest to:
   a) $6,000
   b) $500
   c) $5,000
   d) $833
6. A business's DSO is 46 days and its DPO is 28 days. What does that suggest?
   a) Suppliers are funding all of its receivables.
   b) It pays suppliers well before customers pay it, so it must fund the gap itself.
   c) It collects from customers faster than it pays suppliers.
   d) It has no inventory.
7. Which cost should be added to an asset's cost rather than expensed?
   a) An oil change on a delivery truck
   b) Repainting an office
   c) Installing a new engine that extends a machine's life by five years
   d) Replacing a broken window
8. Under Topic 842, which lease may a lessee choose to leave off its balance sheet?
   a) A five-year shop lease with no purchase option
   b) An 18-month equipment lease
   c) A 10-month lease of a storage unit with no purchase option
   d) A three-year vehicle lease with a bargain purchase option
9. A business switches from straight-line to double-declining-balance depreciation for new equipment. In the first year, what happens?
   a) Reported profit falls; cash is unchanged by the switch.
   b) Reported profit rises; cash rises.
   c) Reported profit and cash both fall.
   d) Nothing changes until the equipment is sold.
10. A borrower has equity of $900,000, including $350,000 of goodwill, and total liabilities of $1.1 million. A lender subtracts goodwill from equity. What is the lender's debt-to-equity figure?
    a) 1.22
    b) 0.82
    c) 2.00
    d) 3.14
::end

### Short-Answer Questions

1. A distributor's profit rose 15% this year, while its receivables rose 40% and its allowance for doubtful accounts fell from 5% to 2% of receivables. Write a short note to its lender explaining what questions these figures raise.
2. Using Table 9.2, explain to Northgate's owners why their choice of inventory method changes reported profit and inventory but not cash or the number of cases sold. Which method gives the inventory figure closest to current replacement cost, and why?
3. Rosa is choosing between buying the $45,000 oven with the five-year loan in Table 9.5 and leasing an identical oven for five years at $930 a month, with no purchase option. Compare the two in terms of total cash paid, what each does to her balance sheet under GAAP, and what she owns at the end. Which questions should she ask before deciding?

```

_[Claude used Bash]_

_[Claude used Bash]_

The code check caught a real error in the van case. Three years of double-declining depreciation total $37,632, not $38,632, so profit would be $13,632 lower, not $14,632. Fixing it:

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

Built cleanly: 200 pages now. Running the humanizer scan, then the reader tests.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Chapters 8 and 9 and the Unit 3 Review are written, and every number passes its code check. The checks also caught a real error, which is now fixed: the van case overstated the profit difference by $1,000. The book is now 200 pages. Two fresh readers are testing the chapters now. When they report back, I'll fix what they find, rebuild, and send the Round 3 PDF, backup and report.

## Assistant

Chapter 8's test is back. Every number reconciles. The fixes are wording, one table rendering bug, two duplicate questions and four questions that are too basic. Applying them now.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

**Claude shared: Business-Finance-and-Cash-Flow-Made-Clear.pdf, Margin-and-Model-Book1-backup.zip**

Round 3 is done, which completes Units 1 to 3. The book is now 200 pages.

**What's new**
- **Chapter 8: The Balance Sheet: What a Business Owns and Owes.** It covers how the balance sheet always balances, current and long-term items, and how equity works in each type of business. It walks through the hardware distributor's full two-year balance sheet and four measures of financial strength (working capital, current ratio, quick ratio, debt-to-equity), then Sam's Year 2 balance sheet. The case shows the bakery's balance sheet before and after a $50,000 equipment loan.
- **Chapter 9: Assets and Debts Up Close.** It covers unpaid customer invoices and expected bad debts, three ways to value inventory, three depreciation methods and goodwill. It also covers supplier bills and payroll taxes, a full 60-month loan repayment schedule, and leases under the current accounting rules. The case is a florist's van under two depreciation methods, and the exercise builds Sam's loan schedule.
- **Unit 3 Review.** The main problem has the reader prepare a bike shop's full year-end balance sheet from its records and adjustments.

**What was checked**
- **Facts:** I checked these against official sources:
  - **Leases (FASB Topic 842):** leases over 12 months go on the balance sheet.
  - **Goodwill (FASB ASU 2014-02):** private companies may amortize it over 10 years.
  - **Depreciation (IRS Publication 946):** the book names the tax depreciation rules but gives no dollar limits.
- **Math:** every number is checked in code, and all earlier chapters still pass.

**What the checks and reader tests found, all fixed**
- **A math error the code checks caught before the reader tests:** the van case overstated a profit difference by $1,000.
- **Round 1 correction:** in the Unit 1 Review, Sam's Year 2 loan interest was $500 but should be $560 at 7%. Every dependent figure is updated.
- **Answer-key errors:**
  - one key letter was wrong;
  - one explanation used a 40% rate where the rate is 50%.
- **A loan figure:** the bakery's loan principal due in the first year was "about $8,000" in Chapter 8. It's now the exact $8,563 from Chapter 9's schedule, and the related ratios are updated.
- **Accounting points:** four places that were slightly off from U.S. accounting rules, covering negative equity, how lawsuits must be disclosed, the lease payment timing assumption and the inventory write-down rule.
- **A rendering bug:** every transaction in Table 8.1 showed as "1.", which is now fixed.
- **Questions:**
  - Seven questions that were too basic or duplicated were replaced with harder ones.
  - The loan exercise now states its start date, and its answer key covers Sam's full schedule.
- **Filler:** I cut about 10 filler lines.

The newest PDF is the one to keep, and the backup file is updated. Next is Round 4a: Chapters 10 and 11 (the cash flow statement, and why profitable businesses run out of cash). Say go when ready.

## Human

how much more rounds?

## Assistant

Five more rounds:

| Round | Contents |
| --- | --- |
| 4a | Chapters 10 and 11 (the cash flow statement, why profitable businesses run out of cash) |
| 4b | Chapter 12 (managing cash day to day, including a 13-week cash forecast) and the Unit 4 Review |
| 5a | Chapters 13 and 14 (budgets and forecasts, key ratios) |
| 5b | Chapter 15 (reading a real public company's annual report, using numbers taken directly from its filing) and the Unit 5 Review |
| 6 | Back matter (sample statements, worksheets, full answer key, glossary, official sources, index), then a final accuracy pass over the whole book |

The book is 200 pages now and should finish at about 300 to 320. If a round needs splitting for precision, as Unit 2 did, I'll tell you before starting it.

Say go and I'll start Round 4a.

## Human

im at 95% usage can we do it?

## Assistant

No, not five rounds. Each round uses a large amount of usage: writing, code checks, two fresh-reader tests and rebuilds. Five more rounds won't fit in 5%.

Nothing is lost, though. The PDF and backup file I just sent hold everything finished so far. I'll save a short handoff note to your project now, so a new chat can pick up exactly where we stopped.

_[Claude used Projects]_

Saved. Your project now has a file called **book1-progress.md** with the status, the remaining rounds, the build steps and every decision you made in this chat (fonts, white pages, adult-level questions and the rest).

**To continue once your usage resets:**
1. Start a new chat in this project.
2. Attach three files: **learn.md**, the latest **Margin-and-Model-Book1-backup.zip**, and **book1-progress.md**.
3. Say: "Resume Book 1 from Round 4a."

The new chat will rebuild the exact same 200-page book from the backup and continue with Chapter 10, using the same checks and the same style.

You could also continue in this same chat later. But the working files here can be cleared after a while, so the backup file is the safe way to resume. Keep the latest PDF and backup somewhere safe until then.

## Human

I need the new learn.md so make it this is the last chat in this conversation

## Assistant

_[Claude used Bash]_

**Claude shared: learn.md, Margin-and-Model-Book1-backup.zip, Business-Finance-and-Cash-Flow-Made-Clear.pdf**

I've sent you the new learn.md, along with the latest backup and the 200-page PDF. Save all three.

**What changed in learn.md:**
- **Section 0:** now tells the next chat that Units 1 to 3 are finished, how to rebuild the book from the backup, and to start at Round 4a. It lists the remaining rounds and the full checking routine for each chapter: math in code, official sources, humanizer, fresh-reader test.
- **Section 6:** records the 200-page build.
- **Section 13:** next steps start with finishing Book 1.
- **New section 14:** every decision you made today, including the fonts and sizes, white pages, no blank pages, page number style, adult-level questions, spreading answers across a to d, the tax-amount rule, and the recurring example businesses.

**To continue in a new chat:**
1. Attach **learn.md**, **Margin-and-Model-Book1-backup.zip** and the latest PDF.
2. Say: "Resume Book 1 from Round 4a."

## Human

so in my next chat I add

[attachment: book1-progress.md]

[attachment: learn.md]

[attachment: Margin-and-Model-Book1-backup.zip]

## Assistant

Yes, those three files are the right ones for the new chat:

1. **learn.md**: the updated one, which starts "as of Nov 29, 2026" and says to resume at Round 4a.
2. **Margin-and-Model-Book1-backup.zip**: the whole book project.
3. **book1-progress.md**: optional, since learn.md already contains everything in it. Attaching it does no harm.

Also attach the latest PDF if you can. It isn't needed to rebuild the book, but it lets the new chat check that its rebuild matches.

Then type:

> Resume Book 1 from Round 4a.

The new chat should load the caveman and humanizer skills first, rebuild the 200-page book from the backup, confirm that all the checks pass, and start Chapter 10. If it starts asking about topics, fonts or layout, tell it to read section 0 and section 14 of learn.md. Everything is already decided there.

## Human

so this?

[attachment: book1-progress.md]

[attachment: learn.md]

[attachment: Business-Finance-and-Cash-Flow-Made-Clear 1.pdf]

[attachment: Margin-and-Model-Book1-backup.zip]

## Assistant

_[Claude used Bash]_

Yes, these are the right four files. I opened the PDF and the backup to confirm they're the latest versions:

- **learn.md:** the updated one that says resume at Round 4a.
- **The PDF:** the latest 200-page book.
- **The backup zip:** the newest one. It has the final Chapter 9 fixes, the fonts and the running facts file.
- **book1-progress.md:** optional, but fine to include.

In the new chat, attach all four and type:

> Resume Book 1 from Round 4a.

## Human

The orphaned line is gone, but now the "Think Like an Analyst" label sits alone at the bottom of a page. Keeping the label with its title:
Chrome ignores that hint inside a box that is allowed to break. Instead, I'll wrap each long box's label, title and first paragraph in one unbreakable block.
This change affects every long box in the book, so I'm checking all pages for any label left stranded at the bottom:
No stranded labels anywhere in the book. Packaging the delivery.
Unit 4 is finished: Chapter 12 and the Unit 4 Review are written, checked and built in, and the book is now 274 pages.
What's new

* Chapter 12, Managing Cash Day to Day (about 25 pages), covering:
   * Cash conversion cycle: Northgate's is 80.2 days. Hitting two targets (customers paying within 32 days, stock held 75 days) would release about $92,100.
   * Getting paid faster: includes a formula showing that 2/10, net 30 costs about 37% a year.
   * Paying suppliers: pay on the due date, and take an early-payment discount when it costs more than borrowing.
   * Inventory control: sorting items by importance, and setting reorder points.
   * Cash reserve: Hearth holds less than one month of fixed costs.
   * Hearth's 13-week cash forecast: cash falls to $4,640 in week 12. Splitting the shop refit payment keeps it above Rosa's $10,000 minimum.
   * Short-term borrowing: lines of credit, factoring (about 43% a year), SBA CAPLines, and merchant cash advances (about 107% a year).
   * Business in Practice: Cobalt & Thread, the clothing store from chapter 1, cuts its cycle from 108.5 to 42.6 days.
   * Think Like an Analyst: build Lena's 13-week forecast.
* Unit 4 Review: Fairview Hardware. The reader prepares its cash flow statement, finds where $80,000 went and measures how its cycle grew from 80 to 117 days.
* Two new figures, plus answer keys for Chapter 12 and the Unit 4 Review.

What was checked

* Numbers: every number is recomputed in code (`checks/ch12_check.py`, `checks/unit4_check.py`). All 15 check scripts in the book pass.
* Facts: SBA CAPLines and the FTC material on merchant cash advances were checked against official sources. No tax rates or dollar limits appear.
* Writing: a pass for AI-sounding wording, and no em dashes.
* Reader tests: two fresh readers worked through every question. Neither found an arithmetic error.

What the reader tests found and I fixed

* Cobalt & Thread table: a note now explains how its day counts and cycle are calculated.
* Ambiguous questions: one Check Your Understanding question and three review questions were reworded so each has one clear answer.
* Factoring example: now matches Harbor's 90-day terms from chapter 11.
* Lena's starting cash: now explained, so it lines up with her June story in chapter 1.
* Merchant cash advance: the yearly cost is given as an exact figure (about 107%).
* Wording:
   * The FTC statement is now worded closer to what the FTC paper says.
   * Several overstated claims are toned down.
   * One missing key term ("progress billing") is added.

Layout fix for the whole book: a feature box label could end up alone at the bottom of a page, with its content on the next. Each Business in Practice and Think Like an Analyst box now keeps its label, title and first paragraph together. I scanned every page and none is stranded now.
Next is Round 5a: Chapter 13 (Budgets and Forecasts) and Chapter 14 (Key Ratios). The progress note in the project is updated.
Files are in /mnt/user-data/outputs:

* Business-Finance-and-Cash-Flow-Made-Clear.pdf
* Margin-and-Model-Book1-backup.zip
* book1-progress.md this is you in another chat does it look like your overthinking?

## Assistant

No. The work isn't overthinking. It's what you asked for: the math checked in code, fresh readers testing every chapter, and every page checked for layout problems. A label stuck alone at the bottom of a page is exactly the kind of flaw buyers notice in a paid book, and checking all 274 pages for it is the right level of care.

The **report** is longer than it needs to be. The opening lines ("Chrome ignores that hint inside a box…") are working notes you don't need to read, and the report lists details like 80.2 days and 37% a year that matter more inside the book than in an update to you. If that bothers you, tell the next chat: "Keep round reports to 5 lines: what's new, what was fixed, what's next."

**One thing worth catching now:** the book is 274 pages with Unit 5 and the back matter still to go. Unit 5 has three chapters at about 25 pages each, plus a review, and the back matter (appendices, answer key, glossary, index) adds roughly 30 to 40 more. The finished book will probably land around **380 pages**, well over the 300 you planned.

That isn't a problem for buyers, and your site only promises "200 pages or more". But it's your call, so decide before Round 5a:

1. **Let it run long.** The content is all useful, and nothing needs to change.
2. **Keep Unit 5 tighter.** Tell the next chat to aim for about 18 pages per chapter and a shorter answer key. That lands closer to 340.

I'd go with option 1, since cutting finished chapters costs more usage than it saves. Either way, tell the next chat your choice when you start Round 5a.
