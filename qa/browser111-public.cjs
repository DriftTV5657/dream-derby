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
   assert.equal(new Set(events.map(x=>x.type)).size,6);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   assert.equal(await page.locator('#themePick16 option[value="new_song"]').count(),0,'Unapproved song must not appear in public version');
   assert.deepEqual(errors,[]);
   await page.screenshot({path:'v111-'+viewport.width+'.png',fullPage:true});
   result.push({viewport,events,unchanged:true,unapprovedSongExcluded:true,errors});
   console.log(JSON.stringify(result.at(-1)));
   await page.close();
  }
 }finally{await browser.close();fs.writeFileSync('v111-results.json',JSON.stringify(result,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1;});
