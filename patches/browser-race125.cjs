const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
fs.mkdirSync('qa',{recursive:true});
(async()=>{const b=await chromium.launch({headless:true}),rows=[];
try{for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 const p=await b.newPage({viewport});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(process.env.SITE_URL,{waitUntil:'load'});await p.waitForFunction(()=>typeof DD125Info==='function');a.equal(await p.title(),'P ドリームダービー | v1.25');
 const records=()=>p.evaluate(()=>JSON.stringify({state,queue,paidBalls,fired,entries,outs,saved:localStorage.getItem(DD118_PLAY_KEY)}));
 const baseline=await records();
 await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('filmOn16').checked=false;$('speed').value='0.45';$('motion09').checked=false;document.body.classList.remove('motion09');});
 const details=p.locator('summary').filter({hasText:/^演出鑑賞・開発用$/});
 const paths=new Set();
 for(const [idx,key] of ['escape','lead','inside','outside','three','duel','rebound','long'].entries()){
  if(!await p.locator('#dd119Win').isVisible())await details.click();
  await p.locator('#dd125Pattern').selectOption(key);
  await p.evaluate(key=>{$('speed').value=['outside','three','rebound'].includes(key)?'1':'0.45';},key);
  const prior=await p.evaluate(()=>DD125Info().history.length);
  const win=idx%2===0;
  await p.locator(win?'#dd119Win':'#dd119Loss').click();
  await p.waitForFunction(key=>DD125Info().active?.key===key&&DD125Info().active?.phase==='final',key,{timeout:25000});
  const initial=await p.evaluate(()=>({active:DD125Info().active,rank:DD119RaceInfo().current.rank,src:$('mhorse10').getAttribute('src'),motion:$('movie10').dataset.dd125Motion,third:getComputedStyle(document.querySelector('.dd125-third')).display}));
  a.equal(initial.rank,null);a.equal(initial.motion,'on');a(initial.src.startsWith('assets/race12_'));a.equal(initial.active.third,key==='three');if(key==='three')a.equal(initial.third,'block');
  paths.add(JSON.stringify(initial.active.path));
  if(['outside','three','rebound'].includes(key)){
   await p.locator('#lcd').scrollIntoViewIfNeeded();
   await p.locator('#mhorse10').evaluate(e=>e.decode());
   if(key==='three')await p.locator('.dd125-third').evaluate(e=>e.decode());
   if(viewport.width===1440){
    for(let f=0;f<4;f++){await p.locator('#movie10').screenshot({path:'qa/DreamGate_125_'+key+'_frame'+f+'.png'});await p.waitForTimeout(100);}
   }
   await p.screenshot({path:'qa/DreamGate_125_'+key+'_'+viewport.width+'.png'});
  }
  await p.waitForFunction(()=>pushResolve!==null,null,{timeout:25000});await p.locator('#dd118Push').click();
  await p.waitForFunction(()=>DD125Info().active?.phase==='finish');
  const finish=await p.evaluate(()=>({info:DD125Info().active,rank:DD119RaceInfo().current.rank}));
  a.equal(finish.rank,win?'hero':'rival');a.equal(finish.info.rank,finish.rank);a.equal(finish.info.end[0]>finish.info.end[1],win);
  if(key==='duel'||key==='three')a.equal(finish.info.finishGap,5);
  if(key==='three'&&viewport.width===1440)await p.screenshot({path:'qa/DreamGate_125_Finish_1440.png'});
  await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:25000});
  const hist=await p.evaluate(prior=>DD125Info().history.slice(prior),prior);
  a.deepEqual(hist.map(h=>h.phase),['start','middle','corner','final','finish']);a(hist.every(h=>h.key===key));a.equal(await records(),baseline);a.equal(await p.evaluate(()=>DD125Info().active),null);
 }
 a.equal(paths.size,8);
 // Reach the real normal-race renderer; not the bespoke preview animation.
 await p.evaluate(()=>{$('speed').value='0.45';$('storyOn14').checked=false;window.dd125Normal=preview(()=>race(8,true,'重賞競走',{level:0}));});
 await p.waitForFunction(()=>DD125Info().history.some(e=>e.track&&e.phase==='final'),null,{timeout:30000});
 await p.waitForFunction(()=>pushResolve!==null,null,{timeout:30000});await p.locator('#dd118Push').click();
 await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:30000});a.equal(await records(),baseline);
 // Exercise the actual RUSH race path and motion reduction.
 await p.evaluate(()=>{$('rushStyle09').value='normal';$('rushStoryOn15').checked=false;$('motion09').checked=true;document.body.classList.add('motion09');$('motion09').dispatchEvent(new Event('change'));window.dd125Rush=preview(()=>rushRace10({n:9,hit:false,reach:true,sudden:false},{route:'rush',title:'クラシック決戦',distance:'芝2400m',bg:3}));});
 await p.waitForFunction(()=>DD125Info().active?.n===9&&DD125Info().active?.phase==='final',null,{timeout:30000});
 a(await p.evaluate(()=> $('movie10').dataset.dd125Motion==='off'&&$('mhorse10').getAttribute('src').endsWith('_still.webp')));
 await p.waitForFunction(()=>pushResolve!==null,null,{timeout:30000});await p.locator('#dd118Push').click();
 await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:30000});a.equal(await records(),baseline);
 a.deepEqual(errors,[]);
 const result={viewport,patterns:paths.size,wins:4,losses:4,rankCorrect:true,originalSrc:true,regularRace:true,rushRace:true,reducedMotion:true,stateUnchanged:true,errors};rows.push(result);console.log(JSON.stringify(result));await p.close();
}}finally{await b.close();fs.writeFileSync('qa/race125-results.json',JSON.stringify(rows,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});
