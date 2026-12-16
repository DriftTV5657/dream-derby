/* v1.23.1: original character drawings, original animations and camera cuts.
   Only small secondary body lean is added to the existing image elements.
   No redrawing, canvas replacement, sprite edits, changes to odds or timings. */
(()=>{
 const movie=$('movie10'),track=$('race'),hero=$('mhorse10'),rival=$('mrival10');
 if(!movie||!track||!hero||!rival)return;
 const pack=[...movie.querySelectorAll('.dd122-pack')];
 const settings={start:[390,1.1],middle:[440,.8],corner:[340,1.4],final:[245,1.5]};
 const animations=new Map(),history=[];let film=null,grid=null,seq=0;
 const stop=els=>{for(const el of els){const a=animations.get(el);if(a){a.cancel();animations.delete(el);}}};
 const filmEls=[hero,rival,...pack],trackEls=[...track.querySelectorAll('.runner img')];
 const profile=(n,phase)=>{const base=settings[phase];return base?{duration:Math.round(base[0]*(.94+n*.012)),tilt:base[1]*(.91+n*.016)}:{duration:0,tilt:0};};
 const running=()=>!reduce12()&&!document.hidden;
 function pose(el,n,phase){
   const q=profile(n,phase);const moving=!!q.duration&&running()&&typeof el.animate==='function';
   if(moving){
    const speed=Math.max(.45,Math.min(2,Number($('speed').value)||1));
    const a=el.animate([{rotate:(-q.tilt*.55)+'deg'},{rotate:q.tilt+'deg'},{rotate:(-q.tilt*.55)+'deg'}],
      {duration:q.duration*speed,iterations:Infinity,easing:'ease-in-out'});
    a.currentTime=n*19;animations.set(el,a);
   }
   return {n,style:DD120Character(n).style,...q,moving,asset:el.getAttribute('src')};
 }
 function refreshFilm(){
   stop(filmEls);const q=DD122Info().current;
   if(!q){film=null;return;}
   film={...q,poses:[pose(hero,q.n,q.phase),pose(rival,q.op,q.phase),...q.pack.map((n,i)=>pose(pack[i],n,q.phase))]};
 }
 function refreshTrack(){
   stop(trackEls);const phase=track.dataset.r119;
   if(!track.classList.contains('on')||!phase){grid=null;return;}
   const poses=trackEls.flatMap(el=>{const n=Number(el.alt.match(/^([1-9])\b/)?.[1]);return n?[pose(el,n,phase)]:[]});
   grid={phase,poses};
 }
 const show=movieShow10;
 movieShow10=function(o){const r=show(o);refreshFilm();if(film){history.push({...film,seq:++seq});if(history.length>120)history.shift();}return r;};
 const off=movieOff10;movieOff10=function(){stop(filmEls);film=null;return off();};
 const clear=clean;clean=function(){stop([...filmEls,...trackEls]);film=grid=null;return clear();};
 const hud=raceHud;raceHud=function(name,d){const r=hud(name,d);refreshTrack();return r;};
 new MutationObserver(refreshTrack).observe(track,{attributes:true,attributeFilter:['class']});
 const refresh=()=>{refreshFilm();refreshTrack();};
 $('motion09').addEventListener('change',refresh);
 $('speed').addEventListener('change',refresh);
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',refresh);
 document.addEventListener('visibilitychange',refresh);
 window.addEventListener('pagehide',()=>stop([...filmEls,...trackEls]));
 window.DD123Info=()=>({originalArt:true,film,track:grid,history:history.slice()});
})();
