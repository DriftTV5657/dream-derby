/* v1.12 Clover motion lab, using existing artwork, not a replacement of the original game. */
const DD112=(()=>{
  function pose(t,rms=0,reduced=false){
    const blink=!reduced&&((t%4.7)>4.53),mouth=rms>=.024;
    return {face:blink?(mouth?'both':'blink'):(mouth?'talk':'front'),scale:reduced?1:1+.013*Math.sin(t*Math.PI*2/2.8),y:reduced?0:-1.5*Math.sin(t*Math.PI*2/2.8)};
  }
  function envelope(samples,rate,step=.04){
    const chunk=Math.max(1,Math.floor(rate*step)),out=[];
    for(let i=0;i<samples.length;i+=chunk){let q=0,n=Math.min(chunk,samples.length-i);for(let j=0;j<n;j++)q+=samples[i+j]**2;out.push(Math.sqrt(q/n));}
    return out;
  }
  return {pose,envelope};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=DD112;
if(typeof document!=='undefined'){
  const root=document.createElement('div');root.id='dd112Lab';
  root.innerHTML='<details><summary>v1.12 クローバー動作研究（試作）</summary><div id="dd112Controls"><button id="dd112Idle" type="button">待機・瞬き</button><button id="dd112Talk" type="button">実音声・口パク</button><button id="dd112Run" type="button">発走・疾走</button><button id="dd112Stop" type="button">終了</button></div><small id="dd112Status">原画を保持した動作試作。脚の新規作画は未制作。</small></details>';
  $('dd110Preview').after(root);
  const css=document.createElement('style');css.textContent='#dd112Lab{margin:8px 0;padding:6px;border:1px solid #706244;border-radius:6px}#dd112Controls{display:flex;flex-wrap:wrap;gap:4px;margin:5px 0}#dd112Scene{position:absolute;inset:0;z-index:23;overflow:hidden;pointer-events:none;background:linear-gradient(180deg,#15202cbb,#1a342ad9);display:none;align-items:center;justify-content:center}#dd112Scene.on{display:flex}#dd112Scene img{position:absolute;width:48%;height:80%;object-fit:contain;transform-origin:50% 90%;filter:drop-shadow(0 5px 3px #0006)}#dd112Scene .caption{position:absolute;bottom:4%;left:4%;right:4%;padding:5px;text-align:center;color:white;background:#101c28dd;font-size:clamp(10px,2vw,17px)}';document.head.append(css);
  const scene=document.createElement('div');scene.id='dd112Scene';scene.setAttribute('aria-hidden','true');const img=document.createElement('img');img.alt='クローバー';const caption=document.createElement('div');caption.className='caption';scene.append(img,caption);$('lcd').append(scene);
  const src={front:'assets/front13_1.webp',blink:'assets/blink16_1.webp',talk:'assets/talk16_1.webp',both:'assets/both16_1.webp',run:'assets/race12_1.webp',still:'assets/race12_1_still.webp',serious:'assets/serious15_1.webp',happy:'assets/happy15_1.webp'};
  const traces=[];function log(type,extra={}){traces.push({type,...extra});if(traces.length>100)traces.shift();}
  window.DD112Trace=()=>traces.slice();
  let frame=0,token=0,active=false,anim=null,decode=null;const cache=new Map();
  const reduced=()=>reduce12()||matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setPose(k){if(img.dataset.pose!==k){img.src=src[k];img.dataset.pose=k;log('pose',{pose:k});}}
  function cleanup(){token++;active=false;cancelAnimationFrame(frame);frame=0;if(anim){anim.cancel();anim=null;}scene.classList.remove('on');scene.setAttribute('aria-hidden','true');img.style.transform='';stopPlayback17();$('dd112Status').textContent='動作停止・原画は変更していません';}
  function begin(){cleanup();active=true;scene.classList.add('on');scene.setAttribute('aria-hidden','false');return token;}
  async function preload(){await Promise.all(Object.values(src).map(path=>{const a=new Image();a.src=path;return a.decode();}));}
  async function analyse(path){
    if(cache.has(path))return cache.get(path);
    const response=await fetch(path);if(!response.ok)throw Error('voice fetch '+response.status);
    const ctx=new (window.AudioContext||window.webkitAudioContext)();
    try{const audio=await ctx.decodeAudioData(await response.arrayBuffer());const env=DD112.envelope(audio.getChannelData(0),audio.sampleRate);cache.set(path,env);return env;}finally{await ctx.close();}
  }
  function idleLoop(id,voice,env,ms){
    return new Promise(resolve=>{
      const started=performance.now();
      function tick(now){
        if(id!==token||!active){resolve();return;}
        const t=(now-started)/1000;
        if(t*1000>=ms){resolve();return;}
        const speaking=voice&&!voice.paused&&!voice.ended;
        const rms=speaking?(env[Math.floor(voice.currentTime/.04)]||0):0;
        const p=DD112.pose(t,rms,reduced());setPose($('faceOn16').checked?p.face:'front');
        img.style.transform='translateY('+p.y+'px) scale('+p.scale+')';
        if(speaking)log('audio-frame',{time:voice.currentTime,rms,mouth:rms>=.024});
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
      // Also finish when a stop or hidden tab prevents requestAnimationFrame from firing.
      setTimeout(resolve,ms+500);
    });
  }
  async function idle(){await preload();const id=begin();caption.textContent='クローバー：呼吸・瞬き';log('idle');try{await idleLoop(id,null,[],6500);}finally{if(id===token)cleanup();}}
  async function talk(){await preload();const text=lines13[1][1],entry=voiceIndex17[voiceKey17(1,text)];if(!entry)throw Error('Nemo audio missing');const env=await analyse(entry.path);const id=begin();caption.textContent=text;log('talk',{frames:env.length,path:entry.path});try{charVoice13(1,text,'reach');const voice=playback17;await idleLoop(id,voice,env,Math.max(3500,env.length*40+500));}finally{if(id===token)cleanup();}}
  async function run(){await preload();const id=begin();caption.textContent='構え → 踏み込み → 疾走';log('run');try{setPose('serious');await sleep(550);if(id!==token)return;setPose(reduced()?'still':'run');if(!reduced()){anim=img.animate([{transform:'translate(-65%,3%) scale(.88)'},{transform:'translate(-20%,0) scale(.95)',offset:.25},{transform:'translate(10%,-2%) scale(1)',offset:.6},{transform:'translate(65%,1%) scale(1.02)'}],{duration:2200,easing:'cubic-bezier(.25,.5,.4,1)'});try{await anim.finished;}catch{}finally{if(anim){anim.cancel();anim=null;}}}else await sleep(900);if(id===token){setPose('happy');await sleep(600);}}finally{if(id===token)cleanup();}}
  const invoke=fn=>preview(async()=>{try{await fn();}catch(e){log('error',{message:String(e)});$('dd112Status').textContent='動作試作エラー：'+String(e);cleanup();throw e;}});
  $('dd112Idle').onclick=()=>invoke(idle);$('dd112Talk').onclick=()=>invoke(talk);$('dd112Run').onclick=()=>invoke(run);$('dd112Stop').onclick=cleanup;
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)cleanup();});
  const oldClean=clean;clean=function(){if(active)cleanup();return oldClean();};
}
