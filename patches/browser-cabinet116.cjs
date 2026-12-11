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
   assert(dims.width>=(viewport.width===320?275:viewport.width===390?345:380),JSON.stringify(dims));
   assert(dims.overflow<=2,JSON.stringify({viewport,dims,overflowing:await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&getComputedStyle(e).position!=='absolute'}).slice(0,12).map(e=>[e.tagName,e.id,String(e.className),Math.round(e.getBoundingClientRect().right)]))}));
   if(viewport.width<=390)assert(await p.evaluate(()=>$('lcd').getBoundingClientRect().bottom<=$('playfield').getBoundingClientRect().top+1),'LCD must be above board');
   assert(await p.evaluate(()=>!document.querySelector('.dg-mech').classList.contains('on')));
   await p.screenshot({path:'dream-gate-'+viewport.width+'.png',fullPage:true});
   for(const k of ['drop','gate','shoe','frame']){
     await p.locator('button[data-dg="'+k+'"]').click();await p.waitForFunction(k=>DD116Info().kind===k,k);
     assert(await p.evaluate(()=>getComputedStyle(document.querySelector('.dg-mech')).pointerEvents==='none'));
     if(k!=='frame'){await p.waitForTimeout(300);await p.screenshot({path:'dream-gate-'+k+'-'+viewport.width+'.png',fullPage:true});}
     await p.waitForFunction(()=>DD116Info().kind==='',null,{timeout:3000});
   }
   await p.locator('#dg116enabled').uncheck();
   await p.locator('button[data-dg="drop"]').click();
   assert.equal(await p.evaluate(()=>DD116Info().kind),'');
   assert.equal(await p.evaluate(()=>JSON.stringify({state,fired,paidBalls,queue:queue.length})),baseline);
   await p.locator('#dg116enabled').check();
   await p.reload();assert(await p.locator('#dg116enabled').isChecked());
   assert.deepEqual(errors,[]);
   results.push({viewport,dims,previews:4,gameUnchanged:true,errors});
   await p.close();
  }
  const p=await browser.newPage({reducedMotion:'reduce'});await p.goto(process.env.SITE_URL);await p.locator('button[data-dg="drop"]').click();assert.equal(await p.evaluate(()=>DD116Info().kind),'');await p.close();
  console.log(JSON.stringify(results));fs.writeFileSync('cabinet116-results.json',JSON.stringify(results,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
