// Reproduce the user's normal-stage King reach with standard effects and audio enabled.
// No automatic PUSH in the first run: the browser must progress as a real unattended player.
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});
 const rows=[];
 try{
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
  const p=await browser.newPage({viewport,isMobile:viewport.width<500,hasTouch:viewport.width<500});
  const errors=[],network=[];
  p.on('pageerror',e=>{errors.push(String(e.stack||e));console.log('PAGEERROR',String(e.stack||e));});
  p.on('requestfailed',r=>network.push([r.url(),r.failure()?.errorText]));
  p.on('response',r=>{if(r.status()>=400)network.push([r.url(),r.status()]);});
  await p.goto(process.env.SITE_URL,{waitUntil:'load'});
  const config=await p.evaluate(()=>{
   $('speed').value='0.45';$('custom09').value='standard';
   // Select the actual standard option if the legacy value is named differently.
   if(!$('custom09').value)$('custom09').selectedIndex=0;
   $('sound').checked=true;$('voice').checked=true;$('music').checked=true;
   $('pushTime09').value='8';
   window.__stallTrace=[];
   // The precise source-level reproduction: both route profiles null, route omitted.
   sceneRoute11=null;profile10=null;
   movieShow10({bg:1,shot:'versus',n:6,op:3,tag:'NORMAL REACH',title:'併せ馬リーチ',sub:'出走馬 キング'});
   movieOff10();
   if(!DD115RecoveryInfo().checkpoint)throw Error('initial normal checkpoint missing');
   const hooks=['dd110Spin','race','stepCuts','windows08','pseudo08','shot10','transition10','startBonus','entry10'];
   // Observe exact entry/exit without altering outcomes or adding auto-PUSH.
   const wrap=(name,fn)=>async function(...args){
     const event={name,phase:'enter',at:Date.now(),args:args.map(x=>typeof x==='object'?JSON.stringify(x).slice(0,600):x)};
     __stallTrace.push(event);
     try{const v=await fn.apply(this,args);__stallTrace.push({name,phase:'exit',at:Date.now()});return v;}
     catch(e){__stallTrace.push({name,phase:'error',error:String(e.stack||e)});throw e;}
   };
   window.dd110Spin=wrap('dd110Spin',window.dd110Spin);
   race=wrap('race',race);stepCuts=wrap('stepCuts',stepCuts);windows08=wrap('windows08',windows08);
   pseudo08=wrap('pseudo08',pseudo08);shot10=wrap('shot10',shot10);
   transition10=wrap('transition10',transition10);startBonus=wrap('startBonus',startBonus);entry10=wrap('entry10',entry10);
   window.__kingTest=(hit,n,seed,rare=-1,sudden=false,detour=-1)=>{
     // Only cosmetic randomness is deterministic in this isolated browser.
     let x=seed>>>0;Math.random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
     const originalPlan=window.__original111Plan||(window.__original111Plan=DD111.plan);DD111.plan=(ticket,level,...args)=>{const p=originalPlan(ticket,level,...args);return (rare>=0||detour>=0)?{...p,revival:!!ticket.hit}:p;};
     const h=makeHold(),d=draw('normal',[hit?0:.9999,(n-.5)/9,sudden?0:.5,.9]);
     h.results.normal={...d,reach:true};h.kinds.normal='normal';h.shapes.normal='shoe';h.revealed=true;
     state.mode='normal';if(rare>=0){rareLeft=1;rareIndex=rare;}queue.push(h);paused=false;if(detour>=0){const enabled=$('dg116enabled');enabled.checked=false;enabled.dispatchEvent(new Event('change'));enabled.checked=true;enabled.dispatchEvent(new Event('change'));rareLeft=0;stageAge=7;const old=crypto.getRandomValues,random=Math.random;const values=[0,(detour+.1)/3,.9];crypto.getRandomValues=a=>{a[0]=Math.floor((values.shift()??.9)*4294967296);return a;};Math.random=()=>.5;try{consume()}finally{crypto.getRandomValues=old;Math.random=random}}else consume();
   };
   window.__finishKingBonus=()=>{let guard=180;devMode=true;$('power').value='88';while(bonus&&guard--){launch();for(let j=0;j<1800&&(physical.length||bonus?.cool>0);j++)step(1/120);}return !bonus;};
   return {custom:$('custom09').value,voice:$('voice').checked,music:$('music').checked,options:[...$('custom09').options].map(x=>[x.value,x.text]),motion:$('motion09').checked};
  });
  console.log('CONFIG',JSON.stringify({viewport,config}));
  await p.locator('#leftPower').click();
  const cases=[[false,6,1],[false,6,2],[false,6,3],[true,6,4],...Array.from({length:9},(_,i)=>[false,i+1,100+i]),...Array.from({length:8},(_,i)=>[true,[1,2,3,4,5,7,8,9][i],200+i]),...Array.from({length:4},(_,i)=>[true,6,300+i,i,false]),[false,6,310,0,false],[true,7,311,-1,true],...Array.from({length:3},(_,i)=>[false,6,320+i,-1,false,i]),...Array.from({length:3},(_,i)=>[true,6,330+i,-1,false,i])];
  for(const [hit,n,seed,rare=-1,sudden=false,detour=-1] of cases){
   const before=await p.evaluate(()=>({hits:state.hits,spins:state.spins,paid:paidBalls,attacker:attackerHits,cabinetEvents:DD116Info().gameTrace.length,specialCount:DD116Info().special.trace.length,wanderCount:DD116Info().wander.trace.length}));
   await p.evaluate(args=>__kingTest(...args),[hit,n,seed,rare,sudden,detour]);
   try{
    if(hit){await p.waitForFunction(()=>!!bonus,{},{timeout:90000});assert(await p.evaluate(()=>__finishKingBonus()));}
    await p.waitForFunction(()=>!busy,{},{timeout:90000});
    const snap=await p.evaluate(()=>({spins:state.spins,hits:state.hits,mode:state.mode,trace:__stallTrace.slice(-16)}));
    assert.equal(snap.spins,before.spins+1);assert.equal(snap.hits,before.hits+(hit?1:0));
    assert.equal(snap.mode,hit?([3,7,9].includes(n)?'upper':'rush'):'normal');
    if(hit){await p.waitForFunction(({hits,mode})=>DD116Info().gameTrace.some(e=>e.event==='hit'&&e.hits===hits)&&DD116Info().gameTrace.some(e=>e.event==='rush-entry'&&e.hits===hits&&e.mode===mode),{hits:snap.hits,mode:snap.mode},{timeout:5000});}
    else{assert(!(await p.evaluate(h=>DD116Info().gameTrace.some(e=>e.event==='hit'&&e.hits>h),before.hits)));}

    const after=await p.evaluate(()=>({paid:paidBalls,attacker:attackerHits,special:DD116Info().special.trace}));
    const newSpecial=after.special.slice(before.specialCount);
    if(rare>=0&&hit){const theme=['rain','sunset','dawn','white'][rare];assert(newSpecial.some(e=>e.title===['雨上がりの逆転','黄昏の逆転劇','夜明けの奇跡','白馬の導き'][rare]&&!e.preview));assert(newSpecial.some(e=>e.theme===theme&&e.title.endsWith(' BONUS')&&!e.preview));assert(newSpecial.some(e=>e.theme===theme&&e.title==='RUSH 突入'&&!e.preview));}
    if(!hit)assert.equal(newSpecial.length,0);
    if(sudden)assert(newSpecial.some(e=>e.theme==='sudden'&&e.title==='RUSH 突入'&&!e.preview));
    if(detour>=0){const route=['rush','special','world'][detour],events=await p.evaluate(()=>DD116Info().wander.trace);assert(events.slice(before.wanderCount).some(e=>e.event==='reach'&&e.route===route&&e.hit===hit));assert.equal(snap.mode,hit?'rush':'normal');if(hit){assert(events.slice(before.wanderCount).some(e=>e.event==='revival'&&e.route===route));assert(newSpecial.some(e=>e.title===['夢の舞台へ、再び','伝説は終わらない','世界を駆ける逆転劇'][detour]&&!e.preview));}const live=await p.evaluate(spin=>DD116Info().reach.liveTrace.filter(e=>e.spin===spin).map(e=>e.phase),snap.spins);assert.deepEqual(live,[0,1,2]);assert.equal(await p.evaluate(()=>DD116Info().reach.live),false);}
    assert.equal(after.paid-before.paid,hit?1000:0);assert.equal(after.attacker-before.attacker,hit?100:0);
    assert.deepEqual(errors,[]);
    console.log('PASS STANDARD REACH',JSON.stringify({viewport,n,hit,seed,snap}));
    rows.push({viewport,n,hit,seed,ok:true});
   }catch(e){
    const snap=await p.evaluate(()=>({busy,bonus:!!bonus,mode:state.mode,queue:queue.length,active:activeHold,waitingPush:!!pushResolve,trace:__stallTrace.slice(-40),dd110:DD110Trace().slice(-15),dd111:DD111Trace().slice(-15),dialogue:window.DD112DialogueTrace?.().slice(-12),status:window.DD115RecoveryInfo?.(),text:$('lcd').innerText.slice(0,700)}));
    console.log('STALL',JSON.stringify({viewport,n,hit,seed,snap,errors,network}));
    await p.screenshot({path:'stall-'+viewport.width+'-'+seed+'.png',fullPage:true});
    rows.push({viewport,n,hit,seed,ok:false,snap,errors,network});
    break;
   }
  }
  // Exercise the actual consecutive-hit flow around the existing WORLD route threshold.
  await p.evaluate(()=>{
   state.mode='upper';if(typeof worldTier==='function')state.world=false;state.streak=7;rareLeft=0;
   const styles=$('rushStyle09');styles.value=[...styles.options].find(o=>o.value!=='world').value;
   if(window.__original111Plan)DD111.plan=window.__original111Plan;
   window.__worldTest=()=>{
    const h=makeHold(),d=draw('upper',[0,(7-.5)/9,.5,.9]);
    h.results.upper={...d,reach:true};h.kinds.upper='normal';h.shapes.upper='shoe';h.revealed=true;
    if(h.results.world){h.results.world={...d,next:'upper',reach:true};h.kinds.world='normal';h.shapes.world='shoe';}
    queue.push(h);paused=false;consume();
   };
  });
  for(const streak of [8,9,10]){
   const before=await p.evaluate(()=>({hits:state.hits,paid:paidBalls,trace:DD116Info().special.trace.length}));
   await p.evaluate(()=>__worldTest());
   await p.waitForFunction(()=>!!bonus,{},{timeout:90000});assert(await p.evaluate(()=>__finishKingBonus()));
   await p.waitForFunction(()=>!busy,{},{timeout:90000});
   const after=await p.evaluate(()=>({streak:state.streak,hits:state.hits,paid:paidBalls,mode:state.mode,route:DD116Info().world.route,trace:DD116Info().special.trace}));
   assert.equal(after.streak,streak);assert.equal(after.hits,before.hits+1);assert.equal(after.paid,before.paid+1000);assert.equal(after.mode,'upper');assert.equal(after.route,streak>=9?'world':'special');
   assert.equal(after.trace.slice(before.trace).filter(e=>e.title==='WORLD RUSH 昇格'&&!e.preview).length,streak===9?1:0);
   assert.deepEqual(errors,[]);rows.push({viewport,worldStreak:streak,ok:true});console.log('PASS WORLD ROUTE',JSON.stringify({viewport,streak,route:after.route}));
  }
  await p.close();
 }
 }finally{await browser.close();fs.writeFileSync('freeze116-results.json',JSON.stringify(rows,null,2));}
 assert(rows.length===72&&rows.every(x=>x.ok),'standard reach reproduction failed; inspect STALL records');
})().catch(e=>{console.error(e);process.exitCode=1;});
