/* v1.25: race choreography, original images only. No game RNG or outcome changes. */
(()=>{
 const movie=$('movie10'),track=$('race'),hero=$('mhorse10'),rival=$('mrival10');
 const profiles={
  escape:{name:'逃げ粘り',gaps:[22,28,19,9],p:[15,11,3,9],line:['ハナを奪いレースを作る','先頭でペースをつかむ','後続が迫る、逃げ粘る','逃げ粘れるか！']},
  lead:{name:'好位抜け出し',gaps:[7,5,1,8],p:[-4,1,11,8],line:['好位につける','先頭を射程に入れる','早めに動いた！','好位から抜け出しを図る']},
  inside:{name:'馬群突破',gaps:[-10,-16,-13,2],p:[-17,-13,-3,2],line:['中団へ入る','馬群で脚をためる','進路を探す','馬群から抜け出す！']},
  outside:{name:'大外一気',gaps:[-22,-26,-19,-2],p:[-24,-19,-9,-2],line:['後方で控える','末脚を温存','大外へ進路を取る','大外から一気に迫る！']},
  three:{name:'三つ巴',gaps:[-5,-8,-3,0],p:[-8,1,-4,0],line:['先行争いが激しい','3頭が先頭をうかがう','3頭、横に広がった','3頭並んで追い比べ！']},
  duel:{name:'一騎打ち',gaps:[3,3,0,0],p:[-1,5,-3,0],line:['ライバルの動きを見る','2頭で並走する','肩を並べて直線へ','譲らない、一騎打ち！']},
  rebound:{name:'差し返し',gaps:[13,15,-4,3],p:[-5,-12,1,3],line:['前めでレースを進める','先頭を狙う','ライバルが前へ出る','もう一度、差し返す！']},
  long:{name:'ロングスパート',gaps:[-17,-15,3,6],p:[-7,2,6,6],line:['後方から追走','早めに進出開始','長くいい脚を使う','勢いを保って追い上げる']}
 };
 const byStyle={'逃げ':['escape','rebound','duel','three'],'先行':['lead','duel','rebound','three'],'差し':['inside','long','duel','three'],'追込':['outside','long','three','duel'],'自在':['escape','lead','inside','outside','three','duel','rebound','long']};
 const order=['start','middle','corner','final'];let ctx=null,active=null,animations=[],trackAnimations=[],duration=1250;
 const perHorse=new Map(),history=[],third=new Image();third.className='dd125-third';third.alt='';third.setAttribute('aria-hidden','true');movie.append(third);
 const record=e=>{history.push(e);if(history.length>180)history.shift();};
 const motion=()=>!reduce12()&&!document.hidden;
 const speed=()=>Math.max(.1,Number($('speed').value)||1);
 const limit=(v,min,max)=>Math.max(min,Math.min(max,v));
 function pattern(n,forced){const options=byStyle[DD120Character(n).style]||byStyle['自在'];if(profiles[forced])return forced;const counter=perHorse.get(n)??((Math.max(0,state.spins)+n)%options.length);perHorse.set(n,counter+1);return options[counter%options.length];}
 function begin(n,forced){return {n,key:pattern(n,forced)};}
 async function run(n,forced,fn){const previous=ctx;ctx=begin(n,forced);try{return await fn();}finally{clearFilm();clearTrack();ctx=previous;}}
 const oldRace=race;race=function(n,...args){return run(n,null,()=>oldRace(n,...args));};
 const oldRush=rushRace10;rushRace10=function(d,p){return run(d.n,null,()=>oldRush(d,p));};
 const phaseOf=o=>o.shot==='race'&&Array.isArray(o.positions)?o.sub==='FINISH'?'finish':o.mark==='START'?'start':/1000/.test(o.mark||'')?'middle':/400/.test(o.mark||'')?'corner':/200/.test(o.mark||'')?'final':null:null;
 function adjusted(o){const phase=phaseOf(o),i=order.indexOf(phase);if(!ctx||i<0||ctx.n!==o.n)return o;const g=profiles[ctx.key].gaps[i];return {...o,positions:[50+g/2,50-g/2]};}
 const shot=shot10;shot10=async function(o,ms){const old=duration;duration=ms;try{return await shot(adjusted(o),ms);}finally{duration=old;}};
 function stop(list){for(const a of list)a.cancel();list.length=0;}
 function clearFilm(){stop(animations);active=null;delete movie.dataset.dd125Pattern;delete movie.dataset.dd125Phase;delete movie.dataset.dd125Motion;third.removeAttribute('src');}
 function clearTrack(){stop(trackAnimations);delete track.dataset.dd125Pattern;}
 function filmPositions(g,phase){
  const k=phase==='start'?.60:phase==='middle'?.9:phase==='corner'?.75:1.0;
  return [limit(50+g*k,25,74),limit(50-g*k,26,76)];
 }
 function frame(el,points,ms,list){
  const w=el.offsetWidth||1,h=el.offsetHeight||1,cw=movie.clientWidth,ch=movie.clientHeight;
  const base=points.at(-1);
  const frames=points.map(([x,y],i)=>({offset:i/(points.length-1),translate:((x-base[0])*cw/w)+'% '+((y-base[1])*ch/h)+'%',easing:'ease-in-out'}));
  if(motion()&&ms>0)list.push(el.animate(frames,{duration:ms,fill:'both',easing:'linear'}));
 }
 function setBase(el,x,y){el.style.setProperty('--r119x',x+'%');el.style.setProperty('--r119y',y+'%');}
 function settle(activeScene,animate=true){
  stop(animations);const {phase,n,op,key,positions,photo}=activeScene,p=profiles[key],i=order.indexOf(phase);
  movie.dataset.dd125Motion=motion()?'on':'off';
  if(i>=0){
   const g=p.gaps[i],end=filmPositions(g,phase);
   const hY=phase==='middle'?56:phase==='start'?51:phase==='corner'?55:57;
   const rY=phase==='middle'?42:phase==='start'?42:phase==='corner'?39:39;
   const path=phase==='final'?p.p:[i===0?g-4:p.gaps[i-1],g];
   const hs=path.map((g,j)=>{const x=filmPositions(g,phase)[0];const y=(key==='outside'||key==='inside')&&phase==='final'?hY+(1-j/(path.length-1))*-12:hY;return [x,y];});
   const rs=path.map(g=>[filmPositions(g,phase)[1],rY]);
   hs[hs.length-1]=[end[0],hY];rs[rs.length-1]=[end[1],rY];
   setBase(hero,...hs.at(-1));setBase(rival,...rs.at(-1));
   movie.querySelector('.dd122-coursefx').style.setProperty('--dd122-hx',end[0]+'%');movie.querySelector('.dd122-coursefx').style.setProperty('--dd122-rx',end[1]+'%');
   const isThird=key==='three'&&['corner','final'].includes(phase);
   if(isThird){const other=Array.from({length:9},(_,i)=>i+1).find(h=>h!==n&&h!==op);
    third.src=phase==='corner'?art15('backangle',other):(motion()?runArt12:stillArt12)[other];third.alt=''+other+' '+names[other];
    if(phase==='final'){third.style.left='52%';third.style.top='23%';if(animate&&motion())animations.push(third.animate([{translate:'-18% 0'},{translate:'12% 0'},{translate:'0 0'}],{duration:Math.max(250,duration*speed()),fill:'both'}));}
    else{third.style.left='48%';third.style.top='26%';}
   }
   if(animate){frame(hero,hs,Math.max(200,duration*speed()),animations);frame(rival,rs,Math.max(200,duration*speed()),animations);}
   $('msub10').textContent=p.line[i];
   activeScene.end=end;activeScene.path=path.slice();activeScene.third=isThird;
  }else if(phase==='finish'&&!photo){
   const hit=positions[0]>positions[1],gap=key==='duel'||key==='three'?5:key==='long'||key==='escape'?24:13;
   const [hx,rx]=hit?[72,72-gap]:[72-gap,72];
   setBase(hero,hx,55);setBase(rival,rx,39);
   activeScene.end=[hx,rx];activeScene.finishGap=gap;activeScene.rank=hit?'hero':'rival';
  }
 }
 const show=movieShow10;movieShow10=function(o){
  clearFilm();const res=show(adjusted(o)),q=DD122Info().current,phase=q?.phase;
  if(!ctx||q?.n!==ctx.n||!phase||!['start','middle','corner','final','finish','photo-cross','photo'].includes(phase))return res;
  movie.dataset.dd125Pattern=ctx.key;movie.dataset.dd125Phase=phase;
  active={phase,n:q.n,op:q.op,key:ctx.key,positions:o.positions||[],photo:phase!=='finish'};
  settle(active);
  record({...active});return res;
 };
 const off=movieOff10;movieOff10=function(){clearFilm();return off();};
 const clean0=clean;clean=function(){clearFilm();clearTrack();return clean0();};
 const field0=DD120Field;
 const fieldWidths={start:31,middle:46,corner:59,final:65};
 const grid=(g,phase)=>{const lead=fieldWidths[phase];return [limit(lead-g*.48,12,80),limit(lead+g*.48,12,80),limit(lead-g*.35-5,12,80)]};
 window.DD120Field=function(n,phase){if(!ctx||ctx.n!==n||!order.includes(phase))return field0(n,phase);return grid(profiles[ctx.key].gaps[order.indexOf(phase)],phase);};
 window.DD125Line=(n,phase,fallback)=>ctx&&ctx.n===n?profiles[ctx.key].line[order.indexOf(phase)]||fallback:fallback;
 window.DD125FinishField=(n,hit,photo)=>{if(photo&&hit)return [74,74.6,69];if(!ctx||ctx.n!==n)return hit?[48,75,47]:[75,47,48];const close=['three','duel'].includes(ctx.key),wide=['escape','long'].includes(ctx.key);const g=close?4:wide?27:14;return hit?[75-g,75,75-g-5]:[75,75-g,75-g-5];};
 window.DD125Move=function(runners,positions,sec){
  stop(trackAnimations);const phase=track.dataset.r119,cur=ctx&&profiles[ctx.key];
  runners.forEach((e,i)=>{
   const old=parseFloat(getComputedStyle(e).left)/Math.max(1,track.clientWidth)*100;
   e.style.transition='none';e.style.left=positions[i]+'%';
   if(!motion())return;
   let path=[Number.isFinite(old)?old:positions[i],positions[i]];
   if(cur&&phase==='final'){
    path=cur.p.map(g=>grid(g,'final')[i]);path.unshift(Number.isFinite(old)?old:path[0]);path[path.length-1]=positions[i];
   }
   trackAnimations.push(e.animate(path.map((x,j)=>({left:x+'%',offset:j/(path.length-1),easing:'ease-in-out'})),{duration:Math.max(100,sec*1000*speed()),fill:'both'}));
  });
  if(ctx&&phase){track.dataset.dd125Pattern=ctx.key;record({phase,key:ctx.key,track:true,end:positions.slice()});}
 };
 const refresh=()=>{if(active)settle(active,false);if(!motion())stop(trackAnimations);};
 $('motion09').addEventListener('change',refresh);document.addEventListener('visibilitychange',refresh);matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',refresh);
 window.addEventListener('pagehide',()=>{clearFilm();clearTrack();});
 // Preview uses the same race rendering and never touches saved play data.
 const parent=$('dd119Win')?.parentElement;
 if(parent){
  const label=document.createElement('label');label.textContent='レース展開';label.htmlFor='dd125Pattern';
  const select=document.createElement('select');select.id='dd125Pattern';select.setAttribute('aria-label','レース展開');
  for(const [id,p] of Object.entries(profiles))select.add(new Option(p.name,id));parent.append(label,select);
  for(const [id,hit] of [['dd119Win',true],['dd119Loss',false]]){
   $(id).onclick=()=>preview(()=>run(chosen(),select.value,async()=>{
    const n=chosen(),op=n===6?9:6,base={route:'normal',bg:3,n,op,tag:'G1 ドリームカップ'};
    try{
     await shot10({...base,shot:'gate',title:'ゲートイン',sub:'発走準備完了'},700);
     await shot10({...base,shot:'race',mark:'START',title:'発走',positions:[40,45]},1400);
     await shot10({...base,shot:'race',mark:'残り400m',title:'最終コーナー',positions:[35,43]},1550);
     await shot10({...base,shot:'race',mark:'残り200m',title:'最終直線',positions:[46,48]},1600);
     movieOff10();await waitPush();
     await shot10({...base,shot:'race',title:hit?'先頭でゴールイン':'わずかに届かず',sub:'FINISH',positions:hit?[60,45]:[42,61]},1150);
     await shot10({...base,shot:hit?'award':'versus',title:hit?'1着 '+names[n]:'惜敗 '+names[n],sub:'レース映像鑑賞'},1000);
    }finally{movieOff10();}
   }));
  }
 }
 window.DD125Info=()=>({active:active?{...active}:null,context:ctx?{...ctx}:null,history:history.slice(),patterns:Object.keys(profiles),originalArt:true});
 const css=document.createElement('style');css.textContent=`
 .dd125-third{display:none;position:absolute;object-fit:contain;width:29%;height:33%;transform:translate(-50%,-50%);z-index:2;pointer-events:none;filter:brightness(.94) drop-shadow(0 3px 2px #08120e9c)}
 #movie10[data-dd125-pattern=three]:is([data-dd125-phase=corner],[data-dd125-phase=final]) .dd125-third{display:block}
 #movie10[data-dd125-pattern][data-dd125-motion=on]:is([data-dd125-phase=start],[data-dd125-phase=middle],[data-dd125-phase=corner],[data-dd125-phase=final]) .mhorse{animation:none!important}
 #movie10[data-dd125-pattern] .dd119-lineup{z-index:7}
 #movie10[data-dd125-phase=final][data-dd125-pattern=three] .mhorse{width:41%!important;height:55%!important}
 #movie10[data-dd125-phase=final][data-dd125-pattern=three] .rival{width:37%!important;height:49%!important}
 #movie10[data-dd125-phase=final][data-dd125-pattern=outside] .dd122-ground{animation-duration:.27s}
 #movie10[data-dd125-phase=final][data-dd125-pattern=long] .dd122-ground{animation-duration:.30s}
 #movie10[data-dd125-phase=final][data-dd125-pattern=duel] .dd122-ground{animation-duration:.40s}
 #dd125Pattern{min-width:0;width:100%;font:inherit;color:#fff3d4;background:#14251f;border:1px solid #8e7148;border-radius:4px}
 `;document.head.append(css);
})();
