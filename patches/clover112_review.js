/* Clover original-art comparison. Preview only, no game state mutation. */
if(typeof document!=='undefined'){
 const panel=document.createElement('div');panel.id='clover112Review';
 panel.innerHTML='<details><summary>クローバー疾走・原画保持型試作</summary><button type="button" id="clover112Play">従来と新試作を比較</button> <button type="button" id="clover112Stop">停止</button><small style="display:block">脚・尻尾の局所変形試作。関節別作画は未完成。</small></details>';
 $('dd112MotionLab').after(panel);
 const style=document.createElement('style');style.textContent='#clover112Scene{display:none;position:absolute;inset:0;z-index:25;overflow:hidden;background:#22343a;pointer-events:none}#clover112Scene.on{display:grid;grid-template-rows:1fr 1fr}#clover112Scene .lane{position:relative;overflow:hidden;border-bottom:1px solid #b8c7b7;display:flex;justify-content:center;align-items:center}#clover112Scene img{height:96%;width:45%;object-fit:contain}#clover112Scene .label{position:absolute;top:4%;left:3%;color:white;font-size:clamp(9px,1.5vw,14px);text-shadow:1px 1px 2px #000;z-index:1}';document.head.append(style);
 const scene=document.createElement('div');scene.id='clover112Scene';scene.setAttribute('aria-hidden','true');scene.innerHTML='<div class="lane"><span class="label">既存12コマ</span><img alt="従来のクローバー"></div><div class="lane"><span class="label">原画保持型・局所変形</span><img alt="新しいクローバー試作"></div>';$('lcd').append(scene);
 const images=scene.querySelectorAll('img');
 let serial=0,timer=0,done=null;const trace=[];window.DD112CloverTrace=()=>trace.slice();
 function stop(){serial++;clearTimeout(timer);timer=0;scene.classList.remove('on');scene.setAttribute('aria-hidden','true');images.forEach(i=>i.removeAttribute('src'));if(done){const f=done;done=null;f();}}
 async function run(){stop();const id=serial;const reduced=reduce12()||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const paths=reduced?['assets/race12_1_still.webp','assets/race12_1_still.webp']:['assets/race12_1.webp','assets/clover112_local.webp'];
 try{await Promise.all(paths.map(path=>{const i=new Image();i.src=path;return i.decode();}));if(id!==serial)return;
 images.forEach((i,n)=>i.src=paths[n]);scene.classList.add('on');scene.setAttribute('aria-hidden','false');trace.push({type:'start',paths,reduced});await new Promise(resolve=>{done=resolve;timer=setTimeout(resolve,6000);});if(id===serial)trace.push({type:'complete',reduced});
 }finally{if(id===serial)stop();}}
 $('clover112Play').onclick=()=>preview(run);$('clover112Stop').onclick=stop;document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 const oldClean=clean;clean=function(){stop();return oldClean();};
}
