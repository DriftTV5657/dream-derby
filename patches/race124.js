/* The nine original sprites and every original animation frame stay intact.
   Only animation-frame durations, race movement and the existing goal post are tuned. */
(()=>{
 const movie=$('movie10'),track=$('race'),hero=$('mhorse10'),rival=$('mrival10');
 if(!movie||!track||!hero||!rival)return;
 const pack=[...movie.querySelectorAll('.dd122-pack')],filmEls=[hero,rival,...pack],trackEls=[...track.querySelectorAll('.runner img')];
 const pace={middle:'reserve',corner:'attack',final:'drive'},styles={'逃げ':5,'先行':9,'差し':16,'追込':22,'自在':12};
 const motion=()=>!reduce12()&&!document.hidden;
 function clearArt(el){if(el.dataset.dd124Pace){el.removeAttribute('srcset');delete el.dataset.dd124Pace;}}
 function retime(el,n,phase){
  const preset=pace[phase];
  const path=motion()&&preset&&el.getAttribute('src')===runArt12[n]?'assets/pace124/'+preset+'/race12_'+n+'.webp':'';
  if(!path){clearArt(el);return null;}
  if(el.dataset.dd124Pace!==path){el.srcset=path;el.dataset.dd124Pace=path;}
  return path;
 }
 const clearFilm=()=>{filmEls.forEach(clearArt);delete movie.dataset.dd124Motion;delete movie.dataset.dd124Phase;};
 function syncFilm(){
  const q=DD122Info().current;if(!q){clearFilm();return;}
  movie.dataset.dd124Motion=motion()?'on':'off';movie.dataset.dd124Phase=q.phase;
  const old=DD119RaceInfo().current;
  if(q.phase==='final'&&old){
   const hx=old.heroX,rx=old.rivalX,t=styles[DD120Character(q.n).style]||10;
   // Respect the LCD borders; retain the previous cut's final race positions.
   movie.style.setProperty('--dd124-hstart',Math.max(-t,(3-(hx-25))*2)+'%');
   movie.style.setProperty('--dd124-rstart',Math.min(10,Math.max(0,(97-(rx+22))/0.44))+'%');
   movie.style.setProperty('--dd124-duel',Math.max(.45,1.25*(Number($('speed').value)||1))+'s');
  }
  retime(hero,q.n,q.phase);retime(rival,q.op,q.phase);
  pack.forEach((e,i)=>q.pack[i]?retime(e,q.pack[i],q.phase):clearArt(e));
 }
 function syncTrack(){
  const phase=track.dataset.r119;
  for(const e of trackEls){
   const n=Number(e.dataset.horse12||e.alt.match(/^([1-9])\b/)?.[1]);
   if(!track.classList.contains('on')||!n||!phase)clearArt(e);else retime(e,n,phase);
  }
 }
 const show=movieShow10;movieShow10=function(o){clearFilm();const r=show(o);syncFilm();return r;};
 const off=movieOff10;movieOff10=function(){clearFilm();return off();};
 const clean0=clean;clean=function(){clearFilm();trackEls.forEach(clearArt);return clean0();};
 const hud=raceHud;raceHud=function(name,d){const r=hud(name,d);syncTrack();return r;};
 const horse0=horse;horse=function(el,n){if(track.contains(el))clearArt(el);const r=horse0(el,n);if(track.contains(el)&&track.classList.contains('on'))syncTrack();return r;};
 new MutationObserver(syncTrack).observe(track,{attributes:true,attributeFilter:['class']});
 const refresh=()=>{syncFilm();syncTrack();};
 $('motion09').addEventListener('change',refresh);
 $('speed').addEventListener('change',refresh);
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',refresh);
 document.addEventListener('visibilitychange',refresh);
 window.addEventListener('pagehide',()=>{clearFilm();trackEls.forEach(clearArt);});
 window.DD124Race=()=>({phase:movie.dataset.dd124Phase||null,motion:movie.dataset.dd124Motion||null,film:filmEls.map(e=>({source:e.getAttribute('src'),current:e.currentSrc,pace:e.dataset.dd124Pace||null})),track:trackEls.map(e=>({source:e.getAttribute('src'),current:e.currentSrc,pace:e.dataset.dd124Pace||null}))});
 const css=document.createElement('style');css.textContent=`
 #movie10[data-dd124-motion=on][data-dd124-phase=middle] .dd122-ground{animation-duration:.88s}
 #movie10[data-dd124-motion=on][data-dd124-phase=corner] .dd122-ground{animation-duration:.53s}
 #movie10[data-dd124-motion=on][data-dd124-phase=final] .dd122-ground{animation-duration:.36s}
 #movie10[data-dd124-motion=on][data-dd124-phase=final] .dd122-nearrail{animation-duration:.43s}
 #movie10[data-dd124-motion=on][data-dd124-phase=final] .mhorse{animation:dd124DuelHero var(--dd124-duel,1.25s) linear both!important}
 #movie10[data-dd124-motion=on][data-dd124-phase=final] .rival{animation:dd124DuelRival var(--dd124-duel,1.25s) linear both!important}
 @keyframes dd124DuelHero{0%{translate:var(--dd124-hstart,-14%) 0}28%{translate:calc(var(--dd124-hstart,-14%)*.65) -1%}52%{translate:calc(var(--dd124-hstart,-14%)*.2) 0}76%{translate:2% -1%}100%{translate:0 0}}
 @keyframes dd124DuelRival{0%{translate:var(--dd124-rstart,8%) 0}32%{translate:3% -1%}62%{translate:-1% 0}82%{translate:2% -1%}100%{translate:0 0}}
 #movie10[data-dd124-motion=on]:is([data-dd124-phase=finish],[data-dd124-phase=photo-cross]) .dd119-goal{animation:dd124Goal .48s var(--r119-dur,.42s) ease-out both}
 @keyframes dd124Goal{0%{box-shadow:0 0 0 1px #0009}45%{box-shadow:0 0 10px 3px #fff4caaa,0 0 0 1px #fff}100%{box-shadow:0 0 0 1px #0009}}
 @media(prefers-reduced-motion:reduce){#movie10[data-dd124-phase] *,#race[data-r119] *{animation:none!important;transition:none!important}}
 .motion09 #movie10[data-dd124-phase] *{animation:none!important;transition:none!important}
 `;document.head.append(css);
})();
