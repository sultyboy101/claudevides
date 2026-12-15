#!/usr/bin/env python3
"""Tile explainroo stills side by side for a quick look (scratch use).
Usage: python3 tools/s2tile.py <out.png> <still.png> [<still.png> ...]"""
import sys
from PIL import Image
ims = [Image.open(f) for f in sys.argv[2:]]
h = max(i.height for i in ims)
o = Image.new("RGB", (sum(i.width for i in ims), h), "white")
x = 0
for i in ims:
    o.paste(i, (x, 0)); x += i.width
o.save(sys.argv[1])
