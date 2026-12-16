"""Experimental WORLD tier integration, applied only to a separate candidate build."""
from pathlib import Path
import sys, re
p=Path(sys.argv[1]); f=p/'index.html'; s=f.read_text(encoding='utf8')
def replace(old,new):
    global s
    assert s.count(old)==1, (old,s.count(old))
    s=s.replace(old,new)
# Pure rules are available before any original script executes.
first=re.search(r'<script\b',s)
assert first
s=s[:first.start()]+'<script src="world116-rules.js"></script>\n'+s[first.start():]
replace("const modeName={normal:'通常時',rush:'通常RUSH',upper:'ドリームRUSH',time:'チャンスタイム'};",
"""const modeName={normal:'通常時',rush:'通常RUSH',upper:'ドリームRUSH',time:'チャンスタイム'};
function worldTier(){return state.mode==='upper'&&state.world===true;}
function worldHoldKey(h){return worldTier()&&h?.results?.world&&h?.kinds?.world&&h?.shapes?.world?'world':state.mode;}
Object.defineProperty(modeName,'upper',{get:()=>worldTier()?'WORLD RUSH':'ドリームRUSH'});""")
replace("for(let m of ['normal','rush','upper','time']){results[m]=draw(m,ticket);kinds[m]=holdKind(results[m].hit,u);}",
"for(let m of ['normal','rush','upper','time','world']){results[m]=m==='world'?worldDraw(ticket):draw(m,ticket);kinds[m]=holdKind(results[m].hit,u);}")
replace("let shapes={};for(let m of ['normal','rush','upper','time']){let k=kinds[m],v=rng();",
"let shapes={},worldShapeRoll;for(let m of ['normal','rush','upper','time','world']){let k=kinds[m],v=m==='world'?worldShapeRoll:rng();if(m==='upper')worldShapeRoll=v;")
# All active/revealed hold lookups select the same precomputed ticket.
s,n=re.subn(r'\b(h|activeHold)\.(results|kinds|shapes)\[state\.mode\]',r'\1.\2[worldHoldKey(\1)]',s)
assert n>=8,n
replace("roundOrigin10=oldMode;state.mode=d.next;",
"roundOrigin10=oldMode;state.world=worldPromotion({old:oldMode,next:d.next,streak:state.streak,active:worldTier()});state.mode=d.next;")
replace("state.mode='time';state.timeLeft=100;zone='time';",
"if(worldTier())await worldExit116();state.world=false;state.mode='time';state.timeLeft=100;zone='time';")
replace("function route10(mode){if(mode==='time')return 'time';",
"function route10(mode){if(mode==='upper'&&worldTier())return 'world';if(mode==='time')return 'time';")
# WORLD ending uses the existing overseas artwork/music, with a distinct title.
replace("async function play(d,demo=false,kind='G1 最終直線リーチ'){",
"""let worldExitCount116=0;
window.DD116WorldExitInfo=()=>({count:worldExitCount116});
async function worldExit116(){
 worldExitCount116++;
 if(document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches||$('custom09').value==='simple'||$('dg116enabled')?.checked===false)return;
 const previousCue=musicCue09,p=profileFor10('upper');
 try{
  musicCue09='world10';
  await shot10({shot:'land',bg:p?.bg??4,route:'world',tag:'WORLD RUSH END',title:'世界への旅、フィナーレ',sub:'連チャン '+state.streak+' 回 / チャンスタイム100回へ'},1600);
 }catch(e){console.warn('WORLD ending presentation skipped',e);}
 finally{movieOff10();musicCue09=previousCue;}
}
async function play(d,demo=false,kind='G1 最終直線リーチ'){""")
# Retain the old upper mode identifier for legacy ball physics and recovery validation.
# Extra state.world and precomputed world results are serialized by existing JSON save/recovery.
replace("tag=next==='upper'?'SPECIAL RUSH':'DREAM RUSH';musicCue09=",
"tag=next==='upper'?(worldTier()?'WORLD RUSH':'SPECIAL RUSH'):'DREAM RUSH';musicCue09=")
f.write_text(s,encoding='utf8')
(p/'world116-rules.js').write_bytes((Path(__file__).parent/'world116-rules.js').read_bytes())
print('WORLD candidate applied; precomputed hold tickets, original RNG call count, legacy-compatible state flag.')
