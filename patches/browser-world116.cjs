const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const rows=[];
 try{
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
  const p=await browser.newPage({viewport});const errors=[];p.on('pageerror',e=>{errors.push(String(e.stack||e));console.log('WORLD PAGEERROR',String(e.stack||e));});
  await p.goto(process.env.SITE_URL,{waitUntil:'load'});
  await p.evaluate(()=>{
   $('speed').value='0.45';$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('pushTime09').value='8';if($('pushTime09').value!=='8')throw Error('Missing finite PUSH timeout option');
   const style=$('rushStyle09');style.value=[...style.options].find(o=>o.value!=='world').value;
   window.testHold=(u,n)=>{const saved=Math.random;let calls=0;const values=[u,(n-.5)/9,.5,.9,.5,.9,.5,.5,.5,.5];Math.random=()=>{calls++;return values.shift()??.5;};let h;try{h=makeHold()}finally{Math.random=saved;}if(calls!==10)throw Error('hold entropy count '+calls);h.revealed=true;return h;};
   window.finishWorldBonus=()=>{let guard=180;devMode=true;$('power').value='88';while(bonus&&guard--){launch();for(let j=0;j<1800&&(physical.length||bonus?.cool>0);j++)step(1/120);}return !bonus;};
   window.runWorldHold=h=>{queue.push(h);paused=false;consume();};
   state.mode='upper';state.world=false;state.streak=8;update();
   window.precomputedWorld=testHold(.94,6);
  });
  await p.locator('#leftPower').click();
  const pre=await p.evaluate(()=>({upper:precomputedWorld.results.upper,world:precomputedWorld.results.world,key:worldHoldKey(precomputedWorld),mode:$('mode').textContent}));
  assert.equal(pre.upper.hit,false);assert.equal(pre.world.hit,true);assert.equal(pre.key,'upper');assert.equal(pre.mode,'ドリームRUSH');
  async function waitWorld(predicate,label){try{await p.waitForFunction(predicate,{},{timeout:90000});}catch(e){const snap=await p.evaluate(()=>({state,busy,bonus:!!bonus,paused,queue:queue.length,active:activeHold,waitingPush:!!pushResolve,pushTime:$('pushTime09').value,style:$('rushStyle09').value,profile:profile10,text:$('lcd').innerText.slice(0,500),recovery:window.DD115RecoveryInfo?.()}));console.log('WORLD STALL',JSON.stringify({label,viewport,snap,errors}));await p.screenshot({path:'world-stall-'+viewport.width+'.png',fullPage:true});throw e;}}
  async function run(u,n,hit){
   const before=await p.evaluate(()=>({hits:state.hits,paid:paidBalls,spins:state.spins}));
   await p.evaluate(([u,n])=>runWorldHold(testHold(u,n)),[u,n]);
   if(hit){await waitWorld(()=>!!bonus,'bonus');assert(await p.evaluate(()=>finishWorldBonus()));}
   await waitWorld(()=>!busy,'finish');
   const a=await p.evaluate(()=>({hits:state.hits,paid:paidBalls,spins:state.spins,mode:state.mode,world:worldTier(),streak:state.streak,label:$('mode').textContent,route:route10(state.mode),time:state.timeLeft}));
   assert.equal(a.hits,before.hits+Number(hit));assert.equal(a.paid,before.paid+(hit?1000:0));assert.equal(a.spins,before.spins+1);return a;
  }
  let a=await run(0,7,true);assert.equal(a.world,true);assert.equal(a.streak,9);assert.equal(a.label,'WORLD RUSH');assert.equal(a.route,'world');
  assert.equal(await p.evaluate(()=>worldHoldKey(precomputedWorld)),'world');
  // A hold created before promotion is consumed using the precomputed WORLD result.
  const before=await p.evaluate(()=>({hits:state.hits,paid:paidBalls}));
  await p.evaluate(()=>runWorldHold(precomputedWorld));
  await waitWorld(()=>!!bonus,'bonus');assert(await p.evaluate(()=>finishWorldBonus()));await waitWorld(()=>!busy,'finish');
  const kept=await p.evaluate(()=>({hits:state.hits,paid:paidBalls,world:worldTier(),mode:state.mode}));
  assert.equal(kept.hits,before.hits+1);assert.equal(kept.paid,before.paid+1000);assert.equal(kept.world,true);assert.equal(kept.mode,'upper');
  // Persistent game state and recovery checkpoint must remain compatible.
  await p.evaluate(()=>save());
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('dd-v03')).world),true);
  await p.reload({waitUntil:'load'});await p.waitForFunction(()=>typeof worldTier==='function'&&worldTier());
  assert.equal(await p.evaluate(()=>$('mode').textContent),'WORLD RUSH');
  await p.evaluate(()=>{$('speed').value='0.45';$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('pushTime09').value='8';});
  // Reload re-creates test helpers; define them again through a small local wrapper.
  await p.evaluate(()=>{
   window.testHold=(u,n)=>{const saved=Math.random;const values=[u,(n-.5)/9,.5,.9,.5,.9,.5,.5,.5,.5];Math.random=()=>values.shift()??.5;try{const h=makeHold();h.revealed=true;return h;}finally{Math.random=saved;}};
   window.runWorldHold=h=>{queue.push(h);paused=false;consume();};
  });
  const exits=await p.evaluate(()=>DD116WorldExitInfo().count);
  a=await run(.95,7,false);assert.equal(a.world,false);assert.equal(a.mode,'time');assert.equal(a.time,100);
  assert.equal(await p.evaluate(()=>DD116WorldExitInfo().count),exits+1);
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('dd-v03')).world),false);
  await p.evaluate(()=>{state.mode='normal';state.world=false;const styles=$('rushStyle09');styles.value='world';chooseStage(false);update();});
  assert.equal(await p.evaluate(()=>worldTier()),false);
  assert.equal(await p.evaluate(()=>worldHoldKey(testHold(.94,6))),'normal');
  // Exercise the actual recovery UI, including a hold obtained before a reload.
  p.on('dialog',d=>d.accept());
  await p.evaluate(()=>{
   paused=true;firing=false;busy=false;bonus=null;activeHold=null;physical=[];gateOpen=0;
   state={mode:'upper',world:true,spins:151,hits:10,streak:10,balls:8500,timeLeft:0};
   queue=[testHold(.94,6),testHold(.95,7)];
   update();save();
  });
  await p.waitForFunction(()=>DD115RecoveryInfo().checkpoint?.spins===151);
  const recoveryBefore=await p.evaluate(()=>JSON.stringify({state,queue,paidBalls,fired}));
  await p.evaluate(()=>{busy=true;state.spins++;state.world=false;activeHold=queue.shift();});
  const originalUrl=p.url();
  await Promise.all([p.waitForURL(u=>u.href!==originalUrl&&u.searchParams.has('recover')),p.locator('#dd115Resume').click()]);
  await p.waitForFunction(()=>typeof worldTier==='function'&&worldTier()&&state.spins===151&&paused);
  assert.equal(await p.evaluate(()=>JSON.stringify({state,queue,paidBalls,fired})),recoveryBefore);
  assert.equal(await p.evaluate(()=>worldHoldKey(queue[0])),'world');
  assert.equal(await p.evaluate(()=>queue[0].results.world.hit),true);
  assert.equal(await p.evaluate(()=>queue[1].results.world.hit),false);
  const recoveredUrl=p.url();
  await Promise.all([p.waitForURL(u=>u.href!==recoveredUrl&&u.searchParams.has('recover')),p.locator('#dd115Reset').click()]);
  await p.waitForFunction(()=>state.mode==='normal'&&state.spins===0&&!worldTier());
  assert.equal(await p.evaluate(()=>queue.length),0);
  assert.deepEqual(errors,[]);rows.push({viewport,promotion:true,precomputedHold:true,allSymbolContinuation:true,saveReload:true,missToTime:true,worldEnding:true,normalIsolated:true,recoveryWithWorldHolds:true,reset:true});
  await p.close();
 }
 }finally{await browser.close();fs.writeFileSync('world116-results.json',JSON.stringify(rows,null,2));}
 assert.equal(rows.length,2);console.log(JSON.stringify(rows));
})().catch(e=>{console.error(e);process.exitCode=1;});
