/* Dream Derby v1.21: bespoke scenes on the existing story branch.
   No RNG, draw, payout, hold, RUSH or recovery updates. No new odds signals. */
(()=>{
 const movie=$('movie10');if(!movie)return;
 const make=(tag,cls,parent)=>{const el=document.createElement(tag);el.className=cls;parent.append(el);return el;};
 const screen=make('section','dd121-scene',movie);screen.setAttribute('aria-hidden','true');
 const bg=make('div','dd121-back',screen);
 const shade=make('div','dd121-shade',screen);
 const top=make('div','dd121-top',screen), chapter=make('span','dd121-chapter',top), routeTag=make('span','dd121-route',top);
 const center=make('div','dd121-stage',screen), hero=make('img','dd121-hero',center), other=make('img','dd121-other',center), emblem=make('div','dd121-emblem',center);
 const namesEl=make('div','dd121-names',screen), hName=make('span','dd121-name',namesEl), oName=make('span','dd121-name',namesEl);
 const bottom=make('div','dd121-copy',screen), title=make('strong','dd121-title',bottom), sub=make('span','dd121-sub',bottom);
 // Each intro is a different fictional story beat; the actual rival and outcome stay those supplied by the game.
 const profiles=[null,
  {loc:'早朝の牧場',art:'assets/3c137e09a901dbc52bbe.jpg',partner:9,layout:'pair',intro:'夢の始まり',line:'積み重ねた日々を、今日の走りへ。',attack:'憧れを超える勝負',challenge:'王者の背中を追い続けてきた。',win:'憧れの、その先へ',loss:'まだ夢の途中',endWin:'自分の走りで、新しい一歩を踏み出した。',endLoss:'次の舞台へ向けて、また練習しよう。'},
  {loc:'桜並木の記憶',art:'assets/sp121_sakura.webp',partner:1,layout:'memory',intro:'桜色の約束',line:'二人で大きな舞台に立とう。',attack:'約束を胸に',challenge:'あの日の言葉が、背中を押す。',win:'桜の約束を果たして',loss:'約束はこれからも',endWin:'交わした約束が、今日ひとつ形になった。',endLoss:'また一緒に、大きな舞台を目指そう。'},
  {loc:'発走前の直線',art:'assets/6c9892aa8f1322cc44c5.jpg',partner:6,layout:'sprint',intro:'誰よりも速く',line:'スタートから自分のペースへ。',attack:'逃げ馬の誇り',challenge:'ライトとライバル、先頭を競う。',win:'風を切って',loss:'次はもっと速く',endWin:'自分のスピードで、最後まで駆け抜けた。',endLoss:'次も全力でスタートを切ろう。'},
  {loc:'夕暮れの砂コース',art:'assets/541b15afcd72e2a1b241.jpg',partner:5,layout:'training',intro:'砂の上の才能',line:'自分らしいリズムが、力になる。',attack:'砂塵を越えて',challenge:'力強いストライドで、前を目指す。',win:'自分らしい勝利',loss:'自分のペースで',endWin:'砂の上で見つけた自分の走り。',endLoss:'焦らず、次の挑戦に備えよう。'},
  {loc:'パドックの声援',art:'assets/11e5974ba22a7e7c1fbc.jpg',partner:0,layout:'spotlight',intro:'最高の舞台へ',line:'スタンドの声援に、笑顔で応えよう。',attack:'主役の輝き',challenge:'注目を力に変えて、最後の直線へ。',win:'最高のステージ',loss:'次も輝くために',endWin:'声援に応える、最高の走りを届けた。',endLoss:'次はもっといい走りを見せよう。'},
  {loc:'王冠ホール',art:'assets/7cc1ff11a816766b48f1.jpg',partner:0,layout:'crown',intro:'王者の証明',line:'誇りにかけて、挑戦を受けて立つ。',attack:'王者と挑戦者',challenge:'王者は、正面から勝負を受ける。',win:'王座を守って',loss:'王者の再挑戦',endWin:'互いの力を出し切った、堂々たる勝負。',endLoss:'相手の強さを認め、次の勝負へ。'},
  {loc:'白馬と出会う草原',art:'assets/3c137e09a901dbc52bbe.jpg',partner:1,layout:'vision',intro:'夢を追う者へ',line:'君は、何のために走るの？',attack:'夢を信じる蹄',challenge:'自分の夢を、自分の蹄でつかむ。',win:'夢の継承',loss:'夢は続いていく',endWin:'伝説の向こうに、新しい夢が見える。',endLoss:'一度のレースで夢は終わらない。'},
  {loc:'夜のトレーニングコース',art:'assets/e790d9395310bb25740a.jpg',partner:0,layout:'quiet',intro:'静寂の時間',line:'呼吸を整え、最後の一瞬に集中する。',attack:'月影の決断',challenge:'動くべき一瞬を、静かに見極める。',win:'冷静な決断',loss:'次の一瞬へ',endWin:'最後の一瞬を、自分の判断でつかんだ。',endLoss:'今日の判断を、次の走りに生かそう。'},
  {loc:'トレセンの記憶',art:'assets/ce34ecfaec06cf5d6dae.jpg',partner:1,layout:'mentor',intro:'終わらない挑戦',line:'焦るな。自分の脚を信じるんだ。',attack:'経験と誇りの末脚',challenge:'積み上げた経験を、最後の直線へ。',win:'挑戦はまだ続く',loss:'まだまだこれから',endWin:'長い競走生活に、もう一つの勝利。',endLoss:'次も、若い連中に負けてはいられない。'}
 ];
 const valid=n=>Number.isInteger(n)&&n>=1&&n<=9;
 const events=[];let serial=0,current=null;
 const note=x=>{events.push({...x,serial:++serial});if(events.length>160)events.shift();};
 const clear=()=>{screen.classList.remove('on');screen.setAttribute('aria-hidden','true');delete screen.dataset.phase;delete screen.dataset.layout;delete screen.dataset.n;delete screen.dataset.motion;current=null;};
 const setImg=(el,n,face)=>{if(valid(n)){el.hidden=false;el.src=face==='front'?front13[n]:art15(face,n);el.alt=names[n];}else{el.hidden=true;el.removeAttribute('src');el.alt='';}};
 const setName=(el,n)=>{el.hidden=!valid(n);el.textContent=valid(n)?n+' '+names[n]:'';el.style.setProperty('--sp-name',valid(n)?colors13[n]:'#fff');};
 const originalBack=()=>$('mback10').style.backgroundImage;
 function render(o,phase,win=null){
  const n=o.n,v=profiles[n],route=o.route||'normal',isChapter=phase==='chapter',isChallenge=phase==='challenge';
  const p=isChapter?v.partner:isChallenge?o.op:(valid(o.op)?o.op:stories14[n].op);
  const layout=isChapter?v.layout:isChallenge?'matchup':'ending';
  screen.dataset.phase=phase;screen.dataset.layout=layout;screen.dataset.n=n;screen.dataset.motion=reduce12()?'still':'moving';
  screen.style.setProperty('--sp-color',colors13[n]);
  // Story chapters are explicitly named locations or memories. Do not replace RUSH race venue art in confrontation/result.
  bg.style.backgroundImage=isChapter?('url("'+v.art+'")'):originalBack();
  routeTag.textContent=({rush:'RUSH',special:'DREAM RUSH',world:'WORLD RUSH',time:'チャンスタイム'})[route]||'SPリーチ';
  chapter.textContent=isChapter?v.loc:isChallenge?'対決':win?'勝利':'惜敗';
  title.textContent=isChapter?v.intro:isChallenge?v.attack:win?v.win:v.loss;
  sub.textContent=isChapter?v.line:isChallenge?v.challenge:win?v.endWin:v.endLoss;
  setImg(hero,n,isChapter?(layout==='quiet'||layout==='crown'||layout==='sprint'?'serious':'front'):isChallenge?'serious':win?'happy':'sad');
  setImg(other,p,isChallenge?'serious':'front');setName(hName,n);setName(oName,p);
  emblem.textContent=isChallenge?'VS':'';
  // An ending scene never invents a trophy or alters the actual result.
  screen.classList.remove('on');void screen.offsetWidth;screen.classList.add('on');screen.setAttribute('aria-hidden','false');
  current={n,op:valid(p)?p:0,route,phase,layout,title:title.textContent,caption:sub.textContent,result:phase==='ending'?win:null,background:bg.style.backgroundImage};
  note(current);
 }
 function classify(o){
  if(!valid(o.n))return null;
  const tag=String(o.tag||''),story=tag.startsWith('STORY REACH / '),rush=tag==='RUSH EPISODE',epilogue=tag==='RUSH EPILOGUE';
  if((story||rush)&&o.shot==='land'&&o.title===stories14[o.n].title)return {phase:'chapter'};
  if(story&&o.shot==='versus'&&o.sub==='出走前')return {phase:'challenge'};
  if(!story&&!rush&&!epilogue&&o.shot==='versus'&&['rush','special','world'].includes(o.route)&&rushContext15?.n===o.n&&o.sub==='出走馬紹介')return {phase:'challenge'};
  if(story&&(o.shot==='award'&&/^勝利 /.test(o.title)||o.shot==='versus'&&/^惜敗 /.test(o.title)))return {phase:'ending',win:o.shot==='award'};
  if(epilogue&&(o.shot==='award'||o.shot==='land'))return {phase:'ending',win:o.shot==='award'};
  return null;
 }
 const prevShow=movieShow10;
 movieShow10=function(o){clear();const r=prevShow(o);const kind=classify(o);if(kind)render(o,kind.phase,kind.win??null);return r;};
 const prevOff=movieOff10;movieOff10=function(){clear();return prevOff();};
 const prevClean=clean;clean=function(){clear();return prevClean();};
 const sync=()=>{if(current)screen.dataset.motion=reduce12()?'still':'moving';};
 $('motion09').addEventListener('change',sync);matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',sync);
 // Existing entry points now show the new scenes; do not introduce another selector in RUSH.
 $('storyWin14').textContent='専用SP（勝利）';$('storyLoss14').textContent='専用SP（惜敗）';
 window.DD121SPInfo=()=>({current:current?{...current}:null,events:events.slice()});
 window.DD121SPProfile=n=>valid(n)?{...profiles[n]}:null;
 const css=document.createElement('style');css.textContent=`
 #movie10 .dd121-scene{display:none;position:absolute;inset:0;z-index:18;overflow:hidden;isolation:isolate;pointer-events:none;background:#111b21;color:#fcf9f3;container-type:inline-size}
 #movie10 .dd121-scene.on{display:block}
 #movie10 .dd121-back{position:absolute;inset:0;z-index:-3;background-size:cover;background-position:center;animation:dd121Establish 2.6s ease-out both}
 #movie10 .dd121-shade{position:absolute;inset:0;z-index:-2;background:linear-gradient(180deg,#080f18bb 0%,transparent 28%,transparent 59%,#060c15e8 91%);pointer-events:none}
 #movie10 .dd121-top{position:absolute;left:3%;right:3%;top:4%;display:flex;justify-content:space-between;align-items:center;gap:2%;z-index:4}
 #movie10 .dd121-top span{max-width:66%;font-weight:850;font-size:clamp(8px,3.2cqw,14px);line-height:1.25;border-left:3px solid var(--sp-color);padding:2px 5px;background:#06101be8;color:#fff;white-space:normal}
 #movie10 .dd121-top .dd121-route{max-width:42%;border:1px solid #c5d0cf70;color:#e9e5d6;text-align:right;font-size:clamp(7px,2.6cqw,12px)}
 #movie10 .dd121-stage{position:absolute;inset:18% 4% 28%;display:flex;align-items:center;justify-content:center;z-index:1;gap:3%}
 #movie10 .dd121-stage img{object-fit:contain;width:47%;height:100%;filter:drop-shadow(0 5px 4px #0009);animation:dd121Character .46s ease-out both}
 #movie10 .dd121-stage img[hidden],#movie10 .dd121-name[hidden]{display:none!important}
 #movie10 .dd121-stage .dd121-other{width:41%;height:90%;animation-delay:.07s}
 #movie10 .dd121-emblem{display:none}
 #movie10 .dd121-scene[data-layout=memory] .dd121-stage{inset:18% 5% 28%;gap:9%}
 #movie10 .dd121-scene[data-layout=memory] .dd121-back{filter:saturate(.87) brightness(1.09)}
 #movie10 .dd121-scene[data-layout=memory] .dd121-shade{background:linear-gradient(180deg,#fff0 0%,transparent 54%,#211624e8 90%)}
 #movie10 .dd121-scene[data-layout=sprint] .dd121-stage{justify-content:space-between;align-items:flex-end}
 #movie10 .dd121-scene[data-layout=sprint] .dd121-hero{width:55%;height:100%}
 #movie10 .dd121-scene[data-layout=sprint] .dd121-other{width:38%;height:80%;opacity:.95}
 #movie10 .dd121-scene[data-layout=training] .dd121-stage{align-items:flex-end;justify-content:space-around}
 #movie10 .dd121-scene[data-layout=training] .dd121-back{background-position:center 65%}
 #movie10 .dd121-scene[data-layout=spotlight] .dd121-hero,#movie10 .dd121-scene[data-layout=crown] .dd121-hero,#movie10 .dd121-scene[data-layout=quiet] .dd121-hero{width:66%;height:100%}
 #movie10 .dd121-scene[data-layout=spotlight] .dd121-shade{background:radial-gradient(ellipse at 50% 36%,#fff8dd25 0,transparent 33%,#050912b0 75%),linear-gradient(180deg,#10102066,transparent 45%,#070b15de 91%)}
 #movie10 .dd121-scene[data-layout=crown] .dd121-shade{background:linear-gradient(180deg,#170b0cb0,transparent 43%,#110b0ce8 91%)}
 #movie10 .dd121-scene[data-layout=vision] .dd121-stage{justify-content:space-around}
 #movie10 .dd121-scene[data-layout=vision] .dd121-hero{width:48%;height:95%;filter:drop-shadow(0 0 7px #dcdbe4b0)}
 #movie10 .dd121-scene[data-layout=vision] .dd121-back{filter:brightness(.82) saturate(.65)}
 #movie10 .dd121-scene[data-layout=vision] .dd121-shade{background:radial-gradient(ellipse at 30% 35%,#e9e2f16b,transparent 44%),linear-gradient(180deg,#111d3466,transparent 38%,#10152ae2 92%)}
 #movie10 .dd121-scene[data-layout=quiet] .dd121-back{filter:brightness(.78) saturate(.7)}
 #movie10 .dd121-scene[data-layout=mentor] .dd121-stage{justify-content:space-around}
 #movie10 .dd121-scene[data-layout=mentor] .dd121-hero{width:52%}
 #movie10 .dd121-scene[data-layout=matchup] .dd121-stage{gap:7%;inset:18% 3% 28%}
 #movie10 .dd121-scene[data-layout=matchup] .dd121-stage img{width:42%;height:95%}
 #movie10 .dd121-scene[data-layout=matchup] .dd121-emblem{display:block;position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);font-size:clamp(12px,6.8cqw,30px);font-style:italic;font-weight:1000;color:#fff9e8;text-shadow:0 2px 3px #121212;background:#101820df;border:1px solid #d9d6b9;padding:1px 5px;border-radius:3px}
 #movie10 .dd121-scene[data-layout=ending] .dd121-stage{justify-content:space-around}
 #movie10 .dd121-scene[data-layout=ending] .dd121-other{height:68%;width:34%;opacity:.86}
 #movie10 .dd121-names{display:flex;justify-content:space-between;position:absolute;top:67%;left:4%;right:4%;gap:2%;z-index:4}
 #movie10 .dd121-name{background:#09141dea;padding:1px 6px;border-left:3px solid var(--sp-name);font-size:clamp(7px,3.0cqw,13px);line-height:1.2;color:#fff;font-weight:750;white-space:nowrap}
 #movie10 .dd121-copy{position:absolute;left:3%;right:3%;bottom:3%;height:24%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2%;text-align:center;background:linear-gradient(90deg,transparent,#07111cc0 12%,#07111cc0 88%,transparent);z-index:4;padding:1%}
 #movie10 .dd121-title{font-size:clamp(13px,5.4cqw,26px);line-height:1.07;font-weight:900;text-shadow:0 2px 4px #000;color:#fff4df;overflow-wrap:anywhere}
 #movie10 .dd121-sub{font-size:clamp(8px,3.25cqw,14px);line-height:1.2;font-weight:700;text-shadow:0 1px 2px #000;color:#fcf8f3;overflow-wrap:anywhere}
 @keyframes dd121Establish{from{transform:scale(1.075)}to{transform:scale(1)}}
 @keyframes dd121Character{from{transform:translateY(5%);opacity:.4}to{transform:translateY(0);opacity:1}}
 #movie10 .dd121-scene[data-motion=still] *, .motion09 #movie10 .dd121-scene *{animation:none!important;transition:none!important}
 @media(prefers-reduced-motion:reduce){#movie10 .dd121-scene *{animation:none!important;transition:none!important}}
 `;document.head.append(css);
})();
