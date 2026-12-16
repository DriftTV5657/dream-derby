/* Cinematic course direction. Uses the original race outcome and horse art.
   No RNG, wagering, paytable, hold, character-selection or state changes. */
(()=>{
 const movie=$('movie10'),track=$('race');if(!movie||!track)return;
 const fx=document.createElement('div');fx.className='dd122-coursefx';fx.setAttribute('aria-hidden','true');
 fx.innerHTML='<div class="dd122-distant"></div><div class="dd122-ground"></div><div class="dd122-nearrail"></div><i class="dd122-shadow hero"></i><i class="dd122-shadow rival"></i><i class="dd122-shadow extra0"></i><i class="dd122-shadow extra1"></i>';
 movie.append(fx);
 const field=document.createElement('div');field.className='dd122-field';field.setAttribute('aria-hidden','true');
 const pack=[0,1].map(i=>{const el=new Image();el.alt='';el.className='dd122-pack pack'+i;field.append(el);return el;});
 movie.append(field);
 const hud=document.createElement('div');hud.className='dd122-distance';hud.setAttribute('aria-hidden','true');
 hud.innerHTML='<i></i><i></i><i></i><i></i><i></i>';movie.append(hud);
 let extras=[],current=null;const history=[];let seq=0;
 const phaseIndex={start:0,middle:1,corner:2,final:3,finish:4,'photo-cross':4,photo:4};
 const mids=['','じっくり脚を温存','好位で折り合う','先頭でペースを作る','砂を蹴って好位を保つ','末脚をためて追走','先行勢を見ながら進む','流れに合わせて追走','後方で仕掛けを待つ','後方からじわりと進出'];
 const cleanScene=()=>{delete movie.dataset.dd122Scene;delete movie.dataset.dd122Surface;delete movie.dataset.dd122Motion;delete track.dataset.dd122Surface;extras=[];current=null;};
 const motion=()=>{const reduced=reduce12();if(current){movie.dataset.dd122Motion=reduced?'still':'moving';for(let i=0;i<extras.length;i++){const src=(reduced?stillArt12:runArt12)[extras[i]];if(!pack[i].src.endsWith(src))pack[i].src=src;}}};
 const show=movieShow10;
 movieShow10=function(o){
  cleanScene();
  if(o.shot==='race'&&o.mark==='残り1000m'&&Array.isArray(o.positions)){
   const g=DD120Character(o.n).gap,mid=(g[0]+g[1])/2;
   o={...o,positions:[50+mid/2,50-mid/2],sub:mids[o.n]||'各馬、折り合いをつけて追走'};
  }
  const result=show(o),q=DD119RaceInfo().current;if(!q)return result;
  const phase=q.phase,n=q.hero,op=q.rival;
  const venue=sceneRoute11?.route===q.route?sceneRoute11:profile10?.route===q.route?profile10:null;
  const rt=[venue?.title,venue?.distance,o.tag].filter(Boolean).join(' ');
  movie.dataset.dd122Scene=phase;movie.dataset.dd122Surface=/ダート|砂/.test(rt)||q.route==='normal'&&n===4&&/STORY REACH/.test(o.tag||'')?'dirt':'turf';
  // Put the turf line behind the field, not under the bottom caption. Keep the
  // same venue art; only the framing changes. The high-resolution domestic
  // plate has a wide turf foreground, so use it for the two side camera cuts.
  if(phase==='middle'&&['normal','rush'].includes(q.route)&&Number(o.bg)===3&&movie.dataset.dd122Surface==='turf'){
   $('mback10').style.backgroundImage="url('assets/race119_homestretch.webp')";
  }
  fx.style.setProperty('--dd122-hx',q.heroX+'%');fx.style.setProperty('--dd122-rx',q.rivalX+'%');
  const i=phaseIndex[phase];hud.style.setProperty('--dd122-prog',i);
  [...hud.children].forEach((e,j)=>e.dataset.step=j===i?'now':j<i?'past':'next');
  if(phase==='middle'){
   // A wider mid-race cut shows the field, not merely the hero/rival duel.
   extras=Array.from({length:9},(_,i)=>i+1).filter(x=>x!==n&&x!==op).sort((a,b)=>(a+n)%9-(b+n)%9).slice(0,2);
  }
  current={phase,camera:q.camera,n,op,route:q.route,surface:movie.dataset.dd122Surface,pack:extras.slice(),rank:q.rank,progress:i};
  history.push({...current,seq:++seq});if(history.length>120)history.shift();
  motion();return result;
 };
 // Insert only into an actual multi-shot race. Keep the original outcome and all
 // subsequent callbacks unmodified. Split the existing start duration; add 450msec
 // (at 1x) to give the mid-course cut time to read, not a prolonged new reach.
 const shot=shot10;
 shot10=async function(o,ms){
  if(o.shot!=='race'||o.mark!=='START'||!Array.isArray(o.positions))return shot(o,ms);
  const first=Math.min(ms,Math.max(780,Math.round(ms*.60)));
  await shot(o,first);
  await shot({...o,mark:'残り1000m',title:'向正面',sub:'各馬、折り合いをつけて追走'},Math.max(400,ms-first+450));
 };
 const originalOff=movieOff10;movieOff10=function(){cleanScene();return originalOff();};
 const originalClean=clean;clean=function(){cleanScene();return originalClean();};
 const originalHud=raceHud;raceHud=function(name,d){const r=originalHud(name,d);track.dataset.dd122Surface=/ダート|砂/.test(name)?'dirt':'turf';return r;};
 $('motion09').addEventListener('change',motion);matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',motion);
 window.DD122Info=()=>({current:current?{...current}:null,history:history.slice()});
 const style=document.createElement('style');style.textContent=`
 .dd122-coursefx,.dd122-field,.dd122-distance{display:none;pointer-events:none}
 #movie10[data-dd122-scene] .dd122-coursefx{display:block;position:absolute;inset:0;z-index:1;overflow:hidden}
 #movie10[data-dd122-scene] .dd119-parallax{opacity:.15}
 #movie10[data-dd122-scene] .dd122-distant{position:absolute;left:-20%;right:-20%;top:43%;height:2.4%;transform:rotate(-1deg);background:linear-gradient(#dce9d3 0 22%,transparent 22% 67%,#dce9d3 67% 90%,transparent 90%);opacity:.43}
 #movie10[data-dd122-scene] .dd122-ground{position:absolute;inset:55% -25% 14%;background:repeating-linear-gradient(169deg,transparent 0 13%,#d5e8b849 14%,transparent 15% 23%);transform:skewX(-14deg);opacity:.34}
 #movie10[data-dd122-scene] .dd122-nearrail{position:absolute;inset:auto -20% 21% -20%;height:3.8%;transform:rotate(-2deg);background:linear-gradient(#e1edd770 0 22%,transparent 22% 58%,#e1edd75c 58% 83%,transparent 83%),repeating-linear-gradient(90deg,transparent 0 14%,#e1edd744 14% 15%,transparent 15% 25%);opacity:.55}
 #movie10[data-dd122-scene][data-dd122-surface=dirt] .dd122-ground{background:radial-gradient(ellipse at 30% 64%,#c9a87860 0,transparent 33%),radial-gradient(ellipse at 62% 78%,#b78b5870 0,transparent 34%);opacity:.7}
 #movie10[data-dd122-scene=middle] .dd122-field{display:block;position:absolute;inset:0;z-index:2}
 #movie10[data-dd122-scene=middle] .dd122-pack{position:absolute;object-fit:contain;width:22%;height:34%;transform:translate(-50%,-50%);opacity:.88;filter:brightness(.86) drop-shadow(0 2px 2px #06150b99)}
 #movie10[data-dd122-scene=middle] .pack0{left:79%;top:36%}
 #movie10[data-dd122-scene=middle] .pack1{left:17%;top:39%}
 #movie10[data-r119-camera=wide] .mhorse{width:37%!important;height:46%!important}
 #movie10[data-r119-camera=wide] .mhorse.rival{width:33%!important;height:42%!important;z-index:3}
 #movie10[data-dd122-scene=middle] .mback{background-size:auto 175%!important;background-position:50% 100%!important}
 #movie10:is([data-dd122-scene=final],[data-dd122-scene=finish],[data-dd122-scene=photo-cross],[data-dd122-scene=photo]) .mback{background-size:auto 145%!important;background-position:50% 100%!important}
 #movie10[data-dd122-scene=middle] .dd122-distant{top:28%}
 #movie10[data-dd122-scene=middle] .dd122-ground{inset:31% -25% 14%}
 .dd122-shadow{display:none;position:absolute;z-index:0;transform:translate(-50%,-50%);width:17%;height:4%;border-radius:50%;background:#05190b72;filter:blur(3px)}
 #movie10[data-dd122-scene=middle] .dd122-shadow{display:block}
 #movie10[data-dd122-scene=middle] .dd122-shadow.hero{left:var(--dd122-hx);top:74%}
 #movie10[data-dd122-scene=middle] .dd122-shadow.rival{left:var(--dd122-rx);top:57%;width:15%}
 #movie10[data-dd122-scene=middle] .dd122-shadow.extra0{left:79%;top:47%;width:11%}
 #movie10[data-dd122-scene=middle] .dd122-shadow.extra1{left:17%;top:50%;width:11%}
 #movie10[data-r119-camera=wide] .dd119-lineup{top:73%}
 #movie10[data-r119=final] .dd119-lineup{top:74%}
 #movie10[data-r119=final] .mhorse.rival{height:49%!important}
 #movie10[data-r119=final] .mhorse{height:64%!important}
 #movie10:is([data-r119=finish],[data-r119=photo-cross],[data-r119=photo]) .mhorse{height:44%!important}
 #movie10:is([data-r119=finish],[data-r119=photo-cross],[data-r119=photo]) .rival{height:43%!important}
 #movie10:is([data-r119=finish],[data-r119=photo-cross],[data-r119=photo]) .dd119-lineup{top:75%}
 #movie10[data-dd122-scene] .distancebar11{height:3px;bottom:2.3%}
 #movie10[data-dd122-scene] .dd122-distance{display:flex;position:absolute;left:3%;right:3%;bottom:1.9%;height:5px;justify-content:space-between;z-index:11;align-items:center}
 .dd122-distance i{width:5px;height:5px;border-radius:50%;background:#536457;box-shadow:0 0 1px 1px #182b23}
 .dd122-distance i[data-step=past]{background:#8ecc9e}
 .dd122-distance i[data-step=now]{background:#fff3c5;box-shadow:0 0 4px 1px #eed7a5}
 #movie10[data-dd122-motion=moving]:is([data-dd122-scene=start],[data-dd122-scene=middle],[data-dd122-scene=corner],[data-dd122-scene=final]) .dd122-ground{animation:dd122Track .66s linear infinite}
 #movie10[data-dd122-motion=moving]:is([data-dd122-scene=middle],[data-dd122-scene=final]) .dd122-nearrail{animation:dd122Rail .72s linear infinite}
 #movie10[data-dd122-motion=moving][data-dd122-scene=middle] .dd122-pack{animation:dd122Pack 1s ease-in-out alternate infinite}
 #movie10[data-dd122-motion=moving][data-dd122-scene=middle] .pack1{animation-delay:-.6s}
 #movie10[data-dd122-motion=moving][data-dd122-scene=middle] .mback{animation:dd122Wide 2.2s linear both!important;background-position:50% 54%}
 #movie10[data-dd122-motion=moving][data-dd122-scene=corner] .mback{animation:dd122Corner 2s ease-out both!important}
 #movie10[data-dd122-motion=moving][data-dd122-scene=final] .mback{animation:dd122Final 1.8s linear both!important}
 #race[data-r119=middle] .runner{width:32%;height:57%}
 #race[data-r119=corner] .runner{width:39%;height:59%}
 #race[data-r119=final] .runner{filter:drop-shadow(0 4px 2px #08180da0)}
 #race[data-dd122-surface=dirt]::after{background:radial-gradient(ellipse at 30% 56%,#d7b78266,transparent 43%),radial-gradient(ellipse at 78% 76%,#d0a36d77,transparent 38%)}
 @keyframes dd122Track{from{background-position:0 0}to{background-position:-48px 0}}
 @keyframes dd122Rail{from{background-position:0 0,0 0}to{background-position:0 0,-52px 0}}
 @keyframes dd122Pack{from{translate:0 0}to{translate:-3% 2%}}
 @keyframes dd122Wide{from{transform:scale(1.04) translateX(3%)}to{transform:scale(1.07) translateX(-4%)}}
 @keyframes dd122Corner{from{transform:scale(1.04) translateX(2%) rotate(-1deg)}to{transform:scale(1.14) translateX(-3%) rotate(0)}}
 @keyframes dd122Final{from{transform:scale(1.10) translateX(4%)}to{transform:scale(1.13) translateX(-4%)}}
 @media(prefers-reduced-motion:reduce){#movie10[data-dd122-scene] *,#race[data-dd122-surface]::after{animation:none!important;transition:none!important}}
 .motion09 #movie10[data-dd122-scene] *,.motion09 #race[data-dd122-surface]::after{animation:none!important;transition:none!important}
 `;
 document.head.append(style);
})();
