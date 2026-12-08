/* v1.11 — original illustration choreography; independent of lottery and accounting. */
const DD111=(()=>{
  const rivals=[0,2,1,6,5,4,3,1,9,8];
  const returns=['もう一歩、その先へ','桜色の再会','電光石火の追撃','砂煙の向こう','もう一度、最高の舞台へ','王者の帰還','白馬の導き','月下の末脚','大外からの逆襲'];
  const hues=['','#78bd82','#f6a5bb','#80c8f4','#caa06d','#bdabeb','#dbb35a','#e6f0fa','#a7b5ed','#73c7db'];
  function plan(ticket,level,r=Math.random,disabled=false){
    if(disabled||!ticket.reach)return {run:false,dialog:false,gate:false,upgrade:false,sudden:false,revival:false};
    return {run:r()<.3,dialog:r()<.25,gate:r()<.25,upgrade:level>=3&&r()<.3,sudden:level>=2&&r()<.2,revival:!!ticket.hit&&r()<.15};
  }
  return {rivals,returns,hues,plan};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=DD111;
if(typeof document!=='undefined'){
  const lcd=$('lcd');
  const stage=document.createElement('div');stage.id='dd111Stage';stage.setAttribute('aria-hidden','true');
  lcd.append(stage);
  const style=document.createElement('style');
  style.textContent=[
    '#dd111Stage{position:absolute;inset:0;z-index:21;overflow:hidden;pointer-events:none;display:none;color:#fff;text-align:center;isolation:isolate}',
    '#dd111Stage.on{display:block;background:linear-gradient(180deg,#111c2b99,#08131a88)}',
    '#dd111Stage .rail{position:absolute;left:-30%;right:-30%;bottom:15%;height:13%;border-top:2px solid #d7e0de;border-bottom:2px solid #d7e0de;background:repeating-linear-gradient(90deg,transparent 0 15%,#d7e0de 15% 16%);transform:perspective(240px) rotateX(28deg)}',
    '#dd111Stage .runner{position:absolute;width:34%;height:62%;bottom:10%;left:0;object-fit:contain;filter:drop-shadow(0 5px 5px #0009);transform-origin:50% 90%}',
    '#dd111Stage .head{position:absolute;left:5%;right:5%;top:6%;font-size:clamp(11px,3vw,21px);font-weight:900;letter-spacing:.07em;text-shadow:0 2px 3px #000;z-index:4}',
    '#dd111Stage .sub{position:absolute;bottom:4%;left:4%;right:4%;font-size:clamp(9px,2vw,14px);padding:5px;background:#0c1524e8;border-bottom:2px solid var(--dd111-hue,#d8c18b);z-index:4}',
    '#dd111Stage .gate{position:absolute;inset:14% 9% 17%;border:4px solid #8c969d;background:#18282a;display:flex;box-shadow:0 3px 10px #000b;perspective:500px}',
    '#dd111Stage .gate i{width:50%;background:repeating-linear-gradient(90deg,#d3d8dc 0 5%,#28443d 5% 23%);border:3px solid #7b8789;transform-origin:left center}',
    '#dd111Stage .gate i+i{transform-origin:right center}',
    '#dd111Stage .beam{position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,var(--dd111-hue,#d8c18b) 49%,transparent 62%);opacity:.2;transform:translateX(-120%)}',
    '#dd111Stage .title{position:absolute;top:33%;left:5%;right:5%;padding:5%;font-size:clamp(14px,4vw,32px);font-weight:900;border:2px solid var(--dd111-hue);background:#142033e8;text-shadow:0 2px 3px #000;box-shadow:0 0 18px var(--dd111-hue)}',
    '#dd111Preview{display:flex;flex-wrap:wrap;gap:5px;margin:5px 0;align-items:center}#dd111Preview select{max-width:100%;min-width:0}'
  ].join('');
  document.head.append(style);
  let context=null;const events=[];const active=new Set();
  function log(type,n,detail={}){events.push({type,n,...detail});if(events.length>100)events.shift();}
  window.DD111Trace=()=>events.map(e=>({...e}));
  const enabled=()=>!reduce12()&&$('custom09').value!=='simple';
  function clear(){for(const a of active)a.cancel();active.clear();stage.classList.remove('on');stage.setAttribute('aria-hidden','true');stage.replaceChildren();hideDialog13();}
  function start(n,title,sub){clear();stage.style.setProperty('--dd111-hue',DD111.hues[n]);stage.classList.add('on');stage.setAttribute('aria-hidden','false');const h=document.createElement('div');h.className='head';h.textContent=title;stage.append(h);const s=document.createElement('div');s.className='sub';s.textContent=sub;stage.append(s);return s;}
  function element(cls,txt){const e=document.createElement('div');e.className=cls;if(txt)e.textContent=txt;stage.append(e);return e;}
  function sprite(n,phase='portrait'){const img=document.createElement('img');img.className='runner';img.alt=names[n];horse(img,n);stage.append(img);if(phase==='run')runSprite111(img,n);return img;}
  function runSprite111(img,n){
    const normal='assets/race12_'+n+'.webp',still='assets/race12_'+n+'_still.webp';
    const reduced=reduce12()||matchMedia('(prefers-reduced-motion: reduce)').matches;
    const candidate=!reduced&&$('dd112ExperimentalMotion')?.checked?'assets/horse112_local_'+n+'.webp':null;
    const path=reduced?still:(candidate||normal);
    img.dataset.motionAsset=path;img.onerror=()=>{img.onerror=null;img.src=reduced?A[n]:(candidate?normal:still);};
    img.src=path;log('motion-asset',n,{path});
  }
  async function animate(e,keyframes,ms){if(reduce12()||matchMedia('(prefers-reduced-motion: reduce)').matches||!e.animate){await sleep(ms);return;}const a=e.animate(keyframes,{duration:ms*Math.max(.1,Number($('speed').value)||1),easing:'ease-in-out',fill:'both'});active.add(a);try{await a.finished;}finally{active.delete(a);a.cancel();}}
  async function run(n){log('run',n);start(n,'本馬場入場',names[n]+'　出走準備');try{element('rail');const img=sprite(n,'run');await animate(img,[{transform:'translate(-120%,12%) scale(.8) rotate(-4deg)'},{transform:'translate(25%,0) scale(.97) rotate(3deg)',offset:.32},{transform:'translate(90%,-5%) scale(1.06) rotate(-3deg)',offset:.62},{transform:'translate(190%,6%) scale(.9) rotate(3deg)'}],1700);}finally{clear();}}
  async function dialog(n){const b=DD111.rivals[n];log('dialog',n,{partner:b});const sub=start(n,'出走前の会話',names[n]+' × '+names[b]);try{const a=sprite(n),c=sprite(b);a.style.left='5%';c.style.left='60%';for(const k of [n,b]){const t=lines13[k][1];sub.textContent=names[k]+'「'+t+'」';charVoice13(k,t,'reach');await sleep(1500);}}finally{stopPlayback17();clear();}}
  async function gate(n){log('gate',n);start(n,'STARTING GATE','発走準備');try{const img=sprite(n);img.style.left='33%';const g=element('gate');g.append(document.createElement('i'),document.createElement('i'));await sleep(450);await Promise.all([animate(g.children[0],[{transform:'rotateY(0)'},{transform:'rotateY(-90deg)'}],600),animate(g.children[1],[{transform:'rotateY(0)'},{transform:'rotateY(90deg)'}],600)]);g.style.display='none';runSprite111(img,n);await animate(img,[{transform:'scale(.7)'},{transform:'scale(1.4) translateY(-4%)'}],500);}finally{clear();}}
  async function title(n,type){log(type,n);start(n,type==='revival'?'REPLAY':type==='sudden'?'NEXT SCENE':'RACE TITLE',names[n]);try{const t=element('title',type==='revival'?DD111.returns[n-1]:DD110.development[n-1]);const b=element('beam');if(type==='upgrade'){t.style.setProperty('--dd111-hue','#a4b0bd');await sleep(350);t.style.setProperty('--dd111-hue','#cf675b');await sleep(350);t.style.setProperty('--dd111-hue','#d6b45e');}await Promise.all([animate(b,[{transform:'translateX(-120%)'},{transform:'translateX(120%)'}],1000),animate(t,[{opacity:.2,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],1000)]);if(type==='revival'){const img=sprite(n);img.style.left='33%';await animate(img,[{transform:'translateY(20%)',opacity:.1},{transform:'translateY(0)',opacity:1}],700);}}finally{clear();}}
  const set=window.dd110SetContext;
  window.dd110SetContext=function(d,level,demo){context=DD111.plan(d,level,Math.random,!enabled());return set(d,level,demo);};
  const spin=window.dd110Spin;
  window.dd110Spin=async function(n,reach,hit){if(context?.run)await run(n);if(context?.dialog)await dialog(n);return spin(n,reach,hit);};
  const oldRace=race;
  race=async function(n,hit,kind,basePlan){const p=context;context=null;if(p?.gate)await gate(n);if(p?.upgrade)await title(n,'upgrade');if(p?.sudden){await shot10({bg:3,shot:'race',n,tag:'RACE',title:'最終直線',sub:names[n]},650);movieOff10();await title(n,'sudden');}if(p?.revival&&hit){await shot10({bg:3,shot:'finish',n,tag:'RACE REPLAY',title:'届かなかったか…',sub:'判定映像を確認'},700);movieOff10();await title(n,'revival');}return oldRace(n,hit,kind,basePlan);};
  const oldClean=clean;clean=function(){context=null;clear();return oldClean();};
  const box=document.createElement('div');box.id='dd111Preview';box.innerHTML='<label for="dd111Pick">v1.11 演出鑑賞（結果・玉数に影響なし）</label><select id="dd111Pick"></select><select id="dd111Horse" aria-label="馬"></select><button type="button" id="dd111Demo">再生</button>';
  $('dd110Preview').after(box);
  [['run','本馬場入場'],['dialog','会話'],['gate','ゲート開放'],['upgrade','タイトル変更'],['sudden','途中発展'],['revival','復活シーン']].forEach(([v,t])=>$('dd111Pick').add(new Option(t,v)));
  for(let n=1;n<=9;n++)$('dd111Horse').add(new Option(names[n],String(n)));
  $('dd111Demo').onclick=()=>preview(async()=>{const n=Number($('dd111Horse').value),v=$('dd111Pick').value;if(v==='run')await run(n);else if(v==='dialog')await dialog(n);else if(v==='gate')await gate(n);else await title(n,v);});
}
