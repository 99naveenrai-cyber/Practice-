#!/usr/bin/env python3
"""Build public SEO metadata, catalogue pages, robots.txt and sitemaps."""
import datetime as dt
import html
import json
import re
import subprocess
import shutil
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = 'https://practicekarlo.ideakdc.in'
CATALOG = json.loads((ROOT/'assets/js/ncert-catalog.js').read_text(encoding='utf-8').split('=',1)[1].strip().rstrip(';'))
TODAY = dt.date.today().isoformat()
generated_catalog = ROOT/'learn'
if generated_catalog.is_dir(): shutil.rmtree(generated_catalog)
NAMES = {'Mathematics':'Maths','EVS':'EVS','Science':'Science','SST':'Social Science','English':'English','Hindi':'Hindi','Physics':'Physics','Chemistry':'Chemistry','Accountancy':'Accountancy','Business Studies':'Business Studies','Economics':'Economics'}
QUIZZES = {
 'pahada-quiz.html':('Multiplication Tables Practice | IDEAKDC','Practise multiplication tables from 2 to 20 with timed questions on PracticeKarlo.','5','Mathematics','Additional Practice'),
 '6th/sst/indian-states-capitals/index.html':('Indian States and Capitals Quiz | IDEAKDC','Practise Indian states and capitals with interactive quiz levels on PracticeKarlo.','6','SST','Additional Practice'),
 '9th/maths/pythagoras-basics/index.html':('Pythagoras Basics Quiz for Class 9 | IDEAKDC','Practise the basics of Pythagoras with interactive questions on PracticeKarlo.','9','Mathematics','Additional Practice'),
 '10th/maths/quadratic-equations/index.html':('Class 10 Maths Quadratic Equations Quiz | IDEAKDC','Practise Class 10 Quadratic Equations with 40 problems and guided steps in Hindi or English on PracticeKarlo.','10','Mathematics','Mathematics'),
 '10th/science/chapter10/reflection-of-light/index.html':('Class 10 Science Reflection of Light Quiz | IDEAKDC','Practise reflection of light with interactive questions on PracticeKarlo.','10','Science','Science'),
 '11th/chemistry/index.html':('Class 11 Chemistry Chapters 1–4 Quiz | IDEAKDC','Practise Class 11 Chemistry chapters 1 to 4 in English, Hindi or both, with single and two-answer questions.','11','Chemistry','Chemistry'),
}
LEGACY = {'index_rectified.html':'/','index-1.html':'/','pahada-quiz-1.html':'/pahada-quiz.html','c6-sst.html':'/6th/sst/indian-states-capitals/','c9-pythagoras.html':'/9th/maths/pythagoras-basics/','qindex.html':'/10th/science/chapter10/reflection-of-light/','ideakdc_reflection_video_10mcq_sound.html':'/10th/science/chapter10/reflection-of-light/'}
def slug(value):
    out=re.sub(r'[^a-z0-9]+','-',value.casefold()).strip('-')
    return out or 'book'

# New quiz pages in a class directory are discovered without a hand-edited SEO list.
# Match their directory name to an existing chapter; unmatched quizzes remain
# available in the generated Additional Practice book for that subject.
for quiz_file in ROOT.rglob('*.html'):
    relative=quiz_file.relative_to(ROOT).as_posix()
    if relative in QUIZZES or relative.startswith('learn/') or len(quiz_file.relative_to(ROOT).parts)<3:continue
    bits=quiz_file.relative_to(ROOT).parts
    match=re.fullmatch(r'(\d+)(?:th|st|nd|rd)',bits[0])
    if not match or match.group(1) not in CATALOG:continue
    cls=match.group(1);subject=next((s for s in CATALOG[cls] if slug(s)==slug(bits[1]) or (s=='Mathematics' and bits[1]=='maths') or (s=='SST' and bits[1]=='sst')),None)
    if not subject:continue
    source=quiz_file.read_text(encoding='utf-8')
    title_match=re.search(r'<title>(.*?)</title>',source,re.I|re.S)
    name=html.unescape(re.sub('<[^>]+>','',title_match.group(1))).strip() if title_match else bits[-2].replace('-',' ').title()
    clean=re.sub(r'\s*[|–-]\s*IDEAKDC.*$','',name,flags=re.I).strip() or name
    description=f'Practise {clean} for Class {cls} {NAMES.get(subject,subject)} on PracticeKarlo.'
    matched=False
    for book in CATALOG[cls][subject]:
        for chapter in book['chapters']:
            if slug(chapter['title'])==slug(bits[-2]) and not chapter.get('quiz'):
                chapter['quiz']=relative.replace('index.html','');matched=True;break
        if matched:break
    if not matched:
        extra=next((b for b in CATALOG[cls][subject] if b['name']=='Additional Practice'),None)
        if extra is None:
            extra={'name':'Additional Practice','part':'','stream':'','chapters':[]};CATALOG[cls][subject].append(extra)
        extra['chapters'].append({'number':'','title':clean,'quiz':relative.replace('index.html','')})
    QUIZZES[relative]=(f'{clean} | IDEAKDC',description,cls,subject,'Additional Practice')

def esc(value): return html.escape(str(value),quote=True)
def slug(value):
    out=re.sub(r'[^a-z0-9]+','-',value.casefold()).strip('-')
    return out or 'book'
def canonical(path):
    path='/'+path.lstrip('/')
    if path.endswith('/index.html'): path=path[:-10]
    if path=='/index.html': path='/'
    return ORIGIN+path
def lastmod(path):
    try:
        value=subprocess.check_output(['git','log','-1','--format=%cs','--',str(path.relative_to(ROOT))],cwd=ROOT,text=True,stderr=subprocess.DEVNULL).strip()
        return value or TODAY
    except (OSError,subprocess.CalledProcessError,ValueError): return TODAY
def jsonld(data): return '<script type="application/ld+json">'+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+'</script>'
def crumb(parts):
    return {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':i+1,'name':name,'item':canonical(path)} for i,(name,path) in enumerate(parts)]}
def tags(title,description,path,index=True,structured=None):
    url=canonical(path); m=[f'<meta name="description" content="{esc(description)}">',f'<link rel="canonical" href="{esc(url)}">',f'<meta name="robots" content="{"index,follow" if index else "noindex,follow"}">',f'<meta property="og:type" content="website">',f'<meta property="og:site_name" content="IDEAKDC PracticeKarlo">',f'<meta property="og:title" content="{esc(title)}">',f'<meta property="og:description" content="{esc(description)}">',f'<meta property="og:url" content="{esc(url)}">','<meta name="twitter:card" content="summary">',f'<meta name="twitter:title" content="{esc(title)}">',f'<meta name="twitter:description" content="{esc(description)}">']
    if structured:m.extend(jsonld(x) for x in structured)
    return '\n'.join(m)
def update_head(file,title,description,canonical_path,index=True,structured=None):
    text=file.read_text(encoding='utf-8')
    text=re.sub(r'<title>.*?</title>',f'<title>{esc(title)}</title>',text,count=1,flags=re.I|re.S)
    block='<!-- SEO:BEGIN -->\n'+tags(title,description,canonical_path,index,structured)+'\n<!-- SEO:END -->'
    if '<!-- SEO:BEGIN -->' in text:text=re.sub(r'<!-- SEO:BEGIN -->.*?<!-- SEO:END -->',block,text,count=1,flags=re.S)
    else:text=text.replace('</head>',block+'\n</head>',1)
    file.write_text(text,encoding='utf-8')
def page(path,title,description,body,parts,source=None):
    file=ROOT/path;file.parent.mkdir(parents=True,exist_ok=True)
    nav=' / '.join(f'<a href="{esc(canonical(p))}">{esc(n)}</a>' for n,p in parts)
    content=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{esc(title)}</title>
<!-- SEO:BEGIN -->\n{tags(title,description,path,True,[crumb(parts)])}\n<!-- SEO:END -->
<style>body{{margin:0;background:#fff9ee;color:#242320;font:17px/1.6 Arial,sans-serif}}main{{max-width:960px;margin:auto;padding:24px}}header{{background:#3ba7f0;padding:17px 24px;color:white;font-weight:800}}a{{color:#075d91}}nav{{font-size:14px;margin:20px 0}}h1{{line-height:1.2}}li{{margin:9px 0}}section{{background:#fff;padding:16px 23px;border:2px solid #242320;border-radius:16px;margin:20px 0}}.quiz{{display:inline-block;background:#1fbf7a;color:#fff;padding:6px 12px;border-radius:8px;text-decoration:none;font-weight:700}}</style>
<script defer src="/assets/js/share.js?v=20270101-5"></script></head><body><header>IDEAKDC · PracticeKarlo</header><main><nav aria-label="Breadcrumb">{nav}</nav>{body}</main></body></html>'''
    file.write_text(content,encoding='utf-8')
    return (path,lastmod(source or ROOT/'assets/js/ncert-catalog.js'))

published=[]
home=ROOT/'index.html'
org={'@context':'https://schema.org','@type':'Organization','name':'IDEAKDC','url':ORIGIN+'/'}
site={'@context':'https://schema.org','@type':'WebSite','name':'PracticeKarlo','url':ORIGIN+'/','inLanguage':['hi','en']}
update_head(home,'PracticeKarlo | Class 5–12 Books and Quizzes | IDEAKDC','Explore books and chapters for Classes 5 to 12, and play available practice quizzes on IDEAKDC PracticeKarlo.','/',True,[org,site])
published.append(('index.html',lastmod(home)))
learn='learn/index.html'
classes=''.join(f'<li><a href="/learn/class-{cls}/">Class {cls}</a> · {len(subjects)} subjects</li>' for cls,subjects in CATALOG.items())
published.append(page(learn,'Browse Classes 5–12 | IDEAKDC','Browse class-wise books and chapters for Classes 5 to 12 on PracticeKarlo.',f'<h1>Browse classes</h1><p>Choose a class to see its subjects, books and chapters.</p><ul>{classes}</ul>',[('Home','/'),('Classes','/learn/')]))
for cls,subjects in CATALOG.items():
    cp=f'learn/class-{cls}/index.html';base=f'/learn/class-{cls}/'
    subject_links=''.join(f'<li><a href="{base}{slug(subject)}/">{esc(NAMES.get(subject,subject))}</a> · {len(books)} books</li>' for subject,books in subjects.items())
    published.append(page(cp,f'Class {cls} Subjects and Books | IDEAKDC',f'Browse Class {cls} subjects, textbooks and chapters on PracticeKarlo.',f'<h1>Class {cls}</h1><p>Select a subject to browse its books and chapters.</p><ul>{subject_links}</ul>',[('Home','/'),('Classes','/learn/'),('Class '+cls,base)]))
    for subject,books in subjects.items():
        sp=f'learn/class-{cls}/{slug(subject)}/index.html';sbase=f'/learn/class-{cls}/{slug(subject)}/'
        names=NAMES.get(subject,subject);used={};book_paths=[]
        for book in books:
            key=slug(book['name']+' '+book.get('part',''))
            used[key]=used.get(key,0)+1
            if used[key]>1:key+='-'+str(used[key])
            book_paths.append((book,sbase+key+'/'))
        book_links=''.join(f'<li><a href="{path}">{esc(book["name"]+(" · "+book["part"] if book.get("part") else ""))}</a> · {len(book["chapters"])} chapters</li>' for book,path in book_paths)
        published.append(page(sp,f'Class {cls} {names} Books | IDEAKDC',f'Browse Class {cls} {names} textbooks and chapters on PracticeKarlo.',f'<h1>Class {cls} {esc(names)}</h1><p>Choose a book to see its chapter list.</p><ul>{book_links}</ul>',[('Home','/'),('Class '+cls,base),(names,sbase)]))
        for book,bbase in book_paths:
            bp=bbase.lstrip('/')+'index.html';book_title=book['name']+(' · '+book['part'] if book.get('part') else '')
            chapters=[]
            for i,ch in enumerate(book['chapters']):
                chapter_title=(ch.get('number','')+'. ' if ch.get('number') else '')+ch['title']
                link=f'<a href="{esc(canonical(ch["quiz"]))}" class="quiz">Play quiz</a>' if ch.get('quiz') else ''
                topics=''
                if ch.get('quiz')=='10th/maths/quadratic-equations/':
                    source=(ROOT/'10th/maths/quadratic-equations/index.html').read_text(encoding='utf-8')
                    raw=re.search(r'const TOPICS=(.*?);',source)
                    if raw:
                        topic_rows=json.loads(raw.group(1))
                        topic_links=[]
                        for topic in topic_rows:
                            tbase=bbase+'quadratic-equations/'+slug(topic['en'])+'/'
                            prompts=list(dict.fromkeys(item['question'][0] for item in topic['items'] if item.get('stage')==1))
                            examples=''.join('<li>'+esc(question)+'</li>' for question in prompts)
                            topic_body=f'<h1>{esc(topic["en"])}</h1><p>Class 10 Mathematics · Quadratic Equations</p><section><h2>Practice problems</h2><ul>{examples}</ul></section><p><a class="quiz" href="{canonical(ch["quiz"])}">Open Quadratic Equations quiz</a></p>'
                            topic_parts=[('Home','/'),('Class 10','/learn/class-10/'),('Maths','/learn/class-10/mathematics/'),('Mathematics',bbase),('Quadratic Equations',bbase+'#chapter-'+str(i+1)),(topic['en'],tbase)]
                            published.append(page(tbase.lstrip('/')+'index.html',f'Class 10 Quadratic Equations: {topic["en"]} | IDEAKDC',f'Explore {topic["en"].lower()} practice problems for Class 10 Quadratic Equations on PracticeKarlo.',topic_body,topic_parts,ROOT/'10th/maths/quadratic-equations/index.html'))
                            topic_links.append(f'<li><a href="{tbase}">{esc(topic["en"])}</a></li>')
                        topics='<ul>'+''.join(topic_links)+'</ul>'
                chapters.append(f'<li id="chapter-{i+1}"><a href="#chapter-{i+1}">{esc(chapter_title)}</a> {link}{topics}</li>')
            body=f'<h1>{esc(book_title)}</h1><p>Class {cls} · {esc(names)} · {len(chapters)} chapters</p><section><h2>Chapters</h2><ol>{"".join(chapters)}</ol></section>'
            published.append(page(bp,f'Class {cls} {names}: {book_title} Chapters | IDEAKDC',f'Browse the chapters in {book_title} for Class {cls} {names} on PracticeKarlo.',body,[('Home','/'),('Class '+cls,base),(names,sbase),(book_title,bbase)]))

for relative,(title,description,cls,subject,book) in QUIZZES.items():
    path='/'+relative.replace('index.html','') if relative.endswith('/index.html') else '/'+relative
    data={'@context':'https://schema.org','@type':'Quiz','name':title.split(' | ')[0],'description':description,'url':canonical(path),'educationalLevel':'Class '+cls,'inLanguage':['hi','en']}
    update_head(ROOT/relative,title,description,path,True,[crumb([('Home','/'),('Class '+cls,f'/learn/class-{cls}/'),(NAMES[subject],f'/learn/class-{cls}/{slug(subject)}/'),(title.split(' | ')[0],path)]),data])
    published.append((relative,lastmod(ROOT/relative)))
for relative,target in LEGACY.items():
    update_head(ROOT/relative,'IDEAKDC Practice Quiz',f'Practice quiz on IDEAKDC. See the current version at {target}.',target,False)
update_head(ROOT/'battle-admin.html','Battle Admin | IDEAKDC','Manage IDEAKDC battle rooms.','/battle-admin.html',False)
(ROOT/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+ORIGIN+'/sitemap.xml\n',encoding='utf-8')
(ROOT/'404.html').write_text('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page not found | IDEAKDC</title></head><body><h1>Page not found</h1><p><a href="/">Return to PracticeKarlo</a></p></body></html>',encoding='utf-8')
published=sorted(set(published)); chunks=[published[i:i+45000] for i in range(0,len(published),45000)]
def xml(entries):return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{esc(canonical(p))}</loc><lastmod>{date}</lastmod></url>\n' for p,date in entries)+'</urlset>\n'
if len(chunks)==1:(ROOT/'sitemap.xml').write_text(xml(chunks[0]),encoding='utf-8')
else:
    for i,chunk in enumerate(chunks,1):(ROOT/f'sitemap-{i}.xml').write_text(xml(chunk),encoding='utf-8')
    (ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<sitemap><loc>{ORIGIN}/sitemap-{i}.xml</loc></sitemap>' for i in range(1,len(chunks)+1))+'</sitemapindex>',encoding='utf-8')
print(f'Generated {len(published)} indexable URLs, {len(chunks)} sitemap file(s)')
