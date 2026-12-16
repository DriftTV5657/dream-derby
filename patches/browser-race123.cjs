const { chromium }=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
fs.mkdirSync('qa',{recursive:true});const rows=[];
(async()=>{
 const b=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});
 try{
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
    const p=await b.newPage({viewport});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
    await p.goto(process.env.SITE_URL,{waitUntil:'load'});await p.waitForFunction(()=>typeof DD123Info==='function');a.equal(await p.title(),'P ドリームダービー | v1.23');
    const baseline=await p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,entries,outs}));
    await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('filmOn16').checked=false;$('speed').value='1';$('motion09').checked=false;document.body.classList.remove('motion09');});
    const show=(o={})=>p.evaluate(o=>{movieShow10({n:6,op:9,bg:3,route:'normal',tag:'G1 ドリームカップ',shot:'race',mark:'残り1000m',title:'向正面',sub:'レース',positions:[43,45],...o});},o);
    const read=()=>p.evaluate(()=>DD123Info().film);
    const ready=async(phase)=>{await p.waitForFunction(phase=>DD123Info().film?.phase===phase&&DD123Info().film.poses.length>0,phase);return await read();};
    const canvas=()=>p.evaluate(()=>{const c=document.querySelector('.dd123-film'),ctx=c.getContext('2d'),d=ctx.getImageData(0,0,c.width,c.height).data;let visible=0;for(let i=3;i<d.length;i+=16)if(d[i]>32)visible++;const r=c.getBoundingClientRect(),m=$('movie10').getBoundingClientRect();return {visible,w:c.width,h:c.height,inside:r.left>=m.left-1&&r.right<=m.right+1&&r.top>=m.top-1&&r.bottom<=m.bottom+1,hidden:getComputedStyle($('mhorse10')).opacity==='0'};});
    const stages=[
      ['Start',{mark:'START',title:'スタート'},'start'],
      ['Mid',{},'middle'],
      ['Corner',{mark:'残り400m',title:'最終コーナー'},'corner'],
      ['Final',{mark:'残り200m',title:'最終直線'},'final'],
      ['Finish',{mark:'',title:'先頭でゴールイン',sub:'FINISH',positions:[60,45]},'finish'],
      ['Photo',{mark:'',shot:'finish',title:'写真判定',sub:'着順確定までお待ちください'},'photo']
    ];
    const stageProfiles=[];
    for(const [label,o,phase] of stages){
      await show(o);let q=await ready(phase);a.equal(q.poses.length,phase==='middle'?4:2);
      await p.locator('#lcd').scrollIntoViewIfNeeded();
      if(phase==='corner')await p.waitForTimeout(350);
      q=await read();const c=await canvas();a(c.visible>50&&c.inside&&c.hidden&&c.w>100&&c.h>50,JSON.stringify({label,viewport,c}));
      const v=q.poses.find(x=>x.n===6);a(v.fore.length===2&&v.hind.length===2);stageProfiles.push({phase,effort:v.effort,pose:v.pose,tempo:v.tempo});
      await p.screenshot({path:'qa/DreamGate_123_'+label+'_'+viewport.width+'.png'});
    }
    a(stageProfiles.find(x=>x.phase==='final').pose>stageProfiles.find(x=>x.phase==='middle').pose);
    a(stageProfiles.find(x=>x.phase==='final').tempo>stageProfiles.find(x=>x.phase==='middle').tempo);
    // The actual canvas pixels and hoof locations must change, not merely image position.
    await show({mark:'残り200m',title:'最終直線'});await ready('final');
    const hashes=[],poses=[];
    for(let i=0;i<8;i++){
      const q=await read();poses.push(q.poses.find(x=>x.n===6));
      hashes.push(await p.evaluate(()=>{const c=document.querySelector('.dd123-film');let h=2166136261,d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;for(let i=0;i<d.length;i+=17)h=Math.imul(h^d[i],16777619);return h>>>0;}));
      if(viewport.width===1440)await p.locator('#movie10').screenshot({path:'qa/DreamGate_123_Gait_'+i+'.png',animations:'allow'});
      await p.waitForTimeout(87);
    }
    a(new Set(hashes).size>=5);a(new Set(poses.map(v=>JSON.stringify(v.fore))).size>=5);a(new Set(poses.map(v=>JSON.stringify(v.hind))).size>=5);
    // Every individual has different colors, cadence and tactics; all 9 draw.
    const nine=[];
    for(let n=1;n<=9;n++){
      await show({n,op:n%9+1});const q=await ready('middle'),v=q.poses.find(x=>x.n===n);a(v.n===n&&v.style===await p.evaluate(n=>DD120Character(n).style,n));a((await canvas()).visible>50);nine.push([n,v.style,v.tempo,v.pose]);
      if(viewport.width===1440)await p.locator('#movie10').screenshot({path:'qa/DreamGate_123_Horse_'+n+'.png'});
    }
    a.equal(new Set(nine.map(v=>v[2])).size,9);
    await p.evaluate(()=>{$('motion09').checked=true;document.body.classList.add('motion09');$('motion09').dispatchEvent(new Event('change'));});
    await show({mark:'残り200m',title:'最終直線'});await ready('final');await p.waitForTimeout(100);
    const still1=(await read()).poses;await p.waitForTimeout(200);const still2=(await read()).poses;a(still1.every(v=>v.still));a.deepEqual(still1.map(v=>v.fore),still2.map(v=>v.fore));
    const photo=await show({mark:'',shot:'finish',title:'写真判定',sub:'着順確定までお待ちください'});await ready('photo');a((await read()).poses.every(v=>v.still));
    await p.evaluate(()=>movieOff10());a.equal(await p.evaluate(()=>DD123Info().film),null);
    // Normal three-horse stage uses its own layer with the same articulated rig.
    await p.evaluate(()=>{$('race').classList.add('on');[...$('race').querySelectorAll('.runner')].forEach((e,i)=>{horse(e.querySelector('img'),i+1);e.style.transition='none';e.style.left=(26+25*i)+'%';});raceHud('G1 ドリームカップ','残り 1000m');});
    await p.waitForFunction(()=>DD123Info().track?.poses.length===3);
    a(await p.evaluate(()=>{const c=document.querySelector('.dd123-field'),r=c.getBoundingClientRect(),m=$('race').getBoundingClientRect();return r.width>50&&r.left>=m.left-1&&r.right<=m.right+1;}));
    await p.screenshot({path:'qa/DreamGate_123_Regular_'+viewport.width+'.png'});
    await p.evaluate(()=>{$('race').classList.remove('on');$('raceHud').classList.remove('on');});
    await p.waitForFunction(()=>DD123Info().track===null);
    await p.evaluate(()=>{$('speed').value='0.45';});
    const details=p.locator('summary').filter({hasText:/^演出鑑賞・開発用$/});if(!await p.locator('#dd119Win').isVisible())await details.click();
    const last=await p.evaluate(()=>DD123Info().history.at(-1).seq),win=viewport.width===1440;
    await p.locator(win?'#dd119Win':'#dd119Loss').click();await p.waitForFunction(()=>busy&&demoActive);await p.waitForFunction(()=>pushResolve!==null,null,{timeout:30000});await p.locator('#dd118Push').click();await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:30000});
    const h=await p.evaluate(last=>DD123Info().history.filter(e=>e.seq>last),last);
    a.deepEqual(h.map(e=>e.phase),['start','middle','corner','final','finish']);a.equal(await p.evaluate(()=>DD123Info().film),null);
    a.equal(await p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,entries,outs})),baseline);
    a.deepEqual(errors,[]);
    rows.push({viewport,actualRace:win?'win':'loss',nineRigs:nine,stageProfiles,distinctCanvasFrames:new Set(hashes).size,independentHoofCycles:true,normalField:true,reducedMotion:true,recordsUnchanged:true,errors});console.log(JSON.stringify(rows.at(-1)));await p.close();
  }
 }finally{await b.close();fs.writeFileSync('qa/race123-results.json',JSON.stringify(rows,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});
