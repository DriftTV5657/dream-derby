const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
fs.mkdirSync('qa',{recursive:true});const root=process.env.SITE_URL;const rows=[];
(async()=>{const b=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});try{
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 const p=await b.newPage({viewport});let errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(root,{waitUntil:'load'});await p.waitForFunction(()=>typeof DD119RaceInfo==='function');
 a.equal(await p.title(),'P ドリームダービー | v1.19');
 const state=()=>p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,entries,outs}));
 const baseline=await state();
 await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('speed').value='0.45';$('filmOn16').checked=false;$('motion09').checked=true;document.body.classList.add('motion09')});
 a(await p.evaluate(async()=>{const im=new Image();im.src=DD119RaceInfo().plate;try{await im.decode();return im.naturalWidth>600}catch{return false}}));
 const frame=(spec)=>p.evaluate(o=>{movieShow10({n:6,op:9,route:'normal',bg:3,tag:'G1 ドリームカップ',...o});return DD119RaceInfo().current},spec);
 const geom=()=>p.evaluate(()=>{const m=$('movie10').getBoundingClientRect(),l=$('lcd').getBoundingClientRect(),h=$('mhorse10').getBoundingClientRect(),r=$('mrival10').getBoundingClientRect();const within=(e)=>e.left>=m.left-1&&e.right<=m.right+1&&e.top>=m.top-1&&e.bottom<=m.bottom+1;return {inside:m.left>=l.left-1&&m.right<=l.right+1&&m.top>=l.top-1&&m.bottom<=l.bottom+1,hero:within(h),rival:within(r),width:h.width/m.width,heroCenter:(h.left+h.right)/2,rivalCenter:(r.left+r.right)/2};});
 let q=await frame({shot:'race',mark:'START',title:'スタート',sub:'各馬一斉に発走',positions:[23,38]});a.equal(q.camera,'rear');a(q.reduced);
 await p.locator('#mhorse10').evaluate(async e=>{await e.decode()});
 await p.screenshot({path:'qa/DreamGate_119_Start_'+viewport.width+'.png'});
 q=await frame({shot:'race',mark:'残り400m',title:'最終コーナー',sub:'ライバルとの攻防',positions:[35,43]});a.equal(q.camera,'angle');
 await p.locator('#mhorse10').evaluate(async e=>{await e.decode()});
 await p.screenshot({path:'qa/DreamGate_119_Corner_'+viewport.width+'.png'});
 q=await frame({shot:'race',mark:'残り200m',title:'最終直線',sub:'ゴールまであとわずか',positions:[46,48]});a.equal(q.camera,'side');a.equal(q.rank,null);
 a(await p.evaluate(()=>$('mback10').style.backgroundImage.includes('race119_homestretch.webp')&&getComputedStyle($('mhorse10')).animationName==='none'&&$('mhorse10').src.includes('_still.webp')));
 const finalGeometry=await geom();a(finalGeometry.inside&&finalGeometry.hero&&finalGeometry.rival&&finalGeometry.width>=.46,JSON.stringify(finalGeometry));
 await p.locator('#mhorse10').evaluate(async e=>{await e.decode()});
 await p.locator('#mrival10').evaluate(async e=>{await e.decode()});
 await p.screenshot({path:'qa/DreamGate_119_Final_'+viewport.width+'.png'});
 q=await frame({shot:'race',title:'先頭でゴールイン',sub:'FINISH',positions:[60,45]});a.equal(q.rank,'hero');let g=await geom();a(g.heroCenter>g.rivalCenter&&g.hero&&g.rival,JSON.stringify(g));
 await p.screenshot({path:'qa/DreamGate_119_Win_'+viewport.width+'.png'});
 q=await frame({shot:'race',title:'わずかに届かず',sub:'FINISH',positions:[42,61]});a.equal(q.rank,'rival');g=await geom();a(g.rivalCenter>g.heroCenter);
 await p.screenshot({path:'qa/DreamGate_119_Loss_'+viewport.width+'.png'});
 q=await frame({shot:'race',title:'ほとんど同時にゴール',sub:'FINISH',positions:[60,45]});a(q.photo&&q.rank===null&&Math.abs(q.heroX-q.rivalX)<1);
 q=await frame({shot:'finish',title:'写真判定',sub:'着順確定までお待ちください'});a(q.photo&&q.rank===null);
 await p.screenshot({path:'qa/DreamGate_119_Photo_'+viewport.width+'.png'});
 q=await frame({shot:'race',mark:'残り200m',title:'最終直線',sub:'ゴールまであとわずか',positions:[46,48],route:'world',bg:4});a.equal(q.route,'world');a(!await p.evaluate(()=>$('mback10').style.backgroundImage.includes('race119_homestretch.webp')));
 for(let n=1;n<=9;n++){const rival=n%9+1;q=await frame({n,op:rival,shot:'race',mark:'残り200m',title:'最終直線',sub:'ゴールまであとわずか',positions:[46,48]});a.equal(q.hero,n);a.equal(q.rival,rival);await p.locator('#mhorse10').evaluate(async e=>{await e.decode()});a(await p.evaluate(n=>$('mhorse10').src.includes('race12_'+n+'_still.webp'),n));}
 a.equal(await state(),baseline);
 await p.evaluate(()=>{movieOff10();$('motion09').checked=false;document.body.classList.remove('motion09');$('sound').checked=true;$('sfxVol').value='35';});
 // Actual preview via UI, including synchronized quick PUSH and soundtrack scheduling.
 const details=p.locator('summary').filter({hasText:/^演出鑑賞・開発用$/});if(!await p.locator('#dd119Win').isVisible())await details.click();
 const beforeWin=await p.evaluate(()=>DD119RaceInfo().trace.at(-1)?.serial||0);await p.locator('#dd119Win').click();await p.waitForFunction(()=>busy&&demoActive);
 await p.waitForFunction(()=>pushResolve!==null,null,{timeout:25000});
 a(await p.locator('#dd118Push').isEnabled());await p.locator('#dd118Push').click();await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:25000});
 a.equal(await state(),baseline);a(await p.evaluate(last=>DD119RaceInfo().trace.some(x=>x.rank==='hero'&&x.serial>last)&&DD119RaceInfo().audio.some(x=>x.kind==='stride'&&x.enabled)&&DD119RaceInfo().liveNodes===0,beforeWin));
 // Lost preview, with sound muted. No payout or state mutation.
 await p.evaluate(()=>{$('sound').checked=false;$('sound').dispatchEvent(new Event('change'));});
 if(!await p.locator('#dd119Loss').isVisible())await details.click();
 const beforeLoss=await p.evaluate(()=>DD119RaceInfo().trace.at(-1)?.serial||0);await p.locator('#dd119Loss').click();await p.waitForFunction(()=>busy&&demoActive);await p.waitForFunction(()=>pushResolve!==null,null,{timeout:25000});a(await p.locator('#dd118Push').isEnabled());await p.locator('#dd118Push').click();await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:25000});
 a.equal(await state(),baseline);a(await p.evaluate(last=>DD119RaceInfo().trace.some(x=>x.rank==='rival'&&x.serial>last)&&DD119RaceInfo().audio.slice(-5).every(x=>!x.enabled)&&DD119RaceInfo().liveNodes===0,beforeLoss));a(!await p.evaluate(()=>$('movie10').dataset.r119));
 a.deepEqual(errors,[]);rows.push({viewport,phases:6,characters:9,winningAndLosingOrder:true,photoNeutral:true,venuePreserved:true,embedded:true,reducedMotion:true,quickPush:true,mutingAndAudioCleanup:true,gameRecordsUnchanged:true,errors});console.log(JSON.stringify(rows.at(-1)));await p.close();
}
}finally{await b.close();fs.writeFileSync('qa/race119-results.json',JSON.stringify(rows,null,2))}})().catch(e=>{console.error(e);process.exitCode=1});
