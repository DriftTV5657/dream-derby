/* Presentation-only character RUSH and post-hit reveal. No lottery changes. */
const DD113=(()=>{
 const isRush=m=>m==='rush'||m==='upper';
 const hero=(pick,n)=>Number.isInteger(pick)&&pick>=1&&pick<=9?pick:n;
 const INSTANT_777_RATE=0.005;
 // A separate presentation-only sample, taken only for an already determined
 // RUSH 777 win. Crypto randomness avoids consuming the lottery PRNG.
 const instant=(mode,d,sample)=>{
  if(!isRush(mode)||d.hit!==true||d.n!==7)return false;
  const u=sample===undefined?globalThis.crypto.getRandomValues(new Uint32Array(1))[0]/4294967296:sample;
  return Number.isFinite(u)&&u>=0&&u<INSTANT_777_RATE;
 };
 function chance(mode,d,spin){
  if(!isRush(mode)||!d.hit)return null;
  // Presentation sampling from already fixed spin identity, not a new draw.
  const x=Math.imul((spin+1)>>>0,0x9e3779b1)^Math.imul(d.n,0x85ebca6b);
  if((x>>>0)%5!==0)return null;
  return {kind:mode==='upper'?'continue':'promote',success:d.next==='upper',next:d.next};
 }
 const titles=['小さな蹄、大きな夢','夢の向こう側へ','桜色の約束','LIGHTNING RUN','大地を蹴って','Shooting Star!!','王者の証明','奇跡のその先へ','月影の疾走','蒼き地平線'];
 return {isRush,hero,instant,chance,titles,INSTANT_777_RATE};
})();
if(typeof module!=='undefined')module.exports=DD113;
if(typeof document!=='undefined'){
 let pick=0,pending=0,round=null;const events=[];
 const log113=(type,data={})=>{events.push({type,...data});if(events.length>500)events.shift();};
 window.DD113Trace=()=>events.slice();
 try{const n=Number(localStorage.getItem('dd113-character'));if(Number.isInteger(n)&&n>=0&&n<=9)pick=pending=n;}catch{}
 const key=n=>n?'dd113_theme_'+n:'theme16_new_song';
 for(let n=1;n<=9;n++)music09[key(n)]='assets/rush113_'+n+'.ogg';
 const picker=document.createElement('section');picker.id='dd113Pick';picker.hidden=true;picker.innerHTML='<strong>DREAM MATCH — 次のRUSHの主役を選択</strong><div id="dd113Options"></div><small id="dd113Now"></small>';
 $('dd111Preview').before(picker);
 const css=document.createElement('style');css.textContent='#dd113Pick[hidden]{display:none!important}#dd113Pick{border:1px solid #d7b56a;padding:8px;margin:8px 0;border-radius:8px;background:#172235;color:#fff}#dd113Options{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:6px 0}#dd113Options button{min-width:0;font-size:clamp(10px,2vw,13px);padding:4px;white-space:normal;overflow-wrap:anywhere}#dd113Options button[aria-pressed=true]{outline:2px solid #ffd26d;background:#775521;color:#fff}#dd113Options img{display:block;width:100%;height:34px;object-fit:contain}#dd113RoundOP{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#10131c;z-index:1;pointer-events:none}#dd113RoundOP[hidden]{display:none}#roundfilm.dd113-op .filmhorse,#roundfilm.dd113-op .filmtitle,#roundfilm.dd113-op .film09rivals,#roundfilm.dd113-op .film09rail,#roundfilm.dd113-op .film09trophy{visibility:hidden}#roundfilm.dd113-op #filmchapter,#roundfilm.dd113-op #filminfo,#roundfilm.dd113-op .film09progress,#roundfilm.dd113-op .film09credit{position:relative;z-index:3}#dd113Now{display:block;color:#fff1c6}';
 document.head.append(css);
 const op=document.createElement('video');op.id='dd113RoundOP';op.muted=true;op.loop=true;op.playsInline=true;op.preload='none';op.hidden=true;$('roundfilm').append(op);
 function renderPick(){for(const b of $('dd113Options').children)b.setAttribute('aria-pressed',String(Number(b.dataset.n)===pending));$('dd113Now').textContent='次回：'+(pending?names[pending]+' RUSH':'ALL STARS')+' / '+DD113.titles[pending];}
 for(let n=0;n<=9;n++){const b=document.createElement('button');b.type='button';b.dataset.n=n;if(n){const im=document.createElement('img');horse(im,n);im.alt='';b.append(im);}b.append(document.createTextNode(n?names[n]:'全馬・OP'));b.onclick=()=>{if(!round||!bonus)return;pending=n;renderPick();log113('pick',{n});};$('dd113Options').append(b);}
 function opStop(){op.pause();op.hidden=true;op.removeAttribute('src');op.load();$('roundfilm').classList.remove('dd113-op');}
 function opSync(){
  if(!round||round.track!==0||!bonus||reduce12()||document.hidden){op.pause();op.hidden=true;$('roundfilm').classList.remove('dd113-op');return;}
  if(!op.getAttribute('src'))op.src='assets/opening16_new_song.webm';
  op.hidden=false;$('roundfilm').classList.add('dd113-op');
  if(musicKey09===key(0)&&musicPlayer09&&Number.isFinite(op.duration)&&op.duration>0){
   const t=musicPlayer09.currentTime%op.duration;if(Math.abs(op.currentTime-t)>.45)op.currentTime=t;
  }
  if(op.paused)op.play().catch(()=>{op.hidden=true;$('roundfilm').classList.remove('dd113-op');});
 }
 op.addEventListener('error',()=>{op.hidden=true;$('roundfilm').classList.remove('dd113-op');});
 const oldChoice=musicChoice09;
 musicChoice09=function(){
  if(!demoActive&&round&&bonus)return key(round.track);
  if(!demoActive&&DD113.isRush(state.mode)&&!$('film16').classList.contains('on')&&!$('opening15').classList.contains('on'))return key(pick);
  return oldChoice();
 };
 // Character selection changes the presentation only. Preserve immutable
 // winning symbol, hit status and next mode on the actual result.
 const oldRush=rushRace10;
 rushRace10=async function(d,p){
  if(demoActive||!DD113.isRush(state.mode))return oldRush(d,p);
  const filmSetting=$('filmOn16').checked;
  // Story films carry their own audio; use existing character stills/voices
  // instead so the selected RUSH song continues through successive spins.
  $('filmOn16').checked=false;
  try{
   if(pick===0)return await oldRush(d,p);
   const n=DD113.hero(pick,d.n);log113('hero',{n,actual:d.n,hit:d.hit,next:d.next});
   await oldRush({...d,n},p);
   return d.hit?[d.n,d.n,d.n]:[d.n,d.n%9+1,d.n];
  }finally{$('filmOn16').checked=filmSetting;}
 };
 const oldFilm=film09;
 film09=function(r,total,n,next){
  oldFilm(r,total,round?DD113.hero(round.track,n):n,next);
  if(!round)return;
  $('filmchapter').textContent=round.track?names[round.track]+' THEME / '+DD113.titles[round.track]:'ALL STARS / 小さな蹄、大きな夢';
  if(round.track===0){pauseVideo11();opSync();}
 };
 const oldFilmOff=filmOff;
 filmOff=function(){opStop();return oldFilmOff();};
 const oldBonus=startBonus;
 startBonus=async function(total,d={n:6,next:state.mode}){
  if(demoActive)return oldBonus(total,d);
  const origin=roundOrigin10,track=DD113.isRush(origin)?pick:0;
  const reveal=DD113.chance(origin,d,state.spins);
  round={track,origin,reveal};pending=pick;picker.hidden=d.next==='normal';renderPick();
  log113('round',{track,origin,n:d.n,next:d.next,total,reveal});
  try{
   await oldBonus(total,reveal?{...d,upgrade:false}:d);
   if(reveal){
    log113('chance',reveal);
    await fx08('next','DREAM RUSH CHANCE',reveal.kind==='continue'?'ドリームRUSH 継続チャレンジ':'ドリームRUSH 昇級チャレンジ','昇級・継続判定',DD113.hero(pick,d.n),1100,4,3);
    await fx08(reveal.success?'full':'next',reveal.success?'DREAM RUSH':'RUSH',reveal.success?'ドリームRUSH 確定！':'通常RUSH 継続',reveal.success?'上位ステージへ':'次のレースへ',DD113.hero(pick,d.n),1300,4,reveal.success?5:2);
   }
   if(d.next!=='normal'){pick=pending;try{localStorage.setItem('dd113-character',String(pick));}catch{}}
  }finally{round=null;picker.hidden=true;opStop();music09Tick();}
 };
 const oldEntry=entry10;
 entry10=async function(n,next,old){return oldEntry(DD113.hero(pick,n),next,old);};
 setInterval(()=>{if(round&&bonus)opSync();},250);
 document.addEventListener('visibilitychange',opSync);
 window.DD113ResultHero=(n,demo)=>!demo&&DD113.isRush(state.mode)?DD113.hero(pick,n):n;
 window.DD113Instant=function(d,demo){
  const yes=!demo&&DD113.instant(state.mode,d);
  if(yes)log113('instant777',{mode:state.mode,n:7,next:d.next});
  return yes;
 };
}
