"""Put one queued blog on the site. Usage: python3 publish.py <queue item folder> <path to a checkout of main>
Safe to run twice. It only edits files. It does not commit or push."""
import json,os,shutil,sys
item,site=sys.argv[1:3]
m=json.load(open(item+'/meta.json')); p=json.load(open(item+'/posts.json'))
assert p.get('approved') is True,'not approved'
slug=m['slug']; os.makedirs(f'{site}/blog/{slug}',exist_ok=True)
shutil.copy(item+'/index.html',f'{site}/blog/{slug}/index.html')
def put(f,mark,new,key):
    s=open(f).read()
    if key in s: return print('already in',f)
    assert mark in s,(f,mark)
    i=s.index(mark); open(f,'w').write(s[:i]+new+s[i:]); print('updated',f)
put(site+'/blog/index.html','<a class="post-card"',m['card'],f'href="/blog/{slug}/"')
put(site+'/sitemap.xml','</urlset>',m['sitemap']+'\n',f'/blog/{slug}/<')
put(site+'/llms.txt','- [Thinking About Buying in 2027?',m['llms']+'\n',f'/blog/{slug}/)')
