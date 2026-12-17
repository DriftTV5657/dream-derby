from pathlib import Path
import sys,json,hashlib,shutil
p=Path(sys.argv[1]);here=Path(__file__).parent
f=p/'index.html';s=f.read_text()
def one(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a))
 s=s.replace(a,b)
one('P ドリームダービー | v1.24','P ドリームダービー | v1.25')
one('DREAM GATE v1.24','DREAM GATE v1.25')
one('<script src="race124.js?rev=1"></script>','<script src="race124.js?rev=1"></script><script src="race125.js?rev=1"></script>')
one("let move=(positions,sec)=>runners.forEach((e,i)=>{e.style.transition=`left ${sec*Number($('speed').value)}s ease-in-out`;e.style.left=positions[i]+'%'})","let move=(positions,sec)=>DD125Move(runners,positions,sec)")
one("setMessage('向正面','各馬、折り合って進む')","setMessage('向正面',DD125Line(n,'middle','各馬、折り合って進む'))")
one("setMessage('第4コーナー',DD120Character(n).text[1])","setMessage('第4コーナー',DD125Line(n,'corner',DD120Character(n).text[1]))")
one("setMessage('最終直線！',DD120Character(n).text[2])","setMessage('最終直線！',DD125Line(n,'final',DD120Character(n).text[2]))")
one("narrate('残り二百メートル！ '+DD120Character(n).text[2]+'！')","narrate('残り二百メートル！ '+DD125Line(n,'final',DD120Character(n).text[2]))")
one("move(plan.photo&&hit?[74,74.6,69]:hit?[48,75,47]:[75,47,48],.8)","move(DD125FinishField(n,hit,plan.photo),.8)")
f.write_text(s)
shutil.copyfile(here/'race125.js',p/'race125.js')
m=p/'release.json';d=json.loads(m.read_text());assert d['version']=='1.24' and d['world_promotion_streak']==10
d.update(version='1.25',choreography_revision='1.25',race_patterns=8,original_race_art=True)
m.write_text(json.dumps(d,ensure_ascii=False)+'\n')
art=sorted(x for x in (p/'assets').glob('*') if x.is_file() and x.name.startswith(('race12_','rear14_','backangle15_')))
h=hashlib.sha256()
for x in art:h.update(x.name.encode()+b'\0'+hashlib.sha256(x.read_bytes()).digest())
assert len(art)==36 and h.hexdigest()=='53f7fa2b098acd7d2155e9b8bc49ffe2a0b181bd9ab93b1257808d082524d6bd'
print('36 original files identical; 8 race patterns; WORLD logic unchanged.')
