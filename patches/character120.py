"""Render original lead sheets with a sampled instrumental arrangement and expressive singing.
Only final mixed audition tracks are exported, not vocal samples or soundfonts."""
import json, math, sys, tempfile, subprocess, urllib.request, urllib.parse, wave, hashlib
from pathlib import Path
import numpy as np
import mido
root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
port=int(sys.argv[2]);sf=Path(sys.argv[3]);assert sf.is_file()
songs=json.loads((root/'music/character120-scores.json').read_text())
rate=44100;fps=93.75
def req(path,speaker=None,data=None):
 url=f'http://127.0.0.1:{port}'+path+('?' + urllib.parse.urlencode({'speaker':speaker}) if speaker is not None else '')
 r=urllib.request.Request(url,data=json.dumps(data,ensure_ascii=False).encode() if data is not None else None,headers={'Content-Type':'application/json'})
 with urllib.request.urlopen(r,timeout=600) as f:return f.read()
styles={x['id']:(c['name'],x.get('type')) for c in json.loads(req('/singers')) for x in c['styles']}
assert styles[6000][0]=='波音リツ' and styles[3008][0]=='春日部つむぎ'
# Distinct GM instrument choices, bass and rhythm patterns per character.
# Programs are zero-based. No existing songs or MIDI files are used.
programs={
 'rock':(27,30,33,48,0), 'ballad':(0,24,32,48,8),
 'dance':(81,87,38,89,10), 'country':(25,24,32,40,0),
 'march':(61,48,58,49,56), 'orchestra':(0,46,43,48,14),
 'electro':(4,80,38,89,11)}
scales={'major':[0,2,4,5,7,9,11],'minor':[0,2,3,5,7,8,10],'harmonic':[0,2,3,5,7,8,11],'lydian':[0,2,4,6,7,9,11]}
# Phrase rhythm in beats, not equal proportional division by mora count.
rhythms={
 'A':[[.5,.5,1,.5,.5,1,1,2],[.75,.25,.5,.5,1,.5,1,2.5]],
 'B':[[.5,.5,.5,.5,1,1,1,2.5],[.5,1,.5,.5,.5,1,1,2.5]],
 'C':[[1,.5,.5,1,.5,.5,1,2.5],[.5,.5,1,.5,.5,1,1,2.5]]}
def decode(p,filters=None):
 cmd=['ffmpeg','-nostdin','-v','error','-i',str(p)]
 if filters:cmd+=['-af',filters]
 return np.frombuffer(subprocess.check_output(cmd+['-ac','2','-ar',str(rate),'-f','f32le','-']),dtype='<f4').reshape(-1,2).copy()
def writewav(path,x):
 with wave.open(str(path),'wb') as w:
  w.setnchannels(2);w.setsampwidth(2);w.setframerate(rate);w.writeframes(np.clip(x*32767,-32767,32767).astype('<i2').tobytes())
def rms(x):return float(np.sqrt(np.mean(x*x)))
report=[]
for song in songs:
 n=song['n'];bpm=song['bpm'];beat=60/bpm;base=song['tonic'];scale=scales[song['mode']];style=song['style']
 def pitch(d,octave=0):return base+scale[d%7]+12*(d//7+octave)
 singer=song['singer'];assert singer in (6000,3008)
 intro=song['introBars'];outro=song['outroBars'];voice_start=intro*4
 seq=list(range(len(song['phrases'])))
 bars=intro+2*len(seq)+outro;beats=bars*4;length=round(beats*beat*rate)
 voice_end=voice_start+8*len(seq)
 parts=[p['section'] for p in song['phrases']]
 notes=[];events=[];positions=[];cursor=0
 def emit(end,key,lyric):
  global cursor
  frame=round(end*beat*fps);dur=frame-cursor;assert dur>0,(n,end,cursor)
  notes.append({'key':key,'frame_length':dur,'lyric':lyric});cursor=frame
 emit(voice_start,None,'')
 for i,(pi,part) in enumerate(zip(seq,parts)):
  phrase=song['phrases'][pi];assert len(phrase['mora'])==len(phrase['degrees'])==len(phrase['durations'])
  durs=phrase['durations'].copy()
  # Consonant closures should not be held like vowels.
  for k,mo in enumerate(phrase['mora'][:-1]):
   if mo=='っ' and durs[k]>.5:
    durs[-1]+=durs[k]-.5;durs[k]=.5
  assert sum(durs)<8
  pos=voice_start+i*8
  for mo,d,du in zip(phrase['mora'],phrase['degrees'],durs):
   k=pitch(d);assert 58<=k<=84,(n,k)
   positions.append((pos,du,k,mo,part));pos+=du
   emit(pos,k,mo)
  emit(voice_start+(i+1)*8,None,'')
 emit(beats,None,'')
 assert cursor==round(beats*beat*fps)
 # Harmonic accompaniment: rank triads by sustained melody/chord-tone fit,
 # favouring the song-specific progression and explicit cadences.
 preferred={'pop':[0,4,5,3],'rock':[0,4,5,3],'ballad':[0,5,3,4],'dance':[0,5,3,4],'country':[0,3,4,0],'march':[0,5,3,4],'orchestra':[0,1,3,4],'electro':[0,5,6,4]}[style]
 chords=[]
 for bar in range(bars):
  start=bar*4;part=parts[min(len(parts)-1,max(0,(bar-intro)//2))]
  prog=song['progressions'].get(part,preferred)
  pref=prog[(bar-intro)%len(prog)]
  if bar==0 or bar==bars-1:pref=0
  if bar==bars-2:pref=4
  def score(c):
   pcs={pitch(c+d)%12 for d in (0,2,4)}
   weight=0
   for t,d,k,_,_ in positions:
    overlap=max(0,min(start+4,t+d)-max(start,t))
    if overlap:weight+=overlap*(1 if k%12 in pcs else -.35)
    if start<=t<start+.01:weight+=.45 if k%12 in pcs else -.45
   return weight+(1.15 if c==pref else 0)+(.12 if c in (0,3,4) else 0)
  ch=pref if bar<intro or bar>=bars-outro else max(range(7),key=lambda c:score(c)+(1.4 if c==pref else 0))
  chords.append(ch)
 assert len(chords)==bars
 mid=mido.MidiFile(ticks_per_beat=480);track=mido.MidiTrack();mid.tracks.append(track)
 track.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(bpm),time=0))
 lead,comp,bass,pad,fill=(0,25,33,48,4) if style=='pop' else programs[style]
 for channel,program,pan in zip(range(5),(lead,comp,bass,pad,fill),(46,84,64,64,96)):
  track.append(mido.Message('program_change',channel=channel,program=program,time=0))
  track.append(mido.Message('control_change',channel=channel,control=10,value=pan,time=0))
 def note(t,d,k,v,ch):
  assert 0<=k<=127 and d>0 and t+d<=beats+.01,(n,t,d,k)
  start=round(t*480);end=round((t+d)*480);assert end>start
  events.append((start,1,mido.Message('note_on',channel=ch,note=k,velocity=int(v),time=0)))
  events.append((end,0,mido.Message('note_off',channel=ch,note=k,velocity=0,time=0)))
 def low(ch):return pitch(ch,-2)
 for bar,ch in enumerate(chords):
  t=bar*4;isintro=bar<intro;isoutro=bar>=bars-outro
  part=parts[min(len(parts)-1,max(0,(bar-intro)//2))]
  chorus=not(isintro or isoutro) and part in ('C','F');pre=part=='B';bridge=part=='D'
  velocity=79 if chorus else 70 if pre else 49 if bridge else 62
  # Smooth inversions in middle register.
  triad=sorted(pitch(ch+d,-1) for d in (0,2,4))
  triad=[k+12 if k<53 else k for k in triad]
  triad.sort()
  if style=='pop':
   # Gentle piano syncopation, open chord voicings and short upper fills.
   if bridge:
    for j,k in enumerate((triad[0],triad[1],triad[2],triad[1])):note(t+j,.83,k,velocity+2,0)
   elif chorus:
    for j in (0,1.5,2.5):
     for k in triad:note(t+j,.85 if j==0 else .48,k,velocity-4,0)
   else:
    for j,k in enumerate((triad[0],triad[2],triad[1],triad[2])):note(t+j,.72,k,velocity+3,0)
   # Acoustic guitar upstrokes and downstrokes, fuller in the chorus.
   if not bridge:
    for j in ((0,.5,1.5,2,2.5,3.5) if chorus else (1,2.5,3.5)):
     for q,k in enumerate(triad):note(t+j+q*.024,.31,k,velocity-12+q*2,1)
  elif style in ('ballad','orchestra','country'):
   pattern=[0,1,2,1,0,1,2,1]
   for j,x in enumerate(pattern):note(t+j*.5,.43,triad[x],velocity-8+(7 if j%2==0 else 0),0)
  elif style in ('dance','electro'):
   for j in range(4):
    for k in triad:note(t+j+.5,.38,k,velocity-4,0)
  elif style=='march':
   for j in (0,2):
    for k in triad:note(t+j,1.55,k,velocity+5,0)
  else:
   for j in ((0,2) if bridge else (0,.5,1,1.5,2,2.5,3,3.5)):
    rootnote=pitch(ch,-1)
    for k in (rootnote,rootnote+7):note(t+j,.38 if not bridge else 1.65,k,velocity-4+(6 if j%1==0 else 0),0)
  if chorus or pre or bridge or style in ('ballad','orchestra'):
   for k in triad:note(t,3.7,k+12,velocity-24,3)
  for j in (0,1,2,3):
   if style in ('dance','electro'):note(t+j+.5,.42,low(ch),velocity+10,2)
   elif style in ('ballad','orchestra'): 
    if j in (0,2):note(t+j,1.78,low(ch)+(0 if j==0 else 7),velocity+7,2)
   elif style=='pop':
    if not bridge or j in (0,2):note(t+j,.84,low(ch)+(7 if j==2 and not bridge else 0),velocity+3,2)
   else:note(t+j,.80,low(ch)+(7 if j==2 else 0),velocity+7,2)
  if chorus and style!='pop':
   for j in (0,2):
    for k in (pitch(ch,-1),pitch(ch,-1)+7,pitch(ch)):note(t+j,1.65,k,velocity-7,1)
  # Drums: style-specific groove and a fill before chorus, not a single loop.
  for j in range(4):
   if (not bridge and (style in ('dance','electro') or j in (0,2))) or (bridge and j==0):note(t+j,.12,36,velocity+8,9)
   if j in (1,3) and not bridge:note(t+j,.12,38,velocity,9)
   if style!='orchestra':
    note(t+j,.06,42,velocity-22,9);note(t+j+.5,.06,46 if chorus and j%2 else 42,velocity-18,9)
  if bar==intro-1 or (intro<=bar<bars-outro and (bar-intro)%4==3):
   for j,k in enumerate((45,47,48,50)):note(t+3+j*.25,.10,k,54+j*4,9)
  if chorus and (bar-intro)%4==0:note(t,.5,49,70,9)
  # Intro/outro quotes the actual chorus melody, instrumental only.
  if isintro or isoutro:
   hook=[p for p in song['phrases'] if p['section']=='C']
   phrase=hook[(bar//2)%len(hook)]
   for j in range(4):
    k=pitch(phrase['degrees'][((bar%2)*4+j)%len(phrase['degrees'])]);note(t+j,.82,k,velocity+6,4)
  elif bar%2==1 and not chorus:note(t+3.5,.45,triad[2]+12,48,4)
 # MIDI lead-sheet score is independent from arrangement.
 last=0
 for tick,order,msg in sorted(events,key=lambda e:(e[0],e[1])):
  msg.time=tick-last;track.append(msg);last=tick
 track.append(mido.MetaMessage('end_of_track',time=beats*480-last))
 with tempfile.TemporaryDirectory() as tmp:
  tmp=Path(tmp);midi=tmp/'back.mid';back=tmp/'back.wav';vocal=tmp/'vocal.wav';mid.save(midi)
  subprocess.run(['fluidsynth','-ni','-g','0.65','-r',str(rate),'-F',str(back),str(sf),str(midi)],check=True,stdout=subprocess.DEVNULL)
  backing=decode(back)[:length]
  if len(backing)<length:backing=np.pad(backing,((0,length-len(backing)),(0,0)))
  assert rms(backing)>.001
  query=json.loads(req('/sing_frame_audio_query',6000,{'notes':notes}))
  f0=np.array(query['f0'],dtype=float);volume=np.array(query['volume'],dtype=float)
  # Keep engine phoneme boundaries. Modify voiced frames only; delayed
  # vibrato and small, gentle attack/decay shaping on sustained notes.
  start=0
  for nt in notes:
   end=start+nt['frame_length']
   if nt['key'] is not None:
    t=np.arange(nt['frame_length'])/fps
    dur=len(t)/fps
    if dur>.55 and nt['lyric'] not in ('ん','っ'):
     gate=np.clip((t-.25)/.18,0,1)*np.clip((dur-t)/.09,0,1)
     cents=17*gate*np.sin(2*np.pi*5.1*t)
     f0[start:end]*=2**(cents/1200)
    curve=(.94+.06*np.sin(np.pi*np.clip(t/max(dur,.01),0,1)))*np.clip((dur-t)/.055,.78,1)
    volume[start:end]*=curve
   start=end
  assert start==len(f0)==len(volume) and np.isfinite(f0).all() and np.isfinite(volume).all()
  query['f0']=f0.tolist();query['volume']=volume.tolist()
  vocal.write_bytes(req('/frame_synthesis',singer,query))
  voice=decode(vocal,'highpass=f=85,acompressor=threshold=0.12:ratio=1.8:attack=18:release=120')
  assert abs(len(voice)/rate-beats*beat)<.4
  voice=voice[:length]
  if len(voice)<length:voice=np.pad(voice,((0,length-len(voice)),(0,0)))
  active=slice(round(voice_start*beat*rate),round(voice_end*beat*rate))
  vr=rms(voice[active]);br=rms(backing[active]);assert vr>.001 and br>.001
  # Match vocal and instrumental levels, prioritizing intelligibility.
  backing*=.095/br;voice*=.105/vr
  # Short stereo room ambience, deliberately much quieter than dry lead.
  wet=np.zeros_like(voice)
  for sec,gain,side in [(0.047,.065,0),(.071,.055,1),(.112,.035,0)]:
   off=round(sec*rate);wet[off:,side]+=voice[:-off,side]*gain
  mix=backing+voice+wet
  peak=float(np.max(np.abs(mix)));mix*=min(1,.92/max(.001,peak))
  fade=round(rate*.06);mix[:fade]*=np.linspace(0,1,fade)[:,None];mix[-fade:]*=np.linspace(1,0,fade)[:,None]
  assert np.isfinite(mix).all()
  finished=tmp/'mix.wav';writewav(finished,mix);dest=out/f'character120_{n:02d}.ogg'
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(finished),'-c:a','libvorbis','-q:a','6',str(dest)],check=True)
  decoded=decode(dest)
  assert abs(len(decoded)/rate-beats*beat)<.15 and .015<rms(decoded)<.7
  long=sum(du>=1.5 for _,du,_,_,_ in positions)
  report.append({'n':n,'title':song['title'],'bpm':bpm,'duration':round(len(decoded)/rate,3),'range':[min(x[2] for x in positions),max(x[2] for x in positions)],'sustained_notes':long,'phrases':len(seq),'rhythms':len({tuple(p['durations']) for p in song['phrases']}),'singer':singer,'unique_lines':len({p['lyric'] for p in song['phrases']}),'voice_rms':round(vr,5),'mix_peak':round(float(np.max(np.abs(mix))),5),'sha256':hashlib.sha256(dest.read_bytes()).hexdigest(),'style':style,'chords':chords})
  print(json.dumps(report[-1],ensure_ascii=False),flush=True)
 (out/'character120-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
(out/'LYRICS.txt').write_text('\n\n'.join(s['title']+'\n'+'\n'.join(p['section']+' : '+p['lyric'] for p in s['phrases']) for s in songs),encoding='utf8')
(out/'CREDIT.txt').write_text('キャラクターソング9曲・試聴版\n歌唱：VOICEVOX:波音リツ／VOICEVOX:春日部つむぎ\n伴奏：FluidR3 GM SoundFont / Frank Wen, FluidSynth\nhttps://voicevox.hiroshiba.jp/term/\n',encoding='utf8')
