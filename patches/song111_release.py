"""Prepare the credited finished song for in-game use; do not ship isolated vocals or synthesis data."""
from pathlib import Path
import sys
root=Path(sys.argv[1])
p=root/'reach111.js'
s=p.read_text(encoding='utf8')
old="""select.add(new Option('新主題歌（試聴・公開前）','new_song'));"""
assert s.count(old)==1
s=s.replace(old,"""select.add(new Option('小さな蹄、大きな夢（歌唱版）','new_song'));
  music09['theme16_new_song']='assets/theme16_new_song.ogg';
  select.value='new_song';""")
s=s.replace('新歌唱試聴：VOICEVOX:春日部つむぎ／音高データ：VOICEVOX:波音リツ','主題歌歌唱：VOICEVOX:春日部つむぎ／音高データ：VOICEVOX:波音リツ')
p.write_text(s,encoding='utf8')
(root/'SONG-CREDIT.txt').write_text('小さな蹄、大きな夢\n歌唱：VOICEVOX:春日部つむぎ\n音高・発声データ：VOICEVOX:波音リツ\nゲーム内楽曲・OP映像として使用。音声素材としての再配布・自作発言は禁止。\nVOICEVOX https://voicevox.hiroshiba.jp/term/\n',encoding='utf8')
assert not any(root.rglob('vocal.wav'))
assert not any(root.rglob('sing-query.json'))
assert not any(root.rglob('score.json'))
