"""Integrate verified vocal tracks into the exact v1.13 archive, not the live site."""
from pathlib import Path
import hashlib,json,sys,shutil
root=Path(sys.argv[1]);audio=Path(sys.argv[2])
report=json.loads((audio/'character114-report.json').read_text(encoding='utf8'))
assert [r['n'] for r in report]==list(range(1,10))
for r in report:
 n=r['n'];src=audio/f'rush114_{n}.ogg'
 assert hashlib.sha256(src.read_bytes()).hexdigest()==r['sha256']
 assert 30<r['duration']<60 and r['vocal_rms']>0.0001
 shutil.copyfile(src,root/'assets'/src.name)
p=root/'rush113.js';s=p.read_text(encoding='utf8')
old=""" const key=n=>n?'dd113_theme_'+n:'theme16_new_song';
 for(let n=1;n<=9;n++)music09[key(n)]='assets/rush113_'+n+'.ogg';"""
new=""" // Separate keys ensure the existing music player notices arrangement changes.
 let arrangement='vocal';
 try{if(localStorage.getItem('dd114-arrangement')==='instrumental')arrangement='instrumental';}catch{}
 const key=n=>n?(arrangement==='vocal'?'dd114_vocal_':'dd113_theme_')+n:'theme16_new_song';
 for(let n=1;n<=9;n++){music09['dd113_theme_'+n]='assets/rush113_'+n+'.ogg';music09['dd114_vocal_'+n]='assets/rush114_'+n+'.ogg';}
 const songSettings=document.createElement('div');
 songSettings.id='dd114Settings';
 const songLabel=document.createElement('label');
 songLabel.htmlFor='dd114Arrangement';songLabel.textContent='キャラクター楽曲：';
 const songSelect=document.createElement('select');
 songSelect.id='dd114Arrangement';
 songSelect.add(new Option('歌唱版','vocal'));
 songSelect.add(new Option('インスト版','instrumental'));
 songSelect.value=arrangement;
 songLabel.append(songSelect);songSettings.append(songLabel);
 const credit=document.createElement('small');credit.textContent='歌唱：VOICEVOX:春日部つむぎ／音高データ：VOICEVOX:波音リツ';
 credit.style.display='block';songSettings.append(credit);
 $('dd111Preview').before(songSettings);
 songSelect.onchange=()=>{
  arrangement=songSelect.value==='instrumental'?'instrumental':'vocal';
  try{localStorage.setItem('dd114-arrangement',arrangement);}catch{}
  music09Tick();
 };
"""
assert s.count(old)==1
p.write_text(s.replace(old,new),encoding='utf8')
shutil.copyfile(audio/'LYRICS.txt',root/'CHARACTER-SONG-LYRICS.txt')
shutil.copyfile(audio/'CREDIT.txt',root/'CHARACTER-SONG-CREDIT.txt')
shutil.copyfile(audio/'character114-report.json',root/'character114-report.json')
# No edits to gameplay, original OP, images, or any pre-existing audio.
print('Vocal default + instrumental alternative; original lottery, OP and art retained.')
