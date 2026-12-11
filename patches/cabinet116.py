"""Apply a presentation-only cabinet refresh to a verified v1.15 release."""
from pathlib import Path
import sys, hashlib, json
p=Path(sys.argv[1]);out=p/'index.html';s=out.read_text()
assert s.count('</body>')==1
assert s.count('キャラクター選択・新楽曲 v1.15')==1
a=s.index('function drawBoard(){');b=s.index('\ndrawBoard();',a)
board=s[a:b]
colors={'#9e1928':'#1d6949','#471825':'#173c2d','#0f1119':'#0b1611','#ffb4bb12':'#b6e8c712','#280913':'#061b12','#fe8b82':'#b0ddab','#9c1228':'#15543d','#ec4158':'#4f9b6b','#3c0917':'#10281d','#d27b62':'#af924d','#ed385944':'#4dac7844','#ffc2aa66':'#d7ebac66','#f85d9c':'#9ce3ad','#ffba93':'#e1ca78','#1a111b':'#10231a','#eb3c4d':'#65b68e','#100c13':'#0b1610'}
for old,new in colors.items():
 assert old in board,old
 board=board.replace(old,new)
s=s[:a]+board+s[b:]
s=s.replace('キャラクター選択・新楽曲 v1.15','DREAM GATE 筐体刷新 v1.16')
s=s.replace('</body>','<script src="cabinet116.js"></script></body>')
out.write_text(s)
(p/'cabinet116.js').write_bytes((Path(__file__).parent/'cabinet116.js').read_bytes())
print('DREAM GATE applied: same board geometry, physics, original character art and audio.')
