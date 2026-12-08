/* Dream Derby v1.10 — visual presentation only. Never writes game state or draw tickets. */
const DD110=(()=>{
  const actions=['slide','jump','reverse','late','together','restart','cross'];
  const actionNames=['図柄滑り','ジャンプ','逆回転','遅れ停止','同時停止','図柄再始動','白馬横切り'];
  const startNames=['蹄音','ゲートランプ','観客席','出走アナウンス'];
  const character=[null,['努力の一歩','#8bbd7b'],['桜の舞','#f5a8b9'],['電光石火','#8fc9ff'],['砂煙突破','#d5a163'],['スポットライト','#c5aaff'],['王者降臨','#e5bc62'],['奇跡の蹄音','#eef2e6'],['月光の予兆','#9ba9e9'],['大波の一撃','#73c4e6']];
  const steps=[['出馬表公開',0,'land'],['パドック',2,'portrait'],['本馬場入場',3,'race'],['ゲートイン',3,'gate'],['発走準備完了',3,'gate']];
  const routes=[['ゲートスタート',3,'gate'],['坂路調教',1,'race'],['併せ馬',1,'versus'],['ダート',3,'race'],['芝コース',3,'race'],['写真判定',3,'finish']];
  const development=['努力の先へ','桜色の約束','王者と挑戦者','自分らしい走り','最高の舞台','王者の証明','白馬伝説','静寂の末脚','大外一気'];
  // Draw results are inputs, never recomputed. Cosmetic random numbers do not use game RNG.
  function plan(d,level=0,options={},r=Math.random){
    const n=d.n,reach=!!d.reach,hit=!!d.hit;
    if(options.simple||options.reduced)return {start:-1,action:-1,char:false,route:-1,develop:false,heat:0};
    const heat=Math.max(0,Math.min(hit?6:5,Math.floor(level)||0));
    let start=r()<.28?Math.floor(r()*4):-1;
    let action=-1;
    if(r()<(reach?.58:.10)){
      action=Math.floor(r()*(reach&&n===7?7:6));
    }
    const char=reach&&action>=0&&r()<.4;
    const route=reach?(n===3?0:n===1?1:n===4?3:n===6?2:n===8||n===9?5:4):-1;
    const develop=reach&&(hit||heat>=3||r()<.27);
    return {start,action,char,route,develop,heat};
  }
  function final(n,reach,hit,r=Math.random){
    const other=()=>((n-1+1+Math.floor(r()*8))%9)+1;
    return reach?[n,hit?n:other(),n]:[n,1+Math.floor(r()*9),other()];
  }
  return {actions,actionNames,startNames,character,steps,routes,development,plan,final};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=DD110;

if(typeof document!=='undefined'){
  let ctx110=null;
  const lcd110=$('lcd');
  const overlay110=document.createElement('div');
  overlay110.id='dd110Overlay';overlay110.setAttribute('aria-hidden','true');
  overlay110.innerHTML='<span class="dd110-tag"></span><strong class="dd110-title"></strong><div class="dd110-line"></div>';
  lcd110.append(overlay110);
  const css110=document.createElement('style');
  css110.textContent='#dd110Overlay{position:absolute;z-index:20;left:5%;right:5%;top:9%;padding:2% 3%;border:1px solid var(--dd110-accent,#d8c18b);border-radius:5px;background:linear-gradient(100deg,#101521ed,#242b32e8);color:#fff;text-shadow:0 2px 2px #000;text-align:center;pointer-events:none;display:none;box-shadow:0 5px 16px #0009}#dd110Overlay.on{display:grid;gap:2px}#dd110Overlay .dd110-tag{font-size:clamp(7px,2.7cqw,11px);letter-spacing:.13em;color:var(--dd110-accent,#d8c18b)}#dd110Overlay .dd110-title{font-size:clamp(12px,5cqw,23px)}#dd110Overlay .dd110-line{font-size:clamp(8px,2.8cqw,12px)}#lcd[data-dd110-action="cross"] #dd110Overlay{border-left:5px solid #fff}#dd110Preview{margin:6px 0;display:flex;flex-wrap:wrap;gap:4px;align-items:center}#dd110Preview select{min-width:0;max-width:100%;font-size:11px}';
  document.head.append(css110);
  const trace110=[];
  function trace(type,data={}){trace110.push({type,...data});if(trace110.length>80)trace110.shift();}
  window.DD110Trace=()=>trace110.map(x=>({...x}));
  const speed110=()=>Math.max(.1,Number($('speed').value)||1);
  function tag110(tag,title,sub='',accent='#d8c18b'){
    overlay110.style.setProperty('--dd110-accent',accent);
    overlay110.querySelector('.dd110-tag').textContent=tag;
    overlay110.querySelector('.dd110-title').textContent=title;
    overlay110.querySelector('.dd110-line').textContent=sub;
    overlay110.classList.add('on');overlay110.setAttribute('aria-hidden','false');
  }
  function off110(){overlay110.classList.remove('on');overlay110.setAttribute('aria-hidden','true');delete lcd110.dataset.dd110Action;reelEls.forEach(e=>e.getAnimations?.().filter(a=>a.id==='dd110').forEach(a=>a.cancel()));}
  async function motion110(el,frames,ms){
    if(reduce12()||!el.animate){await sleep(ms);return;}
    const anim=el.animate(frames,{duration:ms*speed110(),easing:'ease-in-out'});anim.id='dd110';
    try{await anim.finished;}catch{}finally{anim.cancel();}
  }
  const frames110={
    slide:[{transform:'translateY(0)'},{transform:'translateY(-24%)',opacity:.6},{transform:'translateY(12%)'},{transform:'translateY(0)'}],
    jump:[{transform:'translateY(0)'},{transform:'translateY(-18%) rotate(-5deg)'},{transform:'translateY(0) scaleY(.9)'},{transform:'none'}],
    reverse:[{transform:'translateY(0)'},{transform:'translateY(20%)',opacity:.35},{transform:'translateY(-20%)',opacity:.7},{transform:'none'}],
    late:[{transform:'translateY(0)'},{transform:'translateY(8%)'},{transform:'none'}],
    together:[{transform:'scale(.96)'},{transform:'scale(1.035)'},{transform:'none'}],
    restart:[{transform:'scale(1)'},{transform:'scale(.9)',opacity:.4},{transform:'scale(1.06)'},{transform:'none'}],
    cross:[{transform:'translateX(-10%)',opacity:.45},{transform:'translateX(5%)'},{transform:'none'}]
  };
  function set110(d,level,demo){
    ctx110=DD110.plan(d,level,{simple:!demo&&$('custom09').value==='simple',reduced:reduce12()});
    trace('plan',{...ctx110,n:d.n,reach:d.reach,hit:d.hit});
  }
  window.dd110SetContext=set110;
  window.dd110Spin=async function(n,reach,hit){
    const p=ctx110||DD110.plan({n,reach,hit},0,{simple:true});
    const final=DD110.final(n,reach,hit);
    const random=()=>1+Math.floor(Math.random()*9),mid=()=>1+(n%9);
    const rolling=()=>symbols([random(),random(),random()]);
    let timer;
    try{
      if(p.start>=0){tag110('START',DD110.startNames[p.start],'出走準備');trace('start',{index:p.start});sound([294,392]);}
      reelEls.forEach(e=>e.classList.add('rolling'));rolling();timer=setInterval(rolling,85);
      await sleep(720);clearInterval(timer);timer=null;off110();
      reelEls[0].classList.remove('rolling');stopSE09(0,n,reach);
      symbols([final[0],random(),random()]);await sleep(210);
      if(p.action>=0){
        const action=DD110.actions[p.action];
        lcd110.dataset.dd110Action=action;
        const c=DD110.character[n];
        tag110('REEL ACTION',DD110.actionNames[p.action],p.char?c[0]:'図柄停止待ち',p.char?c[1]:'#d8c18b');
        trace('action',{action,n,reach});
        if(p.char){showDialog13(n,lines13[n][1],'reach');trace('character',{n});}
        const targets=action==='together'?[reelEls[0],reelEls[2]]:action==='restart'?reelEls:[reelEls[2]];
        if(action==='cross'){horse(reelEls[2].querySelector('img'),7);}
        sound([294,392]);
        await Promise.all(targets.map(e=>motion110(e,frames110[action],p.char?1450:550)));
        if(p.char)hideDialog13();off110();
      }
      reelEls[2].classList.remove('rolling');stopSE09(1,n,reach);symbols([final[0],random(),final[2]]);await sleep(250);
      reelEls[1].classList.remove('rolling');stopSE09(2,n,reach);
      symbols(reach?[n,mid(),n]:final);
      if(reach){
        reelEls[0].classList.add('match');reelEls[2].classList.add('match');
        setMessage('リーチ！',names[n]+' が出走します');sound([440,554,659]);trace('reach',{n});await sleep(600);
      }
      return final;
    }finally{if(timer)clearInterval(timer);off110();reelEls.forEach(e=>e.classList.remove('rolling'));hideDialog13();}
  };
  const origStep110=stepCuts,origWindow110=windows08,origPseudo110=pseudo08;
  async function steps110(n,end){
    if(reduce12()||$('custom09').value==='simple')return origStep110(n,end);
    try{
      for(let i=0;i<Math.min(end,5);i++){
        const [title,bg,shot]=DD110.steps[i];trace('step',{step:i+1});
        await shot10({bg,shot,n,tag:'STEP '+(i+1)+' / RACE DAY',title,sub:names[n]+'　出走情報'},i===end-1?850:480);
        setHeat(i+1);
      }
    }finally{movieOff10();}
  }
  stepCuts=steps110;
  windows08=async function(n,end){if(reduce12()||$('custom09').value==='simple')return origWindow110(n,end);return steps110(n,end);};
  pseudo08=async function(n,end){
    if(reduce12()||$('custom09').value==='simple')return origPseudo110(n,end);
    try{for(let i=2;i<=end;i++){
      trace('pseudo',{count:i});
      tag110('RESTART ×'+i,'ゲート再始動','出走準備', '#d8c18b');
      await Promise.all(reelEls.map(e=>motion110(e,frames110.restart,550)));
      symbols([1+Math.floor(Math.random()*9),n,1+Math.floor(Math.random()*9)]);
      off110();
    }}finally{off110();}
  };
  const race110Original=race;
  race=async function(n,hit,kind,basePlan={level:0}){
    const p=ctx110;ctx110=null;
    if(!p||p.route<0)return race110Original(n,hit,kind,basePlan);
    const [title,bg,shot]=DD110.routes[p.route];
    trace('normal-reach',{route:p.route,n,develop:p.develop});
    try{
      musicCue09='reach';
      await shot10({bg,shot,n,op:n===6?3:6,tag:'NORMAL REACH',title:title+'リーチ',sub:'出走馬 '+names[n]},950);
      if(p.develop){
        trace('development',{n});
        await shot10({bg:3,shot:'portrait',n,tag:'NEXT RACE',title:DD110.development[n-1],sub:'ストーリー発展'},900);
      }else{
        // Only an already-determined miss may end here; no result is drawn or changed.
        if(!hit){await shot10({bg,shot:'finish',n,tag:'RESULT',title:'次の挑戦へ',sub:'レース終了'},650);return;}
      }
    }finally{movieOff10();}
    return race110Original(n,hit,kind,basePlan);
  };
  const clean110=clean;clean=function(){ctx110=null;off110();return clean110();};
  const panel=document.createElement('div');panel.id='dd110Preview';
  panel.innerHTML='<label for="dd110ActionPick">v1.10 図柄アクション鑑賞</label><select id="dd110ActionPick"></select><select id="dd110HorsePick" aria-label="馬"></select><button type="button" id="dd110Demo">再生</button>';
  $('demoDialog13').after(panel);
  DD110.actionNames.forEach((t,i)=>$('dd110ActionPick').add(new Option(t,String(i))));
  for(let n=1;n<=9;n++)$('dd110HorsePick').add(new Option(names[n],String(n)));
  $('dd110Demo').onclick=()=>preview(async()=>{
    let n=Number($('dd110HorsePick').value),action=Number($('dd110ActionPick').value);
    ctx110={start:-1,action,char:true,route:-1,develop:false,heat:0};
    await dd110Spin(n,true,false);
    await sleep(350);
  });
}
