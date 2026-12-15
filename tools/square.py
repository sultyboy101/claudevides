#!/usr/bin/env python3
"""1:1 (1080 x 1080) or 4:5 (1080 x 1350) copies of finished videos.

Each copy keeps the base video's script and scenes; tools/build.py maps the
9:16 layout into the smaller frame (meta "layout": "square" or "4x5").

Usage: python3 tools/square.py [--4x5] <base-slug> [...]
"""
import json
import shutil
import sys
from pathlib import Path

VIDEOS = Path(__file__).resolve().parent.parent / "videos"

args = sys.argv[1:]
ratio, layout = ("4x5", "4x5") if args and args[0] == "--4x5" else ("1x1", "square")
for base in [a for a in args if not a.startswith("--")]:
    src, dst = VIDEOS / base, VIDEOS / f"{base}-{ratio}"
    dst.mkdir(exist_ok=True)
    meta = json.loads((src / "meta.json").read_text())
    meta["title"] += " (1:1)" if ratio == "1x1" else " (4:5)"
    meta["layout"] = layout
    (dst / "meta.json").write_text(json.dumps(meta) + "\n")
    for f in ("script.md", "body.js"):
        shutil.copy(src / f, dst / f)
    print("wrote", dst.name)
