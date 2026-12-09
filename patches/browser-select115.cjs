const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});const rows=[];
 try{for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.SITE_URL,{waitUntil:'load'});
  await p.evaluate(()=>{
   $('speed').value='0.45';$('sound').checked=false;$('voice').checked=false;$('music').checked=true;$('custom09').value='simple';$('rushStyle09').value='quiet';$('motion09').checked=false;$('filmOn16').checked=false;$('rushStoryOn15').checked=false;$('storyOn14').checked=false;
   window.snap115=()=>JSON.stringify({state,queue,activeHold,fired,paidBalls,attackerHits});
   window.enqueue115=(hit,n)=>{const h=makeHold();h.results[state.mode]=draw(state.mode,[hit?0:.9999,(n-.5)/9,.5,.9]);h.kinds[state.mode]='normal';h.shapes[state.mode]='shoe';h.revealed=true;queue.push(h);paused=false;consume();};
   window.bonus115=()=>{const paid=paidBalls;let guard=180;devMode=true;$('power').value='88';while(bonus&&guard--){launch();for(let j=0;j<1800&&(physical.length||bonus?.cool>0);j++)step(1/120);}return {done:!bonus,paid:paidBalls-paid};};
   setInterval(()=>{if(pushResolve)pushResolve();},100);
  });
  await p.locator('#leftPower').click();
  await p.evaluate(()=>enqueue115(true,6));
  await p.waitForFunction(()=>!!bonus,{},{timeout:90000});
  a.deepEqual(await p.evaluate(()=>bonus115()),{done:true,paid:1000});
  await p.locator('#dd115Select').waitFor({state:'visible',timeout:90000});
  a.equal(await p.evaluate(()=>state.mode),'rush');
  a.equal(await p.locator('#dd115Choices button').count(),10);
  const before=await p.evaluate(()=>snap115());
  for(let n=0;n<10;n++){
    await p.locator('#dd115Choices button').nth(n).click();
    a.equal(await p.evaluate(()=>DD115SelectInfo().choice),n);
    a(await p.locator('#dd115MainArt img').first().evaluate(i=>!!i.getAttribute('src')));
  }
  await p.locator('#dd115Choices button').nth(2).click();
  await p.locator('#dd115Next').click();a.equal(await p.evaluate(()=>DD115SelectInfo().choice),3);
  await p.locator('#dd115Prev').click();a.equal(await p.evaluate(()=>DD115SelectInfo().choice),2);
  a.equal(await p.evaluate(()=>snap115()),before);
  await p.screenshot({path:'select115-'+viewport.width+'.png',fullPage:true});
  await p.locator('#dd115Confirm').click();
  await p.waitForFunction(()=>!busy,{},{timeout:90000});
  a.equal(await p.evaluate(()=>DD115SelectInfo().pick),2);
  await p.waitForFunction(()=>musicPlayer09?.currentSrc.endsWith('rush114_2.ogg'),{},{timeout:15000});
  // Idle RUSH change. Cancel and automatic timeout must retain original.
  await p.locator('#dd115Change').click();
  await p.locator('#dd115Choices button').nth(8).click();
  await p.locator('#dd115Cancel').click();
  a.equal(await p.evaluate(()=>DD115SelectInfo().pick),2);
  await p.locator('#dd115Change').click();
  await p.locator('#dd115Choices button').nth(9).click();
  await p.waitForFunction(()=>!DD115SelectInfo().open,{},{timeout:18000});
  a.equal(await p.evaluate(()=>DD115SelectInfo().pick),2);
  const mid=await p.evaluate(()=>snap115());
  await p.locator('#dd115Change').click();
  await p.locator('#dd115Choices button').nth(8).click();
  await p.locator('#dd115Confirm').click();
  a.equal(await p.evaluate(()=>snap115()),mid);
  await p.waitForFunction(()=>musicPlayer09?.currentSrc.endsWith('rush114_8.ogg'),{},{timeout:15000});
  // Existing true 777 result and selected horse presentation remain independent.
  await p.evaluate(()=>enqueue115(true,7));
  await p.waitForFunction(()=>!!bonus,{},{timeout:90000});
  a.equal(await p.evaluate(()=>state.mode),'upper');
  a.deepEqual(await p.evaluate(()=>bonus115()),{done:true,paid:1000});
  await p.locator('#dd115Select').waitFor({state:'visible',timeout:90000});
  await p.locator('#dd115Choices button').nth(0).click();
  await p.locator('#dd115Confirm').click();
  await p.waitForFunction(()=>!busy,{},{timeout:90000});
  a.equal(await p.evaluate(()=>DD115SelectInfo().pick),0);
  a.equal(await p.evaluate(()=>localStorage.getItem('dd113-character')),'0');
  a(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  a.deepEqual(errors,[]);
  rows.push({viewport,allTen:true,confirm:true,cancel:true,timeout:true,midRush:true,upper:true,lotteryUnchanged:true});
  console.log('PASS SELECT115',JSON.stringify(rows.at(-1)));await p.close();
 }}finally{await b.close();fs.writeFileSync('select115-results.json',JSON.stringify(rows,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1;});
