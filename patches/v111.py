"""Attach v1.11 to the exact previously verified site. Song is candidate-only until terms reviewed."""
from pathlib import Path
import sys, subprocess, shutil
root=Path(sys.argv[1]); song=Path(sys.argv[2])
p=root/'index.html'; html=p.read_text(encoding='utf8')
anchor='<script src="reach110.js"></script></body></html>'
assert html.count(anchor)==1
html=html.replace(anchor,'<script src="reach110.js"></script><script src="reach111.js"></script></body></html>')
# Keep the original theme choice and add a separately credited audition option.
p.write_text(html,encoding='utf8')
shutil.copyfile(Path(__file__).with_name('reach111.js'),root/'reach111.js')
shutil.copyfile(song/'theme_song_candidate.ogg',root/'assets/theme16_new_song.ogg')
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(root/'assets/opening16.mp4'),'-i',str(root/'assets/theme16_new_song.ogg'),'-map','0:v:0','-map','1:a:0','-c:v','libvpx-vp9','-crf','34','-b:v','0','-deadline','realtime','-cpu-used','6','-c:a','libopus','-b:a','96k','-af','apad','-shortest',str(root/'assets/opening16_new_song.webm')],check=True)
(root/'SONG-CREDIT.txt').write_text('小さな蹄、大きな夢\n歌唱：VOICEVOX:春日部つむぎ\n音高・発声データ：VOICEVOX:波音リツ\n試聴版。現行の個別利用規約と聴感確認が未完了のため、一般公開不可。\nhttps://tsumugi-official.studio.site/rule\nhttps://www.canon-voice.com/terms/\nhttps://voicevox.hiroshiba.jp/term/\n',encoding='utf8')
# Explicitly marked candidate-only in the UI; original default remains.
with (root/'reach111.js').open('a',encoding='utf8') as f:
    f.write("""
if(typeof document!=='undefined'){
  const select=$('themePick16');
  select.add(new Option('新主題歌（試聴・公開前）','new_song'));
  const credit=document.createElement('small');
  credit.textContent='新歌唱試聴：VOICEVOX:春日部つむぎ／音高データ：VOICEVOX:波音リツ';
  select.after(credit);
}
""")
