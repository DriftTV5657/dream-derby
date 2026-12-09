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
   window.__stallTrace=[];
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
   window.__kingTest=(hit,n,seed)=>{
     // Only cosmetic randomness is deterministic in this isolated browser.
     let x=seed>>>0;Math.random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
     const h=makeHold(),d=draw('normal',[hit?0:.9999,(n-.5)/9,.5,.9]);
     h.results.normal={...d,reach:true};h.kinds.normal='normal';h.shapes.normal='shoe';h.revealed=true;
     state.mode='normal';queue.push(h);paused=false;consume();
   };
   window.__finishKingBonus=()=>{let guard=180;devMode=true;$('power').value='88';while(bonus&&guard--){launch();for(let j=0;j<1800&&(physical.length||bonus?.cool>0);j++)step(1/120);}return !bonus;};
   return {custom:$('custom09').value,voice:$('voice').checked,music:$('music').checked,options:[...$('custom09').options].map(x=>[x.value,x.text]),motion:$('motion09').checked};
  });
  console.log('CONFIG',JSON.stringify({viewport,config}));
  await p.locator('#leftPower').click();
  for(const [hit,n,seed] of [[false,6,1],[false,6,2],[false,6,3],[true,6,4],[false,7,5],[false,3,6],[false,8,7]]){
   await p.evaluate(([hit,n,seed])=>__kingTest(hit,n,seed),[hit,n,seed]);
   try{
    if(hit){await p.waitForFunction(()=>!!bonus,{},{timeout:90000});assert(await p.evaluate(()=>__finishKingBonus()));}
    await p.waitForFunction(()=>!busy,{},{timeout:90000});
    const snap=await p.evaluate(()=>({spins:state.spins,hits:state.hits,mode:state.mode,trace:__stallTrace.slice(-16)}));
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
  await p.close();
 }
 }finally{await browser.close();fs.writeFileSync('stall116-results.json',JSON.stringify(rows,null,2));}
 assert(rows.length===14&&rows.every(x=>x.ok),'standard reach reproduction failed; inspect STALL records');
})().catch(e=>{console.error(e);process.exitCode=1;});
