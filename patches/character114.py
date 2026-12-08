"""Render nine new short character songs using the same verified VOICEVOX singer as the OP.
Only mixed listening tracks and lyric sheets are retained. No raw voice distribution."""
import ast, json, math, sys, tempfile, subprocess, urllib.request, urllib.parse, wave, hashlib
from pathlib import Path
import numpy as np
out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
port=int(sys.argv[2]);repo=Path(__file__).resolve().parents[1]
songs=json.loads((repo/'music/character114-lyrics.json').read_text(encoding='utf8'))
tree=ast.parse((repo/'patches/themes113.py').read_text(encoding='utf8'))
specs=next(ast.literal_eval(n.value) for n in tree.body if isinstance(n,ast.Assign) and any(isinstance(t,ast.Name) and t.id=='specs' for t in n.targets))
rate=32000;fps=24000/256
def req(path,speaker=None,data=None):
 url=f'http://127.0.0.1:{port}'+path+('?' + urllib.parse.urlencode({'speaker':speaker}) if speaker is not None else '')
 request=urllib.request.Request(url,data=json.dumps(data,ensure_ascii=False).encode() if data is not None else None,headers={'Content-Type':'application/json'})
 with urllib.request.urlopen(request,timeout=600) as f:return f.read()
singers=json.loads(req('/singers'));styles={x['id']:(c['name'],x.get('type')) for c in singers for x in c['styles']}
assert styles[6000][0]=='波音リツ' and styles[3008][0]=='春日部つむぎ',styles
report=[]
for song in songs:
 n=song['n'];bpm=song['bpm'];style=song['style'];beat=60/bpm
 _,_,scale,motif,_,_=specs[n-1]
 if song['mode']=='major':scale=[0,2,4,5,7,9,11]
 base=song['tonic'];vbase=base
 while vbase<60:vbase+=12
 while vbase>65:vbase-=12
 def note(deg,root=base):return root+scale[deg%7]+12*(deg//7)
 # Four bars intro, eight two-bar vocal phrases, four bars outro.
 bars=24;total=bars*4;length=round(total*beat*rate)
 verse=[0,4,5,3] if song['mode'] in ('major','lydian') else [0,5,3,4]
 pre=[3,4,5,4]
 hook=[0,4,5,3] if song['mode'] in ('major','lydian') else [0,5,6,4]
 chords=verse+verse+pre+hook+hook+[3,4,0,0]
 assert len(chords)==bars
 mix=np.zeros((length,2),np.float32);rng=np.random.default_rng(11400+n)
 def add(start,duration,pitch,amp,kind='sine',pan=0):
  i=round(start*beat*rate);j=min(length,i+round(duration*beat*rate))
  if j<=i:return
  t=np.arange(j-i)/rate;f=440*2**((pitch-69)/12);x=2*np.pi*f*t
  env=np.minimum(1,t/.018)*np.minimum(1,(len(t)/rate-t)/.08)
  if kind=='bright':v=(np.sin(x)+.3*np.sin(2*x)+.13*np.sin(3*x))/1.43
  elif kind=='saw':v=sum(np.sin(k*x)/k for k in range(1,6))/2
  elif kind=='bell':v=(np.sin(x)+.22*np.sin(2.01*x)+.10*np.sin(3.01*x))*np.exp(-1.8*t)
  elif kind=='pluck':v=(np.sin(x)+.4*np.sin(2*x)+.2*np.sin(3*x))*np.exp(-4*t)
  elif kind=='brass':v=(np.sin(x)+.32*np.sin(2*x)+.18*np.sin(3*x))*np.minimum(1,t/.09)
  elif kind=='pad':v=(np.sin(x)+.19*np.sin(2*x)+.08*np.sin(3*x))*np.minimum(1,t/.18)
  else:v=np.sin(x)
  signal=(amp*v*env).astype(np.float32)
  mix[i:j,0]+=signal*math.sqrt((1-pan)/2);mix[i:j,1]+=signal*math.sqrt((1+pan)/2)
 def drum(start,kind,amp=1):
  i=round(start*beat*rate);dur=.18 if kind=='kick' else .12 if kind=='snare' else .05
  j=min(length,i+round(rate*dur))
  if j<=i:return
  t=np.arange(j-i)/rate
  if kind=='kick':sig=np.sin(2*np.pi*(45*t+55*.03*(1-np.exp(-t/.03))))*np.exp(-22*t)*.20
  else:sig=rng.uniform(-1,1,len(t))*np.exp(-t/(.03 if kind=='snare' else .011))*(.12 if kind=='snare' else .042)
  mix[i:j,:]+=np.asarray(sig*amp,dtype=np.float32)[:,None]*.707
 for bar,ch in enumerate(chords):
  b=bar*4;chorus=12<=bar<20;strength=1 if chorus else .72
  dance=style in ('dance','electro')
  for k in range(4):
   add(b+k,.82,note(ch,base-24),.17*strength,'bright' if style in ('rock','dance') else 'sine')
   if dance or k in (0,2):drum(b+k,'kick',strength)
   if k in (1,3):drum(b+k,'snare',strength*.8)
   if style!='orchestra':drum(b+k+.5,'hat',strength)
  for k in range(8):
   add(b+k*.5,.43,note(ch+[0,2,4,2,0,2,4,6][k],base-12),.08*strength,'pluck' if style in ('country','rock') else 'bell',(-.4 if k%2 else .4))
  tone='brass' if style=='march' else 'pad' if style in ('orchestra','pop') else 'saw' if dance else 'bright'
  for k,d in enumerate([0,2,4]):add(b,3.85,note(ch+d,base-12),.055*strength,tone,(k-1)*.5)
  if bar<4 or bar>=20:
   for k in range(4):add(b+k,.82,note(motif[(bar*4+k)%len(motif)],vbase),.14,'bell' if style in ('orchestra','pop') else tone,.1)
  elif chorus:
   add(b+3.5,.40,note(ch+4,vbase),.05,'bell',.45)
 mix=np.tanh(mix*1.3);mix*=min(1,.79/max(.01,float(np.max(np.abs(mix)))))
 fade=round(rate*.022);mix[:fade]*=np.linspace(0,1,fade)[:,None];mix[-fade:]*=np.linspace(1,0,fade)[:,None]
 notes=[];cursor=0
 def emit(endbeat,key,lyric):
  global cursor
  frame=round(endbeat*beat*fps);dur=frame-cursor
  assert dur>0,(n,endbeat,cursor)
  notes.append({'key':key,'frame_length':dur,'lyric':lyric});cursor=frame
 emit(16,None,'')
 # Adapt the existing instrumental motifs to each phrase and chord.
 # More sustained notes and higher register in the chorus; pitch bounded for intelligibility.
 for i,line in enumerate(song['mora']):
  words=line.split();assert 7<=len(words)<=17
  start=16+i*8;vocal_end=start+7.65
  weights=[1.0]*len(words);weights[-1]=1.7
  for k,w in enumerate(words[:-1]):
   if w in ('っ','ん'):weights[k]=.65
  scale_weight=(vocal_end-start)/sum(weights);pos=start
  for j,(w,weight) in enumerate(zip(words,weights)):
   m=motif[(j+(i%4)*3)%len(motif)]
   if i<2:degree=m%5
   elif i<4:degree=m%6+1
   else:degree=m%7+2
   if j==0:degree=chords[4+i*2]%7+(7 if i>=4 and i%2==0 else 0)
   if j==len(words)-1:degree=(0 if i in (1,3,7) else 4)+(7 if i>=4 else 0)
   pitch=note(degree,vbase)
   while pitch>81:pitch-=12
   while pitch<60:pitch+=12
   pos+=weight*scale_weight
   emit(pos,pitch,w)
  emit(start+8,None,'')
 emit(total,None,'')
 assert cursor==round(total*beat*fps)
 dest=out/f'rush114_{n}.ogg'
 with tempfile.TemporaryDirectory() as tmp:
  tmp=Path(tmp);back=tmp/'back.wav';vocal=tmp/'vocal.wav'
  with wave.open(str(back),'wb') as w:
   w.setnchannels(2);w.setsampwidth(2);w.setframerate(rate);w.writeframes((mix*32767).astype('<i2').tobytes())
  query=json.loads(req('/sing_frame_audio_query',6000,{'notes':notes}))
  vocal.write_bytes(req('/frame_synthesis',3008,query))
  # Use explicitly resampled PCM for the mix instead of amix's
  # version-dependent normalization option. Preserve the full backing length.
  pcm=subprocess.check_output(['ffmpeg','-nostdin','-v','error','-i',str(vocal),'-af','highpass=f=80,acompressor=threshold=0.12:ratio=2:attack=15:release=100','-ac','2','-ar',str(rate),'-f','f32le','-'])
  voice=np.frombuffer(pcm,dtype='<f4').reshape(-1,2)
  assert np.isfinite(voice).all()
  assert abs(len(voice)/rate-total*beat)<.4,(n,len(voice)/rate,total*beat)
  active_voice=voice[round(16*beat*rate):round(80*beat*rate)]
  voice_rms=float(np.sqrt(np.mean(active_voice**2)))
  assert voice_rms>.0001,(n,voice_rms)
  combined=mix*.78
  count=min(len(voice),length)
  combined[:count]+=voice[:count]*1.1
  peak=float(np.max(np.abs(combined)))
  combined*=min(1,.93/max(peak,.001))
  combined[:fade]*=np.linspace(0,1,fade)[:,None]
  combined[-fade:]*=np.linspace(1,0,fade)[:,None]
  finished=tmp/'mix.wav'
  with wave.open(str(finished),'wb') as w:
   w.setnchannels(2);w.setsampwidth(2);w.setframerate(rate);w.writeframes((combined*32767).astype('<i2').tobytes())
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(finished),'-c:a','libvorbis','-q:a','5',str(dest)],check=True)
  with wave.open(str(vocal),'rb') as w:
   actual=w.getnframes()/w.getframerate()
   assert abs(actual-total*beat)<.4,(n,actual,total*beat)
 # Decode complete mix and verify duration and actual signal, not streamed metadata.
 raw=subprocess.check_output(['ffmpeg','-nostdin','-v','error','-i',str(dest),'-f','f32le','-ac','1','-ar',str(rate),'-'])
 samples=np.frombuffer(raw,dtype='<f4');dur=len(samples)/rate
 assert abs(dur-total*beat)<.15,(n,dur,total*beat)
 assert np.isfinite(samples).all() and .015<float(np.sqrt(np.mean(samples*samples)))<.7
 assert float(np.max(np.abs(samples)))<1.05
 row={'n':n,'title':song['title'],'bpm':bpm,'duration':round(dur,3),'sections':['intro','A','B','chorus','outro'],'sha256':hashlib.sha256(dest.read_bytes()).hexdigest(),'bytes':dest.stat().st_size,'vocal':'VOICEVOX:春日部つむぎ','vocal_rms':round(voice_rms,6),'mix_peak':round(float(np.max(np.abs(combined))),6)}
 report.append(row);print(json.dumps(row,ensure_ascii=False),flush=True)
 (out/'character114-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
(out/'character114-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
(out/'LYRICS.txt').write_text('\n\n'.join(s['title']+'\n'+'\n'.join(s['lyrics']) for s in songs)+'\n',encoding='utf8')
(out/'CREDIT.txt').write_text('全9曲 オリジナル歌唱試作\n歌唱：VOICEVOX:春日部つむぎ\n発声・音高データ：VOICEVOX:波音リツ\n完成ミックスの試聴用。音声素材としての再配布・自作発言は禁止。聴感審査前。\nhttps://voicevox.hiroshiba.jp/term/\n',encoding='utf8')
assert not any(out.rglob('*.wav'))
