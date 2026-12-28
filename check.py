"""python3 check.py [paths under content/ ...]  - compares each Arabic file with its English original."""
import re,sys,os,glob
R=os.path.dirname(os.path.abspath(__file__))
def parts(t):
    code=[];out=[];f=None;buf=[]
    for l in t.split('\n'):
        m=re.match(r'\s*(`{3,}|~{3,})',l)
        if f is None and m: f=m[1];buf=[l]
        elif f is not None:
            buf.append(l)
            if re.match(r'\s*'+re.escape(f[0])+'{%d,}\\s*$'%len(f),l): code.append('\n'.join(buf));f=None
        else: out.append(l)
    if f: code.append('\n'.join(buf))
    return code,'\n'.join(out)
def docs_code(t): return re.findall(r'<docs-code\b[^>]*?(?<!/)>.*?</docs-code>',t,re.S)
TR=r'\b(headerTitle|link|title|header|alt|description|subtitle|label|name|imgAlt|linkText|text)="[^"]*"'
def tags(t): return sorted(re.sub(r'\s+',' ',re.sub(TR,r'\1',re.sub(r"\b(title|header|alt|description|label)='[^']*'",r'\1',x))) for x in re.findall(r'</?[a-zA-Z][^<>]*>',re.sub(r'`[^`\n]*`','',t)))
heads=lambda t:[len(m) for m in re.findall(r'^(#{1,6})\s',t,re.M)]
links=lambda t:sorted(re.findall(r'\]\(([^)\s]+)',t))
def check(p):
    e=open(f'{R}/origin/{p}').read();a=open(f'{R}/content/{p}').read();w=[]
    ce,te=parts(e);ca,ta=parts(a)
    if len(ce)!=len(ca): w.append(f'code blocks {len(ce)} -> {len(ca)}')
    else:
        for i,(x,y) in enumerate(zip(ce,ca)):
            f=lambda s:re.sub(TR,r'\1',s)
            if f(x).strip()!=f(y).strip(): w.append(f'code block {i+1} changed')
    if heads(te)!=heads(ta): w.append(f'headings {len(heads(te))} -> {len(heads(ta))}')
    if links(te)!=links(ta): w.append('links differ: '+str(list(set(links(te))^set(links(ta)))[:3]))
    if tags(te)!=tags(ta): w.append('tags differ: '+str(list(set(tags(te))^set(tags(ta)))[:3]))
    for k in ('NOTE','TIP','IMPORTANT','HELPFUL','CRITICAL','QUESTION','TODO','TLDR','SUMMARY','CONSIDER','BEST PRACTICE','AVOID','REMEMBER'):
        c=lambda t:len(re.findall(r'^\s*'+k+':',t,re.M))
        if c(te)!=c(ta): w.append(f'{k}: {c(te)} -> {c(ta)}')
    ie,ia=(len(re.findall(r'`[^`\n]+`',x)) for x in (te,ta))
    if ia<ie*0.95: w.append(f'inline code {ie} -> {ia}')
    if re.search('[\u200e\u200f\u202a-\u202e\u2066-\u2069٠-٩]',a): w.append('direction mark or Arabic-Indic digit')
    le=len(re.findall('[A-Za-z]',re.sub(r'`[^`\n]*`|<[^>]*>|\]\([^)]*\)','',te)));la=len(re.findall('[\u0600-\u06ff]',ta))
    if le>200 and la<le*0.35: w.append(f'little Arabic ({la} letters for {le}): cut short or untranslated?')
    return w
ps=[os.path.relpath(os.path.abspath(x),R+'/content') if os.path.exists(x) else x for x in sys.argv[1:]] or [os.path.relpath(x,R+'/content') for x in glob.glob(R+'/content/**/*.md',recursive=True)]
bad=0
for p in sorted(ps):
    if not os.path.exists(f'{R}/content/{p}'): print('MISSING',p);bad+=1;continue
    w=check(p)
    if w: bad+=1;print(p,'|',' ; '.join(w))
print('files',len(ps),'with problems',bad)
