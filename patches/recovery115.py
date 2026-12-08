"""Append recovery script to exact validated v1.14 archive."""
from pathlib import Path
import sys,shutil
root=Path(sys.argv[1]);p=root/'index.html';s=p.read_text(encoding='utf8')
assert s.count('</body></html>')==1
s=s.replace('</body></html>','<script src="recovery115.js"></script></body></html>')
# Update the old static label only when the expected literal is present.
s=s.replace('音声準備・回帰検証版 v1.9.1','復旧機能付き v1.14.1')
p.write_text(s,encoding='utf8')
shutil.copyfile(Path(__file__).with_name('recovery115.js'),root/'recovery115.js')
