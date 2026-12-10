"""Integrate the exact approved OP119/character120 mixes and selector candidate.
Keep legacy music assets available, no alteration of game odds, art or recovery."""
from pathlib import Path
import sys,hashlib,json,shutil,subprocess,re
site,op,chars,inst=map(Path,sys.argv[1:])
def copy_verified(src,dst,digest):
 assert hashlib.sha256(src.read_bytes()).hexdigest()==digest,src
 shutil.copyfile(src,dst)
assets=site/'assets'
oprow=json.loads((op/'op119-6000-report.json').read_text())[0]
rows=json.loads((chars/'character120-report.json').read_text())
assert [r['n'] for r in rows]==list(range(1,10))
assert oprow['singer']==6000
copy_verified(op/'op119_6000.ogg',assets/'op119_ritsu.ogg',oprow['sha256'])
for r in rows:
 n=r['n'];copy_verified(chars/f'character120_{n:02d}.ogg',assets/f'character120_{n:02d}.ogg',r['sha256'])
 assert r['singer']==(3008 if n in (2,5) else 6000)
for n in range(10):
 f=inst/f'new115_inst_{n:02d}.ogg'
 assert f.stat().st_size>10000
 shutil.copyfile(f,assets/f.name)
# Existing opening artwork only: loop the original visual sequence and use
# the accepted new score. No old baked-in audio. Captions handled by page.
# Strip old audio first; loop a video-only file a finite number of times.
# Explicit duration prevents the unbounded stream-copy loop on WebM.
import tempfile
with tempfile.TemporaryDirectory() as tmp:
 visual=Path(tmp)/'visual.webm'
 subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(assets/'opening16_new_song.webm'),'-map','0:v:0','-c','copy',str(visual)],check=True)
 for variant,audio in [('pop',assets/'op119_ritsu.ogg'),('pop_inst',assets/'new115_inst_00.ogg')]:
  duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nk=1:nw=1',str(audio)]))
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-stream_loop','3','-i',str(visual),'-i',str(audio),'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','libopus','-b:a','128k','-t',str(duration),str(assets/f'opening16_{variant}.webm')],check=True,timeout=120)
r=site/'rush113.js';s=r.read_text()
def change(old,new):
 global s
 assert s.count(old)==1,old
 s=s.replace(old,new)
change(" const key=n=>n?(arrangement==='vocal'?'dd114_vocal_':'dd113_theme_')+n:'theme16_new_song';"," const key=n=>(arrangement==='vocal'?'dd115_vocal_':'dd115_inst_')+n;")
change(" const songSettings=document.createElement('div');",""" for(let n=0;n<=9;n++){const nn=String(n).padStart(2,'0');music09['dd115_vocal_'+n]=n?'assets/character120_'+nn+'.ogg':'assets/op119_ritsu.ogg';music09['dd115_inst_'+n]='assets/new115_inst_'+nn+'.ogg';}
 const songSettings=document.createElement('div');""")
change("歌唱：VOICEVOX:春日部つむぎ／音高データ：VOICEVOX:波音リツ","歌唱：VOICEVOX:波音リツ／VOICEVOX:春日部つむぎ")
change("songLabel.textContent='キャラクター楽曲：';","songLabel.textContent='RUSH・主題歌の楽曲：';")
change("if(!op.getAttribute('src'))op.src='assets/opening16_new_song.webm';","if(!op.getAttribute('src'))op.src='assets/opening16_pop.webm';")
r.write_text(s)
# Preserve the previous OP as an explicitly labelled legacy option.
r=site/'reach111.js';s=r.read_text()
change("select.add(new Option('小さな蹄、大きな夢（歌唱版）','new_song'));","select.add(new Option('新主題歌（波音リツ）','pop'));select.add(new Option('新主題歌（インスト）','pop_inst'));select.add(new Option('旧主題歌（歌唱版）','new_song'));")
change("select.value='new_song';","music09['theme16_pop']='assets/op119_ritsu.ogg';music09['theme16_pop_inst']='assets/new115_inst_00.ogg';select.value='pop';")
change('主題歌歌唱：VOICEVOX:春日部つむぎ／音高データ：VOICEVOX:波音リツ','新主題歌歌唱：VOICEVOX:波音リツ（旧主題歌：春日部つむぎ）')
r.write_text(s)
h=site/'index.html';s=h.read_text()
change("キャラクター選択刷新 v1.15","キャラクター選択・新楽曲 v1.15")
score=json.loads((Path(__file__).resolve().parents[1]/'music/op119-score.json').read_text())
beat=60/score['bpm']
lyrics=[{'start':round((16+i*8)*beat,3),'end':round((16+(i+1)*8)*beat,3),'text':p['lyric']} for i,p in enumerate(score['phrases'])]
change("const themeKey16=()=>", "const lyrics115New="+json.dumps(lyrics,ensure_ascii=False)+";\nconst themeKey16=()=>")
change("const l=lyrics16.find(x=>","const l=($('themePick16').value==='pop'||$('themePick16').value==='pop_inst'?lyrics115New:lyrics16).find(x=>")
change("caption:'小さな蹄、大きな夢',duration:33","caption:'小さな蹄、大きな夢',duration:$('themePick16').value.startsWith('pop')?67:33")
h.write_text(s)
shutil.copyfile(op/'LYRICS.txt',site/'OP119-LYRICS.txt')
shutil.copyfile(chars/'LYRICS.txt',site/'CHARACTER120-LYRICS.txt')
shutil.copyfile(chars/'SOUNDFONT-CREDIT.txt',site/'SOUNDFONT-CREDIT.txt')
(site/'MUSIC115-CREDIT.txt').write_text('主題歌・新キャラクターソング\n歌唱：VOICEVOX:波音リツ／VOICEVOX:春日部つむぎ\n伴奏：FluidR3 GM SoundFont / Frank Wen, FluidSynth\nhttps://voicevox.hiroshiba.jp/term/\n',encoding='utf8')
(site/'music115-report.json').write_text(json.dumps([oprow]+rows,ensure_ascii=False,indent=2))
print('Integrated exact approved vocals, matching instrumentals, new opening audio and lyric timing.')
