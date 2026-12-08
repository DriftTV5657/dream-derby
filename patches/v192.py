"""Build a candidate from the immutable v1.9.1 package, never modify original ZIP."""
from pathlib import Path
import sys, subprocess, re
root=Path(sys.argv[1])
def edit(p, replacements):
    s=p.read_text(encoding='utf-8')
    for a,b in replacements:
        expected=2 if a.startswith('playFilm16('+chr(96)+'assets/story16_') else 1
        if s.count(a)!=expected: raise RuntimeError(f'{p}: expected {expected} matches: {a[:90]}, actual {s.count(a)}')
        s=s.replace(a,b)
    p.write_text(s,encoding='utf-8')
physics=[
('bar(22,415,78,478);','bar(22,415,49,445);bar(69,468,78,478);'),
('bar(24,462,43,477);bar(70,462,55,477);','bar(34,462,47,477);bar(75,462,69,477);'),
('let ordinary=b.y>=477&&b.y<=493&&b.x>35&&b.x<66;','let ordinary=b.y>=477&&b.y<=493&&b.x>51&&b.x<65;'),
('if(b.still>0.85){b.vx+=(b.x<300?-1:1)*(55+rng()*35);b.vy-=35;b.still=0;b.anchorX=b.x;b.anchorY=b.y;}','if(b.still>0.45){b.releaseCount=(b.releaseCount||0)+1;let sign=b.releaseCount%2?(b.x<300?-1:1):(b.x<300?1:-1);b.vx=sign*(95+Math.min(60,20*b.releaseCount));b.vy=Math.max(b.vy,35);b.still=0;b.anchorX=b.x;b.anchorY=b.y;}'),
('b.vy+=630*dt;b.vx*=Math.pow(.92,dt);','b.vy+=630*dt;if(b.y<135&&b.x>102&&b.x<498)b.vx+=(b.power<70?-1:1)*260*dt;b.vx*=Math.pow(.92,dt);'),
('if(b.y>676||b.age>14)','if(b.y>676||b.age>20)'),
]
edit(root/'qa_core.js',physics)
edit(root/'index.html',physics+[
("setInterval(music09Tick,160)","setInterval(()=>music09Tick(),160)"),
("$('music').onchange=music09Tick;$('musicVol').oninput=music09Tick;","$('music').onchange=()=>music09Tick();$('musicVol').oninput=()=>music09Tick();"),
("v.src=src;v.muted=true;v.currentTime=0;label.textContent=caption;","v.src=src;v.muted=!$('music').checked;v.volume=Number($('musicVol').value)/100*.72;v.currentTime=0;label.textContent=caption;music09Tick();stopNarration18();stopPlayback17();if(charAudio13){charAudio13.pause();charAudio13=null;}"),

("port(33,477,35,12,false)","port(47,477,22,16,false)"),
("label(g,'一般入賞',48,495,9)","label(g,'一般入賞',58,503,9)"),

("wrap.setAttribute('aria-hidden','true');resolve(result);","wrap.setAttribute('aria-hidden','true');music09Tick();resolve(result);"),
("playFilm16('assets/opening16.mp4'","playFilm16('assets/opening16_'+$('themePick16').value+'.webm'"),
("playFilm16(\x60assets/story16_\x24{n}.mp4\x60","playFilm16(\x60assets/story16_\x24{n}.webm\x60"),
("</script></body></html>",'''
// v1.9.2 candidate: one video clock drives picture, music and subtitles.
const musicTick192=music09Tick;
music09Tick=function(){
  const video=$('filmVideo16');
  if($('film16').classList.contains('on')){
    if(musicPlayer09&&!musicPlayer09.paused)musicPlayer09.pause();
    video.muted=!$('music').checked||document.hidden;
    video.volume=Number($('musicVol').value)/100*.72;
    return;
  }
  return musicTick192();
};
$('music').addEventListener('change',music09Tick);
$('musicVol').addEventListener('input',music09Tick);
document.addEventListener('visibilitychange',music09Tick);
</script></body></html>'''),
])
# Browser-safe WebM variants retain the exact existing video and soundtrack sources.
def mux(video,audio,out):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(root/'assets'/video),'-i',str(root/'assets'/audio),'-map','0:v:0','-map','1:a:0','-c:v','libvpx-vp9','-crf','34','-b:v','0','-deadline','realtime','-cpu-used','6','-c:a','libopus','-b:a','96k','-af','apad','-shortest',str(root/'assets'/out)],check=True)
for mode in ('vocal_demo','guide','karaoke'):
    mux('opening16.mp4','theme16_'+mode+'.ogg','opening16_'+mode+'.webm')
for n in range(1,10):
    mux(f'story16_{n}.mp4',f'story15_{n}.ogg',f'story16_{n}.webm')
# Preserve existing game draw logic and extend seeded tests, with a hard failure for any forced exit.
s=(root/'qa_core.js').read_text(encoding='utf-8')
s=s.replace('k<=3;k++','k<=12;k++').replace('let r=run(300);','let r=run(500);')
(root/'qa_long.js').write_text(s,encoding='utf-8')
