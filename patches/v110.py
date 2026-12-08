"""Attach v1.10 presentation to the validated candidate. No draw or ball logic edits."""
from pathlib import Path
import sys
root=Path(sys.argv[1])
src=Path(__file__).with_name('reach110.js')
p=root/'index.html'
s=p.read_text(encoding='utf8')
start=s.index('async function spin(n,reach,hit){')
end=s.index('async function waitPush()',start)
old=s[start:end]
assert 'return final;' in old and 'stopSE09' in old
s=s[:start]+'async function spin(n,reach,hit){return dd110Spin(n,reach,hit);}'+s[end:]
anchor='final=await spin(d.n,d.reach,d.hit);'
assert s.count(anchor)==1
s=s.replace(anchor,'dd110SetContext(d,plan.level,demo);'+anchor)
# Use the source media timeline on each timeupdate; seek events update captions too.
anchor="if(opening)v.ontimeupdate=()=>{const l=lyrics16.find(x=>v.currentTime>=x.start&&v.currentTime<x.end);label.textContent=l?l.text:'小さな蹄、大きな夢';};"
assert s.count(anchor)==1
s=s.replace(anchor,"if(opening){const syncCaption=()=>{const l=lyrics16.find(x=>v.currentTime>=x.start&&v.currentTime<x.end);label.textContent=l?l.text:'小さな蹄、大きな夢';};v.ontimeupdate=syncCaption;v.onseeked=syncCaption;syncCaption();}")
anchor='v.onended=v.onerror=v.ontimeupdate=null;'
assert s.count(anchor)==1
s=s.replace(anchor,'v.onended=v.onerror=v.ontimeupdate=v.onseeked=null;')
anchor='</script></body></html>'
assert s.count(anchor)==1
s=s.replace(anchor,'</script><script src="reach110.js"></script></body></html>')
p.write_text(s,encoding='utf8')
(root/'reach110.js').write_bytes(src.read_bytes())
