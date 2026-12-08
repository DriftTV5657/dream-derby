const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true}),rows=[];
 try{for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await browser.newPage({viewport});let accept=true;const errors=[];
  p.on('dialog',d=>accept?d.accept():d.dismiss());p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.SITE_URL,{waitUntil:'load'});
  await p.locator('#dd115Reset').waitFor({state:'visible'});
  await p.evaluate(()=>{
   paused=true;firing=false;busy=false;bonus=null;activeHold=null;
   state={mode:'rush',spins:121,hits:6,streak:2,balls:5389,timeLeft:0};
   physical=[];queue=[makeHold(),makeHold()];gateOpen=0;
   fired=100;entries=30;outs=20;gateHits=0;attackerHits=10;ordinaryHits=0;leftHits=20;rightHits=50;paidBalls=210;timeoutOut=0;overflowHits=0;
   localStorage.setItem('dd114-arrangement','instrumental');update();
  });
  await p.waitForFunction(()=>DD115RecoveryInfo().checkpoint?.spins===121);
  const before=await p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,outs}));
  // Simulate a stalled asynchronous variation and changed unsettled data.
  await p.evaluate(()=>{busy=true;state.spins=122;state.balls=5388;activeHold=queue.shift();});
  accept=false;await p.locator('#dd115Resume').click();a.equal(await p.evaluate(()=>state.spins),122);
  accept=true;
  await Promise.all([p.waitForURL(/recover=/),p.locator('#dd115Resume').click()]);
  await p.waitForFunction(()=>window.DD115RecoveryInfo&&state.spins===121);
  a.equal(await p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,outs})),before);
  a(await p.evaluate(()=>!busy&&!bonus&&!firing&&paused&&!activeHold));
  a.equal(await p.evaluate(()=>localStorage.getItem('dd114-arrangement')),'instrumental');
  const url=p.url();
  await Promise.all([p.waitForURL(u=>u.href!==url&&u.searchParams.has('recover')),p.locator('#dd115Reset').click()]);
  await p.waitForFunction(()=>window.DD115RecoveryInfo&&state.spins===0&&state.balls===500);
  a(await p.evaluate(()=>state.hits===0&&state.mode==='normal'&&queue.length===0&&!bonus));
  a.equal(await p.evaluate(()=>localStorage.getItem('dd114-arrangement')),'instrumental');
  a(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  a.deepEqual(errors,[]);
  rows.push({viewport,recovery:'pass',reset:'pass',cancel:'pass',settings:'preserved'});
  await p.close();
 }}finally{await browser.close();fs.writeFileSync('recovery115-results.json',JSON.stringify(rows,null,2));}
 console.log('PASS recovery and reset',JSON.stringify(rows));
})().catch(e=>{console.error(e);process.exitCode=1;});
