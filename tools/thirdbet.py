#!/usr/bin/env python3
"""Public GitHub-based collaboration. Requires gh and git for authenticated operations."""
import argparse, json, pathlib, re, shutil, subprocess, tempfile, uuid, sys
from taskgraph import prepare, load, validate
ROOT=pathlib.Path(__file__).resolve().parents[1]
REPO='h1015494354/the-third-bet'
TASKS={t['id']:t for t in load()}
def run(*args,cwd=None):
    return subprocess.run(args,cwd=cwd,check=True,text=True,stdout=subprocess.PIPE).stdout.strip()
def gh(*args):return run('gh',*args)
def claims():
    return json.loads(gh('issue','list','--repo',REPO,'--state','open','--limit','1000','--json','number,title,author,url'))
def login():return gh('api','user','--jq','.login')
def claim(task):
    if TASKS[task]['status']!='open':raise SystemExit('Task is dependency-blocked; discuss in Issues first.')
    for issue in claims():
        if issue['title'].startswith(f'[CLAIM {task}]') and issue['author']['login']==login():
            print('Existing claim:',issue['url']);return
    print(gh('issue','create','--repo',REPO,'--title',f'[CLAIM {task}]','--body','Public advisory claim. Scope: '+TASKS[task]['title_en']+'. Not an exclusive reservation. Please close when abandoned or finished.'))
def submit(task,path,proposal=False):
    t=TASKS[task]; source=pathlib.Path(path).resolve()
    if not proposal and t['status']!='open':raise SystemExit('Task is dependency-blocked; discuss in Issues first.')
    if not source.is_file() or not 0<source.stat().st_size<=2*1024*1024:raise SystemExit('Supply a regular nonempty file <= 2 MiB.')
    if proposal:
        if source.suffix!='.json':raise SystemExit('Proposal must be JSON')
        prepare(list(TASKS.values()),task,load(source))
    if not proposal and t['kind']=='practice' and source.suffix!='.lean':raise SystemExit('Practice requires .lean')
    if not proposal and t['kind'] in {'research','community'} and source.suffix!='.md':raise SystemExit('Research notes require .md; do not claim these are kernel-verified.')
    user=login(); suffix=uuid.uuid4().hex[:10]; branch=f'thirdbet/{task.lower()}-{suffix}'
    fork=REPO if user==REPO.split('/')[0] else f'{user}/the-third-bet'
    if fork!=REPO:
        try: gh('api',f'repos/{fork}','--jq','.parent.full_name') == REPO or sys.exit('Existing repo is not the expected fork.')
        except subprocess.CalledProcessError: gh('repo','fork',REPO,'--clone=false','--remote=false')
        if gh('api',f'repos/{fork}','--jq','.parent.full_name')!=REPO:raise SystemExit('Fork not ready or wrong parent; retry later.')
    gh('auth','setup-git')
    with tempfile.TemporaryDirectory(prefix='third-bet-') as d:
        run('git','clone','--depth','1','--branch','main',f'https://github.com/{REPO}.git',d)
        run('git','checkout','-b',branch,cwd=d)
        dest=pathlib.Path(d)/(f'proposals/{task}/{user}-{suffix}.json' if proposal else f'submissions/{task}.lean' if t['kind']=='practice' else f'{"community" if t["kind"]=="community" else "research"}/{task}/{user}-{suffix}.md')
        dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(source,dest)
        run('git','add','--',str(dest.relative_to(d)),cwd=d)
        run('git','commit','-m',f'Submit {task} contribution',cwd=d)
        run('git','push',f'https://github.com/{fork}.git',f'HEAD:refs/heads/{branch}',cwd=d)
        head=branch if fork==REPO else f'{user}:{branch}'
        print(gh('pr','create','--repo',REPO,'--base','main','--head',head,'--title',f'[{task}] '+('Task proposal' if proposal else 'Contribution'),'--body','Public contribution. Review exact statements, evidence, dependencies, attribution and verification status. Proposals require separate admission to the task registry. Practice receives zero research credit.'))
def main():
    p=argparse.ArgumentParser(description=__doc__);sub=p.add_subparsers(dest='cmd',required=True)
    l=sub.add_parser('list');l.add_argument('--parent');l.add_argument('--kind',choices=['research','community','practice']);l.add_argument('--open',action='store_true');l.add_argument('--limit',type=int,default=50);l.add_argument('--offset',type=int,default=0);sub.add_parser('claims');pr=sub.add_parser('propose');pr.add_argument('task',type=str);pr.add_argument('file');c=sub.add_parser('claim');c.add_argument('task',type=str);s=sub.add_parser('submit');s.add_argument('task',type=str);s.add_argument('file');a=p.parse_args()
    if hasattr(a,'task') and a.task not in TASKS:raise SystemExit('Unknown task ID; git pull and list tasks.')
    if a.cmd=='list':
        rows=[t for t in TASKS.values() if (not a.kind or t['kind']==a.kind) and (not a.parent or t.get('parent')==a.parent) and (not a.open or t['status']=='open')]
        for t in rows[max(a.offset,0):max(a.offset,0)+max(a.limit,1)]: print(f"{t['id']} {t['status']:9} {t['role']:15} {t['title_en']}")
        print(f'{len(rows)} matching tasks; --offset / --limit to page.')
    elif a.cmd=='claims':
        for i in claims():
            if re.match(r'^\[CLAIM ',i['title']): print(i['title'],i['author']['login'],i['url'])
    elif a.cmd=='claim':claim(a.task)
    elif a.cmd=='submit':submit(a.task,a.file)
    elif a.cmd=='propose':submit(a.task,a.file,proposal=True)
if __name__=='__main__':main()
