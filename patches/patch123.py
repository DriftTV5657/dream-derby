from pathlib import Path
import json,sys
p=Path(sys.argv[1]);h=p/'index.html';s=h.read_text()
def one(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
one('P ドリームダービー | v1.22','P ドリームダービー | v1.23.1')
one('DREAM GATE v1.22','DREAM GATE v1.23.1')
one('<script src="race122.js?rev=1"></script>','<script src="race122.js?rev=1"></script><script src="race123.js?rev=2"></script>')
h.write_text(s)
m=p/'release.json';d=json.loads(m.read_text())
assert d['version']=='1.22' and d['cinema_revision']=='1.22'
d.update(version='1.23.1',motion_revision='1.23.1',articulated_race=False,original_race_art=True)
m.write_text(json.dumps(d,ensure_ascii=False)+'\n')
