#!/usr/bin/env python3
"""1:1 (1080 x 1080) copies of finished videos (PROMPT.md step 3).

Each copy keeps the base video's script and scenes; tools/build.py maps the
9:16 layout into the square frame (meta "layout": "square").

Usage: python3 tools/square.py <base-slug> [...]
"""
import json
import shutil
import sys
from pathlib import Path

VIDEOS = Path(__file__).resolve().parent.parent / "videos"

for base in sys.argv[1:]:
    src, dst = VIDEOS / base, VIDEOS / f"{base}-1x1"
    dst.mkdir(exist_ok=True)
    meta = json.loads((src / "meta.json").read_text())
    meta["title"] += " (1:1)"
    meta["layout"] = "square"
    (dst / "meta.json").write_text(json.dumps(meta) + "\n")
    for f in ("script.md", "body.js"):
        shutil.copy(src / f, dst / f)
    print("wrote", dst.name)
