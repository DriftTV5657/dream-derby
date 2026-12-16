const {chromium}=require('playwright'),a=require('node:assert/strict'),fs=require('node:fs');
fs.mkdirSync('qa',{recursive:true});const rows=[];
(async()=>{const b=await chromium.launch({headless:true,args:['--autoplay-policy=no-user-gesture-required']});try{
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport});let errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.goto(process.env.SITE_URL,{waitUntil:'load'});await p.waitForFunction(()=>typeof DD120Info==='function');a.equal(await p.title(),'P ドリームダービー | v1.20');
  const state=()=>p.evaluate(()=>JSON.stringify({state,queue,fired,paidBalls,entries,outs}));const baseline=await state();
  await p.evaluate(()=>{$('sound').checked=false;$('voice').checked=false;$('music').checked=false;$('filmOn16').checked=false;$('speed').value='0.45';$('motion09').checked=true;document.body.classList.add('motion09');});
  const motifs=new Set(),trajectories=new Set(),styles=new Set();
  for(let n=1;n<=9;n++){
   const data=await p.evaluate(n=>({v:DD120Character(n),p:['start','middle','corner','final'].map(k=>DD120Field(n,k))}),n);motifs.add(data.v.motif);trajectories.add(JSON.stringify(data.p));styles.add(data.v.style);a(data.p.flat().every(x=>x>=9&&x<=78));a(data.p.every(x=>x.length===3));
   await p.evaluate(n=>{window.__dd120Pending=cut(n,3,HORSEWORDS[n],'FINAL STRAIGHT / 残り200m','最終直線',4000);},n);
   await p.waitForFunction(n=>$('cut07').classList.contains('on')&&$('cut07').dataset.dd120Horse===String(n),n);
   await p.locator('#cutHorse').evaluate(e=>e.decode());
   const g=await p.evaluate(()=>{const c=$('cut07').getBoundingClientRect(),l=$('lcd').getBoundingClientRect(),h=$('cutHorse').getBoundingClientRect(),r=$('cut07').querySelector('.copy').getBoundingClientRect(),t=$('cutTitle').getBoundingClientRect(),s=$('cutSub').getBoundingClientRect();return {inside:c.top>=l.top-1&&c.bottom<=l.bottom+1&&c.left>=l.left-1&&c.right<=l.right+1,horse:h.left>=c.left-1&&h.right<=c.right+1,copy:r.left>=c.left&&r.right<=c.right+1,text:t.top>=r.top-1&&s.bottom<=r.bottom+2&&s.right<=r.right+1,level:$('cut07').dataset.level,character:$('cut07').dataset.dd120Horse,art:$('cutHorse').getAttribute('src'),still:getComputedStyle($('cutHorse')).animationName==='none',ribbon:$('cut07').querySelector('.dd120-ribbon').textContent}});
   a(g.inside&&g.horse&&g.copy&&g.text&&g.still,JSON.stringify({n,viewport,g}));a.equal(g.level,'3');a.equal(g.character,String(n));a(g.art.includes('serious15_'+n+'.webp'));a(g.ribbon.startsWith(n+' '));
   if(viewport.width===1440||[1,3,8].includes(n))await p.screenshot({path:'qa/DreamGate_120_Cut_'+n+'_'+viewport.width+'.png'});
   await p.evaluate(()=>window.__dd120Pending);a.equal(await p.evaluate(()=>DD120Info().active),null);
   for(const [i,mark] of ['START','残り400m','残り200m'].entries()){
    const q=await p.evaluate(({n,mark})=>{movieShow10({n,op:n%9+1,shot:'race',mark,route:'normal',tag:'G1 ドリームカップ',title:mark==='START'?'スタート':mark.includes('400')?'最終コーナー':'最終直線',sub:'レース',positions:[40,50],bg:3});return {v:DD120Info().events.at(-1),phase:DD119RaceInfo().current,caption:$('msub10').textContent};},{n,mark});
    a.equal(q.v.n,n);a.equal(q.v.phase,i);a.equal(q.v.gap,data.v.gap[i]);a.equal(q.caption,data.v.text[i]);a.equal(q.phase.hero,n);a.equal(q.phase.rank,null);
    if(i===0&&[3,8].includes(n)){await p.locator('#mhorse10').evaluate(e=>e.decode());await p.locator('#mrival10').evaluate(e=>e.decode());await p.screenshot({path:'qa/DreamGate_120_Race_'+n+'_'+viewport.width+'.png'});}
   }
   await p.evaluate(()=>movieOff10());a.equal(await p.evaluate(()=>DD120Info().movie),null);
  }
  a.equal(motifs.size,9);a.equal(trajectories.size,9);a.equal(styles.size,5);
  for(const hit of [true,false]){const q=await p.evaluate(hit=>{movieShow10({n:8,op:3,shot:'race',route:'world',bg:4,tag:'WORLD DREAM RUSH',title:hit?'先頭でゴールイン':'わずかに届かず',sub:'FINISH',positions:hit?[60,45]:[42,61]});return DD119RaceInfo().current;},hit);a.equal(q.rank,hit?'hero':'rival');}
  await p.evaluate(()=>{movieShow10({n:8,op:3,shot:'finish',route:'normal',bg:3,title:'写真判定',sub:'着順確認'});});a(await p.evaluate(()=>DD119RaceInfo().current.photo&&!DD119RaceInfo().current.rank));await p.evaluate(()=>movieOff10());
  // Existing strength 6 and group cut remain separate; do not alter probability signals.
  await p.evaluate(()=>{window.__dd120Pending=cut(7,6,'夢の奇跡','RUSH / FINAL ATTACK','勝利確定',1600);});a(await p.evaluate(()=>$('cutTitle').textContent==='夢の奇跡'&&$('cut07').dataset.level==='6'));await p.evaluate(()=>window.__dd120Pending);
  await p.evaluate(()=>{window.__dd120Pending=cut(1,4,'馬群予告','DREAM HORSES / 集結','9頭の夢が交差する',1600,true);});a(await p.evaluate(()=>$('cut07').classList.contains('group')&&!DD120Info().active));await p.evaluate(()=>window.__dd120Pending);await p.evaluate(()=>cutOff(true));
  // Actual user action through the existing gallery; verify state remains untouched.
  const details=p.locator('summary').filter({hasText:/^演出鑑賞・開発用$/});
  if(!await p.locator('#dd120Cut').isVisible())await details.click();
  await p.locator('#cutHorsePick').selectOption('1');const before=await p.evaluate(()=>DD120Info().events.at(-1)?.seq||0);
  await p.locator('#dd120Cut').click();await p.waitForFunction(()=>busy&&demoActive);await p.waitForFunction(()=>!busy&&!demoActive,null,{timeout:25000});
  a(await p.evaluate(before=>DD120Info().events.some(x=>x.seq>before&&x.kind==='cut'&&x.n===1)&&!DD120Info().active,before));a.equal(await state(),baseline);a.deepEqual(errors,[]);
  rows.push({viewport,characterCuts:motifs.size,distinctRaceTrajectories:trajectories.size,styles:styles.size,racePhases:27,hitLossPhotoPreserved:true,heatAndGroupPreserved:true,embedded:true,motionReduced:true,actualGalleryButton:true,recordsUnchanged:true,errors});console.log(JSON.stringify(rows.at(-1)));await p.close();
 }
}finally{await b.close();fs.writeFileSync('qa/character120-results.json',JSON.stringify(rows,null,2))}})().catch(e=>{console.error(e);process.exitCode=1});
