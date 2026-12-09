"""Fix the reproduced undefined-route/null-profile failure in the exact v1.14.1 build."""
from pathlib import Path
import sys
root=Path(sys.argv[1]);p=root/'index.html';s=p.read_text(encoding='utf8')
old="movieOld11(o);let title=sceneRoute11?.route===o.route?sceneRoute11.title:profile10?.route===o.route?profile10.title:o.title;let source=art11(o.route,title,o.bg,o.shot);"
new="o={...o,route:o.route??'normal'};movieOld11(o);let title=sceneRoute11&&sceneRoute11.route===o.route?sceneRoute11.title:profile10&&profile10.route===o.route?profile10.title:o.title;let source=art11(o.route,title,o.bg,o.shot);"
assert s.count(old)==1
s=s.replace(old,new)
# A normal initial state has no timeLeft field; make recovery work before first hit.
r=root/'recovery115.js';t=r.read_text(encoding='utf8')
old="&&['spins','hits','streak','balls','timeLeft'].every(k=>Number.isFinite(s.state[k])&&s.state[k]>=0)"
assert t.count(old)==1
t=t.replace(old,"&&['spins','hits','streak','balls'].every(k=>Number.isFinite(s.state[k])&&s.state[k]>=0)\n   &&(s.state.timeLeft==null||Number.isFinite(s.state.timeLeft)&&s.state.timeLeft>=0)")
# Save restored state, and remove only the actual persisted game data on explicit reset.
assert t.count("update();checkpoint=saved;")==1
t=t.replace("update();checkpoint=saved;","save();update();checkpoint=saved;")
assert t.count("try{sessionStorage.removeItem(KEY);}catch{}\n  reload();")==1
t=t.replace("try{sessionStorage.removeItem(KEY);}catch{}\n  reload();","try{sessionStorage.removeItem(KEY);localStorage.removeItem('dd-v03');}catch(e){status.textContent='遊技データを初期化できません。';return;}\n  reload();")
# Capture synchronously before a hold is dequeued, not only at periodic idle ticks.
anchor=" capture();\n setInterval(()=>{"
assert t.count(anchor)==1
t=t.replace(anchor," const consumeBefore116=consume;consume=function(){if(!busy&&!paused&&queue.length)capture();return consumeBefore116();};\n capture();\n setInterval(()=>{")
r.write_text(t,encoding='utf8')
assert s.count('復旧機能付き v1.14.1')==1
s=s.replace('復旧機能付き v1.14.1','安定性修正版 v1.14.2')
p.write_text(s,encoding='utf8')
print('Fixed missing route and explicit null checks. Recovery handles initial normal data and persisted reset.')
