from pathlib import Path
import json,sys
p=Path(sys.argv[1]);h=p/'index.html';s=h.read_text()
def one(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
one('P ドリームダービー | v1.19','P ドリームダービー | v1.20')
one('DREAM GATE v1.19','DREAM GATE v1.20')
one("let style=n===3?'逃げ':n===8||n===9?'追込':n===2||n===4||n===6?'先行':'差し';","let style=DD120Character(n).style;")
one("move(style==='逃げ'?[25,38,19]:[37,23,30],2)","move(DD120Field(n,'start'),2)")
one("move(style==='逃げ'?[48,55,44]:[54,37,47],1.8)","move(DD120Field(n,'middle'),1.8)")
one("setMessage('第4コーナー','いよいよ最後の直線へ');move([64,57,59],1.2)","setMessage('第4コーナー',DD120Character(n).text[1]);move(DD120Field(n,'corner'),1.2)")
one("setMessage('最終直線！',lead+' が先頭に迫る！');narrate('残り二百メートル！ '+lead+'が迫ってくる！');move([70,68,67],1.4)","setMessage('最終直線！',DD120Character(n).text[2]);narrate('残り二百メートル！ '+DD120Character(n).text[2]+'！');move(DD120Field(n,'final'),1.4)")
one('<script src="race119.js?rev=1"></script>','<script src="race119.js?rev=1"></script><script src="character120.js?rev=1"></script>')
h.write_text(s)
m=p/'release.json';d=json.loads(m.read_text());assert d['version']=='1.19' and d['race_revision']=='1.19';d['version']='1.20';d['character_revision']='1.20';m.write_text(json.dumps(d)+'\n')
