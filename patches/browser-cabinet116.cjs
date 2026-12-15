const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true});const results=[];
 try{
  for(const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:720}]){
   const p=await browser.newPage({viewport});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
   await p.goto(process.env.SITE_URL,{waitUntil:'load'});await p.waitForFunction(()=>typeof DD116Info==='function');
   await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;});
   const baseline=await p.evaluate(()=>JSON.stringify({state,fired,paidBalls,queue:queue.length}));
   const dims=await p.evaluate(()=>{const a=$('lcd').getBoundingClientRect(),h=document.querySelector('.lcdholdbar').getBoundingClientRect();return {width:a.width,height:a.height,hold:h.height,overflow:document.documentElement.scrollWidth-innerWidth}});
   assert(dims.width>=(viewport.width===320?170:viewport.width===390?210:380),JSON.stringify(dims));
   assert(dims.overflow<=2,JSON.stringify({viewport,dims,overflowing:await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&getComputedStyle(e).position!=='absolute'}).slice(0,12).map(e=>[e.tagName,e.id,String(e.className),Math.round(e.getBoundingClientRect().right)]))}));
   const placement=await p.evaluate(()=>{const l=$('lcd').getBoundingClientRect(),c=$('playfield').getBoundingClientRect(),b=$('board');return {embedded:$('lcd').parentElement===b&&getComputedStyle($('lcd')).position==='absolute',x:(l.left-c.left)/c.width,y:(l.top-c.top)/c.height,w:l.width/c.width,h:l.height/c.height,inside:l.left>=c.left&&l.right<=c.right&&l.top>=c.top&&l.bottom<=c.bottom,boardRatio:c.width/c.height};});
   assert(placement.embedded&&placement.inside,JSON.stringify(placement));
   for(const [k,expected] of Object.entries({x:.1833,y:.1884,w:.6334,h:.4058,boardRatio:600/690}))assert(Math.abs(placement[k]-expected)<.015,JSON.stringify(placement));
   assert(await p.evaluate(()=>!document.querySelector('.dg-mech').classList.contains('on')));
   await p.screenshot({path:'dream-gate-'+viewport.width+'.png',fullPage:true});
   for(const k of ['drop','gate','shoe','frame','sudden','rainbow','rush','dream']){
     await p.locator('button[data-dg="'+k+'"]').click();await p.waitForFunction(k=>DD116Info().kind===k,k);
     assert(await p.evaluate(()=>getComputedStyle(document.querySelector('.dg-mech')).pointerEvents==='none'));
     const visual=await p.evaluate(k=>{const m=document.querySelector('.dg-mech'),c=document.querySelector('.dg116'),d=m.querySelector('.dg-drop'),l=m.querySelector('.dg-half-left'),rail=c.querySelector('.dg-rail i');return {active:c.dataset.dgActive,kind:m.dataset.kind,visible:m.classList.contains('on'),drop:getComputedStyle(d).animationName,left:getComputedStyle(l).animationName,rail:getComputedStyle(rail).animationName,overlay:getComputedStyle(m).animationName,light:c.style.getPropertyValue('--dg-light'),halves:m.querySelectorAll('.dg-shoe').length}},k);
     assert.equal(visual.active,k);assert.equal(visual.visible,!['frame','rainbow'].includes(k));
     if(['drop','sudden','rush','dream'].includes(k))assert.equal(visual.drop,'dgFall');
     if(k==='shoe'){assert.equal(visual.drop,'dgShoe');assert.equal(visual.left,'dgLeft');assert.equal(visual.halves,2);}
     if(k==='rainbow')assert.equal(visual.rail,'dgRainbow');
     if(k==='sudden')assert.equal(visual.overlay,'dgReveal');
     if(k==='rush')assert.equal(visual.light,'#ff7847');
     if(k==='dream')assert.equal(visual.light,'#fff2cc');
     if(k!=='frame'){await p.waitForTimeout(300);await p.screenshot({path:'dream-gate-'+k+'-'+viewport.width+'.png',fullPage:true});}
     await p.waitForFunction(()=>DD116Info().kind==='',null,{timeout:3000});
   }
   // Overlapping previews must replace the active effect and restore idle state.
   await p.locator('button[data-dg="sudden"]').click();
   await p.locator('button[data-dg="dream"]').click();
   assert.equal(await p.evaluate(()=>DD116Info().kind),'dream');
   await p.waitForFunction(()=>DD116Info().kind==='',null,{timeout:3500});
   // Disable an effect while active and check that overlay and lighting clear.
   await p.locator('button[data-dg="rainbow"]').click();
   await p.locator('#dg116enabled').uncheck();
   assert(await p.evaluate(()=>!document.querySelector('.dg116').hasAttribute('data-dg-active')&&!document.querySelector('.dg-mech').classList.contains('on')));
   await p.locator('button[data-dg="drop"]').click();
   assert.equal(await p.evaluate(()=>DD116Info().kind),'');
   assert.equal(await p.evaluate(()=>JSON.stringify({state,fired,paidBalls,queue:queue.length})),baseline);
   await p.locator('#dg116enabled').check();
   await p.reload();assert(await p.locator('#dg116enabled').isChecked());
   assert.deepEqual(errors,[]);
   results.push({viewport,dims,previews:8,gameUnchanged:true,errors});
   await p.close();
  }
  // Normal-mode scenic detours: deterministic cosmetic entropy only inside an isolated browser.
  const detour=await browser.newPage({viewport:{width:390,height:844}});const detourErrors=[];detour.on('pageerror',e=>detourErrors.push(String(e)));
  await detour.goto(process.env.SITE_URL,{waitUntil:'load'});await detour.waitForFunction(()=>typeof DD116Info==='function');
  const detourRows=await detour.evaluate(()=>{
   const savedRandom=Math.random,savedEntropy=crypto.getRandomValues.bind(crypto);let values=[];
   const invariant=()=>JSON.stringify({mode:state.mode,hits:state.hits,balls:state.balls,streak:state.streak,paidBalls,queue:queue.length});
   Math.random=()=>.5;crypto.getRandomValues=a=>{a[0]=Math.floor((values.shift()??.9)*4294967296);return a;};
   const rows=[];const baseline=invariant();const advance=()=>{state.spins++;chooseStage(false);if(invariant()!==baseline)throw Error('detour changed lottery state or payout');return DD116Info().wander;};
   try{
    for(const [route,index,duration] of [['rush',0,2],['special',1,3],['world',2,5]]){
     rareLeft=0;stageAge=7;values=[0,(index+.1)/3,(duration-2+.1)/4];
     let snap=advance();if(snap.route!==route||snap.remaining!==duration-1||$('lcd').dataset.dgWander!==route)throw Error('detour entry '+JSON.stringify(snap));
     chooseStage(false);if(DD116Info().wander.remaining!==duration-1)throw Error('same spin consumed duration twice');
     for(let n=1;n<duration;n++){snap=advance();if(snap.route!==route||snap.remaining!==duration-1-n)throw Error('incorrect detour duration');}
     snap=advance();if(snap.route||lcd.dataset.dgWander)throw Error('detour did not expire');
     rows.push({route,duration,normalStateUnchanged:true});
    }
    stageAge=7;values=[0,.1,.9];advance();rareLeft=1;rareIndex=0;const snap=advance();if(snap.route||$('lcd').dataset.rare!=='rain')throw Error('original rare stage lost priority');
    return rows;
   }finally{Math.random=savedRandom;crypto.getRandomValues=savedEntropy;}
  });
  assert.equal(detourRows.length,3);assert.deepEqual(detourErrors,[]);results.push({detourRows,existingRarePriority:true});await detour.close();
  // Interaction preview: tap, hold, final PUSH, unattended progress and state preservation.
  const reach=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  const reachErrors=[];reach.on('pageerror',e=>reachErrors.push(String(e)));
  await reach.goto(process.env.SITE_URL,{waitUntil:'load'});await reach.waitForFunction(()=>typeof DD116Info==='function');
  await reach.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;});
  const reachBefore=await reach.evaluate(()=>JSON.stringify({state,fired,paidBalls,queue:queue.length}));
  const trigger=reach.locator('#dg116reachPreview'),input=reach.locator('#dg116reachPanel .dg-reach-input');
  await trigger.click();await reach.waitForFunction(()=>DD116Info().reach.phase===0);
  await input.click();await input.click();assert((await reach.evaluate(()=>DD116Info().reach.progress))>=28);
  await reach.waitForFunction(()=>DD116Info().reach.phase===1);await input.dispatchEvent('pointerdown',{pointerId:1});await reach.waitForTimeout(450);assert((await reach.evaluate(()=>DD116Info().reach.progress))>=10);await input.dispatchEvent('pointerup',{pointerId:1});
  await reach.waitForFunction(()=>DD116Info().reach.phase===2);await input.click();assert.equal(await reach.evaluate(()=>DD116Info().reach.progress),100);
  await reach.waitForFunction(()=>DD116Info().reach.phase===-1);await reach.waitForFunction(()=>DD116Info().kind==='');
  await trigger.click();await reach.waitForFunction(()=>DD116Info().reach.phase===-1,null,{timeout:12000});await reach.waitForFunction(()=>DD116Info().kind==='');
  assert.deepEqual(await reach.evaluate(()=>DD116Info().reach.trace.slice(-6)),[0,1,2,0,1,2]);
  assert.equal(await reach.evaluate(()=>JSON.stringify({state,fired,paidBalls,queue:queue.length})),reachBefore);
  await trigger.click();await reach.locator('#dg116reachPanel .dg-reach-cancel').click();assert.equal(await reach.evaluate(()=>DD116Info().reach.phase),-1);
  assert.deepEqual(reachErrors,[]);results.push({reachPreview:true,tap:true,hold:true,single:true,unattended:true,gameUnchanged:true});await reach.close();
  // Audio scheduling and cancellation, independent of the muted visual tests.
  const audioPage=await browser.newPage({viewport:{width:1440,height:900}});
  const audioErrors=[];audioPage.on('pageerror',e=>audioErrors.push(String(e)));
  await audioPage.goto(process.env.SITE_URL,{waitUntil:'load'});
  await audioPage.waitForFunction(()=>typeof DD116Info==='function');
  await audioPage.evaluate(()=>{$('sound').checked=true;$('voice').checked=false;$('music').checked=false;});
  const audio=()=>audioPage.evaluate(()=>DD116Info().audio);
  const preview=k=>audioPage.locator('button[data-dg="'+k+'"]').click();
  const setVolume=v=>audioPage.locator('#dg116volume').evaluate((e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));},v);
  await setVolume(0);const initial=(await audio()).trace.length;await preview('drop');
  assert.equal((await audio()).trace.length,initial);assert.equal((await audio()).nodes,0);
  await audioPage.waitForFunction(()=>DD116Info().kind==='');
  for(const v of [50,100]){
   await setVolume(v);assert.equal((await audio()).volume,v);
   await preview('drop');await audioPage.waitForFunction(()=>DD116Info().audio.state==='running');
   const snap=await audio();assert(snap.nodes>0);assert(snap.trace.some(e=>e.k==='drop'&&e.label==='impact-sub'&&Math.abs(e.offset-.272)<.001));
   await audioPage.waitForFunction(()=>DD116Info().kind==='');assert.equal((await audio()).nodes,0);
  }
  const beforePush=await audioPage.evaluate(()=>({count:DD116Info().push.count,state:JSON.stringify({state,fired,paidBalls,queue:queue.length})}));
  await audioPage.locator('#dg116pushPreview').click();
  const push=await audioPage.evaluate(()=>({push:DD116Info().push,trace:DD116Info().audio.trace,animation:getComputedStyle(document.querySelector('.push')).animationName,rail:getComputedStyle(document.querySelector('.dg-rail i')).backgroundColor}));
  assert.equal(push.push.count,beforePush.count+1);assert(push.push.active);assert.equal(push.animation,'dgPushStrike');assert.equal(push.rail,'rgb(255, 224, 160)');assert(push.trace.some(x=>x.k==='push'&&x.label==='push-clunk'));assert(push.trace.some(x=>x.k==='push'&&x.label==='push-buzz'));
  await audioPage.screenshot({path:'dream-gate-push.png',fullPage:true});
  await audioPage.waitForFunction(()=>!DD116Info().push.active&&DD116Info().audio.nodes===0);
  assert.equal(await audioPage.evaluate(()=>JSON.stringify({state,fired,paidBalls,queue:queue.length})),beforePush.state);
  await preview('sudden');const sudden=(await audio()).trace.filter(e=>e.k==='sudden');assert(sudden.some(e=>e.label==='impact-sub'&&Math.abs(e.offset-.502)<.001));assert(sudden.every(e=>e.offset>=.23));
  await audioPage.locator('#dg116enabled').uncheck();assert.equal((await audio()).nodes,0);
  await audioPage.locator('#dg116enabled').check();
  await preview('shoe');assert((await audio()).trace.some(e=>e.k==='shoe'&&e.label==='metal-lock'&&Math.abs(e.offset-.52)<.001));
  await audioPage.evaluate(()=>{$('sound').checked=false;$('sound').dispatchEvent(new Event('change',{bubbles:true}));});assert.equal((await audio()).nodes,0);
  await audioPage.waitForFunction(()=>DD116Info().kind==='');
  await audioPage.reload();assert.equal((await audio()).volume,100);
  assert.deepEqual(audioErrors,[]);results.push({audioScheduling:true,volume:[0,50,100],cancellation:true,persistence:true,errors:audioErrors});
  await audioPage.close();
  const p=await browser.newPage({reducedMotion:'reduce'});await p.goto(process.env.SITE_URL);for(const k of ['drop','gate','shoe','frame','sudden','rainbow','rush','dream']){await p.locator('button[data-dg="'+k+'"]').click();assert.equal(await p.evaluate(()=>DD116Info().kind),'');}await p.close();
  console.log(JSON.stringify(results));fs.writeFileSync('cabinet116-results.json',JSON.stringify(results,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
