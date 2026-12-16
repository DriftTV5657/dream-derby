const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
fs.mkdirSync('qa',{recursive:true});const rows=[];
(async()=>{const b=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});try{
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 const p=await b.newPage({viewport});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(process.env.SITE_URL,{waitUntil:'load'});await p.waitForFunction(()=>typeof DD122Info==='function');
 a.equal(await p.title(),'P ドリームダービー | v1.22');
 const records=()=>p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,entries,outs}));const baseline=await records();
 await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('filmOn16').checked=false;$('speed').value='0.45';$('motion09').checked=true;document.body.classList.add('motion09');});
 const show=(o={})=>p.evaluate(o=>{movieShow10({n:6,op:9,bg:3,route:'normal',tag:'G1 ドリームカップ',shot:'race',mark:'残り1000m',title:'向正面',sub:'道中',positions:[43,45],...o});return {frame:DD119RaceInfo().current,cinema:DD122Info().current,bg:$('mback10').style.backgroundImage};},o);
 const geom=()=>p.evaluate(()=>{const m=$('movie10').getBoundingClientRect(),l=$('lcd').getBoundingClientRect(),inside=(x,y)=>x.left>=y.left-1&&x.right<=y.right+1&&x.top>=y.top-1&&x.bottom<=y.bottom+1,pack=[...document.querySelectorAll('.dd122-pack')],active=getComputedStyle(document.querySelector('.dd122-field')).display!=='none';return {lcd:inside(m,l),hero:inside($('mhorse10').getBoundingClientRect(),m),rival:inside($('mrival10').getBoundingClientRect(),m),pack:!active||pack.every(e=>inside(e.getBoundingClientRect(),m)),active};});
 const decode=()=>p.evaluate(async()=>{let pics=[$('mhorse10'),$('mrival10')];if(DD122Info().current?.phase==='middle')pics.push(...document.querySelectorAll('.dd122-pack'));await Promise.all(pics.map(x=>x.decode()));const bg=$('mback10').style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);if(bg){const im=new Image();im.src=bg[1];await im.decode();}});
 const captures=[
  ['Start',{mark:'START',title:'スタート'},'start'],
  ['Mid',{},'middle'],
  ['Corner',{mark:'残り400m',title:'最終コーナー'},'corner'],
  ['Final',{mark:'残り200m',title:'最終直線'},'final'],
  ['Finish',{mark:'',title:'先頭でゴールイン',sub:'FINISH',positions:[60,45]},'finish'],
  ['Photo',{mark:'',shot:'finish',title:'写真判定',sub:'着順確定までお待ちください'},'photo']
 ];
 for(const [name,o,phase] of captures){const q=await show(o);a.equal(q.frame.phase,phase);a.equal(q.cinema.phase,phase);a.equal(q.cinema.pack.length,phase==='middle'?2:0);if(phase==='middle')a(await p.evaluate(()=>getComputedStyle($('mback10')).backgroundSize==='auto 175%'&&getComputedStyle(document.querySelector('.dd122-shadow.hero')).display==='block'));a.equal(q.frame.rank,phase==='finish'?'hero':null);const g=await geom();a(g.lcd&&g.hero&&g.rival&&g.pack,JSON.stringify({name,viewport,g}));await decode();await p.locator('#lcd').scrollIntoViewIfNeeded();await p.screenshot({path:'qa/DreamGate_122_'+name+'_'+viewport.width+'.png'});}
 for(let n=1;n<=9;n++){
  const q=await show({n,op:n%9+1});a.equal(q.cinema.camera,'wide');a.equal(q.cinema.pack.length,2);a(!q.cinema.pack.includes(n)&&!q.cinema.pack.includes(n%9+1));a.equal(q.frame.rank,null);a.equal(q.frame.reduced,true);
  const gap=await p.evaluate(n=>(DD120Character(n).gap[0]+DD120Character(n).gap[1])/2,n);a.equal(Math.sign(q.frame.heroX-q.frame.rivalX),Math.sign(gap));
  a(await p.evaluate(()=>[...document.querySelectorAll('.dd122-pack'),$('mhorse10'),$('mrival10')].every(e=>e.src.includes('_still.webp'))&&getComputedStyle(document.querySelector('.dd122-ground')).animationName==='none'));
 }
 // WORLD and dirt use their own existing backgrounds instead of the daytime plate.
 const world=await show({n:7,op:6,bg:4,route:'world',tag:'WORLD DREAM RUSH'});a(!world.bg.includes('race119_homestretch'));a(await p.evaluate(()=>$('mback10').style.backgroundImage.includes(art11('world','向正面',4,'race'))));const dirt=await show({n:4,op:6,bg:4,route:'normal',tag:'ダート決戦'});a.equal(dirt.cinema.surface,'dirt');a(!dirt.bg.includes('race119_homestretch'));const night=await show({n:6,op:9,bg:4,route:'normal',tag:'ナイター競馬場'});a.equal(night.cinema.surface,'turf');
 await p.evaluate(()=>{$('motion09').checked=false;document.body.classList.remove('motion09');$('motion09').dispatchEvent(new Event('change'));});
 await show();await decode();a(await p.evaluate(()=>[...document.querySelectorAll('.dd122-pack'),$('mhorse10'),$('mrival10')].every(e=>/race12_\d+\.webp/.test(e.src))&&getComputedStyle(document.querySelector('.dd122-ground')).animationName==='dd122Track'));
 await p.waitForTimeout(240);await p.screenshot({path:'qa/DreamGate_122_Motion_'+viewport.width+'.png'});
 await p.evaluate(()=>{$('motion09').checked=true;document.body.classList.add('motion09');$('motion09').dispatchEvent(new Event('change'));});a(await p.evaluate(()=>[...document.querySelectorAll('.dd122-pack'),$('mhorse10'),$('mrival10')].every(e=>e.src.includes('_still.webp'))));
 await p.evaluate(()=>movieOff10());a.equal(await p.evaluate(()=>DD122Info().current),null);
 // Actual gallery run and quick PUSH: inspect actual sequencing, not just manual frame rendering.
 const details=p.locator('summary').filter({hasText:/^演出鑑賞・開発用$/});if(!await p.locator('#dd119Win').isVisible())await details.click();
 const last=await p.evaluate(()=>DD122Info().history.at(-1).seq);
 const win=viewport.width===1440;await p.locator(win?'#dd119Win':'#dd119Loss').click();await p.waitForFunction(()=>busy&&demoActive);
 await p.waitForFunction(()=>pushResolve!==null,null,{timeout:30000});await p.locator('#dd118Push').click();await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:30000});
 const history=await p.evaluate(last=>DD122Info().history.filter(e=>e.seq>last),last);
 a.deepEqual(history.map(e=>e.phase),['start','middle','corner','final','finish']);a(history.slice(0,-1).every(e=>e.rank===null));a.equal(history.at(-1).rank,win?'hero':'rival');a.equal(await records(),baseline);a.equal(await p.evaluate(()=>DD122Info().current),null);
 a.deepEqual(errors,[]);rows.push({viewport,actualRace:win?'win':'loss',sequence:history.map(x=>x.phase),nineHorseStyles:9,middleField:4,worldAndDirt:true,reducedAndAnimated:true,recordsUnchanged:true,embedded:true,errors});console.log(JSON.stringify(rows.at(-1)));await p.close();
}
}finally{await b.close();fs.writeFileSync('qa/race122-results.json',JSON.stringify(rows,null,2));}})().catch(e=>{console.error(e);process.exitCode=1});
