from pathlib import Path
import json,sys
p=Path(sys.argv[1])
h=p/'index.html';s=h.read_text()
def one(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
one('P ドリームダービー | v1.18','P ドリームダービー | v1.19')
one('DREAM GATE v1.18','DREAM GATE v1.19')
# Visually separate a decisive finish; the determined hit boolean is unchanged.
one("move(plan.photo?[74,74.6,69]:hit?[68,75,67]:[75,70,67],.8)","move(plan.photo&&hit?[74,74.6,69]:hit?[48,75,47]:[75,47,48],.8)")
one('<script src="quality118.js?rev=1"></script>','<script src="quality118.js?rev=1"></script><script src="race119.js?rev=1"></script>')
h.write_text(s)
m=p/'release.json';d=json.loads(m.read_text())
assert d['version']=='1.18' and d['quality_revision']=='1.18'
d['version']='1.19';d['race_revision']='1.19';d['race_art']='assets/race119_homestretch.webp';m.write_text(json.dumps(d)+'\n')
