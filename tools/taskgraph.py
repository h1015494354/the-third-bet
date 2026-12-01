#!/usr/bin/env python3
"""Validate and admit research task proposals. Run only from a trusted maintainer checkout."""
import argparse, collections, json, pathlib, re, sys, os, tempfile
ROOT=pathlib.Path(__file__).resolve().parents[1]
REG=ROOT/'tasks.json'
ROLES={'definition','lemma-proposal','proof-plan','literature','review','counterexample','decompose','integration','reduction','engineering','governance','documentation'}
ID=re.compile(r'^(?:(?:[FR]0[123]|DEV|REV|GOV|DOC)(?:-[A-Za-z0-9]{3,24})*|B00[123])$')
FIELDS={'id','parent','category','title_zh','title_en','description_zh','description_en','deliverable_zh','deliverable_en','dependencies','status','kind','role','points'}
def load(path=REG):
    path=pathlib.Path(path)
    rows=json.loads(path.read_text(encoding='utf-8'))
    if path.resolve()==REG.resolve():
        seeds=json.loads((ROOT/'community-seeds.json').read_text(encoding='utf-8'))
        existing={t['id'] for t in rows}
        if len(existing)!=len(rows): raise ValueError('duplicate IDs in tasks.json')
        for t in rows:
            t.setdefault('role','practice' if t.get('kind')=='practice' else 'roadmap')
            if '-' in t['id']: t.setdefault('parent',t['id'].rsplit('-',1)[0])
        rows += [t for t in seeds if t['id'] not in existing]
        by={t['id']:t for t in rows}
        # Block seed nodes whose dependency is still incomplete on this live registry.
        for t in rows:
            if t['id'] not in existing and t['status']=='open' and any(by.get(d,{}).get('status')!='accepted' for d in t['dependencies']):t['status']='proposed'
    return rows
def validate(rows):
    if not isinstance(rows,list): raise ValueError('registry must be an array')
    by={}
    for t in rows:
        if not isinstance(t,dict): raise ValueError('task must be an object')
        k=t.get('id','')
        if not isinstance(k,str) or len(k)>160 or not ID.fullmatch(k) or k in by: raise ValueError(f'invalid or duplicate ID: {k}')
        if t.get('status') not in {'open','proposed','accepted','retired'}: raise ValueError(f'{k}: status')
        if t.get('kind') not in {'research','practice','community'}: raise ValueError(f'{k}: kind')
        if t.get('role') not in ROLES|{'roadmap','practice'}: raise ValueError(f'{k}: role')
        if t.get('category') not in {'foundation','research','practice','engineering','review','governance','documentation'}: raise ValueError(f'{k}: category')
        for f in ('title_zh','title_en','description_zh','description_en'):
            v=t.get(f); maxlen=200 if f.startswith('title') else 4000
            if not isinstance(v,str) or not v.strip() or len(v)>maxlen: raise ValueError(f'{k}: invalid {f}')
        if t.get('kind') in {'research','community'}:
            for f in ('deliverable_zh','deliverable_en'):
                if not isinstance(t.get(f),str) or not t[f].strip() or len(t[f])>4000: raise ValueError(f'{k}: invalid {f}')
        d=t.get('dependencies')
        if not isinstance(d,list) or not all(isinstance(x,str) for x in d) or len(set(d))!=len(d): raise ValueError(f'{k}: dependencies')
        if t.get('points')!=(0 if t['kind']=='practice' else 1): raise ValueError(f'{k}: points')
        by[k]=t
    edges=collections.defaultdict(list); degree={k:0 for k in by}
    for k,t in by.items():
        p=t.get('parent'); inferred=k.rsplit('-',1)[0] if '-' in k else None
        if p!=inferred or (p and p not in by): raise ValueError(f'{k}: bad parent')
        for d in t['dependencies']:
            if d not in by or d==k: raise ValueError(f'{k}: unknown/self dependency {d}')
            edges[d].append(k);degree[k]+=1
        if t['status']=='open' and any(by[d]['status']!='accepted' for d in t['dependencies']): raise ValueError(f'{k}: open task has unfinished dependency')
    q=collections.deque(k for k,n in degree.items() if n==0); seen=0
    while q:
        k=q.popleft();seen+=1
        for x in edges[k]:
            degree[x]-=1
            if degree[x]==0:q.append(x)
    if seen!=len(by):raise ValueError('dependency cycle')
    return by

def prepare(rows,parent,proposal):
    by=validate(rows)
    if parent not in by or by[parent]['kind'] not in {'research','community'} or by[parent]['status']=='retired':raise ValueError('invalid parent')
    if not isinstance(proposal,list) or not 1<=len(proposal)<=30:raise ValueError('proposal must contain 1–30 task objects')
    added=[]
    for item in proposal:
        if not isinstance(item,dict) or set(item)-FIELDS:raise ValueError('unexpected fields')
        t=dict(item)
        if t.get('parent')!=parent or not isinstance(t.get('id'),str) or t['id'].rsplit('-',1)[0]!=parent:raise ValueError('proposal must be direct children of selected parent')
        if t.get('role') not in ROLES:raise ValueError('invalid proposal role')
        t.update(category=by[parent]['category'],kind=by[parent]['kind'],points=1,status='proposed')
        added.append(t)
    validate(rows+added)
    return added

def write(rows):
    validate(rows)
    fd,p=tempfile.mkstemp(dir=REG.parent,prefix='.tasks-')
    try:
        with os.fdopen(fd,'w',encoding='utf-8') as f:json.dump(rows,f,ensure_ascii=False,indent=2);f.write('\n')
        os.replace(p,REG)
    finally:
        if os.path.exists(p):os.unlink(p)
def activate(rows):
    by={t['id']:t for t in rows}
    for t in rows:
        if t['status']=='proposed' and t.get('parent') and all(by[d]['status']=='accepted' for d in t['dependencies']):t['status']='open'
    return rows

def main():
    p=argparse.ArgumentParser(description=__doc__);s=p.add_subparsers(dest='cmd',required=True)
    s.add_parser('validate');a=s.add_parser('admit');a.add_argument('parent');a.add_argument('file');a.add_argument('--confirm-reviewed',action='store_true');a=s.add_parser('accept');a.add_argument('id');a.add_argument('--confirm-reviewed',action='store_true');a=s.add_parser('preview');a.add_argument('parent');a.add_argument('file');a=s.add_parser('children');a.add_argument('parent');a=p.parse_args();rows=load();by=validate(rows)
    if a.cmd=='validate':print(f'{len(rows)} tasks; {sum(t["status"]=="open" for t in rows)} open; DAG valid')
    elif a.cmd=='children':
        for t in rows:
            if t.get('parent')==a.parent:print(t['id'],t['status'],t['role'],t['title_en'])
    elif a.cmd=='preview':print(json.dumps(prepare(rows,a.parent,load(a.file)),ensure_ascii=False,indent=2))
    elif a.cmd=='admit':
        if not a.confirm_reviewed:raise ValueError('manual mathematical review required; pass --confirm-reviewed after review')
        added=prepare(rows,a.parent,load(a.file));write(activate(rows+added));print(f'Admitted {len(added)} tasks locally. Review git diff before committing.')
    elif a.cmd=='accept':
        if not a.confirm_reviewed:raise ValueError('manual mathematical review required')
        if a.id not in by or by[a.id]['status']!='open' or by[a.id]['kind'] not in {'research','community'}:raise ValueError('only open research tasks may be accepted')
        by[a.id]['status']='accepted';write(activate(rows));print('Updated locally. Acceptance means deliverable reviewed, not theorem proved. Review diff before committing.')
if __name__=='__main__':
    try:main()
    except (ValueError,OSError,KeyError) as e:sys.exit(str(e))
