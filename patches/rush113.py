"""Build isolated 1.13 presentation candidate from exact integrated 1.12.1."""
from pathlib import Path
import sys,shutil
root=Path(sys.argv[1]);p=root/'index.html';s=p.read_text(encoding='utf8')
def replace(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a))
 s=s.replace(a,b)
# Distinguish current normal RUSH from its upper-tier Dream RUSH.
replace("const modeName={normal:'通常時',rush:'ドリームRUSH',upper:'特殊RUSH',time:'チャンスタイム'}","const modeName={normal:'通常時',rush:'通常RUSH',upper:'ドリームRUSH',time:'チャンスタイム'}")
# A 777 already determined by the hold ticket bypasses any pre-result scene.
replace("update();if(!demo)await transition10();if(demo)$('grade')","update();const instant113=DD113Instant(d,demo);if(!demo&&!instant113)await transition10();if(demo)$('grade')")
replace("let final;if(!demo&&state.mode!=='normal'){final=await rushRace10(d,profile10);}","let final;if(instant113){final=[7,7,7];}else if(!demo&&state.mode!=='normal'){final=await rushRace10(d,profile10);}")
# Keep actual result symbol visible, but winner and round visuals feature chosen lead.
replace("scene('DREAM DERBY BONUS',[3,7,9].includes(d.n)?'SPECIAL BONUS':'大当たり！！',d.n+''+d.n+d.n+' 図柄揃い','win',d.n);","scene('DREAM DERBY BONUS',[3,7,9].includes(d.n)?'SPECIAL BONUS':'大当たり！！',d.n+''+d.n+d.n+' 図柄揃い','win',DD113ResultHero(d.n,demo));")
replace("</body></html>",'<script src="rush113.js"></script></body></html>')
p.write_text(s,encoding='utf8')
shutil.copyfile(Path(__file__).with_name('rush113.js'),root/'rush113.js')
print('Presentation integration complete; draw(), payout and reserve logic left intact.')
