"""Export backing-only mixes from the exact approved score renderers."""
from pathlib import Path
import sys
root=Path(__file__).resolve().parent
out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
sf=sys.argv[2]
for file in ('op119.py','character120.py'):
 p=root/file
 s=p.read_text()
 # No singing engine needed for backing-only export.
 start=s.index('styles={');end=s.index('# Distinct GM',start)
 s=s[:start]+s[end:]
 start=s.index("  query=json.loads(req('/sing_frame_audio_query'")
 end=s.index("\n (out/",start)
 s=s[:start]+"""  backing*=.095/rms(backing)
  backing*=min(1,.92/max(.001,float(np.max(np.abs(backing)))))
  fade=round(rate*.06)
  backing[:fade]*=np.linspace(0,1,fade)[:,None];backing[-fade:]*=np.linspace(1,0,fade)[:,None]
  finished=tmp/'inst.wav';writewav(finished,backing)
  dest=out/f'new115_inst_{n:02d}.ogg'
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(finished),'-c:a','libvorbis','-q:a','6',str(dest)],check=True)
  decoded=decode(dest)
  assert abs(len(decoded)/rate-beats*beat)<.15 and .015<rms(decoded)<.7
  print('PASS INSTRUMENTAL',n,len(decoded)/rate,flush=True)
""" 
 sys.argv=[str(p),str(out),'50021',sf,'6000']
 exec(compile(s,str(p),'exec'),{'__file__':str(p),'__name__':'__main__'})
assert len(list(out.glob('new115_inst_*.ogg')))==10
