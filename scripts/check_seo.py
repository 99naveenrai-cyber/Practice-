#!/usr/bin/env python3
"""Check generated public URLs, indexing directives and local links."""
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote,urlsplit

root=Path(__file__).resolve().parents[1]
origin='https://practicekarlo.ideakdc.in'
class Links(HTMLParser):
    def __init__(self):super().__init__();self.links=[]
    def handle_starttag(self,tag,attrs):
        if tag=='a':
            href=dict(attrs).get('href')
            if href:self.links.append(href)
def file_for(path):
    p=root/unquote(path).lstrip('/')
    return p/'index.html' if path.endswith('/') else p
tree=ET.parse(root/'sitemap.xml')
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
urls=[e.text for e in tree.findall('.//s:loc',ns)]
assert len(urls)==len(set(urls)), 'duplicate sitemap URL'
for url in urls:
    assert url.startswith(origin+'/'),url
    path=urlsplit(url).path;file=file_for(path)
    assert file.is_file(),f'missing {file}'
    text=file.read_text(encoding='utf-8')
    assert '<meta name="description"' in text,file
    assert f'<link rel="canonical" href="{url}"' in text,file
    assert '<meta name="robots" content="index,follow">' in text,file
    assert '<meta property="og:title"' in text,file
    assert '<h1' in text,file
    if path.startswith('/learn/'):
        parser=Links();parser.feed(text)
        for link in parser.links:
            parsed=urlsplit(link)
            if parsed.scheme and parsed.netloc!='practicekarlo.ideakdc.in':continue
            target=file_for(parsed.path or path)
            assert target.is_file(),f'broken link: {file} -> {link}'
for utility in ('battle-admin.html','404.html'):
    assert 'noindex' in (root/utility).read_text(encoding='utf-8')
assert 'Sitemap: '+origin+'/sitemap.xml' in (root/'robots.txt').read_text(encoding='utf-8')
print(f'Checked {len(urls)} canonical, indexable URLs and catalogue links')
