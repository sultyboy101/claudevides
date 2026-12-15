#!/usr/bin/env python3
"""Copy a finished series 2 video into output/s2/ and record it.

For each slug: output/s2/<name>-9x16.mp4, .cover.jpg, .txt (the voiceover),
contact-sheets/<name>-9x16.jpg, and a row in output/s2/manifest.json with the
ffprobe and verify results. <name> is the slug without "s2-".

Usage: python3 tools/s2collect.py <slug> [<slug> ...]
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIDEOS, OUT = ROOT / "videos", ROOT / "output" / "s2"


def narration(slug):
    lines = []
    for line in (VIDEOS / slug / "script.md").read_text().splitlines():
        if not line.strip() or line.startswith("#") or line.startswith(">"):
            continue
        line = re.sub(r"\[#[^\]]*\]\s*", "", line)
        line = re.sub(r"\[pause [0-9.]+\]\s*", "", line)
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
        print(f"{slug}: no out/video.mp4")
        return None
    name = slug.removeprefix("s2-") + "-9x16"
    (OUT / "contact-sheets").mkdir(parents=True, exist_ok=True)
    shutil.copy(p / "video.mp4", OUT / f"{name}.mp4")
    if (p / "video.cover.jpg").exists():
        shutil.copy(p / "video.cover.jpg", OUT / f"{name}.cover.jpg")
    if (p / "sheet.jpg").exists():
        shutil.copy(p / "sheet.jpg", OUT / "contact-sheets" / f"{name}.jpg")
    text = narration(slug)
    (OUT / f"{name}.txt").write_text(text + "\n")
    meta = json.loads((VIDEOS / slug / "meta.json").read_text())
    row = {"name": name, "slug": slug, "title": meta["title"], "product": meta.get("product"),
           "words": len(text.split()), "script": text, **probe(OUT / f"{name}.mp4")}
    log = (p / "verify.log").read_text() if (p / "verify.log").exists() else ""
    m = re.search(r"loudness (-?[0-9.]+) LUFS", log)
    row["lufs"] = float(m.group(1)) if m else None
    m = re.search(r"narration understood: ([0-9]+)%", log)
    row["understood"] = int(m.group(1)) if m else None
    row["verify"] = "passed" if re.search(r"passed\s*$", log.strip()) else "not passed"
    row["in_range"] = 30 <= row["duration"] <= 45
    man = OUT / "manifest.json"
    rows = json.loads(man.read_text()) if man.exists() else []
    rows = [r for r in rows if r["slug"] != slug] + [row]
    rows.sort(key=lambda r: r["slug"])
    man.write_text(json.dumps(rows, indent=2) + "\n")
    print(f"{name}: {row['duration']} s, {row['words']} words, {row['size']}, "
          f"{row['lufs']} LUFS, understood {row['understood']}%, verify {row['verify']}, "
          f"30-45 s: {'yes' if row['in_range'] else 'NO'}")
    return row


if __name__ == "__main__":
    for s in sys.argv[1:]:
        collect(s.strip("/").split("/")[-1])
