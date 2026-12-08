const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});const rows=[];
 try{for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.SITE_URL,{waitUntil:'load'});
  await p.evaluate(()=>{
    $('speed').value='0.45';$('sound').checked=false;$('voice').checked=false;$('music').checked=true;
    $('motion09').checked=false;$('filmOn16').checked=false;$('rushStoryOn15').checked=false;$('storyOn14').checked=false;$('custom09').value='simple';$('rushStyle09').value='quiet';
    window.qa113={};
    qa113.enqueue=(hit,n,sudden=false,forceChance=false)=>{
      if(forceChance){while(!DD113.chance(state.mode,{hit,n,next:[3,7,9].includes(n)?'upper':'rush'},state.spins+1))state.spins++;}
      const h=makeHold(),d=draw(state.mode,[hit?0:.9999,(n-.5)/9,sudden?0:.5,.9]);
      h.results[state.mode]=d;h.kinds[state.mode]='normal';h.shapes[state.mode]='shoe';h.revealed=true;queue.push(h);paused=false;consume();
    };
    qa113.finish=()=>{
      const before=attackerHits,paid=paidBalls,rounds=bonus.total;let guard=180;devMode=true;$('power').value='88';
      while(bonus&&guard--){launch();for(let j=0;j<1800&&(physical.length||bonus?.cool>0);j++)step(1/120);}
      for(let j=0;j<1800;j++)step(1/120);
      return {done:!bonus,count:attackerHits-before,paid:paidBalls-paid,rounds,remaining:physical.length};
    };
    qa113.snapshot=()=>({mode:state.mode,hits:state.hits,balls:state.balls,fired,paidBalls,queue:queue.length});
    setInterval(()=>{if(pushResolve)pushResolve();},100);
  });
  await p.locator('#leftPower').click();
  await p.evaluate(()=>qa113.enqueue(true,6));
  await p.waitForFunction(()=>!!bonus&& !$('dd113Pick').hidden,{},{timeout:90000});
  a.equal(await p.locator('#dd113Options button').count(),10);
  await p.waitForFunction(()=>$('dd113RoundOP').currentTime>.15&&!$('dd113RoundOP').paused&&musicPlayer09.currentSrc.endsWith('theme16_new_song.ogg'),{},{timeout:20000});
  const before=await p.evaluate(()=>qa113.snapshot());
  await p.locator('#dd113Options button[data-n="2"]').click();
  a.deepEqual(await p.evaluate(()=>qa113.snapshot()),before);
  const r1=await p.evaluate(()=>qa113.finish());a.deepEqual(r1,{done:true,count:100,paid:1000,rounds:10,remaining:0});
  await p.waitForFunction(()=>!busy,{},{timeout:90000});
  await p.waitForFunction(()=>musicPlayer09?.currentSrc.endsWith('rush114_2.ogg')&&!musicPlayer09.paused,{},{timeout:15000});
  a.equal(await p.evaluate(()=>state.mode),'rush');
  // True 7-ticket, selected hero remains Sakura, actual 777 must be retained.
  await p.evaluate(()=>{
    // Force one presentation sample in this disposable browser only.
    // The ticket still comes from draw() and the production rare rate is unchanged.
    const instant=DD113.instant;
    DD113.instant=(mode,d)=>{DD113.instant=instant;return instant(mode,d,.0025);};
    qa113.enqueue(true,7,true,true);
  });
  await p.waitForFunction(()=>DD113Trace().some(e=>e.type==='instant777')&&!!bonus,{},{timeout:90000});
  a.equal(await p.evaluate(()=>state.mode),'upper');
  a(await p.evaluate(()=>DD113Trace().some(e=>e.type==='round'&&e.track===2&&e.n===7)));
  await p.locator('#dd113Options button[data-n="8"]').click();
  const r2=await p.evaluate(()=>qa113.finish());a.equal(r2.paid,1000);a.equal(r2.count,100);
  await p.waitForFunction(()=>!busy,{},{timeout:90000});
  a(await p.evaluate(()=>DD113Trace().some(e=>e.type==='chance'&&e.kind==='promote'&&e.success)));
  await p.waitForFunction(()=>musicPlayer09?.currentSrc.endsWith('rush114_8.ogg')&&!musicPlayer09.paused,{},{timeout:15000});
  // Change arrangement in the real upper RUSH; no game state mutation.
  const beforeToggle=await p.evaluate(()=>qa113.snapshot());
  await p.locator('#dd114Arrangement').selectOption('instrumental');
  await p.waitForFunction(()=>musicPlayer09?.currentSrc.endsWith('rush113_8.ogg')&&!musicPlayer09.paused,{},{timeout:15000});
  a.deepEqual(await p.evaluate(()=>qa113.snapshot()),beforeToggle);
  await p.locator('#dd114Arrangement').selectOption('vocal');
  await p.waitForFunction(()=>musicPlayer09?.currentSrc.endsWith('rush114_8.ogg')&&!musicPlayer09.paused,{},{timeout:15000});
  a.deepEqual(await p.evaluate(()=>qa113.snapshot()),beforeToggle);
  a.equal(await p.evaluate(()=>localStorage.getItem('dd114-arrangement')),'vocal');
  // An upper-mode miss remains a miss despite choosing Luna as hero.
  await p.evaluate(()=>qa113.enqueue(false,1));
  await p.waitForFunction(()=>!busy,{},{timeout:90000});
  a.equal(await p.evaluate(()=>state.mode),'time');
  a(await p.evaluate(()=>DD113Trace().some(e=>e.type==='hero'&&e.n===8&&e.actual===1&&!e.hit)));
  const final=await p.evaluate(()=>qa113.snapshot());a.equal(final.balls,500-final.fired+final.paidBalls);
  const media=await p.evaluate(async()=>{
    const result=[],ctx=new AudioContext();
    try{for(let n=1;n<=9;n++){
      const path='assets/rush114_'+n+'.ogg';
      const response=await fetch(path);if(!response.ok)throw Error('theme '+n+' fetch '+response.status);
      const decoded=await ctx.decodeAudioData(await response.arrayBuffer());
      const el=new Audio(path);el.muted=true;
      try{
        await Promise.race([el.play(),new Promise((_,reject)=>setTimeout(()=>reject(Error('theme '+n+' play timeout')),10000))]);
        await new Promise((resolve,reject)=>{
          const timer=setInterval(()=>{if(el.currentTime>.1&&Number.isFinite(el.duration)){clearInterval(timer);clearTimeout(deadline);resolve();}},50);
          const deadline=setTimeout(()=>{clearInterval(timer);reject(Error('theme '+n+' playback clock did not advance: '+el.currentTime+' / '+el.duration));},8000);
        });
        result.push({n,time:el.currentTime,streamDuration:el.duration,duration:decoded.duration,samples:decoded.length,sampleRate:decoded.sampleRate});
      }
      finally{el.pause();el.removeAttribute('src');el.load();}
    }}finally{await ctx.close();}return result;
  });
  const bpms=[144,116,168,104,138,132,100,128,126];
  a.equal(media.length,9);
  for(const x of media){
    const expected=96*60/bpms[x.n-1];
    a(x.time>.1&&Math.abs(x.duration-expected)<.15,'theme '+x.n+' full decoded duration differs from 24 bars: '+JSON.stringify(x));
  }
  console.log(JSON.stringify({viewport,media}));
  a.deepEqual(errors,[]);
  a(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  rows.push({viewport,rounds:[r1,r2],final,media,trace:await p.evaluate(()=>DD113Trace())});
  await p.reload({waitUntil:'load'});
  a.equal(await p.locator('#dd114Arrangement').inputValue(),'vocal');
  await p.close();
 }}finally{await b.close();fs.writeFileSync('rush114-results.json',JSON.stringify(rows,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1;});
