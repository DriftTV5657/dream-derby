const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');fs.mkdirSync('qa',{recursive:true});const rows=[];
(async()=>{const b=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});try{
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 const p=await b.newPage({viewport});let errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.goto(process.env.SITE_URL,{waitUntil:'load'});await p.waitForFunction(()=>typeof DD121SPInfo==='function');a.equal(await p.title(),'P ドリームダービー | v1.21');
 const state=()=>p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,entries,outs}));const baseline=await state();
 await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('filmOn16').checked=false;$('speed').value='0.45';$('motion09').checked=true;document.body.classList.add('motion09');});
 const seen=new Set(),layouts=new Set();
 const geometry=()=>p.evaluate(()=>{const e=document.querySelector('.dd121-scene'),d=$('lcd').getBoundingClientRect(),r=e.getBoundingClientRect(),top=e.querySelector('.dd121-top').getBoundingClientRect(),stage=e.querySelector('.dd121-stage').getBoundingClientRect(),copy=e.querySelector('.dd121-copy').getBoundingClientRect(),title=e.querySelector('.dd121-title').getBoundingClientRect(),sub=e.querySelector('.dd121-sub').getBoundingClientRect();return {inside:r.left>=d.left-1&&r.right<=d.right+1&&r.top>=d.top-1&&r.bottom<=d.bottom+1,stage:stage.top>=top.bottom-2&&stage.bottom<=copy.top+2,copy:title.top>=copy.top-1&&sub.bottom<=copy.bottom+2&&title.right<=copy.right+1&&sub.right<=copy.right+1,reduced:getComputedStyle(e.querySelector('.dd121-back')).animationName==='none'};});
 const shot=({n,phase,route='normal',win=false})=>p.evaluate(({n,phase,route,win})=>{
  const st=stories14[n],b={n,op:st.op,bg:route==='world'?4:3,route,tag:route==='normal'?'STORY REACH / '+names[n]:'RUSH EPISODE'};
  if(phase==='chapter')movieShow10({...b,shot:'land',title:st.title,sub:st.theme});
  else if(phase==='challenge'){const old=rushContext15;try{if(route!=='normal')rushContext15={n};movieShow10({...b,tag:route==='normal'?b.tag:'WORLD DREAM RUSH',shot:'versus',title:names[n]+' VS '+names[st.op],sub:route==='normal'?'出走前':'出走馬紹介'});}finally{rushContext15=old;}}
  else movieShow10({...b,tag:route==='normal'?b.tag:'RUSH EPILOGUE',shot:win?'award':route==='normal'?'versus':'land',title:win?'勝利 '+names[n]:'惜敗 '+names[n],sub:win?'夢は続く':'次の挑戦へ'});
  return DD121SPInfo().current;
 },{n,phase,route,win});
 const loadImages=()=>p.evaluate(async()=>{const e=document.querySelector('.dd121-scene');await Promise.all([...e.querySelectorAll('img:not([hidden])')].map(x=>x.decode()));const m=e.querySelector('.dd121-back').style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);if(m){const im=new Image();im.src=m[1];await im.decode();if(!im.naturalWidth)throw Error('background decode');}});
 const check=async(n,phase,route='normal',win=false)=>{const q=await shot({n,phase,route,win});a(q,JSON.stringify({n,phase,route}));a.equal(q.n,n);a.equal(q.phase,phase);a.equal(q.route,route);a.equal(q.result,phase==='ending'?win:null);await loadImages();const g=await geometry();a(g.inside&&g.stage&&g.copy&&g.reduced,JSON.stringify({n,phase,viewport,g}));return q;};
 for(let n=1;n<=9;n++){
  let q=await check(n,'chapter');seen.add(q.title);layouts.add(q.layout);if(n===2)a(q.background.includes('sp121_sakura.webp'));
  if(viewport.width===1440||[2,7,8].includes(n))await p.screenshot({path:'qa/DreamGate_121_Chapter_'+n+'_'+viewport.width+'.png'});
  q=await check(n,'challenge');a.equal(q.op,await p.evaluate(n=>stories14[n].op,n));if([3,6].includes(n))await p.screenshot({path:'qa/DreamGate_121_Challenge_'+n+'_'+viewport.width+'.png'});
  for(const win of [true,false]){q=await check(n,'ending','normal',win);if(n===2)await p.screenshot({path:'qa/DreamGate_121_'+(win?'Win':'Loss')+'_'+n+'_'+viewport.width+'.png'});}
  await p.evaluate(()=>movieOff10());a.equal(await p.evaluate(()=>DD121SPInfo().current),null);
 }
 a.equal(seen.size,9);a.equal(layouts.size,9);
 // WORLD challenge and epilogue use the same venue asset that the old renderer assigned, not a fictional flashback.
 for(const phase of ['chapter','challenge','ending']){const q=await check(9,phase,'world',true);if(phase!=='chapter')a.equal(q.background,await p.evaluate(()=>$('mback10').style.backgroundImage));}
 await p.evaluate(()=>{movieShow10({n:2,op:8,shot:'race',mark:'残り200m',positions:[45,49],bg:3,route:'normal',tag:'STORY REACH / '+names[2],title:'最終直線',sub:'攻防'});});a.equal(await p.evaluate(()=>DD121SPInfo().current),null);a(await p.evaluate(()=>DD119RaceInfo().current.phase==='final'));await p.evaluate(()=>movieOff10());
 // Actual gallery buttons exercise story dialogue, cutin, quick PUSH, photo and final scene.
 const details=p.locator('summary').filter({hasText:/^演出鑑賞・開発用$/});if(!await p.locator('#storyWin14').isVisible())await details.click();
 const n=viewport.width===1440?2:8,win=viewport.width===1440;
 await p.locator('#storyPick14').selectOption(String(n));const before=await p.evaluate(()=>({sp:DD121SPInfo().events.at(-1)?.serial||0,race:DD119RaceInfo().trace.at(-1)?.serial||0}));
 await p.locator(win?'#storyWin14':'#storyLoss14').click();await p.waitForFunction(()=>busy&&demoActive);
 await p.waitForFunction(()=>pushResolve!==null,null,{timeout:30000});a(await p.locator('#dd118Push').isEnabled());await p.locator('#dd118Push').click();await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:30000});
 const seenActual=await p.evaluate(before=>DD121SPInfo().events.filter(x=>x.serial>before.sp),before);a.deepEqual(seenActual.map(x=>x.phase),['chapter','challenge','ending']);a(seenActual.every(x=>x.n===n));a.equal(seenActual.at(-1).result,win);
 const rr=await p.evaluate(before=>DD119RaceInfo().trace.filter(x=>x.serial>before.race),before);if(win){a(rr.some(x=>x.phase==='photo-cross'&&x.photo&&x.rank===null));a(rr.some(x=>x.phase==='photo'&&x.photo&&x.rank===null));}else a(rr.some(x=>x.phase==='finish'&&x.rank==='rival'));
 a.equal(await state(),baseline);a.equal(await p.evaluate(()=>DD121SPInfo().current),null);
 // Actual RUSH story gallery uses the same RUSH rendering path (no selection or payout changes).
 if(viewport.width===1440){
  if(!await p.locator('#rushStory15').isVisible())await details.click();
  const last=await p.evaluate(()=>DD121SPInfo().events.at(-1)?.serial||0);
  await p.locator('#storyPick14').selectOption('6');await p.locator('#rushStory15').click();await p.waitForFunction(()=>busy&&demoActive);
  await p.waitForFunction(()=>pushResolve!==null,null,{timeout:30000});await p.locator('#dd118Push').click();await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:30000});
  const scenes=await p.evaluate(last=>DD121SPInfo().events.filter(x=>x.serial>last),last);a.deepEqual(scenes.map(x=>x.phase),['chapter','challenge','ending']);a(scenes.every(x=>x.n===6&&x.route==='rush'));a.equal(scenes.at(-1).result,true);a.equal(await state(),baseline);
 }
 a.deepEqual(errors,[]);rows.push({viewport,uniqueChapters:seen.size,distinctLayouts:layouts.size,normalScenes:36,worldScenes:3,actualStory:win?'win/photo':'loss',actualRushStory:viewport.width===1440,retainedRace:true,resultOnlyAfterFinish:true,embedded:true,recordsUnchanged:true,errors});console.log(JSON.stringify(rows.at(-1)));await p.close();
}
}finally{await b.close();fs.writeFileSync('qa/sp121-results.json',JSON.stringify(rows,null,2))}})().catch(e=>{console.error(e);process.exitCode=1});
