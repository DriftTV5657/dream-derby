const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
fs.mkdirSync('qa',{recursive:true});
(async()=>{
 const b=await chromium.launch({headless:true});const rows=[];
 try{for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.SITE_URL,{waitUntil:'load'});await p.waitForFunction(()=>typeof DD124Race==='function');
  a.equal(await p.title(),'P ドリームダービー | v1.24');
  const baseline=await p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls}));
  await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('filmOn16').checked=false;$('speed').value='1';$('motion09').checked=false;document.body.classList.remove('motion09');});
  const show=(n,op,phase,route='normal')=>p.evaluate(({n,op,phase,route})=>movieShow10({n,op,bg:3,route,tag:'G1 ドリームカップ',shot:phase==='photo'?'finish':'race',mark:({middle:'残り1000m',corner:'残り400m',final:'残り200m'})[phase]||'',title:({middle:'向正面',corner:'最終コーナー',final:'最終直線',finish:'先頭でゴールイン',photo:'写真判定'})[phase],sub:phase==='finish'?'FINISH':'各馬、力強く追走',positions:phase==='finish'?[60,45]:[43,45]}),{n,op,phase,route});
  const assertStage=async(n,phase,preset)=>{
   const q=await p.evaluate(async()=>{const e=$('mhorse10');await e.decode();return {src:e.getAttribute('src'),current:e.currentSrc,info:DD124Race(),camera:DD119RaceInfo().current,animation:getComputedStyle(e).animationName};});
   a.equal(q.info.phase,phase);
   if(preset){a.equal(q.src,'assets/race12_'+n+'.webp');a(q.current.endsWith('/assets/pace124/'+preset+'/race12_'+n+'.webp'),JSON.stringify(q));}
   else a(!q.current.includes('/pace124/'));
   if(phase==='final'&&preset)a.equal(q.animation,'dd124DuelHero');
   if(phase==='finish')a.equal(q.camera.rank,'hero');
   return q;
  };
  for(let n=1;n<=9;n++){const op=n%9+1;await show(n,op,'middle');await assertStage(n,'middle','reserve');await show(n,op,'final');await assertStage(n,'final','drive');}
  await show(6,9,'middle');await assertStage(6,'middle','reserve');await p.locator('#lcd').scrollIntoViewIfNeeded();await p.screenshot({path:'qa/DreamGate_124_Mid_'+viewport.width+'.png'});
  await show(6,9,'corner');await assertStage(6,'corner',null);await p.screenshot({path:'qa/DreamGate_124_Corner_'+viewport.width+'.png'});
  await show(1,6,'final');await assertStage(1,'final','drive');
  const shifts=[];
  for(let i=0;i<7;i++){shifts.push(await p.evaluate(()=>({h:getComputedStyle($('mhorse10')).translate,r:getComputedStyle($('mrival10')).translate})));if(viewport.width===1440)await p.locator('#movie10').screenshot({path:'qa/DreamGate_124_Gait_'+i+'.png'});await p.waitForTimeout(100);}
  a(new Set(shifts.map(x=>x.h)).size>=3&&new Set(shifts.map(x=>x.r)).size>=3,JSON.stringify(shifts));
  await show(6,9,'final');await assertStage(6,'final','drive');await p.waitForTimeout(350);await p.screenshot({path:'qa/DreamGate_124_Final_'+viewport.width+'.png'});
  await show(6,9,'finish');await assertStage(6,'finish',null);await p.waitForTimeout(600);await p.screenshot({path:'qa/DreamGate_124_Finish_'+viewport.width+'.png'});
  await show(6,9,'photo');await assertStage(6,'photo',null);
  await show(6,9,'final');await p.evaluate(()=>{$('motion09').checked=true;document.body.classList.add('motion09');$('motion09').dispatchEvent(new Event('change'));});
  const still=await assertStage(6,'final',null);a(still.current.endsWith('_still.webp')&&still.animation==='none');
  await p.evaluate(()=>movieOff10());a.equal(await p.evaluate(()=>DD124Race().phase),null);
  await p.evaluate(()=>{$('motion09').checked=false;document.body.classList.remove('motion09');$('motion09').dispatchEvent(new Event('change'));$('race').classList.add('on');[...$('race').querySelectorAll('.runner')].forEach((e,i)=>{horse(e.querySelector('img'),i+1);e.style.left=(26+25*i)+'%';});raceHud('G1 ドリームカップ','残り400m');});
  a(await p.evaluate(async()=>{const imgs=[...$('race').querySelectorAll('.runner img')];await Promise.all(imgs.map(e=>e.decode()));return imgs.every((e,i)=>e.currentSrc.endsWith('/pace124/attack/race12_'+(i+1)+'.webp'));}));
  await p.evaluate(()=>{$('race').classList.remove('on');$('raceHud').classList.remove('on');});
  await p.waitForFunction(()=>DD124Race().track.every(x=>!x.pace));
  a.equal(await p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls})),baseline);a.deepEqual(errors,[]);
  rows.push({viewport,allNine:9,originalSrcMaintained:true,actualRetimedAssets:true,dynamicDuel:true,normalTrackAttack:true,finishAndPhotoStill:true,reducedMotion:true,recordsUnchanged:true,errors});
  console.log(JSON.stringify(rows.at(-1)));await p.close();
 }}finally{await b.close();fs.writeFileSync('qa/race124-results.json',JSON.stringify(rows,null,2))}
})().catch(e=>{console.error(e);process.exitCode=1});
