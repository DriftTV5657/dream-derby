/* Original sprite playback. Preserves art; no changes to lottery or payouts. */
const DD112Motion=(()=>{
 const profiles=[
 null,[1,.8,1.1,0],[.9,.7,.9,.25],[1.18,1.05,1.35,.12],[.82,.65,.75,.4],[1.09,.95,1.18,.32],[.93,.85,.87,.17],[.85,.55,.7,.48],[.98,.75,1.2,.56],[1.02,1.0,1.08,.21]
 ];
 function sample(n,t,duration=2.4,reduced=false){
  const [pace,bob,lean,offset]=profiles[n];
  const u=Math.max(0,Math.min(1,t/duration)),travel=u*u*(3-2*u);
  const phase=(t*pace*3.15+offset)*Math.PI*2;
  return {x:-110+travel*305,y:reduced?0:Math.sin(phase)*bob*2.3,scale:.84+travel*.19,angle:reduced?0:Math.sin(phase-.5)*lean*1.3,phase};
 }
 return {profiles,sample};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=DD112Motion;
if(typeof document!=='undefined'){
 const root=document.createElement('div');root.id='dd112MotionLab';root.innerHTML='<details><summary>v1.12 モーション比較（制作検証用）</summary><label>キャラクター <select id="dd112MotionHorse"></select></label> <button type="button" id="dd112MotionPlay">動作比較</button> <button type="button" id="dd112MotionStop">停止</button><small>既存12コマの疾走素材を使用。脚の新規作画前。</small></details>';
 $('dd110Preview').after(root);
 for(let n=1;n<=9;n++)$('dd112MotionHorse').add(new Option(names[n],String(n)));
 const css=document.createElement('style');css.textContent='#dd112MotionLab{margin:6px 0}#dd112MotionLab small{display:block}#dd112MotionScene{display:none;position:absolute;inset:0;overflow:hidden;z-index:24;background:linear-gradient(180deg,#2a3b487a,#1c372be6);pointer-events:none}#dd112MotionScene.on{display:block}#dd112MotionScene .lane{position:absolute;left:0;right:0;height:50%;overflow:hidden}#dd112MotionScene .lane:nth-child(1){top:0;border-bottom:1px solid #b8c7b7}#dd112MotionScene .lane:nth-child(2){top:50%}#dd112MotionScene .label{position:absolute;left:2%;top:3%;font-size:clamp(9px,1.8vw,14px);color:white;text-shadow:1px 1px 2px black;z-index:2}#dd112MotionScene img{position:absolute;width:33%;height:94%;left:0;bottom:0;object-fit:contain;transform-origin:50% 85%;filter:drop-shadow(0 3px 2px #0007)}#dd112MotionScene .ground{position:absolute;bottom:8%;left:0;right:0;height:16%;background:repeating-linear-gradient(90deg,transparent 0 19%,#e0e9cb44 19% 20%);border-top:1px solid #b8c7b7}';document.head.append(css);
 const scene=document.createElement('div');scene.id='dd112MotionScene';scene.setAttribute('aria-hidden','true');scene.innerHTML='<div class="lane"><div class="ground"></div><span class="label">従来：静止素材移動</span><img alt=""></div><div class="lane"><div class="ground"></div><span class="label">改善：12コマ・固有モーション</span><img alt=""></div>';$('lcd').append(scene);
 const images=scene.querySelectorAll('img'),grounds=scene.querySelectorAll('.ground');
 let serial=0,raf=0,finish=null;const trace=[];
 function log(type,n,detail={}){trace.push({type,n,...detail});if(trace.length>80)trace.shift();}
 window.DD112MotionTrace=()=>trace.slice();
 function stop(){serial++;cancelAnimationFrame(raf);raf=0;scene.classList.remove('on');scene.setAttribute('aria-hidden','true');images.forEach(e=>{e.removeAttribute('src');e.style.transform='';});grounds.forEach(e=>e.style.backgroundPosition='');if(finish){const fn=finish;finish=null;fn();}}
 const isReduced=()=>reduce12()||matchMedia('(prefers-reduced-motion: reduce)').matches;
 async function compare(n){
  stop();const id=serial;
  const still='assets/race12_'+n+'_still.webp',run='assets/race12_'+n+'.webp';
  for(const path of [still,run]){const preload=new Image();preload.src=path;await preload.decode();}
  if(id!==serial)return;
  const reduced=isReduced();images[0].src=still;images[1].src=reduced?still:run;
  scene.classList.add('on');scene.setAttribute('aria-hidden','false');log('start',n,{run,still,reduced});
  const start=performance.now(),duration=3.2;
  try{await new Promise(resolve=>{
   finish=resolve;
   function tick(now){
    if(id!==serial){resolve();return;}
    const t=Math.min(duration,(now-start)/1000),p=DD112Motion.sample(n,t,duration,reduced);
    if(!reduced){images[0].style.transform='translateX('+(-110+t/duration*305)+'%)';images[1].style.transform='translate('+p.x+'%,'+p.y+'px) scale('+p.scale+') rotate('+p.angle+'deg)';grounds[1].style.backgroundPosition=(-t*140)+'px 0';}
    else{images.forEach(e=>e.style.transform='translateX(100%)');}
    if(t>=duration){log('complete',n);resolve();return;}
    raf=requestAnimationFrame(tick);
   }
   raf=requestAnimationFrame(tick);
  });}finally{if(id===serial)stop();}
 }
 $('dd112MotionPlay').onclick=()=>preview(()=>compare(Number($('dd112MotionHorse').value)));
 $('dd112MotionStop').onclick=stop;
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 const oldClean=clean;clean=function(){stop();return oldClean();};
}
