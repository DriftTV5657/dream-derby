"""Adapt legacy regression expectations only where accepted media has changed."""
from pathlib import Path
p=Path(__file__).resolve().parent
for name in ('browser110','browser111','browser114','browser-select115'):
 s=(p/f'{name}.cjs').read_text()
 if name=='browser110':
  s=s.replace("$('filmVideo16').currentTime>=2.1&&$('filmVideo16').currentTime<5.455&&$('film16Caption').textContent===lyrics16[0].text","$('filmVideo16').currentTime>=7.4&&$('filmVideo16').currentTime<11.1&&$('film16Caption').textContent===lyrics115New[0].text")
  s=s.replace("assert.equal(clock.caption,'朝の風を追いかけ')","assert.equal(clock.caption,'朝の風が吹いた')")
 elif name=='browser111':
  s=s.replace("'new_song','new song must be default'","'pop','accepted OP must be default'").replace("opening16_new_song.webm","opening16_pop.webm")
 elif name in ('browser114','browser-select115'):
  for i in range(1,10):
   s=s.replace(f"rush114_{i}.ogg",f"character120_{i:02d}.ogg").replace(f"rush113_{i}.ogg",f"new115_inst_{i:02d}.ogg")
  s=s.replace("theme16_new_song.ogg","op119_ritsu.ogg")
  if name=='browser114':
   s=s.replace("'assets/rush114_'+n+'.ogg'","'assets/character120_'+String(n).padStart(2,'0')+'.ogg'")
   s=s.replace("const bpms=[144,116,168,104,138,132,100,128,126];","const durations=[56.478,62.243,41.06,50.778,43.966,54.203,71.499,56.014,60.016];")
   s=s.replace("const expected=96*60/bpms[x.n-1];","const expected=durations[x.n-1];").replace("full decoded duration differs from 24 bars","full decoded duration differs from accepted mix")
   # Explicitly confirm on entry instead of waiting for the auto timeout.
   s=s.replace("await p.waitForFunction(()=>!busy,{},{timeout:90000});","await p.waitForFunction(()=>!busy||DD115SelectInfo().open,{},{timeout:90000});if(await p.evaluate(()=>DD115SelectInfo().open))await p.locator('#dd115Confirm').click();await p.waitForFunction(()=>!busy,{},{timeout:90000});")
 (p/f'{name}-music115.cjs').write_text(s)
