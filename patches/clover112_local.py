"""Original-art localized deformation experiment. Does not overwrite existing assets."""
import math, sys, hashlib, json
from pathlib import Path
from PIL import Image
import numpy as np
from scipy.ndimage import map_coordinates
root=Path(sys.argv[1])
raw=(root/'assets/race12_1_still.webp').read_bytes()
assert hashlib.sha256(raw).hexdigest()=='74f8a56760542c8782c3ef71d39a589381fd705df0649dc4aafe15feea800eaa'
im=Image.open(root/'assets/race12_1_still.webp').convert('RGBA')
assert im.size==(384,384)
arr=np.asarray(im,dtype=np.float32)/255;arr[:,:,:3]*=arr[:,:,3:4]
y,x=np.mgrid[:384,:384].astype(np.float32)
def weight(cx,cy,rx,ry):
    q=np.sqrt(((x-cx)/rx)**2+((y-cy)/ry)**2)
    return np.maximum(0,1-q*q)**2
f=weight(270,299,49,39);h=weight(109,286,42,27);tail=weight(57,235,42,43)
protect=((x>=207)&(y<=270))|((x>=105)&(x<=175)&(y>=204)&(y<=271))|(y<=174)
f[protect]=h[protect]=tail[protect]=0
frames=[]
for i in range(12):
    t=2*math.pi*i/12
    dx=f*(17*math.sin(t))+h*(-14*math.sin(t-.5))+tail*(3*math.sin(t-.8))
    dy=f*(9*math.cos(t))+h*(8*math.cos(t-.5))+tail*(8*math.sin(t-.8))
    a=np.stack([map_coordinates(arr[:,:,k],[y-dy,x-dx],order=1,mode='constant',cval=0) for k in range(4)],axis=2)
    a[:,:,:3]=np.divide(a[:,:,:3],a[:,:,3:4],out=np.zeros_like(a[:,:,:3]),where=a[:,:,3:4]>1e-6)
    img=Image.fromarray(np.uint8(np.clip(a*255+.5,0,255)),'RGBA')
    img.paste(im,(0,0),Image.fromarray((protect*255).astype('uint8')))
    assert np.array_equal(np.asarray(img)[protect],np.asarray(im)[protect])
    frames.append(img)
assert len({hashlib.sha256(f.tobytes()).hexdigest() for f in frames})==12
dest=root/'assets/clover112_local.webp'
frames[0].save(dest,save_all=True,append_images=frames[1:],duration=75,loop=0,lossless=True,method=4)
with Image.open(dest) as decoded:
    assert decoded.n_frames==12
    for i in range(12):
        decoded.seek(i)
        frame=np.asarray(decoded.convert('RGBA')); original=np.asarray(im)
        # WebP may canonicalize RGB under fully transparent pixels. Preserve alpha and every visible protected pixel.
        assert np.array_equal(frame[:,:,3][protect],original[:,:,3][protect])
        visible=protect & (original[:,:,3]>0)
        assert np.array_equal(frame[visible],original[visible])
print(json.dumps({'frames':12,'protected_pixels':int(protect.sum()),'source_unchanged':hashlib.sha256((root/'assets/race12_1_still.webp').read_bytes()).hexdigest()==hashlib.sha256(raw).hexdigest(),'output':str(dest)}))
