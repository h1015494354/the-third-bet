import pathlib, tempfile, unittest
from unittest.mock import patch
import dispatch as d
SHA='a'*40
ISSUE={'number':10,'title':'[REVIEW PR #2] '+SHA,'state':'open','user':{'login':d.BOT},'html_url':'https://github.com/'+d.REPO+'/issues/10'}
PR={'number':2,'title':'[F01] Define target','state':'open','draft':False,'head':{'sha':SHA},'base':{'ref':'main'},'user':{'login':'Author'},'html_url':'https://github.com/'+d.REPO+'/pull/2'}
def c(u,b):return {'user':{'login':u},'body':b}
def r(u,sha=SHA,state='COMMENTED',body='evidence'):
    return {'user':{'login':u},'commit_id':sha,'state':state,'body':body,'id':123,'html_url':PR['html_url']+'#pullrequestreview-123'}
class Tests(unittest.TestCase):
    def test_key(self):
        self.assertEqual(d.review_key(ISSUE),(2,SHA));self.assertIsNone(d.review_key(dict(ISSUE,user={'login':'fake'})));self.assertIsNone(d.review_key(dict(ISSUE,state='closed')))
    def test_matching(self):
        self.assertTrue(d.matches(PR,(2,SHA)));self.assertFalse(d.matches(dict(PR,head={'sha':'b'*40}),(2,SHA)));self.assertFalse(d.matches(dict(PR,draft=True),(2,SHA)))
    def test_state(self):
        self.assertEqual(d.state(ISSUE,PR,[],[],'author')['status'],'self-authored')
        self.assertEqual(d.state(ISSUE,PR,[],[],'X')['status'],'available')
        claim=c('X',d.marker('claim',SHA));rel=c('X',d.marker('release',SHA))
        self.assertEqual(d.state(ISSUE,PR,[claim],[],'x')['status'],'claimed-by-you')
        self.assertEqual(d.state(ISSUE,PR,[claim,rel],[],'x')['status'],'available')
        self.assertEqual(d.state(ISSUE,PR,[claim],[r('X')],'x')['status'],'already-reviewed')
        self.assertEqual(d.state(ISSUE,PR,[],[r('Y')],'X')['status'],'second-review-available')
        self.assertEqual(d.state(ISSUE,PR,[],[r('X','b'*40),r('X',state='DISMISSED'),r('Author')],'X')['status'],'available')
    def test_queue_dedup_and_self(self):
        with patch.object(d,'login',return_value='X'),patch.object(d,'pages',side_effect=lambda path,**kw:iter([ISSUE,dict(ISSUE,number=11)] if path=='/issues' else [PR])),patch.object(d,'comments',return_value=[]),patch.object(d,'reviews',return_value=[]):
            self.assertEqual([x['id'] for x in d.queue('review')],['REVIEW-10'])
        with patch.object(d,'login',return_value='Author'),patch.object(d,'pages',side_effect=lambda path,**kw:iter([ISSUE] if path=='/issues' else [PR])),patch.object(d,'comments',return_value=[]),patch.object(d,'reviews',return_value=[]):self.assertEqual(d.queue('review'),[])
    def test_target_rejects_self_and_stale(self):
        with patch.object(d,'api',side_effect=[ISSUE,PR]),patch.object(d,'login',return_value='AUTHOR'):
            with self.assertRaisesRegex(ValueError,'No self-review'):d.target(10,SHA)
        with patch.object(d,'api',side_effect=[ISSUE,dict(PR,head={'sha':'b'*40})]):
            with self.assertRaisesRegex(ValueError,'Stale'):d.target(10,SHA)
    def test_claim_idempotent(self):
        with patch.object(d,'target',return_value=(ISSUE,PR,'X')),patch.object(d,'comments',return_value=[c('X',d.marker('claim',SHA))]),patch.object(d,'reviews',return_value=[]),patch.object(d,'api') as api:
            self.assertEqual(d.claim(10,SHA)['status'],'claimed-by-you');api.assert_not_called()
    def test_submit_comment_only_and_link(self):
        with tempfile.TemporaryDirectory() as td:
            p=pathlib.Path(td)/'r.md';p.write_text('Evidence and specific findings',encoding='utf-8')
            with patch.object(d,'target',return_value=(ISSUE,PR,'X')),patch.object(d,'comments',return_value=[]),patch.object(d,'reviews',return_value=[]),patch.object(d,'api',side_effect=[r('X'),{'html_url':'link'}]) as api:
                self.assertIn('awaiting',d.submit(10,SHA,'request-changes',p)['status']);payload=api.call_args_list[0].args[1];self.assertEqual(payload['event'],'COMMENT');self.assertEqual(payload['commit_id'],SHA);self.assertEqual(api.call_count,2)
    def test_retry_reuses_review(self):
        with tempfile.TemporaryDirectory() as td:
            p=pathlib.Path(td)/'r.md';p.write_text('Evidence',encoding='utf-8')
            with patch.object(d,'target',return_value=(ISSUE,PR,'X')),patch.object(d,'comments',return_value=[c('X','<!-- thirdbet-review:link:123 -->')]),patch.object(d,'reviews',return_value=[r('X',body=d.marker('submitted',SHA))]),patch.object(d,'api') as api:
                d.submit(10,SHA,'blocked',p);api.assert_not_called()
if __name__=='__main__':unittest.main()
