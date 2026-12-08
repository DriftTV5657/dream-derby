const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const result=[];
 try{
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   const page=await browser.newPage({viewport});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   const resp=await page.goto(process.env.SITE_URL,{waitUntil:'load'});
   assert(resp.ok());
   await page.locator('#dd111Demo').waitFor({state:'visible'});
   await page.evaluate(()=>{$('speed').value='0.45';$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('motion09').checked=false;});
   const before=await page.evaluate(()=>({state:JSON.stringify(state),fired,paidBalls,queue:queue.length}));
   const jobs=[['run',1],['dialog',2],['gate',3],['upgrade',6],['sudden',7],...Array.from({length:9},(_,i)=>['revival',i+1])];
   for(const [type,n] of jobs){
     await page.locator('#dd111Pick').selectOption(type);
     await page.locator('#dd111Horse').selectOption(String(n));
     const len=await page.evaluate(()=>DD111Trace().length);
     await page.locator('#dd111Demo').click();
     await page.waitForFunction(l=>DD111Trace().length>l,len,{timeout:15000});
     await page.waitForFunction(()=>!busy&&!$('dd111Stage').classList.contains('on'),{},{timeout:20000});
   }
   const after=await page.evaluate(()=>({state:JSON.stringify(state),fired,paidBalls,queue:queue.length}));
   assert.deepEqual(after,before);
   const events=await page.evaluate(()=>DD111Trace());
   assert.equal(new Set(events.filter(x=>x.type==='revival').map(x=>x.n)).size,9);
   const expectedTypes=['run','dialog','gate','upgrade','sudden','revival'];
   const observedTypes=new Set(events.map(x=>x.type));
   for(const type of expectedTypes)assert(observedTypes.has(type),'missing presentation '+type);
   for(const type of observedTypes)assert([...expectedTypes,'motion-asset'].includes(type),'unexpected event '+type);
   const motion=events.filter(x=>x.type==='motion-asset');
   assert(motion.some(x=>x.n===1&&x.path==='assets/race12_1.webp'),'entrance animated sprite missing');
   assert(motion.some(x=>x.n===3&&x.path==='assets/race12_3.webp'),'gate animated sprite missing');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   assert.equal(await page.locator('#themePick16').inputValue(),'new_song','new song must be default');
   await page.locator('#motion09').uncheck();
   await page.locator('#music').check();
   await page.locator('#opDemo15').click();
   await page.waitForFunction(()=>$('filmVideo16').currentSrc.endsWith('opening16_new_song.webm')&&$('filmVideo16').currentTime>0.2&&!$('filmVideo16').paused&&!$('filmVideo16').muted,{},{timeout:20000});
   await page.locator('#film16Skip').click();
   await page.waitForFunction(()=>!busy,{},{timeout:10000});
   assert.deepEqual(errors,[]);
   await page.screenshot({path:'v111-'+viewport.width+'.png',fullPage:true});
   result.push({viewport,events,unchanged:true,songPlayback:true,errors});
   console.log(JSON.stringify(result.at(-1)));
   await page.close();
  }
 }finally{await browser.close();fs.writeFileSync('v111-results.json',JSON.stringify(result,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1;});
