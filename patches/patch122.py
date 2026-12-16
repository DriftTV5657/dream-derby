from pathlib import Path
import json,sys
p=Path(sys.argv[1]);h=p/'index.html';s=h.read_text()
def one(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
one('P ドリームダービー | v1.21','P ドリームダービー | v1.22')
one('DREAM GATE v1.21','DREAM GATE v1.22')
one('<script src="race119.js?rev=1"></script>','<script src="race119.js?rev=2"></script>')
one('<script src="sp121.js?rev=1"></script>','<script src="sp121.js?rev=1"></script><script src="race122.js?rev=1"></script>')
h.write_text(s)
h=p/'race119.js';s=h.read_text()
one("if(/400/.test(o.mark||''))","if(/1000/.test(o.mark||''))return 'middle';if(/400/.test(o.mark||''))")
one("phase!=='start'&&phase!=='corner'","phase!=='start'&&phase!=='corner'&&phase!=='middle'")
one("let x1,x2,y1,y2,cam;","if(['start','middle','corner'].includes(phase)&&B[o.bg])$('mback10').style.backgroundImage=`url('${B[o.bg]}')`;\n  let x1,x2,y1,y2,cam;")
one("}else if(phase==='corner'){","}else if(phase==='middle'){\n   cam='wide';x1=Math.min(64,Math.max(30,48+diff*.87));x2=Math.min(72,Math.max(31,48-diff*.87));y1=57;y2=37;\n   setHorse(hero,n,(reduced?stillArt12:runArt12)[n],x1,y1);setHorse(rival,op,(reduced?stillArt12:runArt12)[op],x2,y2);\n  }else if(phase==='corner'){")
one("y1=55;y2=36;","y1=64;y2=31;")
one("phase==='start'?'後方カメラ':phase==='corner'","phase==='start'?'後方カメラ':phase==='middle'?'向正面・遠景':phase==='corner'")
one("phase==='start'?'START':phase==='corner'","phase==='start'?'START':phase==='middle'?'残り1000m':phase==='corner'")
one("phase==='start'?8:phase==='corner'?72","phase==='start'?8:phase==='middle'?50:phase==='corner'?72")
one("movie.dataset.r119==='final'&&current","['final','middle'].includes(movie.dataset.r119)&&current")
h.write_text(s)
m=p/'release.json';d=json.loads(m.read_text());assert d['version']=='1.21' and d['sp_revision']=='1.21';d['version']='1.22';d['cinema_revision']='1.22';m.write_text(json.dumps(d)+'\n')
