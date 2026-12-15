#!/usr/bin/env python3
"""Tile PNG stills side by side at half size: tile.py out.png a.png b.png ..."""
import sys
from PIL import Image

out, files = sys.argv[1], sys.argv[2:]
ims = [Image.open(f).convert("RGB") for f in files]
ims = [i.resize((i.width // 2, i.height // 2)) for i in ims]
canvas = Image.new("RGB", (sum(i.width for i in ims) + 10 * (len(ims) - 1), ims[0].height), "#222")
x = 0
for i in ims:
    canvas.paste(i, (x, 0))
    x += i.width + 10
canvas.save(out)
