"""Nine original instrumental character themes, deterministic 8-bar loop sketches."""
from pathlib import Path
import sys, wave, tempfile, subprocess
import numpy as np
root=Path(sys.argv[1]);rate=32000
# BPM, tonic MIDI, modal scale, melody scale degrees, lead tone, rhythm style
specs=[
(144,60,[0,2,4,5,7,9,11],[0,2,4,5,4,2,1,4,3,5,7,8,7,5,4,2],'bright','rock'),
(116,65,[0,2,4,5,7,9,11],[4,2,1,0,2,4,6,5,3,2,4,5,6,4,2,0],'bell','pop'),
(168,57,[0,2,3,5,7,8,10],[0,0,4,5,7,4,3,2,0,3,5,7,9,7,5,4],'saw','dance'),
(104,62,[0,2,4,5,7,9,11],[0,4,2,0,3,4,5,2,1,2,4,2,0,3,1,0],'pluck','country'),
(138,67,[0,2,4,5,7,9,11],[0,2,4,7,6,7,4,2,5,3,4,6,7,9,7,4],'bell','dance'),
(132,50,[0,2,3,5,7,8,11],[0,4,7,4,3,5,8,7,4,6,7,9,10,8,6,4],'brass','march'),
(100,60,[0,2,4,6,7,9,11],[0,3,4,7,9,8,7,4,5,6,8,10,11,9,7,4],'bell','orchestra'),
(128,54,[0,2,3,5,7,8,10],[0,2,4,2,5,4,3,1,0,3,6,4,7,6,3,2],'saw','electro'),
(126,64,[0,2,4,5,7,9,11],[0,2,4,2,5,4,7,5,4,3,2,1,0,4,2,0],'bright','rock')]
for n,(bpm,rootnote,scale,melody,tone,style) in enumerate(specs,1):
 beat=60/bpm; beats=32; length=round(beats*beat*rate)
 mix=np.zeros(length,np.float64);rng=np.random.default_rng(11300+n)
 def note(degree,octave=0):return rootnote+scale[degree%7]+12*(degree//7+octave)
 def add(start,duration,pitch,amp,kind='sine'):
  i=round(start*beat*rate);j=min(length,i+round(duration*beat*rate))
  if j<=i:return
  t=np.arange(j-i)/rate;f=440*2**((pitch-69)/12);x=2*np.pi*f*t
  a=np.minimum(1,t/.012)*np.minimum(1,(len(t)/rate-t)/.055)
  if kind=='bright':v=(np.sin(x)+.35*np.sin(2*x)+.15*np.sin(3*x))/1.5
  elif kind=='saw':v=sum(np.sin(k*x)/k for k in range(1,6))/2
  elif kind=='bell':v=(np.sin(x)+.24*np.sin(2.01*x)+.12*np.sin(3.01*x))*np.exp(-2.1*t)
  elif kind=='pluck':v=(np.sin(x)+.5*np.sin(2*x)+.25*np.sin(3*x))*np.exp(-5*t)
  elif kind=='brass':v=(np.sin(x+.1*np.sin(x/60))+.45*np.sin(2*x)+.2*np.sin(3*x))*np.minimum(1,t/.07)
  else:v=np.sin(x)
  mix[i:j]+=amp*v*a
 def drum(start,kind):
  i=round(start*beat*rate);dur=.16 if kind=='kick' else .10 if kind=='snare' else .04
  j=min(length,i+round(rate*dur));t=np.arange(j-i)/rate
  if kind=='kick':x=np.sin(2*np.pi*(48*t+48*.03*(1-np.exp(-t/.03))))*np.exp(-22*t)*.22
  else:x=rng.uniform(-1,1,len(t))*np.exp(-t/(.025 if kind=='snare' else .009))*(.12 if kind=='snare' else .045)
  mix[i:j]+=x
 chordsets={'rock':[0,4,5,3,0,4,3,4],'pop':[0,5,3,4,0,2,3,4],'dance':[0,5,6,4,0,5,3,4],'country':[0,3,0,4,3,0,4,0],'march':[0,3,4,0,5,3,4,4],'orchestra':[0,3,5,4,0,2,3,4],'electro':[0,5,3,6,0,5,4,6]}
 for bar,ch in enumerate(chordsets[style]):
  b=bar*4
  for k in range(4):
   add(b+k,.8,note(ch,-2),.15,'bright' if style in ('rock','dance') else 'sine')
   if style in ('dance','electro') or k in (0,2):drum(b+k,'kick')
   if k in (1,3):drum(b+k,'snare')
   if style!='orchestra':drum(b+k+.5,'hat')
  for k in range(8):
   add(b+k*.5,.42,note(ch+[0,2,4,2,0,2,4,6][k],-1),.065,'pluck' if style=='country' else 'bell')
  if style in ('orchestra','march','pop'):
   for degree in [0,2,4]:add(b,3.85,note(ch+degree),.04,'sine')
 for k in range(32):
  degree=melody[k%16]+(2 if k>=16 and k%4==2 else 0)
  add(k,.87,note(degree,1 if n in (2,5,7) else 0),.23,tone)
  if style in ('rock','dance','electro') and k%4==3:add(k+.55,.4,note(degree+1),.09,tone)
 mix=np.tanh(mix*1.4);mix*=min(1,.85/max(.01,np.max(np.abs(mix))))
 # Avoid click at loop boundary; each note already has an envelope.
 fade=round(rate*.012);mix[:fade]*=np.linspace(0,1,fade);mix[-fade:]*=np.linspace(1,0,fade)
 with tempfile.TemporaryDirectory() as tmp:
  wav=Path(tmp)/'theme.wav'
  with wave.open(str(wav),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes((mix*32767).astype('<i2').tobytes())
  dest=root/'assets'/f'rush113_{n}.ogg'
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(wav),'-c:a','libvorbis','-q:a','5',str(dest)],check=True)
  print(n,bpm,round(length/rate,2),dest.stat().st_size)
