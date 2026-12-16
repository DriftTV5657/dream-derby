const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({headless:true});const rows=[];
 try{
  for(const viewport of [{width:320,height:720},{width:390,height:844},{width:768,height:1024},{width:1440,height:900}]){
   const p=await b.newPage({viewport});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
   await p.goto(process.env.SITE_URL,{waitUntil:'load'});await p.waitForFunction(()=>document.querySelector('.dg117'));
   await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;});
   assert.equal(await p.evaluate(()=>document.querySelector('.dg117').dataset.dg117Glass),'ready','Molded glass art must actually render');
   assert.equal(await p.evaluate(()=>document.querySelector('.dg117 .dg-mech').dataset.dg117Mechanics),'ready','Mechanical housing must actually initialize');
   assert.equal(await p.evaluate(()=>document.querySelectorAll('.dg117-lightglass path').length),22);
   assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.dg117-lightglass')).pointerEvents),'none');
   assert.equal(await p.evaluate(()=>document.querySelector('.dg-mech').dataset.dg117Recess),'ready','Recessed reveal must initialize');
   assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.dg117-recess')).visibility),'hidden','Rear mechanical bay must be concealed during normal operation');
   assert.equal(await p.evaluate(()=>document.querySelector('.dg118').dataset.dg118Housing),'ready','New molded cabinet must initialize');
   await p.waitForFunction(()=>[...document.querySelectorAll('.dg118-fascia,.dg118-golden-horse')].every(i=>i.complete&&i.naturalWidth>0));
   assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.dg118-lift')).visibility),'hidden','Golden horse must be concealed at rest');
   assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.dg118-fascia')).pointerEvents),'none');
   await p.waitForFunction(()=>document.querySelector('.dg118').dataset.dg119Lower==='ready');
   const lower=await p.evaluate(()=>{const info=DD119LowerInfo(),before=JSON.stringify(state),checks=[];for(const [x,y,w,h] of [[278,608,44,23],[511,583,47,23],[505,554,62,17],[47,477,22,16]]){port(x,y,w,h,false);const a=ctx.getImageData(x,y,w,h).data;port(x,y,w,h,true);const b=ctx.getImageData(x,y,w,h).data;checks.push(a.some((v,i)=>v!==b[i]));}render();return {info,checks,gameUnchanged:before===JSON.stringify(state)};});
   assert(lower.info.ready&&lower.info.unchanged&&lower.info.portPainter&&lower.gameUnchanged&&lower.checks.every(Boolean),JSON.stringify(lower));
   assert.equal(await p.evaluate(()=>document.querySelectorAll('.dg119-wing-lens').length),8,'Lower lens paths must line up with the mirrored trim');
   const geometry=await p.evaluate(()=>{const lcd=$('lcd'),a=lcd.getBoundingClientRect(),c=$('playfield').getBoundingClientRect(),cab=document.querySelector('.dg117');return {embedded:lcd.parentElement===$('board')&&getComputedStyle(lcd).position==='absolute',x:(a.left-c.left)/c.width,y:(a.top-c.top)/c.height,w:a.width/c.width,h:a.height/c.height,ratio:c.width/c.height,overflow:document.documentElement.scrollWidth-innerWidth,lcdWidth:a.width,decor:[...cab.querySelectorAll('.dg117-crown,.dg117-side,.dg117-plinth')].every(e=>getComputedStyle(e).pointerEvents==='none'),housing:cab.querySelectorAll('.dg117-crown,.dg117-side,.dg117-plinth').length};});
   assert(geometry.embedded&&geometry.decor&&geometry.housing===4&&geometry.overflow<=2,JSON.stringify(geometry));
   for(const [k,v] of Object.entries({x:.18333,y:.1884,w:.63333,h:.4058,ratio:600/690}))assert(Math.abs(geometry[k]-v)<.015,JSON.stringify(geometry));
   assert(await p.evaluate(()=>!document.querySelector('.cabinet #dd115Recovery')&&!!document.querySelector('aside.side #dd115Recovery')&&!!$('dd115Resume').offsetWidth&&!!$('dd115Reset').offsetWidth),'Maintenance controls must remain visible outside the cabinet');
   await p.locator('.dg117').screenshot({path:'cabinet117-'+viewport.width+'.png'});
   await p.locator('#playfield').screenshot({path:'cabinet117-board-'+viewport.width+'.png'});
   for(const effect of ['drop','gate','shoe','rainbow','dream','sudden']){
    await p.locator('button[data-dg="'+effect+'"]').click();await p.waitForFunction(k=>DD116Info().kind===k,effect);
    await p.waitForTimeout(effect==='gate'?650:['dream','sudden'].includes(effect)?550:380);
    if(effect==='gate'){
     const reveal=await p.evaluate(()=>{const rear=document.querySelector('.dg117-recess'),cup=rear.querySelector('.dg117-medallion'),door=document.querySelector('.dg-door.left'),a=cup.getBoundingClientRect(),l=$('lcd').getBoundingClientRect();return {visible:getComputedStyle(rear).visibility==='visible'&&+getComputedStyle(rear).opacity>.9,pointer:getComputedStyle(rear).pointerEvents,parted:new DOMMatrix(getComputedStyle(door).transform).m41<-door.offsetWidth*.7,inside:a.left>=l.left&&a.right<=l.right&&a.top>=l.top&&a.bottom<=l.bottom};});
     assert(reveal.visible&&reveal.parted&&reveal.inside&&reveal.pointer==='none',JSON.stringify(reveal));
    }
    if(['dream','sudden'].includes(effect)){
     const lift=await p.evaluate(()=>{const el=document.querySelector('.dg118-lift'),horse=el.querySelector('img'),a=horse.getBoundingClientRect(),b=$('board').getBoundingClientRect(),l=$('lcd').getBoundingClientRect();return {visible:getComputedStyle(el).visibility==='visible',pointer:getComputedStyle(el).pointerEvents,inside:a.left>=b.left&&a.right<=b.right&&a.top>=b.top&&a.bottom<=b.bottom,oversize:a.height>l.height*1.3,carriage: Math.abs(new DOMMatrix(getComputedStyle(el.querySelector('.dg118-lift-carriage')).transform).m42)<5};});
     assert(lift.visible&&lift.inside&&lift.oversize&&lift.carriage&&lift.pointer==='none',JSON.stringify(lift));
    }
    assert(await p.evaluate(()=>Number(getComputedStyle(document.querySelector('.dg117-lightglass path')).opacity)>.7),'Board lenses must illuminate with mechanical effect');
    if(effect==='rainbow')assert(await p.evaluate(()=>new Set([...document.querySelectorAll('.dg117-lightglass path')].map(p=>getComputedStyle(p).fill)).size>3),'Rainbow lens segments need multiple colors');await p.locator('.dg117').screenshot({path:'cabinet117-'+effect+'-'+viewport.width+'.png'});
    await p.waitForFunction(()=>DD116Info().kind==='');
    assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.dg117-recess')).visibility),'hidden');
    assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.dg118-lift')).visibility),'hidden');
   }
   assert.deepEqual(errors,[]);rows.push({viewport,geometry,effects:6,lower,errors});console.log(JSON.stringify(rows.at(-1)));await p.close();
  }
 }finally{await b.close();fs.writeFileSync('cabinet117-results.json',JSON.stringify(rows,null,2));}
 assert.equal(rows.length,4);
})().catch(e=>{console.error(e);process.exitCode=1;});
