const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
fs.mkdirSync('qa',{recursive:true});
(async()=>{
 const b=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required'],...(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})});
 const rows=[];
 try{
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.SITE_URL,{waitUntil:'load'});await p.waitForFunction(()=>typeof DD123Info==='function');
  a.equal(await p.title(),'P ドリームダービー | v1.23.1');
  const baseline=await p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,entries,outs}));
  await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('filmOn16').checked=false;$('speed').value='1';$('motion09').checked=false;document.body.classList.remove('motion09');});
  const show=(o={})=>p.evaluate(o=>movieShow10({n:6,op:9,bg:3,route:'normal',tag:'G1 ドリームカップ',shot:'race',mark:'残り1000m',title:'向正面',sub:'レース',positions:[43,45],...o}),o);
  const check=async(phase,n=6,op=9,still=false)=>{
   const q=await p.evaluate(async({phase,n,op,still})=>{
    const q=DD123Info(),images=[$('mhorse10'),$('mrival10'),...(phase==='middle'?[...document.querySelectorAll('.dd122-pack')]:[])];
    const expected=(id)=>phase==='start'?rear14[id]:phase==='corner'?art15('backangle',id):(still||phase==='photo'||phase==='finish'||phase==='photo-cross'?stillArt12:runArt12)[id];
    await Promise.all(images.map(e=>e.decode()));
    return {original:q.originalArt,film:q.film,canvas:!!document.querySelector('.dd123-film,.dd123-field'),imgs:images.map((e,i)=>({expected:expected(q.film.poses[i].n),src:e.getAttribute('src'),opacity:Number(getComputedStyle(e).opacity),width:e.getBoundingClientRect().width,running:e.getAnimations().some(a=>a.playState==='running'&&a.effect.getKeyframes().some(k=>'rotate' in k))}))};
   },{phase,n,op,still});
   a(q.original&&!q.canvas);a.equal(q.film.phase,phase);a.equal(q.film.n,n);a.equal(q.film.op,op);
   a.equal(q.imgs.length,phase==='middle'?4:2);
   for(const img of q.imgs){a.equal(img.src,img.expected);a(img.opacity>=.85&&img.width>20,JSON.stringify(img));a.equal(img.running,!still&&['start','middle','corner','final'].includes(phase));}
   return q.film;
  };
  const stages=[['Start',{mark:'START',title:'スタート'},'start'],['Mid',{},'middle'],['Corner',{mark:'残り400m',title:'最終コーナー'},'corner'],['Final',{mark:'残り200m',title:'最終直線'},'final'],['Finish',{mark:'',title:'先頭でゴールイン',sub:'FINISH',positions:[60,45]},'finish'],['Photo',{mark:'',shot:'finish',title:'写真判定',sub:'着順確定までお待ちください'},'photo']];
  const profiles=[];
  for(const [label,o,phase] of stages){await show(o);await p.locator('#lcd').scrollIntoViewIfNeeded();const q=await check(phase);profiles.push({phase,duration:q.poses[0].duration,tilt:q.poses[0].tilt});await p.waitForTimeout(130);await p.screenshot({path:'qa/DreamGate_1231_'+label+'_'+viewport.width+'.png'});}
  a(profiles.find(x=>x.phase==='final').duration<profiles.find(x=>x.phase==='middle').duration);
  for(const route of ['normal','rush','upper','world']){
   for(let n=1;n<=9;n++){const op=n%9+1;await show({n,op,route});await check('middle',n,op);}
  }
  await show({mark:'残り200m',title:'最終直線'});
  const rotations=[];for(let i=0;i<6;i++){rotations.push(await p.evaluate(()=>getComputedStyle($('mhorse10')).rotate));if(viewport.width===1440)await p.locator('#movie10').screenshot({path:'qa/DreamGate_1231_Gait_'+i+'.png'});await p.waitForTimeout(65);}
  a(new Set(rotations).size>=3,JSON.stringify(rotations));
  await p.evaluate(()=>{$('motion09').checked=true;document.body.classList.add('motion09');$('motion09').dispatchEvent(new Event('change'));});
  await check('final',6,9,true);await show({});await check('middle',6,9,true);
  await p.evaluate(()=>movieOff10());a.equal(await p.evaluate(()=>DD123Info().film),null);
  await p.evaluate(()=>{$('motion09').checked=false;document.body.classList.remove('motion09');$('motion09').dispatchEvent(new Event('change'));$('race').classList.add('on');[...$('race').querySelectorAll('.runner')].forEach((e,i)=>{horse(e.querySelector('img'),i+1);e.style.transition='none';e.style.left=(26+25*i)+'%';});raceHud('G1 ドリームカップ','残り 1000m');});
  await p.waitForFunction(()=>DD123Info().track?.poses.length===3);
  a(await p.evaluate(async()=>{const imgs=[...$('race').querySelectorAll('.runner img')];await Promise.all(imgs.map(e=>e.decode()));return imgs.every((e,i)=>e.getAttribute('src')===runArt12[i+1]&&Number(getComputedStyle(e).opacity)>0.9&&e.getBoundingClientRect().width>20);}));
  await p.screenshot({path:'qa/DreamGate_1231_Regular_'+viewport.width+'.png'});
  await p.evaluate(()=>{$('race').classList.remove('on');$('raceHud').classList.remove('on');$('motion09').checked=true;document.body.classList.add('motion09');$('speed').value='0.45';});
  await p.waitForFunction(()=>DD123Info().track===null);
  const details=p.locator('summary').filter({hasText:/^演出鑑賞・開発用$/});if(!await p.locator('#dd119Win').isVisible())await details.click();
  const last=await p.evaluate(()=>DD123Info().history.at(-1).seq),win=viewport.width===1440;
  await p.locator(win?'#dd119Win':'#dd119Loss').click();await p.waitForFunction(()=>busy&&demoActive);await p.waitForFunction(()=>pushResolve!==null,null,{timeout:30000});await p.locator('#dd118Push').click();await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:30000});
  const h=await p.evaluate(last=>DD123Info().history.filter(e=>e.seq>last),last);a.deepEqual(h.map(e=>e.phase),['start','middle','corner','final','finish']);a.equal(await p.evaluate(()=>DD123Info().film),null);
  a.equal(await p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,entries,outs})),baseline);a.deepEqual(errors,[]);
  rows.push({viewport,originalArtwork:true,allNine:9,routes:4,profiles,reducedMotion:true,normalField:true,recordsUnchanged:true,actualRace:win?'win':'loss',errors});console.log(JSON.stringify(rows.at(-1)));await p.close();
 }
 }finally{await b.close();fs.writeFileSync('qa/race123-results.json',JSON.stringify(rows,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});
