"""Reproduce nine original-art local motion prototypes; no original asset replacement."""
from PIL import Image
from pathlib import Path
import numpy as np, math, hashlib, json, sys
from scipy.ndimage import map_coordinates
root=Path(sys.argv[1]);out=root/'assets'
profiles={
1:((270,299,49,39,17,9),(109,286,42,27,14,8),(57,235,42,43,3,8)),
2:((266,290,44,27,14,8),(105,281,38,29,13,8),(67,223,35,30,3,6)),
3:((273,287,37,21,15,7),(110,280,34,23,12,6),(70,237,33,26,3,6)),
4:((267,287,42,25,12,7),(107,282,37,24,11,6),(66,228,34,29,3,5)),
5:((269,302,40,30,15,9),(104,288,32,25,12,8),(64,222,33,32,4,7)),
6:((270,298,40,25,13,7),(106,266,36,24,12,7),(65,221,34,29,3,5)),
7:((264,278,37,18,10,5),(109,271,33,18,9,5),None),
8:((267,273,40,19,12,6),(110,270,32,19,11,6),(65,239,28,20,3,5)),
9:((270,316,42,25,15,8),(109,300,36,29,13,8),(65,233,32,33,4,7))}
hashes=['74f8a56760542c8782c3ef71d39a589381fd705df0649dc4aafe15feea800eaa','4c6e6f089a5f30bb8d1c9e13f5d63a6c438ec6af2bb055179bb53e49e42b9b2d','2185d442d7135a9e73d97749d72d6ac029d7080a0b2ce3b72b00393b265acb12','2b7cf249853e6a5b4e62e6deea572e29e6e258ff2171b7deeaa7198b0c7de502','fd0df6e7d6ad1fb9469b5676f3cf06827fe465a670382b95eb09dcfd5f8121c6','8822f8829adc6465f39910f6ad63c68d1663172d38dc8cd4177c269f525f4dc8','bbf039205299537b9ab67c246b036b102898db658b3ffecac95a70c16879d642','f1f0f34f14bd4f5c6001eff5cc95195c455b0626b675b6e9844af0e2aa2ff622','ebd6f08aaec9f8d4c8850fc11c9a43f6392a261baeb852fb876678f067105bdf']
y,x=np.mgrid[:384,:384].astype(np.float32)
def weight(cx,cy,rx,ry,*_):
 q=((x-cx)/rx)**2+((y-cy)/ry)**2
 return np.maximum(0,1-q)**2
report=[]
for n,parts in profiles.items():
 src=out/f'race12_{n}_still.webp';raw=src.read_bytes()
 assert hashlib.sha256(raw).hexdigest()==hashes[n-1],n
 im=Image.open(src).convert('RGBA');assert im.size==(384,384)
 original=np.asarray(im);arr=original.astype(np.float32)/255;arr[:,:,:3]*=arr[:,:,3:4]
 fields=[weight(*p) if p else np.zeros_like(x) for p in parts]
 front_min={1:271,2:265,3:266,4:265,5:269,6:270,7:261,8:256,9:289}[n]
 hind_min={1:272,2:258,3:264,4:264,5:265,6:251,7:254,8:252,9:275}[n]
 fields[0][(y<front_min)|(x<190)|(x>320)]=0
 fields[1][(y<hind_min)|(x<75)|(x>176)]=0
 fields[2][(x>92)|(y<191)|(y>270)]=0
 protect=~np.any(np.stack(fields)>0,axis=0);frames=[]
 for i in range(12):
  t=2*math.pi*i/12;dx=np.zeros_like(x);dy=np.zeros_like(y)
  for j,(part,w) in enumerate(zip(parts,fields)):
   if part is None:continue
   phase=t+[0,-.5,-.8][j];a,b=part[-2:];dx+=w*a*math.sin(phase)*(1 if j!=1 else -1);dy+=w*b*(math.sin(phase) if j==2 else math.cos(phase))
  a=np.stack([map_coordinates(arr[:,:,k],[y-dy,x-dx],order=1,mode='constant',cval=0) for k in range(4)],axis=2)
  a[:,:,:3]=np.divide(a[:,:,:3],a[:,:,3:4],out=np.zeros_like(a[:,:,:3]),where=a[:,:,3:4]>1e-6)
  frame=np.uint8(np.clip(a*255+.5,0,255));frame[protect]=original[protect];frames.append(Image.fromarray(frame,'RGBA'))
 dest=out/f'horse112_local_{n}.webp';frames[0].save(dest,save_all=True,append_images=frames[1:],duration=75,loop=0,lossless=True,method=4)
 with Image.open(dest) as dec:
  assert dec.n_frames==12
  visible=protect&(original[:,:,3]>0)
  for i in range(12):
   dec.seek(i);a=np.asarray(dec.convert('RGBA'));assert np.array_equal(a[visible],original[visible]);assert np.array_equal(a[:,:,3][protect],original[:,:,3][protect])
 assert hashlib.sha256(src.read_bytes()).digest()==hashlib.sha256(raw).digest()
 unique=len({hashlib.sha256(f.tobytes()).hexdigest() for f in frames});assert unique==12
 report.append(dict(horse=n,frames=12,protected_pixels=int(protect.sum()),protected_visible_pixels=int(visible.sum()),unique_frames=unique,source_sha256=hashes[n-1],bytes=dest.stat().st_size))
Path('motion9-validation.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report))
