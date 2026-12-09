/* v1.15 selector UI. Injected inside existing DD113 closure. No draw mutation. */
 const choices115=[
 ['全馬・ALL STARS','夢を懸けた最終直線','みんなで、夢の舞台へ！','#dec88b'],
 ['クローバー','夢追いの若駒','一緒に走ろう！','#73bd82'],
 ['サクラ','桜色の約束','あなたと、ゴールの先へ。','#efa8bf'],
 ['ライト','電光石火','さあ、全速力だ！','#eacb62'],
 ['メープル','大地の走者','自分のペースでいこう。','#d19b70'],
 ['スター','輝く一番星','最高の舞台にしよう！','#ba9ce8'],
 ['キング','孤高の王者','この勝負、私が制す。','#e3ba65'],
 ['ミラクル','伝説の白馬','奇跡を信じて。','#e8eef7'],
 ['ルーナ','月下の末脚','静かに、最後まで。','#a3a6ed'],
 ['オーシャン','蒼き地平線','どこまでも走り抜こう！','#78c9e6']];
 const panel115=document.createElement('div');panel115.id='dd115Select';panel115.hidden=true;
 panel115.setAttribute('role','dialog');panel115.setAttribute('aria-modal','true');panel115.setAttribute('aria-label','RUSH キャラクター選択');
 panel115.innerHTML='<div class="dd115-top"><b id="dd115SelectTitle">RUSH SELECT</b><span id="dd115Countdown"></span></div><div class="dd115-carousel"><button id="dd115Prev" type="button" aria-label="前のキャラクター">◀</button><div id="dd115PrevArt" class="dd115-side"></div><div id="dd115MainArt" class="dd115-main"></div><div id="dd115NextArt" class="dd115-side"></div><button id="dd115Next" type="button" aria-label="次のキャラクター">▶</button></div><strong id="dd115Name"></strong><span id="dd115Title"></span><span id="dd115Song"></span><small id="dd115Quote"></small><div id="dd115Choices"></div><div class="dd115-footer"><button type="button" id="dd115Cancel">戻る</button><button type="button" id="dd115Confirm">PUSH　決定</button></div>';
 $('lcd').append(panel115);
 const change115=document.createElement('button');change115.id='dd115Change';change115.type='button';change115.hidden=true;change115.textContent='RUSH キャラ変更';
 $('pause').after(change115);
 const current115=document.createElement('small');current115.id='dd115Current';change115.after(current115);
 const style115=document.createElement('style');style115.textContent='#dd115Select[hidden],#dd115Change[hidden],#dd115Current[hidden]{display:none!important}#dd115Select{position:absolute;inset:0;z-index:200;box-sizing:border-box;padding:5px 8px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:2px;background:radial-gradient(ellipse at 50% 30%,color-mix(in srgb,var(--hero115,#d7b56a) 24%,#151e30),#090f1b 75%);color:white;border:2px solid var(--hero115,#d7b56a);border-radius:8px;text-align:center;overflow:auto;font-size:clamp(9px,2.6cqw,14px)}#dd115Select *{box-sizing:border-box}#dd115Select button{color:#fff;background:#222e42;border:1px solid #817d79;border-radius:5px;padding:3px;min-width:0;font-size:inherit;touch-action:manipulation}#dd115Select .dd115-top{width:100%;display:flex;justify-content:space-between;align-items:center;color:var(--hero115)}#dd115Select .dd115-carousel{display:grid;grid-template-columns:24px 1fr 2.4fr 1fr 24px;align-items:center;width:100%;flex:1;min-height:35px;max-height:48%;gap:2px}#dd115Select .dd115-main,#dd115Select .dd115-side{display:flex;align-items:center;justify-content:center;min-width:0;height:100%;overflow:hidden}#dd115Select .dd115-side{opacity:.5;transform:scale(.85)}#dd115Select img{max-width:100%;width:100%;height:100%;object-fit:contain}#dd115Select .dd115-all{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);height:100%;width:100%;min-height:0;min-width:0}#dd115Select .dd115-all img{min-height:0;min-width:0}#dd115Name{font-size:clamp(13px,5cqw,24px);color:var(--hero115);line-height:1.1}#dd115Title,#dd115Song,#dd115Quote{line-height:1.2}#dd115Choices{width:100%;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:2px}#dd115Choices button[aria-pressed=true]{background:#69512b;border:2px solid var(--hero115);font-weight:bold}#dd115Select .dd115-footer{width:100%;display:grid;grid-template-columns:1fr 3fr;gap:4px}#dd115Select #dd115Confirm{background:linear-gradient(#a57a32,#5a321c);border:2px solid #ffe2a0;color:#fff4d6;font-weight:900;min-height:28px}#dd115Change{background:#513b65;border:1px solid #e5c8ff;color:#fff;padding:5px;font-weight:bold}#dd115Current{display:block;color:inherit;font-size:11px}#dd113Pick:not([hidden]){scroll-margin-top:10px}';
 document.head.append(style115);
 let selection115=null,choice115=0,timer115=null,queued115=false,savedPause115=false;
 function art115(el,n){
  el.replaceChildren();
  if(n){const img=document.createElement('img');horse(img,n);el.append(img);}
  else{const all=document.createElement('div');all.className='dd115-all';for(let i=1;i<=9;i++){const img=document.createElement('img');horse(img,i);all.append(img);}el.append(all);}
 }
 function render115(){
  const c=choices115[choice115];panel115.style.setProperty('--hero115',c[3]);
  art115($('dd115MainArt'),choice115);art115($('dd115PrevArt'),(choice115+9)%10);art115($('dd115NextArt'),(choice115+1)%10);
  $('dd115Name').textContent=c[0];$('dd115Title').textContent=c[1];$('dd115Song').textContent='♪ '+DD113.titles[choice115];$('dd115Quote').textContent=c[2];
  for(const b of $('dd115Choices').children)b.setAttribute('aria-pressed',String(Number(b.dataset.n)===choice115));
 }
 function choose115(n){choice115=(n+10)%10;render115();try{sound([440,659]);}catch{}}
 for(let n=0;n<10;n++){const b=document.createElement('button');b.type='button';b.dataset.n=n;b.textContent=n||'ALL';b.setAttribute('aria-label',choices115[n][0]);b.onclick=()=>choose115(n);$('dd115Choices').append(b);}
 $('dd115Prev').onclick=()=>choose115(choice115-1);$('dd115Next').onclick=()=>choose115(choice115+1);
 function commit115(n){pick=pending=n;try{localStorage.setItem('dd113-character',String(n));}catch{}renderPick();log113('select-confirm',{n});try{music09Tick();}catch{}}
 function finish115(confirm,automatic=false){
  if(!selection115)return;
  const session=selection115;selection115=null;clearInterval(timer115);timer115=null;
  const n=confirm?choice115:session.initial;
  if(confirm&&!automatic){try{sound([523,659,784,1047]);}catch{}}
  commit115(n);
  panel115.hidden=true;
  log113('select-close',{n,automatic,context:session.context});
  if(session.context==='mid'){paused=savedPause115;update();if(!paused&&!busy&&queue.length)consume();}
  session.resolve(n);
 }
 $('dd115Confirm').onclick=()=>finish115(true);$('dd115Cancel').onclick=()=>finish115(false);
 function open115(context,initial){
  if(selection115)return Promise.resolve(pick);
  choice115=initial;const until=Date.now()+12000;
  return new Promise(resolve=>{
   selection115={context,initial,resolve};
   if(context==='mid'){savedPause115=paused;paused=true;}
   $('dd115SelectTitle').textContent=(state.mode==='upper'?'DREAM RUSH':'RUSH')+' SELECT';
   $('dd115Cancel').textContent=context==='entry'?'前回の選択':'戻る';
   panel115.hidden=false;render115();log113('select-open',{context,initial});
   const tick=()=>{if(!selection115)return;const left=Math.max(0,Math.ceil((until-Date.now())/1000));$('dd115Countdown').textContent='AUTO '+left+'秒';if(left<=0)finish115(false,true);};
   timer115=setInterval(tick,100);tick();
  });
 }
 panel115.addEventListener('keydown',e=>{if(!selection115)return;if(['ArrowLeft','ArrowRight','Escape','Enter'].includes(e.key)){e.preventDefault();e.stopPropagation();if(e.key==='ArrowLeft')choose115(choice115-1);else if(e.key==='ArrowRight')choose115(choice115+1);else finish115(e.key==='Enter');}});
 change115.onclick=()=>{
  if(!DD113.isRush(state.mode)||demoActive)return;
  if(selection115)return;
  if(busy||bonus){queued115=true;change115.textContent='次の変動前に選択';return;}
  void open115('mid',pick);
 };
 // Hold dispatch must not run across the selection boundary.
 const consume115=consume;
 consume=function(){
  if(selection115)return;
  if(queued115&&!busy&&!bonus&&!demoActive){
   queued115=false;
   if(DD113.isRush(state.mode)){void open115('mid',pick);return;}
  }
  return consume115();
 };
 setInterval(()=>{
  const eligible=DD113.isRush(state.mode)&&!demoActive;
  change115.hidden=!eligible;current115.hidden=!eligible;
  if(!eligible)queued115=false;
  if(eligible){
   current115.textContent='主役：'+choices115[pick][0];
   change115.textContent=queued115?'次の変動前に選択':'RUSH キャラ変更';
   if(queued115&&!busy&&!bonus&&!selection115){queued115=false;void open115('mid',pick);}
  }
 },100);
 window.DD115SelectInfo=()=>({pick,pending,open:!!selection115,context:selection115?.context||null,choice:choice115,queued:queued115});
