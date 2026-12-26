#!/usr/bin/env python3
"""Refresh the static script list and optionally export an offline HTML demo."""
from pathlib import Path
import argparse, base64, re
ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument("--demo",type=Path,help="Path for a self-contained HTML copy")
args=parser.parse_args()
index=ROOT/'index.html'
html=index.read_text(encoding="utf-8")
files=sorted(p.relative_to(ROOT).as_posix() for p in (ROOT/'units').rglob('*.js'))
scripts=['curriculum.js',*files,'app.js']
tags=''.join(f'<script defer src="{f}"></script>' for f in scripts)
html,n=re.subn(r'<script defer src="curriculum\.js"></script>.*?<script defer src="app\.js"></script>',lambda _:tags,html,flags=re.S)
if n!=1: raise SystemExit('Expected one script list in index.html')
index.write_text(html,encoding="utf-8")
if args.demo:
    html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(ROOT/'style.css').read_text(encoding="utf-8")+'</style>')
    for f in scripts:
        encoded=base64.b64encode((ROOT/f).read_bytes()).decode()
        html=html.replace(f'<script defer src="{f}"></script>',f'<script defer src="data:text/javascript;base64,{encoded}"></script>')
    args.demo.parent.mkdir(parents=True,exist_ok=True)
    args.demo.write_text(html,encoding="utf-8")
print(f'Registered {len(files)} unit file(s).')
