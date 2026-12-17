const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
fs.mkdirSync('qa',{recursive:true});
(async()=>{
 const b=await chromium.launch({headless:true});const rows=[];
 try{for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.SITE_URL,{waitUntil:'load'});
  const old=viewport.width===1440?'rush':'upper';
  await p.evaluate(old=>{
   $('speed').value='0.45';$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('filmOn16').checked=false;$('motion09').checked=false;document.body.classList.remove('motion09');$('rushStyle09').value='quiet';$('pushTime09').value='8';
   state={mode:old,world:false,spins:150,hits:9,streak:9,balls:8500,timeLeft:0};chooseStage(false);update();save();
   window.make124=(u,n)=>{const prior=Math.random,v=[u,(n-.5)/9,.5,.9,.5,.9,.5,.5,.5,.5];Math.random=()=>v.shift()??.5;try{return makeHold()}finally{Math.random=prior;}};
   window.finish124=()=>{let guard=180;devMode=true;$('power').value='88';while(bonus&&guard--){launch();for(let j=0;j<1800&&(physical.length||bonus?.cool>0);j++)step(1/120);}return !bonus;};
   window.prior124=make124(.94,6);
  },old);
  a.equal(await p.evaluate(()=>worldTier()),false);
  a.equal(await p.evaluate(()=>worldHoldKey(prior124)),old);
  // A regular 666 hit is enough. The existing draw output is normally 'rush'.
  const d=await p.evaluate(()=>{const h=make124(0,6);const d=h.results[state.mode];queue.push(h);paused=false;consume();return d});
  a.equal(d.next,'rush');a.equal(d.n,6);a(d.hit);
  await p.waitForFunction(()=>!!bonus,null,{timeout:90000});
  a(await p.evaluate(()=>worldTier()&&state.streak===10&&state.hits===10&&state.mode==='upper'));
  a(await p.evaluate(()=>worldHoldKey(prior124)==='world'&&prior124.results.world.hit===true&&prior124.results.upper.hit===false));
  a(await p.evaluate(()=>finish124()));
  await p.locator('#dd115Confirm').waitFor({state:'visible',timeout:30000});await p.locator('#dd115Confirm').click();
  await p.waitForFunction(()=>DD116Info().special.trace.some(e=>e.title==='WORLD RUSH 昇格'),null,{timeout:30000});
  if(await p.locator('.dg-special-entry').isVisible())await p.screenshot({path:'qa/DreamGate_124_Promotion_'+viewport.width+'.png'});
  await p.waitForFunction(()=>!busy,null,{timeout:90000});
  const actual=await p.evaluate(()=>({mode:state.mode,world:worldTier(),streak:state.streak,hits:state.hits,spins:state.spins,paid:paidBalls,label:$('mode').textContent,route:route10(state.mode),saved:JSON.parse(localStorage.getItem(DD118_PLAY_KEY)),cards:DD116Info().special.trace.filter(e=>e.title==='WORLD RUSH 昇格').length}));
  a.equal(actual.mode,'upper');a.equal(actual.world,true);a.equal(actual.streak,10);a.equal(actual.hits,10);a.equal(actual.spins,151);a.equal(actual.paid,1000);a.equal(actual.label,'WORLD RUSH');a.equal(actual.route,'world');a.equal(actual.saved.world,true);a.equal(actual.cards,1);
  await p.locator('#lcd').scrollIntoViewIfNeeded();await p.screenshot({path:'qa/DreamGate_124_WORLD_'+viewport.width+'.png'});
  // Migrate already-qualified active old records without awarding any extra hit or balls.
  await p.evaluate(old=>{localStorage.setItem(DD118_PLAY_KEY,JSON.stringify({mode:old,world:false,spins:181,hits:11,streak:11,balls:7654,timeLeft:0}));},old);
  await p.reload({waitUntil:'load'});await p.waitForFunction(()=>worldTier());
  const migrated=await p.evaluate(()=>({state,paid:paidBalls,stored:JSON.parse(localStorage.getItem(DD118_PLAY_KEY)),label:$('mode').textContent,route:route10(state.mode)}));
  a.deepEqual(migrated.state,{mode:'upper',world:true,spins:181,hits:11,streak:11,balls:7654,timeLeft:0});
  a.deepEqual(migrated.stored,migrated.state);a.equal(migrated.paid,0);a.equal(migrated.label,'WORLD RUSH');a.equal(migrated.route,'world');
  a.deepEqual(errors,[]);rows.push({viewport,oldMode:old,tenthHit:actual.streak,ordinarySymbol:6,paid:actual.paid,actualWorld:true,entryCardOnce:true,oldRecord11Migrated:true,holdPrecomputed:true,errors});console.log(JSON.stringify(rows.at(-1)));await p.close();
 }}finally{await b.close();fs.writeFileSync('qa/world124-results.json',JSON.stringify(rows,null,2))}
})().catch(e=>{console.error(e);process.exitCode=1});
