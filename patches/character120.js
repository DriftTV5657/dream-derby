/* Dream Derby v1.20. Character identity and race choreography only.
   Outcomes, lottery RNG, timings and cabinet geometry are not changed. */
(()=>{
 const cutin=$('cut07'),movie=$('movie10'),track=$('race');
 if(!cutin||!movie||!track)return;
 // These are character art/story directions, never indicators of hit probability.
 const list=[null,
  {style:'差し',title:'不屈の末脚',motif:'clover',ink:'#4a8766',pattern:'radial-gradient(ellipse at 21% 30%,#a0dcb34f 0 8%,transparent 9%),radial-gradient(ellipse at 32% 41%,#9bd9b250 0 10%,transparent 11%),radial-gradient(ellipse at 19% 54%,#8ecea050 0 10%,transparent 11%)',gap:[-16,-8,5],text:['中団で折り合う','外へ進路を取る','じわじわと差を詰める']},
  {style:'先行',title:'桜花乱舞',motif:'sakura',ink:'#a65577',pattern:'radial-gradient(ellipse at 15% 23%,#ffd1dd60 0 3%,transparent 4%),radial-gradient(ellipse at 31% 52%,#ffd1dd55 0 5%,transparent 6%),radial-gradient(ellipse at 47% 12%,#ffd1dd44 0 4%,transparent 5%)',gap:[15,10,4],text:['好位でリズムを作る','内から抜け出す構え','好位から脚を伸ばす']},
  {style:'逃げ',title:'電光石火',motif:'lightning',ink:'#9b883d',pattern:'linear-gradient(150deg,transparent 27%,#e8e3a670 27% 28%,transparent 29% 37%,#fff3b460 37% 38%,transparent 39%)',gap:[25,20,11],text:['一気にハナを奪う','先頭で直線へ','逃げ粘るライト']},
  {style:'先行',title:'砂塵突破',motif:'dust',ink:'#9d6441',pattern:'radial-gradient(ellipse at 10% 72%,#e2b57b85 0,transparent 46%),radial-gradient(ellipse at 42% 98%,#c78c4f80 0,transparent 60%)',gap:[10,6,2],text:['先行集団で力をためる','力強く前へ押し上げる','粘り強く並びかける']},
  {style:'差し',title:'閃光の末脚',motif:'star',ink:'#317e86',pattern:'conic-gradient(from 25deg at 26% 48%,transparent 0deg,#a8f0e238 12deg,transparent 24deg 62deg,#a8f0e235 72deg,transparent 85deg 180deg,#a8f0e244 196deg,transparent 205deg)',gap:[-11,-6,9],text:['中団でチャンスをうかがう','馬群から外へ持ち出す','鋭い脚で先頭に迫る']},
  {style:'先行',title:'王者覚醒',motif:'crown',ink:'#987347',pattern:'repeating-linear-gradient(135deg,transparent 0 12%,#d8b77f38 12.1% 13%,transparent 13.2% 22%),radial-gradient(ellipse at 24% 50%,#d8b77f55,transparent 56%)',gap:[18,14,7],text:['好位からレースを支配','堂々と先頭に並ぶ','王者らしい力強い走り']},
  {style:'自在',title:'白馬降臨',motif:'miracle',ink:'#8e809f',pattern:'radial-gradient(ellipse at 28% 46%,#f2e8fb9c 0,transparent 52%),repeating-radial-gradient(ellipse at 28% 46%,transparent 0 12%,#e9deed30 13%,transparent 14% 20%)',gap:[0,-3,6],text:['流れに合わせて進む','自分のペースで直線へ','静かに加速する白馬']},
  {style:'追込',title:'月影一閃',motif:'moon',ink:'#6b5f9b',pattern:'radial-gradient(circle at 21% 34%,#111929 0 13%,transparent 13.5%),radial-gradient(circle at 26% 32%,#d6ccf46b 0 16%,transparent 17%)',gap:[-27,-19,-3],text:['後方で末脚を温存','外へ進路を切り替える','最後の一瞬にかける']},
  {style:'追込',title:'怒涛の追込',motif:'ocean',ink:'#427e9a',pattern:'repeating-radial-gradient(ellipse at 3% 120%,transparent 0 12%,#a7d9ed42 13% 15%,transparent 16% 22%)',gap:[-24,-15,-2],text:['後方でじっくり脚をためる','大外から進出を始める','大外一気の追い上げ']}
 ];
 const valid=n=>Number.isInteger(n)&&n>=1&&n<=9;
 const char=n=>list[valid(n)?n:6];
 // Existing default race has 3 runners; hero is slot 1. Keep its order-dependent outcome separate.
 const field=(n,phase)=>{
  const g=char(n).gap,lead=({start:29,middle:46,corner:59,final:68})[phase];
  const diff=({start:g[0],middle:g[0]*.8,corner:g[1],final:g[2]})[phase];
  if(lead==null)return null;
  const clamp=x=>Math.max(9,Math.min(78,x));
  return [clamp(lead-diff*.42),clamp(lead+diff*.48),clamp(lead-5-diff*.28)];
 };
 window.DD120Character=n=>char(n);
 window.DD120Field=field;
 const log=[];let seq=0;
 const note=(e)=>{log.push({...e,seq:++seq});if(log.length>160)log.shift();};
 window.DD120Info=()=>({events:log.slice(),active:cutin.dataset.dd120Horse||null,movie:movie.dataset.dd120Style||null});
 const ribbon=document.createElement('span');ribbon.className='dd120-ribbon';ribbon.setAttribute('aria-hidden','true');cutin.querySelector('.blade').append(ribbon);
 const clear=()=>{delete cutin.dataset.dd120Horse;delete cutin.dataset.dd120Motif;for(const k of ['--dd120-ink','--dd120-pattern','--dd120-char'])cutin.style.removeProperty(k);ribbon.textContent='';};
 const clearMovie=()=>delete movie.dataset.dd120Style;
 const co=cutOff;cutOff=function(reset=false){clear();return co(reset);};
 const original=cut;
 cut=async function(n,l,title,tag,sub,ms=850,group=false){
  const personal=valid(n)&&l>=3&&!group&&/FINAL|RUSH/.test(String(tag));
  if(!personal)return original(n,l,title,tag,sub,ms,group);
  const v=char(n);
  cutin.dataset.dd120Horse=n;cutin.dataset.dd120Motif=v.motif;
  cutin.style.setProperty('--dd120-ink',v.ink);cutin.style.setProperty('--dd120-pattern',v.pattern);cutin.style.setProperty('--dd120-char',colors13[n]);
  ribbon.textContent=n+' '+names[n]+'  ｜  '+v.style;
  // Keep existing explicit upper-tier and story titles. Generic final attack becomes its original character title.
  const headline=l===6||/STORY/.test(tag)||!/^(王者覚醒|末脚全開|先手必勝|世界の頂点へ|名馬の証明)$/.test(title)?title:v.title;
  note({kind:'cut',n,level:l,title:headline,motif:v.motif,style:v.style,tag});
  try{await original(n,l,headline,tag,sub,ms,group);}finally{clear();}
 };
 const oldShow=movieShow10;
 movieShow10=function(o){
  clearMovie();
  const idx=o.shot==='race'&&o.sub!=='FINISH'?(o.mark==='START'?0:/400m/.test(o.mark||'')?1:/200m/.test(o.mark||'')?2:-1):-1;
  if(idx<0||!valid(o.n)||!Array.isArray(o.positions))return oldShow(o);
  const v=char(o.n),g=v.gap[idx];
  // Visual-only racing positions. Never read whether the upcoming draw will win.
  const adjusted={...o,positions:[50+g*.5,50-g*.5],sub:v.text[idx]};
  const ret=oldShow(adjusted);
  movie.dataset.dd120Style=v.motif;
  note({kind:'race',n:o.n,op:o.op,phase:idx,style:v.style,gap:g,route:o.route,positions:adjusted.positions.slice()});
  return ret;
 };
 const mo=movieOff10;movieOff10=function(){clearMovie();return mo();};
 const cl=clean;clean=function(){clear();clearMovie();return cl();};
 const gallery=$('dd119Win')?.parentElement;
 if(gallery){
  const button=document.createElement('button');button.type='button';button.id='dd120Cut';button.textContent='固有カットイン';button.style.gridColumn='1/-1';gallery.append(button);
  button.onclick=()=>preview(()=>finalCut(chosen(),3,false));
  const up=update;update=function(){up();button.disabled=!available();};update();
 }
 // Existing heat-level border, lights and step indicators remain. Background motifs are identity only.
 const css=document.createElement('style');css.textContent=`
 #cut07[data-dd120-horse].on{background:#081012de}
 #cut07[data-dd120-horse] .blade{inset:9% 0 10%;transform:none;border-block:3px solid var(--heat);border-inline:0;background:linear-gradient(90deg,#0c161b 4%,var(--dd120-ink) 33%,#121a21 62%,#070c12 100%);box-shadow:inset 0 0 14px #02060c,0 0 8px var(--heat);animation:dd120Blade .26s ease-out both}
 #cut07[data-dd120-horse] .blade:before{inset:0;background:var(--dd120-pattern);opacity:.82;animation:none}
 #cut07[data-dd120-horse] .blade:after{content:'';position:absolute;z-index:0;inset:0;background:linear-gradient(111deg,transparent 0 50%,#dbe8e324 50.2% 50.5%,#030a10a0 50.7% 100%);pointer-events:none}
 #cut07[data-dd120-horse] .portrait{z-index:1;left:0;top:6%;width:53%;height:87%;object-fit:contain;transform:none;filter:drop-shadow(0 4px 5px #000a);animation:dd120Portrait .38s ease-out both}
 #cut07[data-dd120-horse] .copy{z-index:2;left:51%;right:3%;top:21%;bottom:12%;transform:none;gap:3%;text-align:left;align-items:flex-start;justify-content:center}
 #cut07[data-dd120-horse] .tag{font:800 clamp(7px,2.45cqw,12px)/1.15 system-ui,sans-serif;color:var(--heat);letter-spacing:.035em;white-space:normal;max-width:100%}
 #cut07[data-dd120-horse] .maintext{font-size:clamp(13px,6.0cqw,29px);line-height:1.14;letter-spacing:-.035em;white-space:normal;overflow-wrap:anywhere;text-shadow:0 2px 2px #000,0 0 5px #000;color:#fff6e8}
 #cut07[data-dd120-horse] .subtext{font-size:clamp(8px,3.0cqw,14px);line-height:1.25;margin-top:2%;color:#f8f8f4;white-space:normal;overflow-wrap:anywhere}
 .dd120-ribbon{display:none}
 #cut07[data-dd120-horse] .dd120-ribbon{display:block;position:absolute;z-index:3;left:2.5%;bottom:3%;max-width:48%;border-left:3px solid var(--dd120-char);color:#fff;padding:2px 5px;font-size:clamp(8px,3cqw,13px);font-weight:800;background:#0d1821e8;line-height:1.05;white-space:nowrap}
 #cut07[data-dd120-horse] .steps{z-index:4;top:3%;right:4%}
 #cut07[data-dd120-horse][data-level="6"] .blade{border-image:linear-gradient(90deg,#ff7777,#ffe26b,#80e8bd,#83b4ff,#ef8cff) 1}
 @keyframes dd120Blade{from{clip-path:inset(38% 0)}to{clip-path:inset(0)}}
 @keyframes dd120Portrait{from{transform:translateX(-12%);opacity:.55}to{transform:translateX(0);opacity:1}}
 @media(prefers-reduced-motion:reduce){#cut07[data-dd120-horse] *{animation:none!important}}
 .motion09 #cut07[data-dd120-horse] *{animation:none!important}
 `;document.head.append(css);
})();
