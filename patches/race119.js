/* Original Dream Derby race direction, v1.19. Existing outcomes and timings are
   inputs, not redrawn here; no modifications to hold, odds, bonus or physics. */
(()=>{
 const movie=$('movie10'),track=$('race'),hud=$('raceHud');
 if(!movie||!track||!hud)return;
 const plate='assets/race119_homestretch.webp',hero=$('mhorse10'),rival=$('mrival10');
 const warm=new Image();warm.src=plate;
 // PUSH becomes available inside waitPush without calling update(). Keep the v1.18 quick button synchronized, even with no balls in flight.
 const quickPush=$('dd118Push'),physicalPush=$('push');
 if(quickPush&&physicalPush){const mirror=()=>{quickPush.disabled=physicalPush.disabled;};new MutationObserver(mirror).observe(physicalPush,{attributes:true,attributeFilter:['disabled']});mirror();}
 const mk=(tag,cls,parent)=>{const e=document.createElement(tag);e.className=cls;parent.append(e);return e;};
 const rails=mk('div','dd119-parallax',movie);rails.setAttribute('aria-hidden','true');
 const goal=mk('div','dd119-goal',movie);goal.setAttribute('aria-hidden','true');
 const namesPanel=mk('div','dd119-lineup',movie);namesPanel.setAttribute('aria-hidden','true');
 const chips=[mk('span','dd119-hero-chip',namesPanel),mk('span','dd119-rival-chip',namesPanel)];
 const trace=[];let current=null,serial=0,activeNodes=new Set(),raceBus=null,noise=null,audioEvents=[];
 const note=(e)=>{trace.push(e);if(trace.length>80)trace.shift();};
 const resetChip=()=>{delete movie.dataset.r119;delete movie.dataset.r119Motion;delete movie.dataset.r119Camera;hero.style.removeProperty('--r119x');hero.style.removeProperty('--r119y');rival.style.removeProperty('--r119x');rival.style.removeProperty('--r119y');};
 function stopAudio(){for(const n of activeNodes){try{n.stop()}catch{}}activeNodes.clear();}
 function toneEvent(kind,phase){
  stopAudio();
  const record={kind,phase,enabled:false};audioEvents.push(record);if(audioEvents.length>100)audioEvents.shift();
  if(!$('sound').checked||Number($('sfxVol').value)===0||!audioUnlocked09||document.hidden)return;
  try{
   audio??=new(window.AudioContext||window.webkitAudioContext)();
   if(audio.state==='suspended')audio.resume().catch(()=>{});
   if(!raceBus){raceBus=audio.createGain();raceBus.connect(sfxBus09());}
   const level=Number($('sfxVol').value)/100;raceBus.gain.setValueAtTime(level*.26,audio.currentTime);
   if(!noise){noise=audio.createBuffer(1,Math.round(audio.sampleRate*.1),audio.sampleRate);const data=noise.getChannelData(0);let x=.351;for(let i=0;i<data.length;i++){x=(x*16807)%1;data[i]=(x*2-1)*(1-i/data.length);}}
   const now=audio.currentTime+.025, speed=Math.max(.45,Number($('speed').value)||1);
   const register=n=>{activeNodes.add(n);n.onended=()=>activeNodes.delete(n);};
   function knock(t,f,amp){const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.55,t+.075);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.095);o.connect(g);g.connect(raceBus);register(o);o.start(t);o.stop(t+.1);}
   function grit(t,f,amp){const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),g=audio.createGain();source.buffer=noise;filter.type='bandpass';filter.frequency.value=f;filter.Q.value=.8;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.085);source.connect(filter);filter.connect(g);g.connect(raceBus);register(source);source.start(t);source.stop(t+.095);}
   if(kind==='gate'){knock(now,156,.38);grit(now,2100,.18);knock(now+.07,98,.27);}
   else if(kind==='finish'){grit(now,2350,.15);knock(now+.025,180,.18);}
   else{const gap=(phase==='final'?.18:.24)*speed;const count=phase==='final'?8:6;for(let i=0;i<count;i++){const t=now+i*gap;knock(t,i%2?99:135,i%2?.19:.28);grit(t+.016,880,i%2?.12:.16);}}
   record.enabled=true;record.nodes=activeNodes.size;
  }catch(e){record.error=String(e);stopAudio();}
 }
 $('sound').addEventListener('change',()=>{if(!$('sound').checked)stopAudio();});
 $('sfxVol').addEventListener('input',()=>{if(raceBus)raceBus.gain.setValueAtTime(Number($('sfxVol').value)/100*.26,audio.currentTime);if(Number($('sfxVol').value)===0)stopAudio();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAudio();});
 window.addEventListener('pagehide',stopAudio);
  const phaseOf=o=>{if(o.shot==='finish'&&o.title==='写真判定')return 'photo';if(o.shot!=='race'||!Array.isArray(o.positions))return '';if(o.sub==='FINISH')return /同時|写真/.test(o.title)?'photo-cross':'finish';if(o.mark==='START')return 'start';if(/400/.test(o.mark||''))return 'corner';if(/200/.test(o.mark||''))return 'final';return '';};
 const setHorse=(el,n,path,x,y)=>{el.src=path;el.alt=n+' '+names[n];el.style.setProperty('--r119x',x+'%');el.style.setProperty('--r119y',y+'%');el.style.setProperty('--direction','1');};
 const show0=movieShow10;
 movieShow10=function(o){
  show0(o);resetChip();stopAudio();current=null;
  if(o.shot==='gate'){toneEvent('gate','gate');return;}
  const phase=phaseOf(o);if(!phase)return;
  const n=o.n||6,op=o.op||3,diff=Number(o.positions?.[0]??50)-Number(o.positions?.[1]??50),close=phase==='photo'||phase==='photo-cross',finish=phase==='finish'||close;
  const reduced=reduce12();movie.dataset.r119=phase;movie.dataset.r119Motion=reduced?'still':'moving';
  const route=o.route||'normal',routeTitle=sceneRoute11?.route===route?sceneRoute11.title:profile10?.route===route?profile10.title:o.tag||'競走';
  // Preserve individual world/special/night/dirt venue art. Use new plate for the daytime domestic homestretch only.
  if(['normal','rush'].includes(route)&&Number(o.bg)===3&&!/ダート/.test(routeTitle)&&phase!=='start'&&phase!=='corner')$('mback10').style.backgroundImage=`url('${plate}')`;
  let x1,x2,y1,y2,cam;
  if(phase==='start'){
   cam='rear';x1=36;x2=64;y1=diff>0?42:51;y2=diff>0?49:41;
   setHorse(hero,n,rear14[n],x1,y1);setHorse(rival,op,rear14[op],x2,y2);
  }else if(phase==='corner'){
   cam='angle';x1=diff>0?55:37;x2=diff>0?34:60;y1=54;y2=39;
   setHorse(hero,n,art15('backangle',n),x1,y1);setHorse(rival,op,art15('backangle',op),x2,y2);
  }else{
   cam='side';
   if(close){x1=70.1;x2=69.5;}
   else if(finish){x1=diff>0?72:43;x2=diff>0?43:72;}
   else{x1=Math.min(68,Math.max(34,52+diff*.9));x2=Math.min(72,Math.max(32,52-diff*.9));}
   y1=55;y2=36;
   const still=finish||reduced;
   setHorse(hero,n,(still?stillArt12:runArt12)[n],x1,y1);
   setHorse(rival,op,(still?stillArt12:runArt12)[op],x2,y2);
  }
  movie.dataset.r119Camera=cam;movie.style.setProperty('--r119-dur',Math.max(.12,.42*(Number($('speed').value)||1))+'s');
  $('camera12').textContent=phase==='start'?'後方カメラ':phase==='corner'?'コーナーカメラ':phase==='final'?'最終直線':phase==='photo'?'写真判定':'ゴール';
  // Identification is tied to the rendered character, including RUSH-selected heroes.
  chips[0].textContent=n+' '+names[n];chips[0].style.setProperty('--horse-color',colors13[n]);
  chips[1].textContent=op+' '+names[op];chips[1].style.setProperty('--horse-color',colors13[op]);
  $('mmark10').textContent=phase==='start'?'START':phase==='corner'?'残り400m':phase==='final'?'残り200m':phase==='photo'?'PHOTO':'FINISH';
  $('distance11').style.width=(phase==='start'?8:phase==='corner'?72:phase==='final'?90:100)+'%';
  current={phase,camera:cam,hero:n,rival:op,heroX:x1,rivalX:x2,route,reduced,photo:close,rank:phase==='finish'?(diff>0?'hero':'rival'):null};
  note({...current,serial:++serial});toneEvent(finish?'finish':'stride',phase);
 };
 const off0=movieOff10;movieOff10=function(){stopAudio();resetChip();current=null;return off0();};
 const oldHud=raceHud;
 raceHud=function(name,d){oldHud(name,d);const phase=d==='FINISH'?'finish':/200m/.test(d)?'final':/400m/.test(d)?'corner':/1000m/.test(d)?'middle':'start';
  track.dataset.r119=phase;track.dataset.r119Motion=reduce12()?'still':'moving';
  const src=stageId===4||$('lcd').dataset.rare?B[stageId]||B[3]:plate;
  track.style.setProperty('--r119-track',`url('${src}')`);
  hud.style.setProperty('--r119-progress',({start:7,middle:50,corner:78,final:90,finish:100}[phase])+'%');
  toneEvent(phase==='finish'?'finish':'stride',phase);
  note({phase,camera:'normal-track',serial:++serial});
 };
 const clean0=clean;clean=function(){stopAudio();resetChip();delete track.dataset.r119;current=null;return clean0();};
 // Keep reduction changes effective even if toggled mid-shot.
 const syncMotion=()=>{const reduced=reduce12();if(movie.dataset.r119){movie.dataset.r119Motion=reduced?'still':'moving';if(movie.dataset.r119==='final'&&current){hero.src=(reduced?stillArt12:runArt12)[current.hero];rival.src=(reduced?stillArt12:runArt12)[current.rival];}}if(track.dataset.r119)track.dataset.r119Motion=reduced?'still':'moving';};
 $('motion09').addEventListener('change',syncMotion);matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',syncMotion);
 // A short, deterministic exhibition reuses the same actual rendering path. No game records are touched.
 const panel=mk('div','dd119-preview',$('demoReach').parentElement);
 panel.innerHTML='<strong>レース映像鑑賞</strong><button type="button" id="dd119Win">勝利</button><button type="button" id="dd119Loss">惜敗</button>';
 const showcase=hit=>preview(async()=>{
  const n=chosen(),op=n===9?6:9,base={route:'normal',bg:3,n,op,tag:'G1 ドリームカップ'};
  try{
   await shot10({...base,shot:'gate',title:'ゲートイン',sub:'発走準備完了'},850);
   await shot10({...base,shot:'race',mark:'START',title:'スタート',sub:'各馬一斉に発走',positions:[23,38]},1400);
   await shot10({...base,shot:'race',mark:'残り400m',title:'最終コーナー',sub:'ライバルと並走',positions:[35,43]},1500);
   await shot10({...base,shot:'race',mark:'残り200m',title:'最終直線',sub:'ゴールまであとわずか',positions:[46,48]},1500);
   movieOff10();await waitPush();
   await shot10({...base,shot:'race',title:hit?'先頭でゴールイン':'わずかに届かず',sub:'FINISH',positions:hit?[60,45]:[42,61]},1450);
   await shot10({...base,shot:hit?'award':'versus',title:hit?'1着 '+names[n]:'惜敗 '+names[n],sub:'レース映像鑑賞'},1200);
  }finally{movieOff10();stopAudio();}
 });
 $('dd119Win').onclick=()=>showcase(true);$('dd119Loss').onclick=()=>showcase(false);
 const update0=update;update=function(){update0();$('dd119Win').disabled=$('dd119Loss').disabled=!available();};
 window.DD119RaceInfo=()=>({current:current?{...current}:null,trace:trace.slice(),audio:audioEvents.slice(),liveNodes:activeNodes.size,plate});
 update();
 const css=document.createElement('style');css.textContent=`
 #movie10[data-r119]{isolation:isolate;overflow:hidden;border:0}
 #movie10[data-r119] .mback{inset:-6%;z-index:-5;background-size:cover;background-position:50% 54%;filter:brightness(.93) saturate(1.04);animation:dd119Pan 3.8s ease-out both!important}
 #movie10[data-r119] .mshade{z-index:-1;background:linear-gradient(180deg,#050d16a8 0%,transparent 20%,transparent 65%,#020907da 92%);pointer-events:none}
 #movie10[data-r119] .mrail,#movie10[data-r119] .mframe,#movie10[data-r119] .mwipe{display:none!important}
 #movie10[data-r119] .mtop{top:3%;left:3%;right:3%;z-index:8;gap:4px;letter-spacing:0;font-size:clamp(8px,3.5cqw,14px)}
 #movie10[data-r119] .mtop span{background:#101e20d9;color:#fdf5dd;border:1px solid #b3c0ad;padding:2px 5px;border-radius:3px;white-space:nowrap}
 #movie10[data-r119] #mtag10{overflow:hidden;text-overflow:ellipsis;min-width:0;max-width:71%}
 #movie10[data-r119] #mmark10{flex-shrink:0;color:#fff2b3}
 #movie10[data-r119] #camera12{top:15%;left:3%;padding:1px 4px;border-left:2px solid #d7b365;background:#0b181be0;color:#f5f4e9;font-size:clamp(7px,2.7cqw,11px);z-index:8}
 #movie10[data-r119] .mbottom{z-index:8;top:auto;bottom:6%;left:3%;right:3%;padding:3px 1px 0;background:linear-gradient(90deg,transparent,#061613a6 15%,#061613a6 85%,transparent)}
 #movie10[data-r119] .mbottom strong{font-size:clamp(13px,6cqw,28px);line-height:1.12;color:#fff2c2;white-space:normal;word-break:normal}
 #movie10[data-r119] .mbottom small{font-size:clamp(8px,3.3cqw,14px);line-height:1.18;color:#fff;margin-top:2px}
 #movie10[data-r119] .distancebar11{z-index:10;left:3%;right:3%;bottom:2%;height:2px;opacity:.9}
 #movie10[data-r119] .distancebar11 i{background:linear-gradient(90deg,#68c89a,#ffe1a1)}
 #movie10[data-r119] .mhorse{object-fit:contain;position:absolute;left:var(--r119x)!important;top:var(--r119y)!important;width:45%!important;height:67%!important;transform:translate(-50%,-50%)!important;translate:0 0;scale:1 1!important;filter:drop-shadow(0px 6px 3px #091b13b0);animation:none!important;transition:none!important;z-index:4}
 #movie10[data-r119] .rival{width:41%!important;height:58%!important;opacity:1;z-index:3}
 #movie10[data-r119-camera=rear] .mhorse{height:59%!important;width:31%!important}
 #movie10[data-r119-camera=rear] .rival{height:54%!important;width:29%!important}
 #movie10[data-r119-camera=angle] .mhorse{height:64%!important;width:43%!important}
 #movie10[data-r119-camera=angle] .rival{height:54%!important;width:38%!important}
 #movie10[data-r119=final] .mhorse{width:50%!important;height:68%!important}
 #movie10[data-r119=final] .rival{width:44%!important;height:60%!important}
 #movie10[data-r119=finish] .mhorse,#movie10[data-r119=photo-cross] .mhorse,#movie10[data-r119=photo] .mhorse{width:35%!important;height:54%!important}
 #movie10[data-r119=finish] .rival,#movie10[data-r119=photo-cross] .rival,#movie10[data-r119=photo] .rival{width:32%!important;height:48%!important}
 #movie10[data-r119-motion=moving][data-r119-camera=rear] .mhorse,#movie10[data-r119-motion=moving][data-r119-camera=angle] .mhorse{animation:dd119Stride .48s ease-in-out infinite alternate!important}
 #movie10[data-r119-motion=moving][data-r119-camera=rear] .rival,#movie10[data-r119-motion=moving][data-r119-camera=angle] .rival{animation-delay:-.18s!important}
 #movie10[data-r119-motion=moving][data-r119=final] .mhorse{animation:dd119Chase .7s ease-out both!important}#movie10[data-r119-motion=moving][data-r119=final] .rival{animation:dd119Rival .7s ease-out both!important}
 #movie10[data-r119-motion=moving]:is([data-r119=finish],[data-r119=photo-cross]) .mhorse{animation:dd119Cross var(--r119-dur,.42s) ease-out both!important}
 #movie10[data-r119-motion=moving]:is([data-r119=finish],[data-r119=photo-cross]) .mbottom{animation:dd119Reveal .2s var(--r119-dur,.42s) both!important}
 .dd119-parallax,.dd119-goal,.dd119-lineup{display:none;pointer-events:none}
 #movie10[data-r119] .dd119-parallax{display:block;position:absolute;inset:49% -20% 14%;z-index:-2;background:linear-gradient(180deg,transparent,#03241c2e 60%,#07150c66),repeating-linear-gradient(175deg,transparent 0 13%,#d1eead35 14%,transparent 15% 21%);transform:skewX(-18deg);opacity:.5;animation:dd119Rails .82s linear infinite}
 #movie10[data-r119] .dd119-lineup{display:flex;justify-content:space-between;align-items:center;position:absolute;left:4%;right:4%;top:65%;gap:4px;z-index:6}
 .dd119-lineup span{padding:1px 4px;background:#0b171cda;color:#fff;border-left:3px solid var(--horse-color);font-size:clamp(7px,3.0cqw,12px);font-weight:750;white-space:nowrap;line-height:1.3}
 #movie10:is([data-r119=finish],[data-r119=photo-cross],[data-r119=photo]) .dd119-goal{display:block;position:absolute;top:20%;bottom:22%;left:86%;width:2.3%;z-index:5;border-inline:1px solid #fff5da;background:repeating-linear-gradient(180deg,#fff 0 10%,#17241e 10% 20%);box-shadow:0 0 0 1px #0009}
 #movie10[data-r119=photo] .dd119-goal{left:85%;background:#fff;height:auto}
 #movie10:is([data-r119=finish],[data-r119=photo-cross],[data-r119=photo])::after{display:none!important}
 #movie10:is([data-r119=finish],[data-r119=photo-cross],[data-r119=photo]) .mback,#movie10:is([data-r119=finish],[data-r119=photo-cross],[data-r119=photo]) .dd119-parallax{animation:none!important}
 #movie10[data-r119-motion=still] .mback,#movie10[data-r119-motion=still] .dd119-parallax{animation:none!important}
 .board .lcd #race[data-r119]{inset:18% 2% 28%;isolation:isolate;border:1px solid #c3cfa4;box-shadow:inset 0 0 16px #0008}
 #race[data-r119]::before{content:'';position:absolute;inset:-9%;background:var(--r119-track) center 59%/cover;z-index:0;animation:dd119Pan 4s ease-out both}
 #race[data-r119]::after{content:'';position:absolute;inset:55% -25% 0;background:repeating-linear-gradient(174deg,transparent 0 9%,#d4f0a92c 10%,transparent 11%);z-index:1;pointer-events:none;animation:dd119Rails .8s linear infinite}
 #race[data-r119-motion=still]::before,#race[data-r119-motion=still]::after,#race[data-r119=finish]::before,#race[data-r119=finish]::after{animation:none}
 #race[data-r119] .runner{height:60%;width:37%;translate:-50% 0;z-index:3}
 #race[data-r119] .runner:nth-of-type(2){top:0;z-index:3}#race[data-r119] .runner:nth-of-type(3){top:20%;z-index:4}#race[data-r119] .runner:nth-of-type(4){top:40%;z-index:5}
 #race[data-r119=start] .runner{width:27%}#race[data-r119=final] .runner{width:44%}#race[data-r119=finish] .runner{width:34%}
 #race[data-r119] .finish{right:12%;z-index:6;opacity:0}
 #race[data-r119=finish] .finish{opacity:1;background:repeating-linear-gradient(180deg,#fff 0 10%,#17241e 10% 20%);width:2.3%}
 #raceHud.on{padding:2px 5px;font-size:clamp(8px,3.3cqw,13px);top:12%;left:3%;right:3%;background:#081c18e0;position:absolute}
 #raceHud.on::after{content:'';position:absolute;bottom:0;left:0;width:var(--r119-progress,0%);height:2px;background:#f1d79a;transition:width .3s linear}
 .dd119-preview{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:5px}.dd119-preview strong{grid-column:1/-1;font-size:12px}
 @keyframes dd119Pan{from{transform:scale(1.04) translateX(2%)}to{transform:scale(1.15) translateX(-4%)}}
 @keyframes dd119Rails{from{background-position:0 0}to{background-position:-45px 0}}
 @keyframes dd119Stride{from{translate:0 1%}to{translate:0 -3%}}
 @keyframes dd119Chase{from{translate:-12% 0}to{translate:0 0}}@keyframes dd119Rival{from{translate:8% 0}to{translate:0 0}}
 @keyframes dd119Cross{from{translate:-38% 0}to{translate:0 0}}@keyframes dd119Reveal{from{opacity:0}to{opacity:1}}
 .side .spec span{white-space:nowrap}.side .spec b{text-align:right;overflow-wrap:normal;word-break:keep-all}
 @media(prefers-reduced-motion:reduce){#movie10[data-r119] *,#race[data-r119]::before,#race[data-r119]::after,#raceHud.on::after{animation:none!important;transition:none!important}}
 .motion09 #movie10[data-r119] *,.motion09 #race[data-r119]::before,.motion09 #race[data-r119]::after,.motion09 #raceHud.on::after{animation:none!important;transition:none!important}
 `;
 document.head.append(css);
})();
