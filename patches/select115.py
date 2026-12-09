"""Integrate character UI into exact validated 1.14.2. Keep lottery source byte-for-byte."""
from pathlib import Path
import sys,re
p=Path(sys.argv[1]);r=p/'rush113.js';s=r.read_text(encoding='utf8')
def change(old,new):
 global s
 assert s.count(old)==1,old
 s=s.replace(old,new)
change(" const oldEntry=entry10;","""__SELECT115__
 const oldEntry=entry10;""".replace('__SELECT115__',(Path(__file__).with_name('select115-ui.js')).read_text(encoding='utf8')))
change(" entry10=async function(n,next,old){return oldEntry(DD113.hero(pick,n),next,old);};",""" entry10=async function(n,next,old){
  if(!demoActive&&DD113.isRush(next)){queued115=false;await open115('entry',pick);}
  return oldEntry(DD113.hero(pick,n),next,old);
 };""")
# Only show the legacy round selector as a clear shortcut, so its existing
# choices still work in the round and are the default for the LCD selector.
change("DREAM MATCH — 次のRUSHの主役を選択","次のRUSHの主役を先に選ぶ（終了後に液晶で決定）")
# Preserve the original pre-round theme, round payout, and mode.
r.write_text(s,encoding='utf8')
h=p/'index.html';t=h.read_text(encoding='utf8')
assert t.count('安定性修正版 v1.14.2')==1
h.write_text(t.replace('安定性修正版 v1.14.2','キャラクター選択刷新 v1.15'),encoding='utf8')
print('LCD selection and mid-RUSH change integrated; original draw and game logic unchanged.')
