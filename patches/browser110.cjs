// Browser QA only. Never shipped to the public site; isolated contexts.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const site=process.env.SITE_URL;
const results=[];
async function test(name,fn){
  try {const details=await fn();results.push({name,pass:true,details});console.log('PASS',name,JSON.stringify(details));}
  catch(e){results.push({name,pass:false,error:String(e.stack||e)});console.error('FAIL',name,e);}
}
(async()=>{
  const browser=await chromium.launch({headless:true});
  async function session(viewport,fn){
    const context=await browser.newContext({viewport});
    const page=await context.newPage();
    const errors=[],failed=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(site))failed.push([r.status(),r.url()]);});
    try{
      let response;
      for(let i=0;i<4;i++){
        response=await page.goto(site+'?qa='+Date.now(),{waitUntil:'load',timeout:90000});
        if(response?.ok()&&await page.locator('#start').count())break;
        await page.waitForTimeout(4000);
      }
      assert(response?.ok(),'site HTTP status '+response?.status());
      await page.locator('#start').waitFor({state:'visible'});
      const result=await fn(page);
      assert.deepEqual(errors,[],'uncaught JS errors');
      assert.deepEqual(failed,[],'same-origin HTTP failures');
      return result;
    }finally{await context.close();}
  }
  const desktop={width:1440,height:900};
  try{
    for(const [name,viewport] of [['desktop',desktop],['mobile',{width:390,height:844}]]){
      await test(name+' layout and UI',()=>session(viewport,async p=>{
        assert(await p.getByText('無料・課金なし・換金なし。玉・払い出しは仮想データです。',{exact:true}).isVisible());
        await p.screenshot({path:name+'.png',fullPage:true});
        const initial=await p.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,images:[...document.querySelectorAll('.reel img')].every(i=>i.complete&&i.naturalWidth>0),mode:state.mode}));
        assert(initial.images,'reel art');
        assert(initial.scroll<=initial.width+2,'horizontal page overflow');
        await p.locator('#bookOpen16').click();
        assert(await p.locator('#book16').evaluate(e=>e.open));
        const tabs=p.locator('#bookTabs16 button');
        assert.equal(await tabs.count(),9);
        const names=[];
        for(let i=0;i<9;i++){await tabs.nth(i).click();names.push(await p.locator('#bookName16').innerText());}
        assert.equal(new Set(names).size,9);
        await p.locator('#bookFace16').click();
        await p.locator('#bookClose16').click();
        return {initial,profiles:names};
      }));
    }
    await test('actual start/stop, left and right controls',()=>session(desktop,async p=>{
      await p.locator('#pause').click(); // preserve queue while testing physical UI
      await p.locator('#leftPower').click();
      await p.locator('#start').click();
      await p.waitForFunction(()=>fired>=6,{},{timeout:20000});
      await p.locator('#start').click();
      await p.waitForFunction(()=>physical.length===0,{},{timeout:25000});
      const a=await p.evaluate(()=>({fired,leftHits,ordinaryHits,outs,timeoutOut,paidBalls,balls:state.balls,queue:queue.length}));
      assert(a.fired>=6);assert.equal(a.balls,500-a.fired+a.paidBalls);assert(a.queue<=4);
      await p.locator('#rightPower').click();
      assert.equal(await p.locator('#power').inputValue(),'88');
      await p.locator('#refill').click();
      assert.equal(await p.evaluate(()=>state.balls),a.balls+500);
      return a;
    }));
    await test('live JS physical accounting, normal and RUSH',()=>session(desktop,async p=>{
      const data=await p.evaluate(()=>{
        const rows=[];
        for(const [mode,power] of [['normal',48],['rush',88],['upper',88],['time',88]]){
          state={mode,spins:0,hits:0,streak:0,balls:5000,timeLeft:100};
          physical=[];queue=[];activeHold=null;busy=false;paused=true;firing=false;devMode=false;bonus=null;gateOpen=0;
          fired=entries=outs=gateHits=attackerHits=ordinaryHits=leftHits=rightHits=paidBalls=timeoutOut=overflowHits=0;
          $('power').value=power;
          for(let i=0;i<120;i++){launch();for(let j=0;j<74;j++)step(1/120);}
          for(let j=0;j<1800;j++)step(1/120);
          rows.push({mode,fired,leftHits,rightHits,ordinaryHits,attackerHits,outs,timeoutOut,paidBalls,balls:state.balls,remaining:physical.length,queue:queue.length});
        }
        return rows;
      });
      for(const r of data){
        assert.equal(r.fired,120);assert.equal(r.remaining,0);
        assert.equal(r.fired,r.leftHits+r.rightHits+r.ordinaryHits+r.attackerHits+r.outs+r.timeoutOut);
        assert.equal(r.paidBalls,3*r.leftHits+r.rightHits+3*r.ordinaryHits+10*r.attackerHits);
        assert.equal(r.balls,5000-r.fired+r.paidBalls);assert(r.queue<=4);assert.equal(r.timeoutOut,0);if(r.mode==='normal')assert(r.ordinaryHits>0);
        assert(r.mode==='normal'?r.leftHits>0:r.rightHits>0);
      }
      return data;
    }));
    await test('controlled real play path: normal -> RUSH -> special -> time -> normal, 2 bonuses',()=>session(desktop,async p=>{
      await p.evaluate(()=>{
        $('speed').value='0.45';$('sound').checked=false;$('voice').checked=false;$('music').checked=false;
        $('motion09').checked=true;$('filmOn16').checked=false;
        $('storyOn14').checked=false;$('rushStoryOn15').checked=false;
        $('custom09').value='simple';
        window.__qa={};
        window.__qa.snapshot=()=>({mode:state.mode,hits:state.hits,spins:state.spins,timeLeft:state.timeLeft,balls:state.balls,paidBalls,attackerHits,fired,outs,ordinaryHits,leftHits,rightHits,timeoutOut,remaining:physical.length,busy});
        // Controlled tickets are supplied only inside this disposable browser context.
        // No production probability, source file or published state is changed.
        window.__qa.enqueue=(hit,n)=>{
          const h=makeHold();
          const d=draw(state.mode,[hit?0:0.9999,(n-.5)/9,.5,.9]);
          h.results[state.mode]=d;h.kinds[state.mode]='normal';h.shapes[state.mode]='shoe';h.revealed=true;
          queue.push(h);paused=false;consume();
        };
        window.__qa.finishBonus=()=>{
          const before=attackerHits,paid=paidBalls,rounds=bonus.total;
          let guard=180;devMode=true;$('power').value='88';
          while(bonus&&guard--){
            launch();
            // Keep each fixture ball separate so no extra hold is admitted after the final round.
            for(let j=0;j<1800&&(physical.length||bonus?.cool>0);j++)step(1/120);
          }
          for(let j=0;j<1800;j++)step(1/120);
          return {done:!bonus,count:attackerHits-before,paid:paidBalls-paid,rounds,remaining:physical.length};
        };
        setInterval(()=>{if(pushResolve)pushResolve();},100);
      });
      const summary=[];
      for(const [hit,n,expected] of [[false,1,'normal'],[true,6,'rush'],[true,7,'upper'],[false,7,'time']]){
        await p.evaluate(([h,n])=>window.__qa.enqueue(h,n),[hit,n]);
        if(hit){
          await p.waitForFunction(()=>!!bonus,{},{timeout:120000});
          const b=await p.evaluate(()=>window.__qa.finishBonus());
          assert(b.done);assert.equal(b.rounds,10);assert.equal(b.count,100);assert.equal(b.paid,1000);assert.equal(b.remaining,0);
          summary.push({bonus:b});
        }
        await p.waitForFunction(()=>!busy,{},{timeout:120000});
        const s=await p.evaluate(()=>window.__qa.snapshot());assert.equal(s.mode,expected);
        summary.push(s);
      }
      await p.evaluate(()=>{state.timeLeft=1;window.__qa.enqueue(false,1);});
      await p.waitForFunction(()=>!busy,{},{timeout:120000});
      const end=await p.evaluate(()=>window.__qa.snapshot());assert.equal(end.mode,'normal');assert.equal(end.timeLeft,0);assert.equal(end.hits,2);assert.equal(end.spins,5);
      assert.equal(end.balls,500-end.fired+end.paidBalls);
      summary.push(end);return summary;
    }));
    await test('BGM and opening/story media playback',()=>session(desktop,async p=>{
      await p.locator('#leftPower').click();
      await p.waitForFunction(()=>musicPlayer09&&!musicPlayer09.paused&&musicPlayer09.currentTime>.1,{},{timeout:20000});
      const bgm=await p.evaluate(()=>({src:musicPlayer09.currentSrc,time:musicPlayer09.currentTime}));
      await p.locator('#motion09').uncheck();
      await p.locator('#opDemo15').click();
      await p.waitForFunction(()=>$('filmVideo16').currentTime>.3&&!$('filmVideo16').paused,{},{timeout:25000});
      await p.waitForFunction(()=>musicPlayer09.paused&& !$('filmVideo16').muted);
      await p.waitForFunction(()=>$('filmVideo16').currentTime>=2.1&&$('filmVideo16').currentTime<5.455&&$('film16Caption').textContent===lyrics16[0].text,{},{timeout:10000});
      const clock=await p.evaluate(()=>({time:$('filmVideo16').currentTime,caption:$('film16Caption').textContent,muted:$('filmVideo16').muted,backgroundPaused:musicPlayer09.paused}));
      assert.equal(clock.caption,'朝の風を追いかけ');assert(!clock.muted&&clock.backgroundPaused);
      await p.locator('#film16Skip').click();
      await p.waitForFunction(()=>!busy);
      const media=await p.evaluate(async()=>{
        const paths=['opening16_vocal_demo.webm',...Array.from({length:9},(_,i)=>'story16_'+(i+1)+'.webm'),'theme16_vocal_demo.ogg','theme16_guide.ogg','theme16_karaoke.ogg',...Array.from({length:9},(_,i)=>'story15_'+(i+1)+'.ogg')];
        const rows=[];
        for(const path of paths){
          const el=document.createElement(path.endsWith('.webm')?'video':'audio');
          el.muted=true;el.preload='auto';el.src='assets/'+path;
          try{
            await Promise.race([el.play(),new Promise((_,r)=>setTimeout(()=>r(Error('play timeout')),12000))]);
            await new Promise((resolve,reject)=>{let t=setInterval(()=>{if(el.currentTime>.1){clearInterval(t);clearTimeout(to);resolve();}},50);let to=setTimeout(()=>{clearInterval(t);reject(Error('time not advancing'));},8000);});
            rows.push({path,ok:true,duration:el.duration});
          }catch(e){rows.push({path,ok:false,error:String(e)});}
          finally{el.pause();el.removeAttribute('src');el.load();}
        }
        return rows;
      });
      assert(media.every(x=>x.ok),JSON.stringify(media.filter(x=>!x.ok)));
      return {bgm,clock,media};
    }));
    await test('180-second continuous browser play with real animation loop',()=>session(desktop,async p=>{
      await p.evaluate(()=>{
        $('speed').value='0.45';$('sound').checked=false;$('voice').checked=false;$('music').checked=false;
        $('motion09').checked=true;$('filmOn16').checked=false;$('storyOn14').checked=false;$('rushStoryOn15').checked=false;
        $('custom09').value='simple';
        window.__qaAuto=setInterval(()=>{
          if(pushResolve)pushResolve();
          let power=bonus||state.mode!=='normal'?88:48;
          if(+$('power').value!==power){$('power').value=power;powerChange();}
        },100);
      });
      await p.locator('#start').click();
      const snapshots=[];
      for(let i=0;i<18;i++){
        await p.waitForTimeout(10000);
        const s=await p.evaluate(()=>({fired,balls:state.balls,paidBalls,timeoutOut,leftHits,rightHits,ordinaryHits,attackerHits,outs,remaining:physical.length,queue:queue.length,mode:state.mode}));
        assert.equal(s.balls,500-s.fired+s.paidBalls);assert(s.queue<=4);snapshots.push(s);
      }
      await p.locator('#start').click();
      await p.waitForFunction(()=>physical.length===0,{},{timeout:30000});
      const end=await p.evaluate(()=>{clearInterval(window.__qaAuto);return {fired,balls:state.balls,paidBalls,timeoutOut,leftHits,rightHits,ordinaryHits,attackerHits,outs,remaining:physical.length,queue:queue.length,mode:state.mode};});
      assert(end.fired>=100);assert.equal(end.timeoutOut,0);assert.equal(end.remaining,0);
      assert.equal(end.fired,end.leftHits+end.rightHits+end.ordinaryHits+end.attackerHits+end.outs+end.timeoutOut);
      assert.equal(end.balls,500-end.fired+end.paidBalls);
      assert.equal(end.paidBalls,3*end.leftHits+end.rightHits+3*end.ordinaryHits+10*end.attackerHits);
      return {snapshots,end};
    }));
    await test('v1.10 reel choreography: all seven actions and all nine character presentations, no payout mutation',()=>session(desktop,async p=>{
      await p.evaluate(()=>{$('speed').value='0.45';$('sound').checked=false;$('music').checked=false;$('voice').checked=false;$('motion09').checked=false;});
      const before=await p.evaluate(()=>({state:JSON.stringify(state),fired,paidBalls,queue:queue.length}));
      for(let i=0;i<9;i++){
        await p.locator('#dd110ActionPick').selectOption(String(i%7));
        await p.locator('#dd110HorsePick').selectOption(String(i+1));
        await p.locator('#dd110Demo').click();
        await p.waitForFunction(()=>!busy,{},{timeout:15000});
      }
      const result=await p.evaluate(()=>({state:JSON.stringify(state),fired,paidBalls,queue:queue.length,trace:window.DD110Trace(),active:document.querySelector('#dd110Overlay').classList.contains('on')}));
      assert.equal(result.state,before.state);assert.equal(result.fired,before.fired);assert.equal(result.paidBalls,before.paidBalls);assert.equal(result.queue,before.queue);assert(!result.active);
      assert.equal(new Set(result.trace.filter(t=>t.type==='action').map(t=>t.action)).size,7);
      assert.equal(new Set(result.trace.filter(t=>t.type==='character').map(t=>t.n)).size,9);
      return {actions:7,characters:9,gameStateUnchanged:true};
    }));
    await test('all 455 Nemo assets, nine voices and foreground synchronization',()=>session(desktop,async p=>{
      const status=await p.evaluate(()=>({character:Object.keys(voiceIndex17).length,narration:Object.keys(voiceIndex18).length}));
      assert.equal(status.character+status.narration,455);
      await p.locator('#leftPower').click();
      const played=[];
      for(let n=1;n<=9;n++){
        const text=await p.evaluate(n=>lines13[n][1],n);
        const expected=await p.evaluate(([n,t])=>voiceIndex17[JSON.stringify([n,t])]?.path,[n,text]);
        assert(expected,'missing trial voice '+n);
        await p.evaluate(([n,t])=>charVoice13(n,t,'reach'),[n,text]);
        await p.waitForFunction(path=>playback17?.currentSrc.endsWith(path)&&playback17.currentTime>.12&&voiceRun16,expected,{timeout:15000});
        const row=await p.evaluate(()=>({src:playback17.currentSrc,time:playback17.currentTime,duck:window.DDVoiceDuck18(),speaking:voiceRun16,narrating:narrating18}));
        assert.equal(row.duck,.4);assert(row.speaking);assert(!row.narrating);
        played.push({n,...row});
      }
      await p.evaluate(()=>{stopPlayback17();if(charAudio13)charAudio13.pause();});
      const item=await p.evaluate(()=>Object.keys(voiceIndex18).find(k=>JSON.parse(k)[0]==='race'));
      await p.evaluate(k=>playNarration18(...JSON.parse(k),true),item);
      await p.waitForFunction(()=>narration18&&narration18.currentTime>.12&&narrating18,{},{timeout:15000});
      const narration=await p.evaluate(()=>({src:narration18.currentSrc,time:narration18.currentTime,duck:window.DDVoiceDuck18()}));
      assert.equal(narration.duck,.4);
      await p.evaluate(()=>{stopNarration18();hideDialog13();});
      await p.waitForFunction(()=>window.DDVoiceDuck18()===1);
      return {status,played,narration,perceptualQuality:'human listening required'};
    }));

  }finally{
    await browser.close();
    fs.writeFileSync('browser-results.json',JSON.stringify(results,null,2));
  }
  if(results.some(r=>!r.pass))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
