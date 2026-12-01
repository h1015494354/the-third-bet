"""Offline tests; no API writes or untrusted code execution."""
import json, pathlib, tempfile, unittest
import taskgraph as g
class CommunityTests(unittest.TestCase):
 def setUp(self):
  self.seed=json.loads((g.ROOT/'community-seeds.json').read_text())
  self.tmp=tempfile.TemporaryDirectory(); self.old=g.REG; g.REG=pathlib.Path(self.tmp.name)/'tasks.json'
 def tearDown(self):
  g.REG=self.old; self.tmp.cleanup()
 def load(self, rows):
  g.REG.write_text(json.dumps(rows)); return g.load(g.REG)
 def test_overlay_preserves(self):
  root=dict(self.seed[0],status='accepted',title_zh='LIVE'); rows=self.load([root]); by=g.validate(rows)
  self.assertEqual(by[root['id']]['title_zh'],'LIVE'); self.assertEqual(by[root['id']]['status'],'accepted'); self.assertIn('DEV-001',by); self.assertEqual(len(by),len(self.seed))
 def test_legacy(self):
  legacy=[{k:v for k,v in t.items() if k not in ['role','parent']} for t in self.seed if '-' not in t['id'] and t['kind']!='community']; self.assertEqual(len(g.validate(self.load(legacy))),len(self.seed))
 def test_recursive(self):
  rows=self.load(self.seed); item=dict(id='DEV-001-TEST',parent='DEV-001',role='engineering',title_zh='测试',title_en='Test',description_zh='测试',description_en='Test',deliverable_zh='测试',deliverable_en='Test',dependencies=[])
  extra=g.prepare(rows,'DEV-001',[item]); self.assertEqual(extra[0]['kind'],'community'); self.assertEqual(g.activate(rows+extra)[-1]['status'],'open')
 def test_cycle(self):
  rows=self.load(self.seed); by={t['id']:t for t in rows}; a,b=by['DEV-001'],by['DEV-002']; a.update(dependencies=[b['id']],status='proposed'); b.update(dependencies=[a['id']],status='proposed'); self.assertRaisesRegex(ValueError,'cycle',g.validate,rows)
if __name__=='__main__':unittest.main()
