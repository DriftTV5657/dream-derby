"""Combine individually verified song and motion builds. No public deployment."""
from pathlib import Path
import sys, shutil, hashlib, json
song, motion = map(Path, sys.argv[1:3])
assert song.is_dir() and motion.is_dir()
# Original assets must be byte-identical in both bases; the newer animation
# additions remain in the motion tree and never replace the original sprites.
for n in range(1,10):
    for name in (f'race12_{n}_still.webp',f'race12_{n}.webp',f'front13_{n}.webp'):
        a=song/'assets'/name;b=motion/'assets'/name
        assert hashlib.sha256(a.read_bytes()).digest()==hashlib.sha256(b.read_bytes()).digest(),name
    assert (motion/'assets'/f'horse112_local_{n}.webp').is_file()
for name in ('voice_manifest17.js','voice_manifest18.js','reach110.js'):
    assert (song/name).read_bytes()==(motion/name).read_bytes(),name
for name in ('assets/theme16_new_song.ogg','assets/opening16_new_song.webm','SONG-CREDIT.txt'):
    dest=motion/name
    assert not dest.exists(),name
    shutil.copyfile(song/name,dest)
# Copy the already tested theme initializer, not the older reach111 code.
s=(song/'reach111.js').read_text(encoding='utf8')
anchor="if(typeof document!=='undefined'){\n  const select=$('themePick16');"
assert s.count(anchor)==1
block=s[s.index(anchor):]
assert "select.value='new_song'" in block
assert "VOICEVOX:春日部つむぎ" in block
p=motion/'reach111.js';current=p.read_text(encoding='utf8')
assert anchor not in current and 'DD112Dialogue.line(' in current and 'runSprite111(' in current
p.write_text(current+'\n'+block,encoding='utf8')
assert 'dialogue112.js' in (motion/'index.html').read_text(encoding='utf8')
for forbidden in ('vocal.wav','score.json','sing-query.json'):
    assert not any(motion.rglob(forbidden)),forbidden
assert 'VOICEVOX:春日部つむぎ' in (motion/'SONG-CREDIT.txt').read_text(encoding='utf8')
(motion/'candidate.json').write_text(json.dumps({'version':'1.12.1-candidate','song_run':48094036965,'motion_run':48092459933,'experimental_motion_default':False,'public':False})+'\n')
print('Combined verified media and dialogue/motion builds; original art unchanged.')
