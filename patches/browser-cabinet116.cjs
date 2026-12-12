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
  const p=await browser.newPage({reducedMotion:'reduce'});await p.goto(process.env.SITE_URL);for(const k of ['drop','gate','shoe','frame','sudden','rainbow','rush','dream']){await p.locator('button[data-dg="'+k+'"]').click();assert.equal(await p.evaluate(()=>DD116Info().kind),'');}await p.close();
  console.log(JSON.stringify(results));fs.writeFileSync('cabinet116-results.json',JSON.stringify(results,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
