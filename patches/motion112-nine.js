/* Optional local-motion assets for the nine-horse prototype. Original art remains default. */
if(typeof document!=='undefined'){
 const panel=document.createElement('div');panel.id='dd112NineLab';panel.innerHTML='<details><summary>9頭の原画保持モーション比較（試作）</summary><label>キャラクター <select id="dd112NineHorse"></select></label> <button type="button" id="dd112NinePlay">比較再生</button> <button type="button" id="dd112NineStop">停止</button><small style="display:block">上：従来の疾走素材／下：原画保持型の12コマ試作</small></details>';
 $('clover112Review').after(panel);
 for(let n=1;n<=9;n++)$('dd112NineHorse').add(new Option(names[n],String(n)));
 const style=document.createElement('style');style.textContent='#dd112NineScene{display:none;position:absolute;inset:0;z-index:26;overflow:hidden;background:#22343a;pointer-events:none}#dd112NineScene.on{display:grid;grid-template-rows:1fr 1fr}#dd112NineScene .lane{position:relative;overflow:hidden;border-bottom:1px solid #b8c7b7;display:flex;justify-content:center;align-items:center}#dd112NineScene img{height:96%;width:45%;object-fit:contain}#dd112NineScene .label{position:absolute;top:4%;left:3%;color:white;font-size:clamp(9px,1.5vw,14px);text-shadow:1px 1px 2px #000;z-index:1}';document.head.append(style);
 const scene=document.createElement('div');scene.id='dd112NineScene';scene.setAttribute('aria-hidden','true');scene.innerHTML='<div class="lane"><span class="label">既存12コマ</span><img alt=""></div><div class="lane"><span class="label">原画保持型・局所変形</span><img alt=""></div>';$('lcd').append(scene);
 const images=scene.querySelectorAll('img');let serial=0,timer=0,done=null;const trace=[];
 window.DD112NineTrace=()=>trace.slice();
 function stop(){serial++;clearTimeout(timer);scene.classList.remove('on');scene.setAttribute('aria-hidden','true');images.forEach(i=>i.removeAttribute('src'));if(done){const f=done;done=null;f();}}
 async function run(n){
  stop();const id=serial,reduced=reduce12()||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const still='assets/race12_'+n+'_still.webp',paths=reduced?[still,still]:['assets/race12_'+n+'.webp','assets/horse112_local_'+n+'.webp'];
  try{await Promise.all(paths.map(path=>{const i=new Image();i.src=path;return i.decode();}));if(id!==serial)return;images.forEach((i,j)=>i.src=paths[j]);scene.classList.add('on');scene.setAttribute('aria-hidden','false');trace.push({type:'start',n,paths,reduced});await new Promise(resolve=>{done=resolve;timer=setTimeout(resolve,4000);});if(id===serial)trace.push({type:'complete',n,reduced});}
  finally{if(id===serial)stop();}
 }
 $('dd112NinePlay').onclick=()=>preview(()=>run(Number($('dd112NineHorse').value)));
 $('dd112NineStop').onclick=stop;document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 const oldClean=clean;clean=function(){stop();return oldClean();};
}
