#!/usr/bin/env python3
"""Copy public site files into a clean GitHub Pages artifact."""
from pathlib import Path
import shutil

root=Path(__file__).resolve().parents[1]
out=root/'_site'
if out.is_dir(): shutil.rmtree(out)
out.mkdir()
for item in root.iterdir():
    if item.name in {'.git','.github','scripts','_site','README.md'} or item.name.startswith('work'):continue
    target=out/item.name
    if item.is_dir():shutil.copytree(item,target)
    elif item.is_file():shutil.copy2(item,target)
(out/'.nojekyll').write_text('',encoding='utf-8')
print('Built public site artifact:',out)
