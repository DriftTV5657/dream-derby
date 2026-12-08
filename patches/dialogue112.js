/* v1.12.1 dialogue: existing character face art, actual audio clock, no change to draws. */
const DD112Dialogue=(()=>{
 const cache=new Map();
 const trace=[];
 const log=(type,extra={})=>{trace.push({type,...extra});if(trace.length>600)trace.shift();};
 const faces=(n)=>({front:'assets/front13_'+n+'.webp',blink:'assets/blink16_'+n+'.webp',talk:'assets/talk16_'+n+'.webp',both:'assets/both16_'+n+'.webp'});
 async function load(n,path){
  const key=n+':'+path;
  if(!cache.has(key))cache.set(key,(async()=>{
   const f=faces(n);
   const valid=await Promise.all(Object.values(f).map(async p=>{const i=new Image();i.src=p;try{await i.decode();return true;}catch{return false;}}));
   if(!valid.every(Boolean))throw Error('face art missing for horse '+n);
   const r=await fetch(path);if(!r.ok)throw Error('voice asset '+r.status);
   const ctx=new (window.AudioContext||window.webkitAudioContext)();
   try{const data=await ctx.decodeAudioData(await r.arrayBuffer()),samples=data.getChannelData(0),step=.04,chunk=Math.max(1,Math.floor(data.sampleRate*step)),env=[];
    for(let i=0;i<samples.length;i+=chunk){let sum=0,count=Math.min(chunk,samples.length-i);for(let j=0;j<count;j++)sum+=samples[i+j]**2;env.push(Math.sqrt(sum/count));}
    return {f,env,duration:data.duration,step};
   }finally{await ctx.close();}
  })().catch(e=>{cache.delete(key);throw e;}));
  return cache.get(key);
 }
 function set(img,path,pose,n){if(img.dataset.dialogueFace!==pose){img.dataset.dialogueFace=pose;img.src=path;log('face',{n,pose});}}
 async function line(n,text,img,other,partner,sub){
  sub.textContent=names[n]+'「'+text+'」';
  const entry=voiceIndex17[voiceKey17(n,text)];
  const reduced=reduce12()||matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!entry||!$('faceOn16').checked||!$('voice').checked||reduced){
   charVoice13(n,text,'reach');await sleep(1500);stopPlayback17();return;
  }
  let data;
  try{data=await load(n,entry.path);}catch(e){log('fallback',{n,message:String(e)});charVoice13(n,text,'reach');await sleep(1500);stopPlayback17();return;}
  set(img,data.f.front,'front',n);
  const of=faces(partner);set(other,of.front,'front',partner);
  charVoice13(n,text,'reach');const voice=playback17;
  if(!voice){await sleep(1500);return;}
  log('line-start',{n,partner,path:entry.path,duration:data.duration});
  const started=performance.now(),max=Math.min(12000,(data.duration+2)*1000);
  let lastTime=0,open=false,heard=false;
  try{await new Promise(resolve=>{
   function tick(now){
    if(!img.isConnected||document.hidden||voice.ended||now-started>=max){resolve();return;}
    if(voice.currentTime>.015&&!voice.paused){
     heard=true;lastTime=voice.currentTime;const rms=data.env[Math.floor(lastTime/data.step)]||0;
     open=open?rms>=.015:rms>=.026;
     const blink=(lastTime%3.2)>3.06,pose=blink?(open?'both':'blink'):(open?'talk':'front');
     set(img,data.f[pose],pose,n);
     const peerBlink=((now-started)/1000+1.2)%3.9>3.77;
     set(other,of[peerBlink?'blink':'front'],peerBlink?'blink':'front',partner);
    }else if(heard&&voice.paused){resolve();return;}
    requestAnimationFrame(tick);
   }
   requestAnimationFrame(tick);setTimeout(resolve,max+100);
  });}finally{set(img,data.f.front,'front',n);set(other,of.front,'front',partner);stopPlayback17();log('line-end',{n,heard,lastTime});}
 }
 return {line,trace:()=>trace.slice()};
})();
window.DD112DialogueTrace=DD112Dialogue.trace;
