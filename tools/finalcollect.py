#!/usr/bin/env python3
"""Copy a finished remake video into final-videos/ and record it.

final-videos/ holds only the 24 MP4s, numbered in PLAN.md order, so they are
easy to find. Covers, caption text, frame sheets and manifest.json go in
final-videos/details/.

Usage: python3 tools/finalcollect.py <slug> [<slug> ...]
"""
import json
import re
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from s2collect import narration, probe  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
VIDEOS = ROOT / "videos"
OUT = ROOT / "final-videos"
DET = OUT / "details"

ORDER = [
    "s2-b1-break-even", "s2-b1-early-pay-discount", "s2-b1-cash-forecast",
    "s2-b1-drop-wholesale", "s2-b1-cash-cycle", "s2-b1-reader-rachel",
    "s2-b2-full-cost", "s2-b2-landed-cost", "s2-b2-value-pricing",
    "s2-b2-price-rise", "s2-b2-reader-carlos", "s2-b2-price-waterfall",
    "s2-b3-now-or-later", "s2-b3-reader-tobias", "s2-b3-extra-payment",
    "s2-b3-refinance", "s2-b3-lease-or-buy", "s2-b3-loan-or-share",
    "s2-ms-start-here", "s2-ms-the-businesses", "s2-ms-free-chapter",
    "s2-ms-three-questions", "s2-ms-inside-a-chapter", "s2-ms-who-its-for",
]
PRODUCT = {"b1": "book1", "b2": "book2", "b3": "book3", "ms": "money-set"}


def name_for(slug):
    num = ORDER.index(slug) + 1
    _, prod, rest = slug.split("-", 2)
    return f"{num:02d}-{PRODUCT[prod]}-{rest}"


def collect(slug):
    p = VIDEOS / slug / "out"
    if not (p / "video.mp4").exists():
        print(f"{slug}: no out/video.mp4")
        return None
    name = name_for(slug)
    DET.mkdir(parents=True, exist_ok=True)
    shutil.copy(p / "video.mp4", OUT / f"{name}.mp4")
    if (p / "video.cover.jpg").exists():
        shutil.copy(p / "video.cover.jpg", DET / f"{name}.cover.jpg")
    if (p / "sheet.jpg").exists():
        shutil.copy(p / "sheet.jpg", DET / f"{name}.frames.jpg")
    text = narration(slug)
    (DET / f"{name}.caption.txt").write_text(text + "\n")
    meta = json.loads((VIDEOS / slug / "meta.json").read_text())
    row = {"file": f"{name}.mp4", "slug": slug, "title": meta["title"], "product": meta.get("product"),
           "words": len(text.split()), "script": text, **probe(OUT / f"{name}.mp4")}
    log = (p / "verify.log").read_text() if (p / "verify.log").exists() else ""
    m = re.search(r"loudness (-?[0-9.]+) LUFS", log)
    row["lufs"] = float(m.group(1)) if m else None
    m = re.search(r"narration understood: ([0-9]+)%", log)
    row["understood"] = int(m.group(1)) if m else None
    row["verify"] = "passed" if re.search(r"passed\s*$", log.strip()) else "not passed"
    row["in_range"] = 30 <= row["duration"] <= 45
    man = DET / "manifest.json"
    rows = json.loads(man.read_text()) if man.exists() else []
    rows = [r for r in rows if r["slug"] != slug] + [row]
    rows.sort(key=lambda r: r["file"])
    man.write_text(json.dumps(rows, indent=2) + "\n")
    print(f"{name}: {row['duration']} s, {row['words']} words, {row['size']}, "
          f"{row['lufs']} LUFS, understood {row['understood']}%, verify {row['verify']}, "
          f"30-45 s: {'yes' if row['in_range'] else 'NO'}")
    return row


if __name__ == "__main__":
    for s in sys.argv[1:]:
        collect(s.strip("/").split("/")[-1])
