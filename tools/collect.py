#!/usr/bin/env python3
"""Copy finished videos to output/ with clear names (PROMPT.md step 5).

For each slug: output/<name>.mp4, <name>.cover.jpg, <name>.txt (the voiceover
script), output/contact-sheets/<name>.jpg, and a row in output/manifest.json
with the ffprobe and verify results used by REPORT.md.

Usage: python3 tools/collect.py [<slug> ...]   (default: every rendered video)
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIDEOS, OUT = ROOT / "videos", ROOT / "output"
BASES = {
    "01-markup-vs-margin": "markup-margin", "02-profit-vs-cash": "profit-cash",
    "03-just-5-percent": "loan-cost", "04-add-on-rate": "add-on-rate",
    "05-quote-simone": "quote-simone", "06-quote-ingrid": "quote-ingrid",
    "07-money-set": "money-set",
}


def name_for(slug):
    for base, name in BASES.items():
        if slug.startswith(base):
            parts = [p for p in slug[len(base):].split("-") if p]
            ratio = parts.pop() if parts and parts[-1] in ("1x1", "4x5") else "9x16"
            return "-".join([name, *parts, ratio])
    raise SystemExit(f"unknown slug {slug}")


def narration(slug):
    lines = []
    for line in (VIDEOS / slug / "script.md").read_text().splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        line = re.sub(r"\[#[^\]]*\]\s*", "", line)
        line = re.sub(r"\{([^|}]*)\|[^}]*\}", r"\1", line).replace("*", "")
        lines.append(line.strip())
    return " ".join(lines)


def probe(mp4):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                        "stream=codec_type,codec_name,width,height,r_frame_rate:format=duration",
                        "-of", "json", str(mp4)], capture_output=True, text=True)
    d = json.loads(r.stdout)
    v = next(s for s in d["streams"] if s["codec_type"] == "video")
    a = next((s for s in d["streams"] if s["codec_type"] == "audio"), {})
    return {"duration": round(float(d["format"]["duration"]), 2), "size": f'{v["width"]}x{v["height"]}',
            "fps": v["r_frame_rate"], "video": v["codec_name"], "audio": a.get("codec_name")}


def collect(slug):
    p = VIDEOS / slug / "out"
    if not (p / "video.mp4").exists():
        return None
    name = name_for(slug)
    OUT.mkdir(exist_ok=True)
    (OUT / "contact-sheets").mkdir(exist_ok=True)
    shutil.copy(p / "video.mp4", OUT / f"{name}.mp4")
    shutil.copy(p / "video.cover.jpg", OUT / f"{name}.cover.jpg")
    if (p / "sheet.jpg").exists():
        shutil.copy(p / "sheet.jpg", OUT / "contact-sheets" / f"{name}.jpg")
    text = narration(slug)
    (OUT / f"{name}.txt").write_text(text + "\n")
    row = {"name": name, "slug": slug, "title": json.loads((VIDEOS / slug / "meta.json").read_text())["title"],
           "words": len(text.split()), "script": text, **probe(OUT / f"{name}.mp4")}
    log = (p / "verify.log").read_text() if (p / "verify.log").exists() else ""
    m = re.search(r"loudness (-?[0-9.]+) LUFS", log)
    row["lufs"] = float(m.group(1)) if m else None
    m = re.search(r"narration understood: ([0-9]+)%", log)
    row["understood"] = int(m.group(1)) if m else None
    m = re.search(r"music: about ([0-9]+) dB under", log)
    row["music_db_under"] = int(m.group(1)) if m else None
    row["verify"] = "passed" if log.strip().endswith("passed") else "not passed"
    return row


if __name__ == "__main__":
    mf = OUT / "manifest.json"
    rows = {r["slug"]: r for r in json.loads(mf.read_text())} if mf.exists() else {}
    slugs = sys.argv[1:] or sorted(d.name for d in VIDEOS.iterdir() if d.is_dir() and d.name[:2].isdigit())
    for slug in slugs:
        row = collect(slug)
        if row:
            rows[slug] = row
            print(f'{row["name"]:28} {row["duration"]:>6}s {row["size"]:>9} {row["fps"]:>5} {row["video"]}/{row["audio"]} {row["lufs"]} LUFS {row["understood"]}% {row["verify"]}')
    mf.write_text(json.dumps([rows[k] for k in sorted(rows)], indent=1) + "\n")
