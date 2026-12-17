from pathlib import Path
import hashlib,json,struct,sys,shutil
p=Path(sys.argv[1]);here=Path(__file__).parent
def patch(file,pairs):
 f=p/file;s=f.read_text()
 for a,b in pairs:
  assert s.count(a)==1,(file,a,s.count(a))
  s=s.replace(a,b)
 f.write_text(s)
patch('index.html',[
 ('P ドリームダービー | v1.23.2','P ドリームダービー | v1.24'),
 ('DREAM GATE v1.23.2','DREAM GATE v1.24'),
 ('<script src="world116-rules.js"></script>','<script src="world116-rules.js?rev=124"></script>'),
 ('<script src="recovery115.js"></script>','<script src="recovery115.js?rev=124"></script>'),
 ('<script src="cabinet116.js"></script>','<script src="cabinet116.js?rev=124"></script>'),
 ('<script src="race123.js?rev=2"></script>','<script src="race123.js?rev=2"></script><script src="race124.js?rev=1"></script>'),
 ('<div class="spec"><span>特殊RUSH図柄</span>','<div class="spec"><span>WORLD昇格</span><b>10連勝で確定</b></div><div class="spec"><span>特殊RUSH図柄</span>'),
 ('let worldExitCount116=0;','let worldExitCount116=0,worldEntry124=false;'),
 ("async function play(d,demo=false,kind='G1 最終直線リーチ'){busy=true;",
  "async function play(d,demo=false,kind='G1 最終直線リーチ'){if(!demo){worldEntry124=false;if(d.hit){const t=worldResolveWin({old:state.mode,next:d.next,streak:state.mode==='normal'?1:state.streak+1,active:worldTier()});d={...d,next:t.next};}}busy=true;"),
 ("let oldMode=state.mode;roundOrigin10=oldMode;state.world=worldPromotion({old:oldMode,next:d.next,streak:state.streak,active:worldTier()});state.mode=d.next;state.timeLeft=0;",
  "let oldMode=state.mode;roundOrigin10=oldMode;const t=worldResolveWin({old:oldMode,next:d.next,streak:state.streak,active:worldTier()});d={...d,next:t.next};worldEntry124=t.promoted;state.world=t.world;state.mode=t.next;state.timeLeft=0;"),
 ("upgrade:d.next!=='normal'&&oldMode!==d.next","upgrade:worldEntry124||(d.next!=='normal'&&oldMode!==d.next)"),
 ("await entry10(d.n,d.next,oldMode);}chooseStage(false);","await entry10(d.n,d.next,oldMode);}worldEntry124=false;chooseStage(false);"),
 ("if(p&&['normal','rush','upper','time'].includes(p.mode)&&['spins','hits','streak','balls'].every(k=>Number.isSafeInteger(p[k])&&p[k]>=0))state=p;",
  "if(p&&['normal','rush','upper','time'].includes(p.mode)&&['spins','hits','streak','balls'].every(k=>Number.isSafeInteger(p[k])&&p[k]>=0)){state=worldMigrate124(p);if(state!==p){save();log('10連勝到達済み → WORLD RUSH');}}"),
 ("if(mode==='upper')return $('rushStyle09').value==='world'||state.streak>=9?'world':'special';","if(mode==='upper')return $('rushStyle09').value==='world'?'world':'special';"),
 ("route==='world'?'WORLD DREAM RUSH':route==='special'?'SPECIAL RUSH'","route==='world'?(worldTier()?'WORLD RUSH':'海外遠征'):route==='special'?'SPECIAL RUSH'"),
 ("title:old===next?'RUSH 継続':modeName[next]+' 突入'","title:worldEntry124?'WORLD RUSH 昇格':old===next?'RUSH 継続':modeName[next]+' 突入'")
])
patch('recovery115.js',[('state=saved.state;restoreCounters(saved.counters);','saved.state=worldMigrate124(saved.state);state=saved.state;restoreCounters(saved.counters);')])
patch('cabinet116.js',[
 (""" // A genuine transition into the existing world route, not a new lottery tier.
 function worldPromotion(old,next,streak,style){
  if(next!=='upper'||style==='world'||streak<9)return false;
  return old==='rush'||(old==='upper'&&streak===9);
 }""",""" // Presentation must follow the actual committed WORLD tier, never a cosmetic course choice.
 function worldEntryEffect124(){return worldEntry124&&worldTier();}"""),
 ("""if(!demoActive&&worldPromotion(old,next,state.streak,$('rushStyle09').value)){
   await specialCard('world','WORLD RUSH 昇格','世界への挑戦状 / 海外遠征へ','dream');
  }else if(!demoActive&&old==='rush'&&next==='upper'&&route10(next)==='world'){
   await specialCard('world','WORLD DREAM RUSH','世界への挑戦','dream');
  }""","""if(!demoActive&&worldEntryEffect124()){
   await specialCard('world','WORLD RUSH 昇格','10連勝到達 / 世界への挑戦状','dream');
  }"""),
 ("promotionEligible:worldPromotion('upper','upper',state.streak,$('rushStyle09').value)","promotionEligible:!worldTier()&&['rush','upper','time'].includes(state.mode)&&state.streak+1>=WORLD_PROMOTION_STREAK")
])
shutil.copyfile(here/'world124-rules.js',p/'world116-rules.js')
shutil.copyfile(here/'race124.js',p/'race124.js')
# Retime only the three-byte ANMF duration (WebP frame header offset 12).
# Every compressed image payload, frame location, blend/disposal flag and
# original file remains identical. No decode/re-encode, redraw or new art.
factors={
 'reserve':[1.15,1.13,1.08,1.14,1.18,1.12,1.12,1.19,1.18],
 'attack':[.93,.94,.95,.93,.91,.91,.92,.90,.90],
 'drive':[.76,.83,.85,.82,.75,.80,.79,.71,.72],
}
def retime(data,factor):
 assert data[:4]==b'RIFF' and data[8:12]==b'WEBP'
 out=bytearray(data);idx=12;frames=[]
 while idx+8<=len(data):
  tag=data[idx:idx+4];size=int.from_bytes(data[idx+4:idx+8],'little');payload=idx+8;assert payload+size<=len(data)
  if tag==b'ANMF':
   assert size>=16
   off=payload+12;old=int.from_bytes(data[off:off+3],'little');new=max(23,round(old*factor))
   frames.append((off,old,new));out[off:off+3]=new.to_bytes(3,'little')
  idx=payload+size+(size&1)
 assert len(frames)==12 and idx==len(data),(len(frames),idx,len(data))
 restored=bytearray(out)
 for off,old,new in frames:restored[off:off+3]=old.to_bytes(3,'little')
 assert restored==data
 return out,frames
manifest=[]
for n in range(1,10):
 file=f'race12_{n}.webp';src=(p/'assets'/file).read_bytes()
 per={}
 for preset,multipliers in factors.items():
  out,frames=retime(src,multipliers[n-1]);path=p/'assets'/'pace124'/preset/file;path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(out)
  per[preset]=sum(x[2] for x in frames)
 assert per['drive']<per['attack']<per['reserve']
 manifest.append({'horse':n,'frameCount':12,'sourceCycleMs':sum(x[1] for x in frames),'cycleMs':per,'framePayloadIdentical':True})
(p/'pace124-report.json').write_text(json.dumps(manifest,indent=2)+'\n')
# Lock the previous source bytes again after generating derived variants.
art=sorted(x for x in (p/'assets').glob('*') if x.is_file() and x.name.startswith(('race12_','rear14_','backangle15_')))
h=hashlib.sha256()
for x in art:h.update(x.name.encode()+b'\0'+hashlib.sha256(x.read_bytes()).digest())
assert len(art)==36 and h.hexdigest()=='53f7fa2b098acd7d2155e9b8bc49ffe2a0b181bd9ab93b1257808d082524d6bd'
m=p/'release.json';d=json.loads(m.read_text());assert d['version']=='1.23.2' and d['menu_revision']=='1.23.2' and d['original_race_art']
d.update(version='1.24',motion_revision='1.24',world_revision='1.24',world_promotion_streak=10,retimed_original_frames=True)
m.write_text(json.dumps(d,ensure_ascii=False)+'\n')
print('36 original source files unchanged; 27 variants contain identical frame payloads and only adjusted frame durations.')
