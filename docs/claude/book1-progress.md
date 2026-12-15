# Book 1 build: progress and how to resume (Nov 30, 2026, after Round 4b)

## Status
Done (274-page PDF: 11 front + 263 body): front matter, Units 1-4 complete (chapters 1-12 with all unit reviews).
Remaining, in rounds: 5a ch13-14 · 5b ch15 (real 10-K from SEC EDGAR) + Unit 5 Review · 6 back matter (Appendix A sample statements, B worksheets, C answer key assembled from src/answers, glossary, official sources, index) + final accuracy pass.

## To resume in a new chat
1. Attach: learn.md (project summary), Margin-and-Model-Book1-backup.zip (latest, Nov 30), and this note.
2. Unzip to /home/claude/book (all 15 checks/*_check.py must pass). Fonts: copy fonts/Schola-*.ttf to /root/.fonts/mm/ (CSS points there). Build: `cd build && python3 figs.py && python3 build.py`.
3. Running facts for consistency: checks/book_facts.md (Round 4a section added: Northgate CFS + direct method, Sam CFS Y1-Y2, Brookside, Cedar Joinery, Harbor Lighting, Summit Outdoor Gear, Hearth oven 6-year life). Every chapter has checks/chNN_check.py .

## Notes for Round 5a (ch13-14)
- Ch13 BIP: Sam's coffee cart first-year budget (figures in book_facts). Ch14: ratios with Northgate and Hearth figures; ch8/9/11/12 already used CR, QR, D/E, DSO, DPO, DIO, CCC (keep consistent).
- Ch12 promises Appendix B includes a blank 13-week cash forecast template.
- Build change (Round 4b): long feature boxes keep label + title + first paragraph together (build.py 'boxhead'). Unit review tables are numbered "Table U4.1" style.

## Per-chapter workflow (owner-approved)
Write chapter in src/chNN.md (same structure as ch01-11) -> numbers checked in code -> facts checked against official sources (no tax rates/limits; no inferable tax rates) -> humanizer pass -> fresh-reader subagent test -> fix -> rebuild -> look at pages -> send PDF + backup + short report.

## Owner decisions made so far
- Type: body TeX Gyre Schola (Century Schoolbook clone) 11 pt, #1A1A1A, 1.3 spacing, first-line indents; headings Liberation Sans (Arial clone) bold: topics 17 pt, subheadings 14 pt bold italic; key terms bold in body font.
- White pages, no blank pages, page numbers 11 pt bold at outer bottom edge.
- Questions must be adult level (applied, multi-step), correct MCQ answers spread across a-d.
- Load caveman + humanizer skills each chat; use doc-coauthoring's reader-testing stage.
