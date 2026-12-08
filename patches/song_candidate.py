"""Reconstruct existing guide melody in mora units; synthesize a new vocal take."""
import json, urllib.request, urllib.parse, sys, subprocess
from pathlib import Path
root=Path(sys.argv[1]); out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
port=int(sys.argv[3])
def req(path, speaker=None,data=None):
    url=f'http://127.0.0.1:{port}'+path+('?' + urllib.parse.urlencode({'speaker':speaker}) if speaker is not None else '')
    request=urllib.request.Request(url,data=json.dumps(data,ensure_ascii=False).encode() if data is not None else None,headers={'Content-Type':'application/json'})
    with urllib.request.urlopen(request,timeout=600) as f:return f.read()
singers=json.loads(req('/singers')); print(json.dumps(singers,ensure_ascii=False),flush=True)
styles={x['id']:(c['name'],x.get('type')) for c in singers for x in c['styles']}
assert styles.get(6000,('',''))[0]=='波音リツ',styles.get(6000)
assert styles.get(3008,('',''))[0]=='春日部つむぎ',styles.get(3008)
# Each line spans two measures at 132 BPM. Pitches reconstructed from guide minus backing.
phrases=[
('あ さ の か ぜ を お い か け',[64,67,69,67,64,62,64,67,69,67]),
('ち い さ な ひ づ め な ら す',[62,64,65,69,67,65,64,62,64,67]),
('こ ろ ん で も た ち あ が る',[64,67,69,72,71,69,67,64,65,67]),
('き み と ゆ め を つ な ご う',[69,67,65,64,62,64,67,69,71,72]),
('は し れ は し れ み ら い へ',[72,72,71,69,67,69,72,74,76,74]),
('あ こ が れ を お い こ し て',[72,71,69,67,69,72,74,72,69,67]),
('ち い さ な ひ づ め お お き な ゆ め',[69,72,74,76,74,72,71,69,67,69,72,76,76]),
('ぼ く ら の そ ら へ か け よ う',[74,72,71,69,67,69,72,71,69,67,72])]
fps=24000/256
notes=[];cursor=0
def add(end,key,lyric):
    global cursor
    frame=round(end*fps);length=frame-cursor
    assert length>0
    notes.append({'key':key,'frame_length':length,'lyric':lyric})
    cursor=frame
add(4*60/132,None,'')
for i,(words,keys) in enumerate(phrases):
    words=words.split(); assert len(words)==len(keys)
    for j,(lyric,key) in enumerate(zip(words,keys)):
        end=(4+8*i+8*(j+1)/len(words))*60/132
        # API expects Japanese single mora and MIDI pitch.
        add(end,key,lyric)
add(72*60/132,None,'')
score={'notes':notes}
(out/'score.json').write_text(json.dumps(score,ensure_ascii=False,indent=2),encoding='utf8')
query=json.loads(req('/sing_frame_audio_query',6000,score))
(out/'sing-query.json').write_text(json.dumps(query,ensure_ascii=False),encoding='utf8')
wav=req('/frame_synthesis',3008,query)
(out/'vocal.wav').write_bytes(wav)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(root/'assets/theme16_karaoke.ogg'),'-i',str(out/'vocal.wav'),'-filter_complex','[0:a]volume=0.72[bg];[1:a]highpass=f=80,acompressor=threshold=0.12:ratio=2:attack=15:release=100,volume=1.1[v];[bg][v]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.93','-c:a','libopus','-b:a','128k',str(out/'theme_song_candidate.ogg')],check=True)
(out/'CREDIT.txt').write_text('小さな蹄、大きな夢 — 歌唱試作\n歌唱：VOICEVOX:春日部つむぎ\n発声・音高データ生成：VOICEVOX（波音リツ singing teacher）\n元ガイドから音符を復元した試作。音程・発音・ミックスは聴感審査前。\n正式サイトへの組込前に個別規約の確認が必要。\n',encoding='utf8')
