/* DREAM GATE v1.16 — presentation only; no RNG or game state writes. */
(()=>{
 'use strict';
 const cab=document.querySelector('.cabinet'),lcd=$('lcd'),board=$('board');
 if(!cab||!lcd||!board)return;
 cab.classList.add('dg116');
 const css=document.createElement('style');
 css.textContent=String.raw`
 .wrap:has(.dg116){width:min(100%,1160px)}
 .layout:has(.dg116){grid-template-columns:minmax(0,690px) minmax(0,260px);gap:20px}
 .dg116{--dg-light:#65b68e;--dg-metal:linear-gradient(116deg,#51370e,#dbaf57 20%,#fff0af 36%,#91601d 49%,#e6c477 65%,#584013 95%);padding:13px;border-radius:36px 36px 22px 22px;background:linear-gradient(110deg,#080b0a 0%,#343c39 3%,#0a1110 7%,#bb8a34 9%,#e7c477 10%,#08291c 12%,#153a2c 15%,#0a1210 18% 82%,#154332 85%,#d1aa54 90%,#252d28 94%,#060908 100%);box-shadow:0 0 0 2px #a37c39,0 16px 35px #000a;isolation:isolate}
 .dg116 .inner{background:linear-gradient(135deg,#0f221b,#080d0d 50%,#10291e);padding:7px;border-color:#c9a454}
 .dg116 .mast{background:linear-gradient(160deg,#07110d,#184534 45%,#0a1711 65%,#101714);border:3px ridge #d7b56c;padding:11px 48px}
 .dg116 .mast:before,.dg116 .mast:after{box-shadow:0 0 8px color-mix(in srgb,var(--dg-light) 65%,transparent);border-color:#d4b678}
 .dg116 .mast .logo{color:#fff0b2;text-shadow:0 -1px #fff,1px 2px #9e6a24,2px 4px #35280e;font-size:clamp(19px,3.5vw,36px)}
 .dg116 .eng{letter-spacing:.24em}.dg116 .subtitle{color:#e9e2cc}
 .dg116 .board{border-color:#caaa61;box-shadow:0 0 0 2px #503e20}
 .dg116 .board .lcd{border-color:#dbb96a;box-shadow:0 0 0 3px #211f19,inset 0 0 10px #000}
 .dg116 .lcdtop,.dg116 .message,.dg116 .caption{ text-shadow:0 1px 3px #000,0 0 5px #000}
 .dg116 .board .lcdtop{font-size:clamp(9px,3.5cqw,14px)}
 .dg116 .holdrow .small,.dg116 .roundmeter{color:#ede7d4}
 .dg116 .deck{background:linear-gradient(130deg,#1c392d,#101614 40%,#0b0f10);border-color:#d2b56b}
 .dg116 .push{border:6px ridge #dab55d;background:radial-gradient(ellipse at 37% 16%,#fffad3,#f0bc50 24%,#b77b22 50%,#52300e 95%);box-shadow:0 5px 0 #352711,inset 0 0 8px #fff9;color:#241306;text-shadow:0 1px #ffebae}
 .dg116 .push:disabled{opacity:.75}.dg116 .push:not(:disabled){outline-color:var(--dg-light);box-shadow:0 4px 0 #352711,0 0 13px var(--dg-light),inset 0 0 8px #fff}
 .dg116 .push:not(:disabled):active{transform:translateY(3px);box-shadow:0 1px 0 #352711}
 .dg116 .dg-rail{position:absolute;top:12%;bottom:12%;width:6px;pointer-events:none;z-index:4;border:1px solid #d6bc73;border-radius:12px;display:flex;flex-direction:column;justify-content:space-around;padding:2px;background:#11251c}
 .dg116 .dg-rail.left{left:3px}.dg116 .dg-rail.right{right:3px}
 .dg-rail i{display:block;width:100%;height:7%;border-radius:5px;background:var(--dg-light);box-shadow:0 0 5px var(--dg-light);opacity:.55;transition:background .35s,opacity .35s}
 .dg116[data-dg-active] .dg-rail i{opacity:1;box-shadow:0 0 10px var(--dg-light)}
 .dg116[data-dg-active] .mast{border-color:var(--dg-light)}
 .dg116 .dg-mech{position:absolute;inset:0 0 var(--hold09,20%);pointer-events:none;z-index:31;overflow:hidden;visibility:hidden}
 .dg116 .dg-mech.on{visibility:visible}
 .dg-drop{position:absolute;top:0;left:9%;width:82%;height:55%;display:grid;place-items:center;transform:translateY(-115%);transition:transform .27s cubic-bezier(.2,.7,.25,1);filter:drop-shadow(0 7px 3px #000b)}
 .dg-drop svg{width:100%;height:100%}
 .dg-mech.on[data-kind=drop] .dg-drop,.dg-mech.on[data-kind=shoe] .dg-drop{transform:translateY(9%)}
 .dg-mech[data-kind=shoe] .dg-logo{display:none}.dg-mech:not([data-kind=shoe]) .dg-shoe{display:none}
 .dg-door{position:absolute;top:9%;bottom:8%;width:50%;background:repeating-linear-gradient(90deg,#12271f 0 13%,#c1a05d 13% 16%,#21382c 16% 29%,#d4b879 29% 31%);border:5px ridge #d6b367;transition:transform .28s ease;box-shadow:0 4px 7px #000b}
 .dg-door.left{left:0;transform:translateX(-110%)}.dg-door.right{right:0;transform:translateX(110%)}
 .dg-mech.on[data-kind=gate] .dg-door{transform:translateX(0)}
 .dg-mech[data-kind=gate] .dg-drop{visibility:hidden}
 .dg-mech .dg-gateword{position:absolute;top:40%;width:100%;font-weight:1000;font-size:clamp(12px,7cqw,30px);text-align:center;color:#fff5bc;text-shadow:0 2px 3px #000;visibility:hidden}
 .dg-mech.on[data-kind=gate] .dg-gateword{visibility:visible}
 #dg116settings{margin:8px 0;padding:8px;background:#16241d;border:1px solid #867044;border-radius:7px;font-size:12px}
 #dg116settings label{display:block;margin:5px 0}#dg116settings button{font-size:11px;padding:5px 7px;margin:2px}
 @media(max-width:760px){.layout:has(.dg116){grid-template-columns:minmax(0,1fr);gap:10px}.dg116{padding:6px;border-radius:18px}.dg116 .inner{padding:3px}.dg116 .mast{padding:8px 31px}.dg116 .mast .logo{font-size:clamp(17px,5vw,29px)}.dg116 .dg-rail{width:3px;padding:0}.dg116 .dg-rail.left{left:1px}.dg116 .dg-rail.right{right:1px}.dg116 .push{border-width:4px}.dg116 .board .lcd{border-width:2px}}
 /* On small screens put the LCD above the unchanged physical playfield.
    This uses the same actual LCD node, not a mirrored or scaled screenshot. */
 @media(max-width:760px){
 .wrap:has(.dg116){width:100%;max-width:100%;padding:5px;box-sizing:border-box}
 .layout:has(.dg116){grid-template-columns:minmax(0,1fr);gap:8px}
 .layout:has(.dg116)>*{min-width:0;max-width:100%;box-sizing:border-box}
 .dg116 .board{display:flex;flex-direction:column;aspect-ratio:auto;border-radius:10px;min-width:0;max-width:100%;box-sizing:border-box}
 .dg116 .board canvas{width:100%;height:auto;aspect-ratio:600/690;display:block;flex:none}
 .dg116 .board .lcd{position:relative;order:-1;left:auto;top:auto;width:100%;height:auto;aspect-ratio:16/11;min-height:0;box-sizing:border-box;flex:none;border-radius:8px}
 .dg116 .board .lcdtop{font-size:clamp(9px,3.5cqw,14px)}
 .dg116 .deck{grid-template-columns:minmax(0,1fr) 92px;min-width:0}
 .dg116 .deck>*{min-width:0}
 .layout:has(.dg116) select{max-width:100%;min-width:0}
 .layout:has(.dg116) .panel{width:100%;min-width:0!important;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}
 .layout:has(.dg116) .panel .stats{grid-template-columns:repeat(2,minmax(0,1fr));min-width:0}
 .layout:has(.dg116) .panel .stat,.layout:has(.dg116) .panel .spec{min-width:0;max-width:100%;box-sizing:border-box}
 .layout:has(.dg116) .panel .spec>*{min-width:0;white-space:normal;overflow-wrap:anywhere}
 .layout:has(.dg116) .panel .heading{flex-wrap:wrap;min-width:0}
 .layout:has(.dg116) .panel button{max-width:100%;white-space:normal}
 .layout:has(.dg116) .scene-demo,.layout:has(.dg116) .storyBtns14{grid-template-columns:repeat(2,minmax(0,1fr));width:100%;min-width:0;max-width:100%;box-sizing:border-box}
 .layout:has(.dg116) .scene-demo>*,.layout:has(.dg116) .storyBtns14>*,.layout:has(.dg116) #storyControls14{min-width:0;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}
 .layout:has(.dg116) .panel :is(details,summary,select,input,button,label,small){min-width:0;max-width:100%;box-sizing:border-box}
 .layout:has(.dg116) .panel .settings{flex-wrap:wrap}
 @media(max-width:350px){.layout:has(.dg116) .scene-demo,.layout:has(.dg116) .storyBtns14{grid-template-columns:minmax(0,1fr)}}

 .layout:has(.dg116) .settings{min-width:0;overflow-wrap:anywhere}
 .layout:has(.dg116) .settings>*{min-width:0;max-width:100%;box-sizing:border-box}
 #dg116settings{max-width:100%;box-sizing:border-box}
 }
 @media(prefers-reduced-motion:reduce){.dg116 *, .dg116 *:before,.dg116 *:after{transition:none!important}.dg-mech{display:none!important}}
 .dg116[data-dg-muted] .dg-mech{display:none!important}.dg116[data-dg-muted] .dg-rail i{box-shadow:none!important;opacity:.4!important}
 `;
 css.textContent+=String.raw`
.dg-mech.on[data-kind=drop] .dg-drop,.dg-mech.on[data-kind=sudden] .dg-drop,.dg-mech.on[data-kind=rush] .dg-drop,.dg-mech.on[data-kind=dream] .dg-drop{animation:dgFall .85s both;transform:translateY(9%)}
@keyframes dgFall{0%{transform:translateY(-125%)}32%{transform:translateY(17%)}42%{transform:translateY(4%)}54%,100%{transform:translateY(9%)}}
.dg-mech.on[data-kind=shoe] .dg-drop{animation:dgShoe .8s both;transform:translateY(9%)}
@keyframes dgShoe{0%{transform:translateY(9%) rotate(-140deg) scale(.5)}65%{transform:translateY(9%) rotate(8deg) scale(1.15)}100%{transform:translateY(9%) rotate(0) scale(1)}}
.dg-mech.on[data-kind=shoe] .dg-half-left{animation:dgLeft .65s both}.dg-mech.on[data-kind=shoe] .dg-half-right{animation:dgRight .65s both}
@keyframes dgLeft{from{transform:translateX(-145px) rotate(-25deg)}to{transform:none}}@keyframes dgRight{from{transform:translateX(145px) rotate(25deg)}to{transform:none}}
.dg-mech.on[data-kind=sudden]{background:#000;animation:dgReveal .95s both}
@keyframes dgReveal{0%,22%{background:#000}65%,100%{background:transparent}}
.dg-mech.on[data-kind=sudden] .dg-drop{animation-delay:.23s}
.dg116[data-dg-active] .dg-rail i{animation:dgPulse 1s ease-in-out both;animation-delay:calc(var(--dg-i)*55ms)}
@keyframes dgPulse{0%,100%{opacity:.65}45%{opacity:1;box-shadow:0 0 15px var(--dg-light)}}
.dg116[data-dg-active=rainbow] .dg-rail i{background:hsl(calc(var(--dg-i)*45deg),85%,65%);box-shadow:0 0 9px hsl(calc(var(--dg-i)*45deg),85%,65%);animation:dgRainbow 1.8s linear both}
@keyframes dgRainbow{to{filter:hue-rotate(360deg)}}
.dg116[data-dg-active] .push:not(:disabled){animation:dgPush .65s ease-in-out infinite alternate;outline:2px solid var(--dg-light)}
@keyframes dgPush{to{box-shadow:0 4px 0 #352711,0 0 18px var(--dg-light),inset 0 0 10px #fff;transform:translateX(1px)}}
.dg116[data-dg-active=rush] .dg-drop{filter:drop-shadow(0 0 9px #ff5722)}
.dg116[data-dg-active=dream] .dg-drop{filter:drop-shadow(0 0 13px #fff5cc)}
@media(prefers-reduced-motion:reduce){.dg116 *{animation:none!important}}

.dg116[data-dg-push] .push{animation:dgPushStrike .42s ease-out both;outline:2px solid #ffdf9a;box-shadow:0 0 16px #ffcf68,inset 0 0 10px #fff}
.dg116[data-dg-push] .dg-rail i{background:#ffe0a0;box-shadow:0 0 10px #ffe0a0;opacity:1;transition:none;animation:none}
@keyframes dgPushStrike{0%{transform:translateY(3px)}15%{transform:translate(-2px,1px)}30%{transform:translate(2px,0)}45%{transform:translate(-1px,0)}65%,100%{transform:none}}
@media(prefers-reduced-motion:reduce){.dg116[data-dg-push] .push{animation:none!important}}
`;document.head.append(css);
 for(const side of ['left','right']){const rail=document.createElement('div');rail.className='dg-rail '+side;rail.setAttribute('aria-hidden','true');rail.innerHTML=Array.from({length:8},(_,i)=>'<i style="--dg-i:'+i+'"></i>').join('');cab.append(rail);}
 const mech=document.createElement('div');mech.className='dg-mech';mech.setAttribute('aria-hidden','true');mech.innerHTML='<div class="dg-door left"></div><div class="dg-door right"></div><div class="dg-gateword">DREAM GATE</div><div class="dg-drop"><svg viewBox="0 0 340 130" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dg116gold" x2="0.15" y2="1"><stop stop-color="#fff1ba"/><stop offset=".24" stop-color="#b37b24"/><stop offset=".47" stop-color="#ffe9a0"/><stop offset=".72" stop-color="#8b5817"/><stop offset="1" stop-color="#eac16b"/></linearGradient></defs><g class="dg-logo"><path d="M18 35 66 12H274L322 35 310 95 170 121 30 95Z" fill="#10291d" stroke="url(#dg116gold)" stroke-width="9"/><path d="m133 20-8-17 26 12 19-15 19 15 26-12-8 17z" fill="url(#dg116gold)" stroke="#f9deb0"/><text x="170" y="68" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="bold" fill="#fff1bd" stroke="#704510" stroke-width=".7">DREAM</text><text x="170" y="96" text-anchor="middle" font-family="Georgia,serif" font-size="29" font-weight="bold" fill="url(#dg116gold)">DERBY</text></g><g class="dg-shoe"><path d="M112 9 140 27Q100 95 170 102Q240 95 200 27L228 9Q285 112 170 126Q55 112 112 9Z" fill="url(#dg116gold)" stroke="#fff0b4" stroke-width="4"/><g fill="#241a12" stroke="#f1d69b"><circle cx="119" cy="44" r="5"/><circle cx="117" cy="70" r="5"/><circle cx="136" cy="96" r="5"/><circle cx="204" cy="96" r="5"/><circle cx="223" cy="70" r="5"/><circle cx="221" cy="44" r="5"/></g></g></svg></div>';
 const shoe=mech.querySelector('.dg-shoe'),svg=mech.querySelector('svg'),ns='http://www.w3.org/2000/svg';
for(const [side,x] of [['left',0],['right',170]]){const clip=document.createElementNS(ns,'clipPath');clip.id='dg116clip-'+side;const rect=document.createElementNS(ns,'rect');rect.setAttribute('x',x);rect.setAttribute('width',170);rect.setAttribute('height',130);clip.append(rect);svg.querySelector('defs').append(clip);const g=document.createElementNS(ns,'g');g.setAttribute('class','dg-half-'+side);const inner=document.createElementNS(ns,'g');inner.setAttribute('clip-path','url(#'+clip.id+')');for(const child of Array.from(shoe.children))inner.append(child.cloneNode(true));g.append(inner);shoe.parentNode.insertBefore(g,shoe);g.classList.add('dg-shoe');}shoe.remove();
lcd.append(mech);
 const settings=document.createElement('div');settings.id='dg116settings';settings.innerHTML='<b>DREAM GATE　筐体設定</b><label><input type="checkbox" id="dg116enabled" checked> 役物・筐体発光</label><small>画面演出の確認（抽選なし）</small><div><button type="button" data-dg="drop">ロゴ落下</button><button type="button" data-dg="gate">ゲート開閉</button><button type="button" data-dg="shoe">黄金蹄鉄</button><button type="button" data-dg="frame">枠発光</button><button type="button" data-dg="sudden">突発演出</button><button type="button" data-dg="rainbow">虹色</button><button type="button" data-dg="rush">通常RUSH</button><button type="button" data-dg="dream">ドリームRUSH</button></div>';
 $('dd111Preview').after(settings);
 const enabled=$('dg116enabled'),reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 try{enabled.checked=localStorage.getItem('dg116-enabled')!=='off';}catch{}
 let timer=null,trace=[],serial=0,kind='',lastAt=0;
 const color={drop:'#d2b96a',gate:'#87b9a4',shoe:'#e8c96f',frame:'#e9d8a5',sudden:'#ffc454',rainbow:'#c9b3ff',rush:'#ff7847',dream:'#fff2cc'};
 const ambient=()=>{let c=({normal:'#65b68e',rush:'#c6a66a',upper:'#b4a2db',time:'#76a9d4'})[state.mode]||'#65b68e';if(state.mode==='normal'&&Number(stageId)===4)c='#809fcd';if(state.mode==='normal'&&lcd.dataset.dgWander)c=({rush:'#c6a66a',special:'#d5c5f8',world:'#82b7e8'})[lcd.dataset.dgWander]||c;cab.style.setProperty('--dg-light',c)};
 // Original synthesized cabinet foley, isolated from game RNG and music.
 let mechAudio=null,mechBus=null,noiseBuffer=null,audioTrace=[],audioNodes=[];
 const mechVolume=document.createElement('label');
 mechVolume.innerHTML='役物音量 <input id="dg116volume" type="range" min="0" max="100" value="45"> <output>45%</output>';
 settings.append(mechVolume);
 const volume=mechVolume.querySelector('input'),volumeLabel=mechVolume.querySelector('output');
 try{const v=localStorage.getItem('dg116-volume');if(v!==null&&Number.isFinite(+v))volume.value=String(Math.max(0,Math.min(100,+v)));}catch{}
 function updateVolume(){volumeLabel.value=volume.value+'%';if(mechBus&&mechAudio)mechBus.gain.setTargetAtTime(Number(volume.value)/100*.32,mechAudio.currentTime,.025);}
 volume.addEventListener('input',()=>{updateVolume();try{localStorage.setItem('dg116-volume',volume.value)}catch{}});
 updateVolume();
 function stopFoley(){for(const n of audioNodes){try{n.stop()}catch{}try{n.disconnect()}catch{}}audioNodes=[];}
 function unlockFoley(){if(!$('sound').checked||!enabled.checked||reduced())return;try{
  if(!mechAudio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;mechAudio=new AC();mechBus=mechAudio.createGain();const limiter=mechAudio.createDynamicsCompressor();limiter.threshold.value=-16;limiter.ratio.value=8;limiter.attack.value=.003;limiter.release.value=.12;mechBus.connect(limiter);limiter.connect(mechAudio.destination);updateVolume();
   noiseBuffer=mechAudio.createBuffer(1,Math.ceil(mechAudio.sampleRate*1.2),mechAudio.sampleRate);const data=noiseBuffer.getChannelData(0);let seed=3917;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/2147483648-1;}}
  if(mechAudio.state==='suspended')mechAudio.resume().catch(()=>{});
 }catch{}}
 document.addEventListener('pointerdown',unlockFoley,{passive:true});document.addEventListener('keydown',unlockFoley);
 $('sound').addEventListener('change',()=>{if(!$('sound').checked)stopFoley();else unlockFoley()});
 function foley(k){if(!$('sound').checked||!enabled.checked||reduced()||!mechAudio||!mechBus||Number(volume.value)===0)return false;
  const ac=mechAudio,t=ac.currentTime+.015;
  function layer(label,offset,dur,amp,from,to,type='triangle',noise=false,q=.8){
   const start=t+offset,end=start+dur,g=ac.createGain(),src=noise?ac.createBufferSource():ac.createOscillator(),filter=ac.createBiquadFilter();
   if(noise){src.buffer=noiseBuffer;filter.type='bandpass';filter.Q.value=q;filter.frequency.setValueAtTime(from,start);filter.frequency.exponentialRampToValueAtTime(to,end);}
   else{src.type=type;src.frequency.setValueAtTime(from,start);src.frequency.exponentialRampToValueAtTime(to,end);filter.type='lowpass';filter.frequency.value=2400;}
   g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(amp,start+Math.min(.012,dur/4));g.gain.exponentialRampToValueAtTime(.0001,end);
   src.connect(filter);filter.connect(g);g.connect(mechBus);audioNodes.push(src);src.onended=()=>{audioNodes=audioNodes.filter(n=>n!==src);src.disconnect();filter.disconnect();g.disconnect();};
   src.start(start);src.stop(end+.01);audioTrace.push({k,label,offset,dur});if(audioTrace.length>160)audioTrace.shift();
  }
  function motor(o,d){layer('motor',o,d,.16,95,185,'sawtooth');layer('gear',o,d,.23,1450,620,'triangle',true,3);layer('drive',o,d,.12,210,110,'square');}
  function lock(o){layer('metal-lock',o,.12,.35,2300,950,'triangle',true,2);layer('metal-ring',o,.24,.13,780,550,'triangle');}
  function impact(o){layer('impact-sub',o,.32,.55,94,37,'sine');layer('impact-body',o,.20,.28,180,65,'triangle');layer('steel-impact',o,.18,.40,1900,310,'triangle',true,.9);lock(o+.045);}
  if(k==='drop'||k==='sudden'||k==='rush'||k==='dream'){const o=k==='sudden'?.23:0;motor(o,.24);impact(o+.272);motor(o+.94,.24);}
  else if(k==='shoe'){motor(0,.48);lock(.52);impact(.64);}
  else if(k==='gate'){motor(0,.23);lock(.28);motor(.94,.24);}
  else if(k==='push'){layer('push-clunk',0,.13,.32,165,65,'triangle');layer('push-metal',0,.09,.24,1700,420,'triangle',true,1.4);layer('push-buzz',.035,.20,.12,82,68,'square');lock(.21);}
  else if(k==='rainbow'){for(let i=0;i<4;i++)layer('chime',i*.12,.35,.10,440*Math.pow(2,i/4),440*Math.pow(2,i/4),'sine');}
  return true;
 }
 let pushTimer=null,pushCount=0,pushTrace=[],lastPush=0;
 function clearPush(){clearTimeout(pushTimer);pushTimer=null;delete cab.dataset.dgPush;}
 function pushFeedback(preview=false){if(!enabled.checked||reduced()||document.hidden)return false;const now=performance.now();if(now-lastPush<180)return false;lastPush=now;clearPush();void cab.offsetWidth;cab.dataset.dgPush='on';pushCount++;pushTrace.push({preview,mode:state.mode});if(pushTrace.length>120)pushTrace.shift();pushTimer=setTimeout(clearPush,450);try{unlockFoley();foley('push')}catch{}return true;}
 // Capture only an accepted, enabled control click; never intercept or resolve the game input.
 cab.addEventListener('click',e=>{const b=e.target.closest?.('.push');if(b&&!b.disabled&&b.getAttribute('aria-disabled')!=='true'&&e.isTrusted)pushFeedback();},true);
 const pushPreview=document.createElement('button');pushPreview.type='button';pushPreview.id='dg116pushPreview';pushPreview.textContent='PUSH 動作確認';pushPreview.onclick=()=>{if(!busy&&!bonus&&!demoActive)pushFeedback(true)};settings.append(pushPreview);
 function clear(){clearPush();stopFoley();clearTimeout(timer);timer=null;mech.classList.remove('on');delete mech.dataset.kind;delete cab.dataset.dgActive;kind='';ambient();}
 function sync(){cab.toggleAttribute('data-dg-muted',!enabled.checked||reduced());if(!enabled.checked||reduced())clear();}
 enabled.onchange=()=>{try{localStorage.setItem('dg116-enabled',enabled.checked?'on':'off')}catch{}sync()};
 function effect(k,preview=false){
  if(!enabled.checked||reduced()||!Object.hasOwn(color,k))return false;
  if(!preview&&$('dd115Select')&&!$('dd115Select').hidden)return false;
  if(!preview&&performance.now()-lastAt<500)return false;
  clear();lastAt=performance.now();kind=k;const id=++serial;
  cab.dataset.dgActive=k;cab.style.setProperty('--dg-light',color[k]);
  mech.dataset.kind=k;if(k!=='frame'&&k!=='rainbow'){void mech.offsetWidth;mech.classList.add('on');}
  trace.push({k,preview});if(trace.length>120)trace.shift();
  if(k!=='frame'&&$('sound').checked)try{unlockFoley();if(!foley(k)&&Number(volume.value)>0)sound([85,120,210]);}catch{}
  timer=setTimeout(()=>{if(id!==serial)return;mech.classList.remove('on');timer=setTimeout(clear,300);},k==='rainbow'?1850:k==='frame'?1000:k==='sudden'?1250:1050);
  return true;
 }
 settings.querySelectorAll('button[data-dg]').forEach(b=>b.onclick=()=>{if(!busy&&!bonus&&!demoActive)effect(b.dataset.dg,true)});
 // Isolated interaction preview: fixed time budget and no game-state or RNG writes.
 const reachPreview=document.createElement('button');reachPreview.type='button';reachPreview.id='dg116reachPreview';reachPreview.textContent='三段階リーチ 動作確認';settings.append(reachPreview);
 const reachPanel=document.createElement('div');reachPanel.id='dg116reachPanel';reachPanel.hidden=true;reachPanel.setAttribute('role','group');reachPanel.setAttribute('aria-label','参加型リーチのプレビュー');reachPanel.innerHTML='<div class="dg-reach-label" aria-live="polite"></div><progress max="100" value="0"></progress><button type="button" class="dg-reach-input">PUSH</button><button type="button" class="dg-reach-cancel">終了</button><small>演出確認専用・抽選なし</small>';lcd.append(reachPanel);
 const reachStyle=document.createElement('style');reachStyle.textContent='#dg116reachPanel{position:absolute;inset:8% 4% 23%;z-index:35;box-sizing:border-box;border:2px solid #ddba71;border-radius:8px;background:linear-gradient(135deg,#111b15,#493510);color:#fff3c8;display:grid;align-content:center;justify-items:center;gap:5px;padding:6px;text-align:center}#dg116reachPanel[hidden]{display:none}#dg116reachPanel progress{width:85%;accent-color:#e9b849}#dg116reachPanel button{touch-action:none;max-width:100%;padding:5px 14px}#dg116reachPanel .dg-reach-label{font-weight:bold;font-size:clamp(11px,4cqw,22px)}';document.head.append(reachStyle);
 const reachInput=reachPanel.querySelector('.dg-reach-input'),reachLabel=reachPanel.querySelector('.dg-reach-label'),reachMeter=reachPanel.querySelector('progress');let reachPhase=-1,reachTimer=null,reachTick=null,reachHeld=false,reachProgress=0,reachTrace=[],reachStarted=0,reachLive=false,reachDone=null,reachLiveTrace=[];
 const reachNames=['連打でゲートを開け！','長押しで蹄鉄を充填！','一撃 PUSH！'];const reachDuration=[2800,2800,2200];
 function stopReach(){clearTimeout(reachTimer);clearInterval(reachTick);reachTimer=reachTick=null;reachPhase=-1;reachHeld=false;reachPanel.hidden=true;const done=reachDone;reachDone=null;reachLive=false;done?.();}
 function reachNext(){clearTimeout(reachTimer);clearInterval(reachTick);reachHeld=false;reachPhase++;reachProgress=0;reachMeter.value=0;
  if(reachPhase>=3){const live=reachLive;stopReach();effect('gate',!live);return;}
  reachStarted=performance.now();if(reachLive){reachLiveTrace.push({spin:state.spins,phase:reachPhase,mode:state.mode});if(reachLiveTrace.length>120)reachLiveTrace.shift();}else reachTrace.push(reachPhase);if(reachTrace.length>90)reachTrace.shift();reachLabel.textContent=reachNames[reachPhase];reachInput.textContent=reachPhase===0?'連打 PUSH':reachPhase===1?'長押し PUSH':'一撃 PUSH';
  reachTimer=setTimeout(reachNext,reachDuration[reachPhase]*(reachLive?Math.max(.3,Math.min(1,Number($('speed').value)||1)):1));reachTick=setInterval(()=>{if(!enabled.checked||document.hidden||bonus||demoActive||(!reachLive&&busy)){stopReach();return;}if(reachPhase===1&&reachHeld)reachProgress=Math.min(100,reachProgress+5);reachMeter.value=reachProgress;},80);
 }
 reachPreview.onclick=()=>{if(busy||bonus||demoActive||!enabled.checked||reduced())return;stopReach();reachPanel.querySelector('small').textContent='演出確認専用・抽選なし';reachPanel.hidden=false;reachNext();};
 function liveReach(){if(!enabled.checked||reduced()||document.hidden||demoActive)return Promise.resolve();stopReach();return new Promise(resolve=>{reachDone=resolve;reachLive=true;reachPanel.querySelector('small').textContent='操作しなくても進行します';reachPanel.hidden=false;reachNext();});}
 reachInput.addEventListener('click',()=>{if(reachPhase===0){reachProgress=Math.min(100,reachProgress+14);reachMeter.value=reachProgress;pushFeedback(!reachLive);}else if(reachPhase===2){reachProgress=100;reachMeter.value=100;pushFeedback(!reachLive);}});
 reachInput.addEventListener('pointerdown',e=>{if(reachPhase===1){reachHeld=true;try{reachInput.setPointerCapture(e.pointerId)}catch{}}});
 for(const event of ['pointerup','pointercancel','lostpointercapture','blur'])reachInput.addEventListener(event,()=>{reachHeld=false});
 reachInput.addEventListener('keydown',e=>{if(reachPhase===1&&[' ','Enter'].includes(e.key))reachHeld=true;});reachInput.addEventListener('keyup',()=>{reachHeld=false});
 reachPanel.querySelector('.dg-reach-cancel').onclick=stopReach;enabled.addEventListener('change',()=>{if(!enabled.checked)stopReach()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReach()});
 // Only observe already selected presentation states, never roll or modify outcomes.
 const oldHeat=setHeat;
 setHeat=function(l){const r=oldHeat(l);if(l>=4)effect('frame');return r};
 const oldFx=fx08;
 fx08=function(style,...args){const k=/dreamrush|upperintro/i.test(style)?'dream':/rushintro/i.test(style)?'rush':/sudden/i.test(style)?'sudden':/rainbow|premium/i.test(style)?'rainbow':/gate|next/i.test(style)?'gate':/reviv|upgrade/i.test(style)?'shoe':null;if(k)effect(k);return oldFx(style,...args)};
 const oldClean=clean;clean=function(...args){clear();return oldClean(...args)};
 const obs=new MutationObserver(records=>{
  for(const r of records){const e=r.target;if(e===lcd&&r.attributeName==='class'&&lcd.classList.contains('win')&&!((r.oldValue||'').split(' ').includes('win')))effect('shoe');}
 });
 obs.observe(lcd,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
 // Legacy pseudo sequence can display its own title; avoid covering it with a second overlay.
 const oldNext=next08;
 next08=function(...args){effect('drop');return oldNext(...args)};
 setInterval(()=>{if(!kind)ambient();if((document.hidden||!enabled.checked)&&kind)clear()},250);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()});
 // A transient visual detour, not a new lottery mode. Crypto entropy is isolated from the game RNG.
 const wanderRoutes=['rush','special','world'],wanderTitles={rush:'DREAM RUSH / 国内G1決戦',special:'SPECIAL RUSH / 白馬伝説',world:'WORLD RUSH / 海外遠征'};
 const wanderWins={rush:['夢への招待状','国内の強豪が集結'],special:['伝説の白馬との邂逅','ミラクルの祝福'],world:['世界への挑戦状','夢の舞台は世界へ']};
 let wander=null,wanderTrace=[],wanderLastSpin=-1,wanderSpin=-1,wanderRoute=null;
 function wanderNote(event){wanderTrace.push(event);if(wanderTrace.length>100)wanderTrace.shift();}
 function endWander(reason){if(wander)wanderNote({event:'exit',route:wander.route,reason,spin:state.spins});wander=null;delete lcd.dataset.dgWander;}
 function entropy(){try{return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296}catch{return 1}}
 const originalChooseStage=chooseStage;
 chooseStage=function(demo,...args){
  const before=stageId,result=originalChooseStage.call(this,demo,...args);
  if(demo||demoActive||state.mode!=='normal'||!enabled.checked||reduced()){endWander('inactive');wanderRoute=null;return result;}
  if(lcd.dataset.rare){endWander('existing-rare');wanderRoute=null;return result;}
  const spin=state.spins;
  if(spin!==wanderLastSpin){
   wanderLastSpin=spin;
   if(wander&&wander.remaining===0)endWander('expired');
   if(!wander&&before!==stageId&&entropy()<.004){const route=wanderRoutes[Math.min(2,Math.floor(entropy()*3))];wander={route,remaining:2+Math.min(3,Math.floor(entropy()*4))};wanderNote({event:'enter',route,duration:wander.remaining,spin});}
   if(wander){wander.remaining--;wanderSpin=spin;wanderRoute=wander.route;}
   else{wanderSpin=-1;wanderRoute=null;}
  }
  if(wander&&wanderSpin===spin){
   const route=wander.route,entry=stage10[route]?.[Math.floor(Math.max(0,spin-1)/3)%stage10[route].length];
   lcd.dataset.dgWander=route;
   if(entry){const src=typeof scenery11!=='undefined'&&scenery11[entry[0]]||B[entry[2]];if(src)$('bg').style.backgroundImage="url('"+src+"')";}
   $('stage').textContent='特別 / '+wanderTitles[route];if(!kind)ambient();
  }
  return result;
 };
 enabled.addEventListener('change',()=>{if(!enabled.checked&&wander){endWander('disabled');wanderRoute=null;if(state.mode==='normal'&&!lcd.dataset.rare){$('bg').style.backgroundImage="url('"+B[stageId]+"')";$('stage').textContent=stages[stageId]+'ステージ';}}});
 // Route-specific cinematic lead-in for real normal-mode reaches during a detour.
 const wanderReachInfo={rush:{title:'国内G1 招待競走',sub:'夢の舞台へ、最後の直線',cue:'battle10'},special:{title:'白馬伝説リーチ',sub:'静寂を破る白い影',cue:'specialBattle10'},world:{title:'世界遠征リーチ',sub:'国境を越えた挑戦',cue:'world10'}};
 const baseWanderRace=race;
 race=async function(n,hit,kind,plan,...rest){
  const route=wanderSpin===state.spins&&state.mode==='normal'&&!demoActive&&enabled.checked&&!reduced()?wanderRoute:null;
  if(!Object.hasOwn(wanderReachInfo,route)){if(!demoActive&&state.mode==='normal'&&Number(plan?.level)>=4&&state.spins%3===0)await liveReach();return baseWanderRace.call(this,n,hit,kind,plan,...rest);}
  const info=wanderReachInfo[route],entry=stage10[route]?.[Math.floor(Math.max(0,state.spins-1)/3)%stage10[route].length],oldCue=musicCue09;
  wanderNote({event:'reach',route,spin:state.spins,hit:!!hit});
  try{
   musicCue09=info.cue;
   await shot10({shot:'land',bg:entry?.[2]??stageId,route,tag:'SPECIAL STAGE / REACH',title:info.title,sub:info.sub,n},1050);
  }finally{movieOff10();musicCue09=oldCue;}
  await liveReach();return baseWanderRace.call(this,n,hit,info.title,plan,...rest);
 };
 // Bonus-only stage presentations: use the already resolved result, never a second lottery.
 const rareTitles={rain:['雨の決戦','雨雲を越えて、勝利の光'],sunset:['黄昏の競馬場','黄金の夕映え、栄光のゴール'],dawn:['夜明けの牧場','新しい朝、夢の始まり'],white:['白馬伝説','ミラクル、伝説の勝利']};
 const specialOverlay=document.createElement('div');specialOverlay.className='dg-special-entry';specialOverlay.hidden=true;specialOverlay.setAttribute('aria-hidden','true');specialOverlay.innerHTML='<strong></strong><span></span>';lcd.append(specialOverlay);
 const specialCss=document.createElement('style');specialCss.textContent='.dg-special-entry{position:absolute;inset:0 0 var(--hold09,20%);z-index:34;display:grid;align-content:center;justify-items:center;gap:8px;text-align:center;padding:8px;pointer-events:none;background:radial-gradient(ellipse,#68502bc9,#080d12ed);color:#fff0bc;text-shadow:0 2px 4px #000;animation:dgEntry .65s both}.dg-special-entry[hidden]{display:none}.dg-special-entry strong{font-size:clamp(15px,6cqw,34px)}.dg-special-entry span{font-size:clamp(10px,3cqw,18px)}.dg-special-entry[data-theme=rain]{background:linear-gradient(125deg,#123148eb,#536b7cce,#e8d59ec9)}.dg-special-entry[data-theme=sunset]{background:radial-gradient(ellipse,#b27336d9,#3c1c20f2)}.dg-special-entry[data-theme=dawn]{background:radial-gradient(ellipse at 50% 85%,#e9ce9bde,#304c69f0)}.dg-special-entry[data-theme=white]{background:radial-gradient(ellipse,#7e91a8e8,#1a263af2)}.dg-special-entry[data-theme=sudden]{background:radial-gradient(ellipse,#644719e0,#050505f5)}.dg-special-entry[data-theme=world]{background:radial-gradient(ellipse,#355579ea,#060c1bf5)}@keyframes dgEntry{from{opacity:0}to{opacity:1}}';document.head.append(specialCss);
 let specialTrace=[],pendingEntry=null;
 function rememberSpecial(event){specialTrace.push(event);if(specialTrace.length>120)specialTrace.shift();}
 async function specialCard(theme,title,sub,fx,preview=false){if(!enabled.checked||reduced()||document.hidden)return;specialOverlay.dataset.theme=theme;specialOverlay.querySelector('strong').textContent=title;specialOverlay.querySelector('span').textContent=sub;specialOverlay.hidden=false;effect(fx,preview);rememberSpecial({theme,title,preview});try{await sleep(1300)}finally{specialOverlay.hidden=true;}}
 // Extend the existing hit-only replay branch, rather than creating another result or lottery.
 const revivalScenes={
  rain:['rain','雨上がりの逆転','雨煙の向こうから、もう一度'],
  sunset:['sunset','黄昏の逆転劇','夕陽に浮かぶ最後の一完歩'],
  dawn:['dawn','夜明けの奇跡','新たな光がゴールを照らす'],
  white:['white','白馬の導き','ミラクル、再び'],
  rush:['sunset','夢の舞台へ、再び','国内G1・最後の追い込み'],
  special:['white','伝説は終わらない','白馬の奇跡'],
  world:['world','世界を駆ける逆転劇','海外遠征・最後の逆襲']
 };
 const baseReplayShot=shot10;
 shot10=async function(spec,...args){
  const key=state.mode==='normal'&&!demoActive&&busy?(lcd.dataset.rare||(wanderSpin===state.spins?wanderRoute:null)):null;
  const rev=Object.hasOwn(revivalScenes,key)&&spec?.tag==='RACE REPLAY'&&spec?.title==='届かなかったか…'?revivalScenes[key]:null;
  if(!rev)return baseReplayShot.call(this,spec,...args);
  const result=await baseReplayShot.call(this,{...spec,sub:'特別ステージ / 判定映像を確認'},...args);
  if(enabled.checked&&!reduced()&&!document.hidden){
   movieOff10();
   await specialCard(rev[0],rev[1],rev[2],'shoe');
   if(wanderSpin===state.spins&&wanderRoute===key)wanderNote({event:'revival',route:key,spin:state.spins});
  }
  return result;
 };
 const baseBonus=startBonus;
 startBonus=async function(total,d,...rest){
  pendingEntry=null;
  if(!demoActive&&roundOrigin10==='normal'&&d&&['rush','upper'].includes(d.next)){
   const rare=lcd.dataset.rare;
   if(wanderSpin===state.spins&&Object.hasOwn(wanderWins,wanderRoute)){const [title,sub]=wanderWins[wanderRoute];await specialCard(wanderRoute==='world'?'world':wanderRoute==='special'?'white':'sunset',title+' BONUS',sub,'shoe');wanderNote({event:'hit',route:wanderRoute,spin:state.spins});endWander('hit');wanderRoute=null;}
   if(Object.hasOwn(rareTitles,rare)){const [title,sub]=rareTitles[rare];await specialCard(rare,title+' BONUS',sub,'shoe');pendingEntry={theme:rare,next:d.next};}
   if(d.sudden)pendingEntry={theme:'sudden',next:d.next};
  }
  return baseBonus.call(this,total,d,...rest);
 };
 // A genuine transition into the existing world route, not a new lottery tier.
 function worldPromotion(old,next,streak,style){
  if(next!=='upper'||style==='world'||streak<9)return false;
  return old==='rush'||(old==='upper'&&streak===9);
 }
 const baseEntry=entry10;
 entry10=async function(n,next,old,...rest){
  const p=pendingEntry;pendingEntry=null;
  if(!demoActive&&old==='normal'&&p?.next===next){await specialCard(p.theme==='sudden'?'sudden':p.theme,'RUSH 突入',next==='upper'?'ドリームRUSHへ':'通常RUSHへ',next==='upper'?'dream':'sudden');}
  if(!demoActive&&worldPromotion(old,next,state.streak,$('rushStyle09').value)){
   await specialCard('world','WORLD RUSH 昇格','世界への挑戦状 / 海外遠征へ','dream');
  }else if(!demoActive&&old==='rush'&&next==='upper'&&route10(next)==='world'){
   await specialCard('world','WORLD DREAM RUSH','世界への挑戦','dream');
  }
  return baseEntry.call(this,n,next,old,...rest);
 };
 const specialPreview=document.createElement('div');
 for(const theme of [...Object.keys(rareTitles),'sudden','world']){const b=document.createElement('button');b.type='button';b.dataset.dgSpecial=theme;b.textContent=rareTitles[theme]?.[0]|| (theme==='world'?'WORLD 昇格':'突発RUSH');b.onclick=()=>{if(!busy&&!bonus&&!demoActive&&specialOverlay.hidden){const [title,sub]=rareTitles[theme]|| (theme==='world'?['WORLD DREAM RUSH','世界への挑戦']:['RUSH 突入','突然のゲート開放']);specialCard(theme,title,sub,theme==='world'?'dream':theme==='sudden'?'sudden':'shoe',true)}};specialPreview.append(b);}settings.append(specialPreview);
 enabled.addEventListener('change',()=>{if(!enabled.checked)specialOverlay.hidden=true});document.addEventListener('visibilitychange',()=>{if(document.hidden)specialOverlay.hidden=true});
 // Observe completed game transitions independently of legacy cosmetic style names.
 let previousMode=state.mode,previousHits=Number(state.hits)||0,gameTrace=[];
 setInterval(()=>{const mode=state.mode,hits=Number(state.hits)||0;
  if(hits>previousHits){gameTrace.push({event:'hit',mode,hits});if(!kind)effect('shoe');}
  if(mode!==previousMode&&(mode==='rush'||mode==='upper')){gameTrace.push({event:'rush-entry',mode,hits});effect(mode==='upper'?'dream':'rush');}
  previousMode=mode;previousHits=hits;if(gameTrace.length>120)gameTrace.splice(0,gameTrace.length-120);
 },100);
 sync();ambient();
 window.DD116Info=()=>({kind,enabled:enabled.checked,trace:trace.slice(),active:mech.classList.contains('on'),push:{count:pushCount,active:cab.hasAttribute('data-dg-push'),trace:pushTrace.slice()},gameTrace:gameTrace.slice(),world:{route:route10(state.mode),promotionEligible:worldPromotion('upper','upper',state.streak,$('rushStyle09').value)},wander:{route:wander?.route||null,remaining:wander?.remaining||0,trace:wanderTrace.slice()},special:{active:!specialOverlay.hidden,trace:specialTrace.slice()},reach:{phase:reachPhase,progress:reachProgress,trace:reachTrace.slice(),live:reachLive,liveTrace:reachLiveTrace.slice()},audio:{state:mechAudio?.state||'uninitialized',volume:Number(volume.value),nodes:audioNodes.length,trace:audioTrace.slice()}});
})();
