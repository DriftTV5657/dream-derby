from pathlib import Path
import json,sys
p=Path(sys.argv[1]);h=p/'index.html';s=h.read_text()
def one(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
one('P ドリームダービー | v1.20','P ドリームダービー | v1.21')
one('DREAM GATE v1.20','DREAM GATE v1.21')
one('<script src="character120.js?rev=1"></script>','<script src="character120.js?rev=1"></script><script src="sp121.js?rev=1"></script>')
# Story photo finish: preserve the predetermined outcome but show an undecided crossing before the photo verdict.
one("title:hit?'先頭でゴールイン':'わずかに届かず',sub:'FINISH',positions:hit?[60,45]:[40,61]","title:hit&&plan.photo?'ほとんど同時にゴール':hit?'先頭でゴールイン':'わずかに届かず',sub:'FINISH',positions:hit?[60,45]:[40,61]")
h.write_text(s)
m=p/'release.json';d=json.loads(m.read_text());assert d['version']=='1.20' and d['character_revision']=='1.20';d['version']='1.21';d['sp_revision']='1.21';d['sp_art']='assets/sp121_sakura.webp';m.write_text(json.dumps(d)+'\n')
