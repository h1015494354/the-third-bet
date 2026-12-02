#!/usr/bin/env python3
"""Unified task discovery and commit-bound independent review for Third Bet.
Run from a trusted main checkout. No auto-approval, auto-merge or privileged code execution.
"""
import argparse, json, pathlib, re, subprocess, sys
from urllib.parse import urlencode
REPO='h1015494354/the-third-bet'
ROOT=pathlib.Path(__file__).resolve().parents[1]
TITLE=re.compile(r'^\[REVIEW PR #(\d+)\] ([0-9a-f]{40})$')
CLAIM=re.compile(r'^\[CLAIM ([A-Za-z0-9-]+)\]')
PR_TASK=re.compile(r'^\[([A-Za-z0-9-]+)\]')
BOT='github-actions[bot]'

def user(row): return (row.get('user') or {}).get('login','')
def same(a,b): return a.casefold()==b.casefold()
def gh(*args, data=None):
    r=subprocess.run(['gh',*args],input=None if data is None else json.dumps(data),text=True,encoding='utf-8',stdout=subprocess.PIPE,check=True)
    return json.loads(r.stdout)
def api(path, data=None):
    endpoint='repos/'+REPO+path
    return gh('api',endpoint) if data is None else gh('api','--method','POST',endpoint,'--input','-',data=data)
def pages(path, **params):
    # Explicit pagination works with older gh versions as well.
    page=1
    while True:
        rows=api(path+'?'+urlencode(dict(params,per_page=100,page=page)))
        if not isinstance(rows,list): raise ValueError('Unexpected GitHub response')
        yield from rows
        if len(rows)<100: return
        page+=1

def login(): return gh('api','user')['login']
def review_key(i):
    m=TITLE.fullmatch(i.get('title',''))
    if not m or i.get('pull_request') or user(i)!=BOT or i.get('state')!='open':return None
    return int(m[1]),m[2]
def matches(p,key):
    return (p.get('number'),(p.get('head') or {}).get('sha'))==key and p.get('state')=='open' and not p.get('draft') and (p.get('base') or {}).get('ref')=='main'
def marker(action,sha):return f'<!-- thirdbet-review:{action}:{sha} -->'
def comments(issue): return list(pages(f'/issues/{issue}/comments'))
def reviews(pr): return list(pages(f'/pulls/{pr}/reviews'))
def state(i,p,cs,rs,me):
    n,sha=review_key(i); author=user(p); active={}; done={}
    for c in cs:
        u=user(c); b=c.get('body') or ''
        if not u or same(u,author) or u.endswith('[bot]'):continue
        if b.startswith(marker('claim',sha)):active[u.casefold()]=u
        elif b.startswith(marker('release',sha)):active.pop(u.casefold(),None)
    for r in rs:
        u=user(r)
        if u and not same(u,author) and not u.endswith('[bot]') and r.get('commit_id')==sha and r.get('state') in {'COMMENTED','APPROVED','CHANGES_REQUESTED'}:
            done[u.casefold()]=u
    for u in done:active.pop(u,None)
    status='self-authored' if same(me,author) else 'already-reviewed' if me.casefold() in done else 'claimed-by-you' if me.casefold() in active else 'available' if not active and not done else 'second-review-available' if done else 'claimed-by-others'
    return {'id':f'REVIEW-{i["number"]}','kind':'review','status':status,'title':p['title'],'issue':i['number'],'pr':n,'sha':sha,'author':author,'claims':sorted(active.values()),'reviewers':sorted(done.values()),'url':i['html_url'],'pr_url':p['html_url']}

def queue(kind='all', show_all=False):
    me=login(); issues=list(pages('/issues',state='open')); prs={p['number']:p for p in pages('/pulls',state='open',base='main')}; out=[]
    if kind in ('all','review'):
        seen=set()
        for i in sorted(issues,key=lambda i:i['number']):
            k=review_key(i);p=prs.get(k[0]) if k else None
            if not p or not matches(p,k) or k in seen:continue
            seen.add(k); r=state(i,p,comments(i['number']),reviews(k[0]),me)
            if show_all or r['status'] not in {'self-authored','already-reviewed'}:out.append(r)
        order={'claimed-by-you':0,'available':1,'second-review-available':2,'claimed-by-others':3,'already-reviewed':4,'self-authored':5}
        out.sort(key=lambda r:(order[r['status']],r['issue']))
    if kind!='review':
        from taskgraph import load
        cs={}; pending=set()
        for i in issues:
            if i.get('pull_request'):continue
            m=CLAIM.match(i.get('title',''))
            if m:cs.setdefault(m[1],[]).append(user(i))
        for p in prs.values():
            m=PR_TASK.match(p.get('title',''))
            if m:pending.add(m[1])
        for t in load():
            if t['status']!='open' or (kind!='all' and t['kind']!=kind):continue
            users=cs.get(t['id'],[])
            s='submitted-awaiting-review' if t['id'] in pending else 'claimed-by-you' if any(same(me,u) for u in users) else 'claimed-by-others' if users else 'available'
            if not show_all and s=='submitted-awaiting-review':continue
            out.append({'id':t['id'],'kind':t['kind'],'status':s,'title':t['title_en'],'claims':users,'role':t.get('role'),'points':t.get('points',0)})
    return out

def target(number,sha):
    if not re.fullmatch(r'[0-9a-f]{40}',sha):raise ValueError('Provide exact full SHA from queue.')
    i=api(f'/issues/{number}');k=review_key(i)
    if not k or k[1]!=sha:raise ValueError('Issue is closed, untrusted, or not bound to this SHA.')
    p=api(f'/pulls/{k[0]}')
    if not matches(p,k):raise ValueError('Stale or non-open PR; refresh the queue.')
    me=login()
    if same(me,user(p)):raise ValueError('No self-review. Alternate accounts do not establish independence.')
    return i,p,me

def claim(number,sha):
    i,p,me=target(number,sha);r=state(i,p,comments(number),reviews(p['number']),me)
    if r['status'] in {'claimed-by-you','already-reviewed'}:return r
    # Claims are advisory. An independent second reviewer is welcome.
    target(number,sha)
    c=api(f'/issues/{number}/comments',{'body':marker('claim',sha)+'\nIndependent review claim for commit `'+sha+'`. Advisory, not exclusive. I will report findings or release the claim.'})
    return {'claim_url':c['html_url'],'id':r['id'],'sha':sha}

def release(number,sha):
    i,p,me=target(number,sha);r=state(i,p,comments(number),reviews(p['number']),me)
    if r['status']!='claimed-by-you':return {'status':'no active claim'}
    c=api(f'/issues/{number}/comments',{'body':marker('release',sha)+'\nReleasing my review claim without a verdict.'})
    return {'release_url':c['html_url']}

def submit(number,sha,verdict,path):
    if verdict not in {'recommend-approval','request-changes','blocked'}:raise ValueError('Invalid verdict')
    f=pathlib.Path(path)
    if not f.is_file() or not 0<f.stat().st_size<=48000:raise ValueError('Review report must be nonempty and <=48 KB.')
    report=f.read_text(encoding='utf-8').strip()
    if not report:raise ValueError('Empty report.')
    i,p,me=target(number,sha);n=p['number'];rs=reviews(n)
    tag=marker('submitted',sha)
    # Reuse a prior matching submission if a previous link operation failed.
    prior=[r for r in rs if same(user(r),me) and r.get('commit_id')==sha and r.get('state')=='COMMENTED' and (r.get('body') or '').startswith(tag)]
    if prior:
        r=prior[-1]
    else:
        s=state(i,p,comments(number),rs,me)
        if s['status']=='already-reviewed':raise ValueError('You already reviewed this revision via GitHub. Link that review in the issue instead of duplicating it.')
        target(number,sha)
        r=api(f'/pulls/{n}/reviews',{'commit_id':sha,'event':'COMMENT','body':tag+'\nIndependent advisory review of `'+sha+'`\n\nVerdict: **'+verdict+'**\n\n'+report+'\n\nNot a maintainer approval, merge or credit decision.'})
        if r.get('commit_id')!=sha or r.get('state')!='COMMENTED':raise ValueError('Review response did not confirm exact commit and COMMENTED state; inspect GitHub before retry.')
    url=r['html_url']; linktag=f'<!-- thirdbet-review:link:{r["id"]} -->'
    try:
        target(number,sha)
    except ValueError:
        return {'review_url':url,'status':'review posted to exact old revision; queue changed, no issue link added'}
    if not any(same(user(c),me) and (c.get('body') or '').startswith(linktag) for c in comments(number)):
        api(f'/issues/{number}/comments',{'body':linktag+'\nReview submitted for `'+sha+'`: '+url+'\nAdvisory only; awaiting independent maintainer decision.'})
    return {'review_url':url,'status':'submitted; awaiting maintainer decision','sha':sha}

def main():
    p=argparse.ArgumentParser(description=__doc__); sp=p.add_subparsers(dest='cmd',required=True)
    q=sp.add_parser('queue');q.add_argument('--kind',choices=['all','review','research','community','practice'],default='all');q.add_argument('--all',action='store_true',help='include self-authored, reviewed, and pending submissions');q.add_argument('--json',action='store_true');q.add_argument('--limit',type=int,default=100);q.add_argument('--offset',type=int,default=0)
    for cmd in ('review-claim','review-release','review-submit'):
        a=sp.add_parser(cmd);a.add_argument('issue',type=int);a.add_argument('sha');
        if cmd=='review-submit':a.add_argument('report');a.add_argument('--verdict',choices=['recommend-approval','request-changes','blocked'],required=True)
    a=p.parse_args()
    try:
        if a.cmd=='queue':
            if not 1<=a.limit<=1000 or a.offset<0:raise ValueError('Limit must be 1–1000 and offset nonnegative')
            rows=queue(a.kind,a.all);batch=rows[a.offset:a.offset+a.limit]
            if a.json:print(json.dumps({'total':len(rows),'offset':a.offset,'tasks':batch},ensure_ascii=False,indent=2))
            else:
                for r in batch:print(f"{r['id']:18} {r['status']:26} {r['title']}"+(f" | PR #{r['pr']} | {r['sha']} | {r['url']}" if r['kind']=='review' else ''))
                print(f'{len(rows)} matching tasks; use --offset / --limit. Claims are advisory.')
        else:
            if a.issue<1:raise ValueError('Invalid issue number')
            result=claim(a.issue,a.sha) if a.cmd=='review-claim' else release(a.issue,a.sha) if a.cmd=='review-release' else submit(a.issue,a.sha,a.verdict,a.report)
            print(json.dumps(result,ensure_ascii=False,indent=2))
    except (ValueError,KeyError,OSError,subprocess.CalledProcessError) as e:
        print('Operation blocked: '+str(e)+'; inspect GitHub before retrying any write.',file=sys.stderr);return 1
    return 0
if __name__=='__main__':sys.exit(main())
