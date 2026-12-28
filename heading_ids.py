"""Adds {#english-slug} to every Arabic heading that has no id, so that links like page#section keep working. Safe to run again."""
import re,os,glob
R=os.path.dirname(os.path.abspath(__file__));H=re.compile(r'^\s*(#{2,6})\s+(.*?)\s*$')
def slug(s):  # same steps as getIdFromHeading in adev/shared-docs/pipeline/shared/heading.mts
    s=re.sub(r'\[([^\]]*)\]\([^)]*\)',r'\1',s).lower()
    return re.sub(r'[^\w\-]|_','',re.sub(r'[\s/]','-',s))
def heads(ls):
    f=None
    for i,l in enumerate(ls):
        m=re.match(r'\s*(`{3,}|~{3,})',l)
        if m and f is None: f=m[1];continue
        if m and m[1][0]==f[0] and len(m[1])>=len(f): f=None;continue
        if f is None and H.match(l): yield i
n=0
for a in glob.glob(R+'/content/**/*.md',recursive=True):
    e=a.replace('/content/','/origin/');E=open(e).read().split('\n');A=open(a).read().split('\n')
    he,ha=list(heads(E)),list(heads(A))
    if len(he)!=len(ha): print('headings differ',a);continue
    for x,y in zip(he,ha):
        if '{#' in A[y] or not re.search('[\u0600-\u06ff]',A[y]): continue
        t=H.match(E[x])[2];m=re.search(r'\{#([^}]+)\}',t);A[y]=A[y].rstrip()+' {#'+(m[1] if m else slug(t))+'}';n+=1
    open(a,'w').write('\n'.join(A))
print('ids added',n)
