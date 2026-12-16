/* DREAM GATE v1.17 sculpted shell; presentation only, existing controls and board retained. */
(()=>{
 const cab=document.querySelector('.dg116'),board=document.getElementById('board'),mast=cab?.querySelector('.mast');
 if(!cab||!board||!mast||cab.classList.contains('dg117'))return;
 cab.classList.add('dg117');
 const css=document.createElement('style');
 css.textContent="\n.dg116.dg117{--gold117:linear-gradient(112deg,#382917,#d4b36e 13%,#fff0bd 19%,#745128 28%,#c7a265 43%,#fff1bb 48%,#5b411f 62%,#e5c68a 82%,#43301a);position:relative;padding:19px 24px 14px;background:linear-gradient(100deg,#080b0a,#343e38 5%,#0d1310 12%,#192a21 30%,#080b09 70%,#222c26 93%,#080b0a);border:2px solid #b9a27a;border-radius:56px 56px 29px 29px;box-shadow:0 0 0 3px #151817,0 0 0 5px #665b48,0 20px 45px #000c,inset 0 3px 4px #fff5}\n.dg117 .inner{padding:7px;border:2px solid #b9a272;border-radius:34px 34px 16px 16px;background:linear-gradient(155deg,#405046,#0a100d 22%,#080a09 75%,#243a2d);box-shadow:inset 0 0 0 3px #090d0a}\n.dg117 .mast{position:relative;isolation:isolate;background:none;box-shadow:none;border:0;min-height:124px;padding:26px 19% 20px;display:flex;flex-direction:column;justify-content:center;margin-bottom:9px}\n.dg117 .mast:before,.dg117 .mast:after{display:none}\n.dg117 .mast .logo{font-family:Georgia,'Yu Mincho',serif;font-size:clamp(17px,3.2vw,35px);line-height:1.1;letter-spacing:-.04em;color:#fff2c3;text-shadow:0 -1px #fff,0 2px #92672e,0 4px #241507,0 6px 6px #000}\n.dg117 .mast .eng{color:#e7cb8a;font-size:clamp(8px,1.4vw,14px);letter-spacing:.18em}.dg117 .mast .subtitle{color:#e0dacb;font-size:clamp(8px,1.1vw,11px)}\n.dg117-crown{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;filter:drop-shadow(0 4px 2px #000)}\n.dg117 .board{position:relative;display:block;aspect-ratio:600/690;box-sizing:border-box;overflow:hidden;border:3px solid #bdaa85;border-radius:46% 46% 12% 12% / 24% 24% 10% 10%;box-shadow:0 0 0 2px #090a09,0 0 0 5px #776548,0 0 0 7px #111512}\n.dg117 .board canvas{width:100%;height:100%;display:block}\n.dg117 .board .lcd{position:absolute;left:18.333%;top:18.84%;width:63.333%;height:40.58%;aspect-ratio:auto;min-height:0;box-sizing:border-box;border:2px solid #131714;border-radius:5px;box-shadow:0 0 0 2px #bba37b,0 0 0 4px #342c20,inset 0 0 7px #000}\n.dg117 .board .lcdtop{padding:2px 3px;gap:2px;font-size:clamp(8px,3.2cqw,13px)}\n.dg117 .dg-rail{top:18%;bottom:23%;width:18px;padding:2px 3px;border:1px solid #c2a97b;border-radius:10px;background:linear-gradient(90deg,#090d0b,#5b5b4d 25%,#111a15 57%,#333c34);box-shadow:0 0 0 2px #080b09;overflow:hidden}\n.dg117 .dg-rail.left{left:3px}.dg117 .dg-rail.right{right:3px}\n.dg117 .dg117-side{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.85;z-index:-1}\n.dg117 .dg-rail i{position:relative;flex:none;width:100%;height:7%;border:1px solid #f4f0d999;border-radius:2px;clip-path:polygon(0 12%,80% 0,100% 15%,100% 87%,20% 100%,0 85%);background-image:linear-gradient(130deg,#fff8,transparent 40%,#0003 70%,#fff5);box-shadow:inset 0 0 4px #fff9,0 0 4px var(--dg-light)}\n.dg117-lens{fill:var(--dg-light);opacity:.65;filter:drop-shadow(0 0 3px var(--dg-light))}\n.dg117[data-dg-active] .dg117-lens,.dg117[data-dg-push] .dg117-lens{opacity:1;filter:drop-shadow(0 0 7px var(--dg-light))}\n.dg117[data-dg-muted] .dg117-lens{opacity:.3;filter:none}\n.dg117 .controls,.dg117 .deck{border:2px solid #b8a583;border-radius:15px;background:linear-gradient(165deg,#47534b,#1c241e 15%,#0b100d 54%,#35413a 83%,#101612);box-shadow:inset 0 1px 1px #fff6,0 4px 0 #070908}\n.dg117 .controls{margin-top:9px;padding:10px 7px}\n.dg117 .controls button:not(.push){border:1px solid #b4a17e;border-radius:6px;background:linear-gradient(#4b554d,#151c17 48%,#080b09);box-shadow:0 3px #050705,inset 0 1px #fff5}\n.dg117 .push{border:6px solid transparent;background:radial-gradient(ellipse at 36% 15%,#fff7c8,#e8c384 22%,#9f682b 63%,#4e2f0e) padding-box,var(--gold117) border-box;box-shadow:0 0 0 3px #111613,0 4px 0 3px #070908,inset 0 0 0 2px #fff7,inset 0 -5px 8px #4c2c0d;color:#241b11}\n.dg117 .tray{border:4px solid #a99e88;background:radial-gradient(ellipse at 50% 0%,#414a44,#141b16 60%,#040705);box-shadow:inset 0 6px 12px #000}\n.dg117 .handle{background:conic-gradient(#ddd7c9,#4f4c46,#fff5d1,#77705f,#d3c9ae,#242a26,#ddd7c9);box-shadow:0 0 0 3px #101612,0 5px 0 3px #070907}\n.dg117 .handleface{background:repeating-conic-gradient(#18221b 0deg 10deg,#344039 10deg 12deg);box-shadow:inset 0 0 0 8px #121813,inset 0 0 10px 9px #000}\n.dg117-plinth{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;margin:9px 0 2px;padding:7px 10px;border:1px solid #9c8962;border-radius:7px;background:linear-gradient(#374139,#121813);pointer-events:none}\n.dg117-plinth span{height:15px;background:repeating-linear-gradient(90deg,#060907 0 3px,#50594f 3px 4px,#1c251e 4px 6px);border:1px solid #080b09;box-shadow:inset 0 2px 4px #000}\n.dg117-plinth b{font:bold 10px Georgia;color:#c9ae7b;letter-spacing:.16em}\n.dg117 .dg-drop{left:3%;width:94%;height:66%;filter:drop-shadow(0 4px 1px #342507) drop-shadow(0 8px 4px #000c)}\n.dg117 .dg-door{border:5px ridge #c7a76c;background:repeating-linear-gradient(90deg,#111916 0 5%,#68736d 6%,#1a251e 10%,#bbb6a7 12%,#303a33 16%);box-shadow:inset 0 0 0 2px #302f25,inset 0 0 14px #000}\n@media(max-width:760px){.dg116.dg117{padding:8px 9px 8px;border-radius:26px 26px 15px 15px;box-shadow:0 0 0 1px #141814,0 0 0 2px #81735e,0 8px 15px #000a}.dg117 .inner{padding:3px;border-radius:18px 18px 8px 8px}.dg117 .mast{min-height:80px;padding:13px 17% 12px;margin-bottom:5px}.dg117 .mast .logo{font-size:clamp(15px,4.5vw,25px)}.dg117 .mast .eng,.dg117 .mast .subtitle{font-size:8px}.dg117 .board{border-width:2px;box-shadow:0 0 0 1px #080a08,0 0 0 3px #78664a}.dg117 .board .lcd{border-width:1px;box-shadow:0 0 0 1px #bba37b,0 0 0 2px #342c20}.dg117 .dg-rail{width:7px;padding:0}.dg117 .dg-rail.left{left:1px}.dg117 .dg-rail.right{right:1px}.dg117 .controls{padding:6px 4px;gap:5px}.dg117 .push{border-width:4px}.dg117 .deck{padding:6px;grid-template-columns:minmax(0,1fr) 92px}.dg117 .tray{border-width:2px}.dg117 .handle{width:70px;height:70px}.dg117-plinth{padding:5px}.dg117-plinth b{font-size:8px}}\n\n/* Keep mid-size tablets on a single cabinet column until the side panel fits. */\n@media (min-width:761px) and (max-width:1000px){\n .wrap:has(.dg117){width:100%;max-width:100%;padding:8px;box-sizing:border-box}\n .layout:has(.dg117){grid-template-columns:minmax(0,690px);justify-content:center;gap:15px}\n .layout:has(.dg117)>*{min-width:0;max-width:100%;box-sizing:border-box}\n .layout:has(.dg117) .panel{width:100%;min-width:0;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}\n .layout:has(.dg117) .panel :is(button,select,input,details){min-width:0;max-width:100%;box-sizing:border-box}\n}\n.dg117 .mast .logo{font-family:Georgia,'Noto Sans CJK JP','Yu Mincho',serif}\n@media(prefers-reduced-motion:reduce){.dg117-lens{filter:none}}\n";
 document.head.append(css);
 const ns='http://www.w3.org/2000/svg';
 const make=(cls,view,body)=>{const e=document.createElementNS(ns,'svg');e.setAttribute('viewBox',view);e.setAttribute('preserveAspectRatio','none');e.setAttribute('aria-hidden','true');e.classList.add(cls);e.innerHTML=body;return e;};
 mast.prepend(make('dg117-crown','0 0 600 144',"<defs><linearGradient id=\"g117\" x2=\".8\" y2=\"1\"><stop stop-color=\"#47331d\"/><stop offset=\".16\" stop-color=\"#fff0bf\"/><stop offset=\".28\" stop-color=\"#95703a\"/><stop offset=\".43\" stop-color=\"#e9cf97\"/><stop offset=\".55\" stop-color=\"#5b4022\"/><stop offset=\".75\" stop-color=\"#f7e3aa\"/><stop offset=\"1\" stop-color=\"#3a2a19\"/></linearGradient><linearGradient id=\"r117\" x2=\"0\" y2=\"1\"><stop stop-color=\"#606960\"/><stop offset=\".12\" stop-color=\"#222c25\"/><stop offset=\".35\" stop-color=\"#090e0a\"/><stop offset=\".8\" stop-color=\"#203b2a\"/><stop offset=\"1\" stop-color=\"#040806\"/></linearGradient><linearGradient id=\"e117\" x2=\"0\" y2=\"1\"><stop stop-color=\"#3f8667\"/><stop offset=\".2\" stop-color=\"#1f553b\"/><stop offset=\".75\" stop-color=\"#0b2317\"/><stop offset=\"1\" stop-color=\"#070d09\"/></linearGradient><pattern id=\"s117\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\"><rect width=\"5\" height=\"5\" fill=\"#303832\"/><circle cx=\"2.5\" cy=\"2.5\" r=\"1.65\" fill=\"#070b08\"/></pattern></defs><path d=\"M4 42Q8 9 44 7L200 8 244 0H356L400 8 556 7Q592 9 596 42L580 124Q567 140 544 140H56Q33 140 20 124Z\" fill=\"url(#r117)\" stroke=\"url(#g117)\" stroke-width=\"6\"/><path d=\"M104 29L146 13H454L496 29L483 111L450 128H150L117 111Z\" fill=\"url(#g117)\" stroke=\"#080d09\" stroke-width=\"3\"/><path d=\"M128 35L156 23H444L472 35L460 104L442 117H158L140 104Z\" fill=\"url(#e117)\" stroke=\"#40311d\" stroke-width=\"3\"/><path d=\"M150 35H450L445 39H155Z\" fill=\"#fffacb\" opacity=\".55\"/><path d=\"M255 19L244 4 280 13 300 1 320 13 356 4 345 19Z\" fill=\"url(#g117)\" stroke=\"#f7e0a8\" stroke-width=\"1.5\"/><g id=\"wing117\"><path d=\"M15 40L34 20 91 22 116 42 100 118 42 127 24 110Z\" fill=\"url(#g117)\" stroke=\"#111712\" stroke-width=\"2\"/><path d=\"M31 45L45 33 86 36 101 48 90 104 45 113 36 100Z\" fill=\"url(#s117)\" stroke=\"#080d09\" stroke-width=\"3\"/><path d=\"M13 52L23 42 31 101 20 113Z\" class=\"dg117-lens\" stroke=\"#e9e3c9\" stroke-width=\"1.5\"/><path d=\"M97 23L111 32 122 49 114 70 106 51Z\" class=\"dg117-lens\" stroke=\"#eee4bf\"/><path d=\"M30 124L91 115 98 123 41 134Z\" class=\"dg117-lens\" stroke=\"#eee4bf\"/><g fill=\"#bfb7a3\" stroke=\"#343930\"><circle cx=\"40\" cy=\"27\" r=\"3.5\"/><circle cx=\"93\" cy=\"112\" r=\"3.5\"/><path d=\"M37 27H43M90 112H96\" stroke=\"#30352c\"/></g></g><use href=\"#wing117\" transform=\"translate(600 0) scale(-1 1)\"/><path d=\"M172 128H428L420 140H180Z\" fill=\"#111813\" stroke=\"url(#g117)\" stroke-width=\"2\"/><path d=\"M185 134H415\" stroke=\"#748977\" stroke-width=\"2\" stroke-dasharray=\"12 5\"/>"));
 for(const side of ['left','right']){
  const e=make('dg117-side','0 0 42 690',"<defs><linearGradient id=\"railSIDE_ID\"><stop stop-color=\"#131813\"/><stop offset=\".22\" stop-color=\"#c5a66e\"/><stop offset=\".45\" stop-color=\"#4c493c\"/><stop offset=\".72\" stop-color=\"#ddd1ad\"/><stop offset=\"1\" stop-color=\"#141a15\"/></linearGradient></defs><path d=\"M3 0H39L42 44V646L39 690H3L0 646V44Z\" fill=\"url(#railSIDE_ID)\" stroke=\"#121612\"/><path d=\"M8 20H34V670H8Z\" fill=\"#102319\" stroke=\"#aa986d\"/>".replaceAll('SIDE_ID',side));
  e.classList.add(side);cab.querySelector('.dg-rail.'+side)?.prepend(e);
 }
 const deck=cab.querySelector('.deck');
 if(deck){const pl=document.createElement('div');pl.className='dg117-plinth';pl.setAttribute('aria-hidden','true');pl.innerHTML='<span></span><b>DREAM GATE</b><span></span>';deck.after(pl);}
})();
/* Service controls remain functional but outside the physical cabinet. */
(()=>{
 const cab=document.querySelector('.dg117'),side=document.querySelector('aside.side'),recovery=document.getElementById('dd115Recovery');
 if(!cab||!side)return;
 if(recovery){const service=document.createElement('section');service.className='panel dg117-service';const title=document.createElement('div');title.className='heading';title.textContent='遊技設定・メンテナンス';service.append(title,recovery);side.append(service);}
 const css=document.createElement('style');css.textContent="\n.dg117 .holdrow{background:linear-gradient(180deg,#292f29,#080c0a 20%,#0d1510 80%,#3b463d);border:2px solid #81765e;box-shadow:inset 0 0 0 2px #080b09;padding:5px 12px;margin-top:12px;border-radius:7px}\n.dg117 .controls{position:relative;grid-template-columns:1fr 1.25fr 1fr;gap:10px;border:2px solid #b4a07d;border-radius:18px 18px 8px 8px;background:linear-gradient(120deg,#212d25,#0a0e0b 43%,#28382b);padding:13px 10px 16px;box-shadow:inset 0 2px 2px #fff3,0 3px 0 #050705}\n.dg117 .controls #start,.dg117 .controls #pause{position:relative;border:2px solid #605f51;border-radius:12px;background:linear-gradient(180deg,#343d34,#0b100c 60%,#050806);box-shadow:0 3px 0 #000,inset 0 1px 2px #d8e0c966;color:#e7e7d5;font-size:clamp(10px,1.2vw,13px);min-height:50px;padding:9px 4px}\n.dg117 .controls #start::before,.dg117 .controls #pause::before{content:'';display:inline-block;width:6px;height:6px;margin-right:5px;border-radius:50%;background:#9abca3;box-shadow:0 0 5px #98bb9c}\n.dg117 .controls .push{width:100%;min-height:60px;border-width:7px;border-radius:50%;background:radial-gradient(ellipse at 50% 15%,#fff9d6,#d8ae61 24%,#9d6626 53%,#40270f 99%) padding-box,var(--gold117) border-box;box-shadow:0 0 0 3px #161713,0 5px 0 3px #080907,inset 0 2px 2px #ffecad,inset 0 -7px 10px #4b2d0f;color:#342413;font-weight:1000;font-style:italic;font-size:clamp(16px,3vw,26px)}\n.dg117 .controls .push:not(:disabled){box-shadow:0 0 0 3px #161713,0 5px 0 3px #080907,0 0 20px var(--dg-light),inset 0 0 8px #fff}\n.dg117 .deck{margin-top:0;border-top:0;border-radius:0 0 24px 24px;padding:15px 12px 9px;gap:12px;background:linear-gradient(165deg,#415046 0%,#202a21 12%,#090e0a 40%,#2a392c 100%)}\n.dg117 .tray{min-height:105px;border:5px solid transparent;border-radius:16px 16px 42px 42px;background:radial-gradient(ellipse at 50% 12%,#161e18,#050706 58%,#26312a) padding-box,var(--gold117) border-box;box-shadow:inset 0 7px 14px #000,0 2px 3px #000}\n.dg117 .trayballs{filter:drop-shadow(0 3px 2px #000);padding-top:3px}\n.dg117 .traylabel{font-size:10px;letter-spacing:.16em;color:#bba67b}\n.dg117 .handlebox{padding:6px 2px 2px;background:radial-gradient(ellipse at 50% 35%,#27372b,transparent 70%);border-radius:40% 40% 8px 8px}\n.dg117 .handleface{border:2px solid #6b7164;background:repeating-conic-gradient(#1b241d 0deg 9deg,#39433b 9deg 13deg);box-shadow:inset 0 0 0 7px #0c100d,inset 0 0 0 10px #4a5348,inset 0 0 10px 11px #000}\n.dg117 .handleface b{font-size:10px;color:#d9d4c1;letter-spacing:.08em}\n.dg117 .roundmeter{border:1px solid #71664e;background:#080c09;color:#d3c093}\n.dg117-service #dd115Recovery{margin:5px 0 0}\n@media(max-width:760px){.dg117 .controls{gap:5px;padding:9px 5px 12px}.dg117 .controls #start,.dg117 .controls #pause{min-height:42px;padding:6px 2px;border-radius:8px}.dg117 .controls .push{min-height:45px;border-width:4px}.dg117 .deck{padding:9px 5px 6px;gap:5px}.dg117 .tray{min-height:80px;border-width:3px}.dg117 .traylabel{font-size:8px}.dg117 .handlebox{padding:4px 0 0}.dg117 .holdrow{padding:4px 5px}}\n";document.head.append(css);
})();

/* Static board finishing pass. Draw onto the existing static artwork once.
   No changes to pin coordinates, collision radii, ports, or frame loop. */
(()=>{
 if(!document.querySelector('.dg117')||typeof g==='undefined'||typeof pins==='undefined')return;
 g.save();
 const chrome=(x,y,w,h)=>{const a=g.createLinearGradient(x,y,x+w,y+h);for(const [t,c] of [[0,'#33291d'],[.12,'#fff6dc'],[.27,'#ab986e'],[.42,'#494033'],[.53,'#f5e6bc'],[.72,'#897755'],[.9,'#fff1cf'],[1,'#342b20']])a.addColorStop(t,c);return a;};
 // Countersunk fasteners at existing decorative panel joints, outside the ball lanes.
 for(const [x,y] of [[108,123],[492,123],[108,418],[492,418],[24,453],[576,453],[110,588],[490,588]]){
   g.fillStyle='#151611';g.beginPath();g.arc(x,y,4.8,0,Math.PI*2);g.fill();
   g.fillStyle=chrome(x-4,y-4,8,8);g.beginPath();g.arc(x,y,3.6,0,Math.PI*2);g.fill();
   g.strokeStyle='#4b4439';g.lineWidth=1.1;g.beginPath();g.moveTo(x-2,y+1.5);g.lineTo(x+2,y-1.5);g.stroke();
 }
 // Polish the original pin heads at precisely their physical positions.
 for(const p of pins){
   const a=g.createRadialGradient(p.x-1.1,p.y-1.5,.1,p.x,p.y,3.6);
   a.addColorStop(0,'#fffef7');a.addColorStop(.18,'#f0e9dc');a.addColorStop(.38,'#a6a6a0');a.addColorStop(.64,'#4a4b48');a.addColorStop(.86,'#d3c8ae');a.addColorStop(1,'#514937');
   g.fillStyle=a;g.beginPath();g.arc(p.x,p.y,3.6,0,Math.PI*2);g.fill();
   g.fillStyle='#fff9e9aa';g.beginPath();g.ellipse(p.x-.9,p.y-1.2,1.1,.52,-.5,0,Math.PI*2);g.fill();
 }
 // Recessed chrome gasket around the original screen aperture, behind the actual LCD.
 g.strokeStyle='#101512';g.lineWidth=5;g.strokeRect(105,129,390,282);
 g.strokeStyle=chrome(105,129,390,282);g.lineWidth=2.2;g.strokeRect(105,129,390,282);
 // Subtle directional glass highlight confined to the upper outer rim.
 g.beginPath();g.moveTo(38,150);g.bezierCurveTo(60,44,164,36,275,35);
 g.strokeStyle='#ffffff38';g.lineWidth=2;g.stroke();
 g.restore();
 document.querySelector('.dg117').dataset.dg117BoardFinish='chrome';
})();

/* Mechanical role parts: reuse original moving nodes and timing; no gameplay writes. */
(()=>{
 const mech=document.querySelector('.dg117 .dg-mech'),svg=mech?.querySelector('.dg-drop svg'),logo=svg?.querySelector('.dg-logo');
 if(!svg||!logo)return;
 const ns='http://www.w3.org/2000/svg',el=(tag,attrs)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e};
 const defs=svg.querySelector('defs');
 for(const [id,stops] of [['dg117steel',['#171d1b','#9da8a3','#e9efea','#4f5b55','#1d2521']],['dg117enamel',['#458f70','#16402e','#0b2017','#102f20','#060f0a']],['dg117edge',['#2f2112','#a48045','#f1d598','#6b4a22','#342615']]]){
  const grad=el('linearGradient',{id,x1:'0',y1:'0',x2:'.2',y2:'1'});
  stops.forEach((c,i)=>grad.append(el('stop',{offset:i/(stops.length-1),'stop-color':c})));defs.append(grad);
 }
 const shape='M18 35 66 12H274L322 35 310 95 170 121 30 95Z';
 const front=logo.querySelector('path');
 const body=el('path',{d:shape,transform:'translate(0 7)',fill:'url(#dg117edge)',stroke:'#191a15','stroke-width':'8','stroke-linejoin':'round'});
 logo.prepend(body);
 front.setAttribute('fill','url(#dg117enamel)');front.setAttribute('stroke-linejoin','round');
 const lip=el('path',{d:'M29 40 70 21H270L311 40 301 88 170 111 39 88Z',fill:'none',stroke:'#f8e4ab','stroke-opacity':'.72','stroke-width':'1.7'});
 front.after(lip);
 const spine=el('path',{d:'M56 24V2H86V19M254 19V2H284V24',fill:'none',stroke:'url(#dg117steel)','stroke-width':'9','stroke-linejoin':'round'});
 logo.prepend(spine);
 for(const [x,y] of [[34,43],[306,43],[43,87],[297,87],[170,111]]){
  logo.append(el('circle',{cx:x,cy:y,r:'4.2',fill:'url(#dg117steel)',stroke:'#30281d','stroke-width':'1'}),el('path',{d:'M'+(x-2)+' '+(y+1)+'l4 -2',stroke:'#38352e','stroke-width':'1'}));
 }
 for(const t of logo.querySelectorAll('text')){t.setAttribute('paint-order','stroke fill');t.setAttribute('stroke','#372817');t.setAttribute('stroke-width','1.4');t.style.filter='drop-shadow(0px 2px 0px #020503)';}
 const rails=document.createElement('div');rails.className='dg117-actuator';rails.setAttribute('aria-hidden','true');rails.innerHTML='<i></i><i></i>';mech.prepend(rails);
 const st=document.createElement('style');st.textContent="\n.dg117 .dg117-actuator{position:absolute;top:0;left:22%;right:22%;height:46%;display:flex;justify-content:space-between;pointer-events:none;visibility:hidden}\n.dg117 .dg117-actuator i{width:9%;height:100%;border:1px solid #bdb9a3;border-radius:0 0 3px 3px;background:linear-gradient(90deg,#151b18,#73807a 20%,#e1e4d6 41%,#56635c 57%,#1b231e 86%);box-shadow:2px 3px 4px #000b;transform-origin:top;transform:scaleY(0)}\n.dg117 .dg-mech.on:is([data-kind=drop],[data-kind=sudden],[data-kind=rush],[data-kind=dream]) .dg117-actuator{visibility:visible}\n.dg117 .dg-mech.on .dg117-actuator i{animation:dg117Extend .85s both}\n@keyframes dg117Extend{0%{transform:scaleY(0)}32%{transform:scaleY(1)}42%{transform:scaleY(.83)}54%,100%{transform:scaleY(.93)}}\n.dg117 .dg-drop svg{overflow:visible}\n.dg117 .dg-shoe{filter:drop-shadow(0 4px 0 #765225) drop-shadow(0 5px 1px #151610)}\n.dg117 .dg-door{border:6px ridge #c2a77b;background:linear-gradient(100deg,#232c28 0%,#68776e 5%,#1b2721 9%,#38483d 45%,#7e8a7c 48%,#0c150f 53%,#3d5142 88%,#151c17 100%);box-shadow:inset 0 0 0 2px #161c17,inset 0 0 13px #000,0 5px 7px #000}\n.dg117 .dg-door:before{content:'';position:absolute;inset:8% 7%;border:2px solid #b6a77f;border-radius:3px;background:repeating-linear-gradient(90deg,transparent 0 15%,#9b9e8e 16% 19%,#141c16 20% 23%,transparent 24% 33%);box-shadow:inset 0 0 4px #000}\n.dg117 .dg-door:after{content:'';position:absolute;left:4%;right:4%;top:16%;height:8%;border:1px solid #c2b48b;background:linear-gradient(#e5d9a6,#958258 27%,#30291b 60%,#c4b488);box-shadow:0 2px 2px #000}\n.dg117 .dg-mech .dg-gateword{z-index:2;letter-spacing:.03em;color:#fff1c0;text-shadow:0 2px #785c32,0 4px #080d09,0 0 5px #000}\n@media(prefers-reduced-motion:reduce){.dg117 .dg117-actuator{display:none}}\n";document.head.append(st);
 mech.dataset.dg117Mechanics='ready';
})();


/* Molded transparent side covers and plated board trim; static cosmetic layer only. */
(()=>{
 if(!document.querySelector('.dg117')||typeof g==='undefined')return;
 g.save();
 const poly=(pts,fill,stroke,width=1)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke();}};
 const gradient=(x,y,x2,y2,stops)=>{const p=g.createLinearGradient(x,y,x2,y2);for(const [a,c] of stops)p.addColorStop(a,c);return p;};
 for(const mirror of [false,true]){
  g.save();if(mirror){g.translate(600,0);g.scale(-1,1);}
  // A recessed molded insert on the pre-existing gold lower wing, not a new obstacle.
  const shell=[[12,457],[42,433],[68,485],[151,558],[111,597],[37,548]];
  poly(shell,gradient(25,443,125,590,[[0,'#090e0ddd'],[.18,'#7f9f8b'],[.28,'#173d2b'],[.57,'#0d241a'],[.82,'#416453'],[1,'#080e0b']]),'#e2cba1',2);
  const lens=[[22,461],[41,445],[64,493],[135,558],[111,582],[45,541]];
  poly(lens,gradient(20,455,138,575,[[0,'#d8f7e999'],[.17,'#b8ebd344'],[.27,'#244b3855'],[.52,'#80c7a733'],[.68,'#c4f1cd77'],[.85,'#13342699'],[1,'#a6d7ba88']]),'#d4ebd099',1.3);
  for(let i=0;i<4;i++){const x=47+i*18,y=504+i*13;poly([[x-10,y-9],[x+7,y-2],[x+13,y+13],[x-4,y+7]],gradient(x-10,y-9,x+13,y+13,[[0,'#d5ffdebb'],[.28,'#5cb18a88'],[.64,'#0e3525aa'],[1,'#9ecaa9aa']]),'#a7cdb2aa',.8);}
  poly([[22,462],[41,445],[44,451],[28,467],[49,535],[111,579],[111,582],[45,541]],'#f5fff466');
  // Faceted caps on the pre-existing decorative upper wing. Narrow enough to leave rail visible.
  for(let j=0;j<7;j++){const y=149+j*34;poly([[5,y-10],[18,y-16],[25,y-3],[22,y+12],[7,y+20]],gradient(5,y-10,25,y+15,[[0,'#ecffe6b0'],[.18,'#a9e7d088'],[.48,'#255d4388'],[.77,'#86c1a777'],[1,'#193a2cbb']]),'#e3efd077',.9);poly([[5,y-10],[18,y-16],[20,y-11],[9,y-5],[7,y+20],[5,y+13]],'#f7ffef66');}
  g.restore();
 }
 // Redraw existing guide bars and metallic pin heads above the static art.
 for(const a of bars){line(g,a.x1,a.y1,a.x2,a.y2,8,'#1d1712');line(g,a.x1,a.y1,a.x2,a.y2,5,'#b6a18a');line(g,a.x1,a.y1-1,a.x2,a.y2-1,1.5,'#fff0cf');}
 for(const p of pins){const a=g.createRadialGradient(p.x-1.1,p.y-1.5,.1,p.x,p.y,3.6);a.addColorStop(0,'#fffef7');a.addColorStop(.27,'#dcd9cd');a.addColorStop(.64,'#515650');a.addColorStop(.86,'#d3c8ae');a.addColorStop(1,'#514937');g.fillStyle=a;g.beginPath();g.arc(p.x,p.y,3.6,0,Math.PI*2);g.fill();}
 g.restore();document.querySelector('.dg117').dataset.dg117Glass='ready';
})();


/* Transparent lens illumination follows the existing cabinet effect state. */
(()=>{
 const cab=document.querySelector('.dg117'),board=document.getElementById('board');
 if(!cab||!board||board.querySelector('.dg117-lightglass'))return;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.classList.add('dg117-lightglass');svg.setAttribute('viewBox','0 0 600 690');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
 for(const side of [0,1]){
  const group=document.createElementNS(ns,'g');if(side)group.setAttribute('transform','translate(600 0) scale(-1 1)');
  const add=(d,i)=>{const path=document.createElementNS(ns,'path');path.setAttribute('d',d);path.style.setProperty('--lens-index',String(i+side*3));group.append(path);};
  for(let j=0;j<7;j++){const y=149+j*34;add(['M5',y-10,'L18',y-16,'L25',y-3,'L22',y+12,'L7',y+20,'Z'].join(' '),j);}
  for(let j=0;j<4;j++){const x=47+j*18,y=504+j*13;add(['M',x-10,y-9,'L',x+7,y-2,'L',x+13,y+13,'L',x-4,y+7,'Z'].join(' '),j+7);}
  svg.append(group);
 }
 board.append(svg);
 const style=document.createElement('style');style.textContent="\n.dg117 .dg117-lightglass{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:hidden}\n.dg117 .dg117-lightglass path{fill:var(--dg-light);stroke:var(--dg-light);stroke-width:1;opacity:.16;transition:opacity .25s,fill .25s}\n.dg117[data-dg-active] .dg117-lightglass path,.dg117[data-dg-push] .dg117-lightglass path{opacity:.82;filter:drop-shadow(0 0 4px var(--dg-light));stroke:#fff5ce}\n.dg117[data-dg-active=rainbow] .dg117-lightglass path{fill:hsl(calc(var(--lens-index)*41deg),85%,65%);stroke:#fff;opacity:.88;filter:drop-shadow(0 0 5px #f8f5de)}\n.dg117[data-dg-muted] .dg117-lightglass path{opacity:0;filter:none}\n@media(prefers-reduced-motion:reduce){.dg117 .dg117-lightglass path{transition:none;filter:none}}\n";document.head.append(style);
 cab.dataset.dg117Lighting='ready';
})();

/* DREAM GATE: recessed race-gate reveal. An original trophy medallion, behind
   a smoked display window and two mechanical shutters. Existing gate event only;
   no lottery, payout, ball physics or input handling changes. */
(()=>{
 const cab=document.querySelector('.dg117'),mech=cab?.querySelector('.dg-mech');
 if(!mech||mech.querySelector('.dg117-recess'))return;
 const rear=document.createElement('div');
 rear.className='dg117-recess';rear.setAttribute('aria-hidden','true');
 rear.innerHTML='<div class="dg117-rear-bay"><i class="dg117-rear-lamp"></i><div class="dg117-medallion"><i class="dg117-medallion-rim"></i><div class="dg117-cup"><i></i><b></b><em></em></div><div class="dg117-crest-name">DREAM GATE</div></div><i class="dg117-rear-lamp"></i></div><div class="dg117-rear-glass"></div>';
 mech.insertBefore(rear,mech.querySelector('.dg-door'));
 const style=document.createElement('style');
 style.textContent=`
 /* A deeper industrial shell, keeping the cabinet and LCD geometry untouched. */
 .dg116.dg117{background:linear-gradient(100deg,#050807 0%,#414945 3%,#151b19 7%,#293c30 13%,#080e0c 26%,#11221a 50%,#080e0c 74%,#293c30 86%,#151b19 93%,#414945 97%,#050807);border-color:#a7a99b;box-shadow:0 0 0 2px #101512,0 0 0 5px #888b7c,0 20px 45px #000c,inset 0 3px 5px #fff5}
 .dg117 .inner{background:linear-gradient(150deg,#65716a 0%,#293b31 4%,#0a1510 13%,#070c09 76%,#354d3e 97%,#101914);border-color:#b9a67a}
 .dg117 .board{box-shadow:0 0 0 2px #090a09,0 0 0 5px #a6a99f,0 0 0 7px #323d37,0 0 0 9px #090d0a,inset 0 0 14px #02100d}
 .dg117 .board .lcd{box-shadow:0 0 0 2px #c0c8bd,0 0 0 4px #504b38,0 1px 0 6px #b8a275,0 4px 8px 5px #0008,inset 0 0 10px #000}
 .dg117 .dg-rail{border-color:#bec3b7;background:linear-gradient(90deg,#060908,#e3e6dc 10%,#343e37 24%,#182a20 53%,#242e27 78%,#a3aa9f 93%,#111612)}
 .dg117 .dg-rail i{height:7.4%;background-image:linear-gradient(110deg,#edf9f8aa 0%,#fff0 22%,#fff3 46%,#0005 49%,#fff4 81%,#090d0c77 100%)}
 .dg117 .controls{background:linear-gradient(135deg,#646e64,#25352a 8%,#0d1710 27%,#17261b 63%,#465447 95%,#111710)}
 .dg117 .controls .push{background:radial-gradient(ellipse at 50% 8%,#fffdeb 0%,#f8dd9c 11%,#bc8839 29%,#8b5928 52%,#553514 77%,#231509 98%) padding-box,var(--gold117) border-box;text-shadow:0 1px #f9dca2}
 .dg117 .dg117-recess{position:absolute;inset:9% 0 8%;z-index:0;overflow:hidden;visibility:hidden;opacity:0;background:#020906;pointer-events:none}
 .dg117 .dg117-rear-bay{position:absolute;inset:2%;display:grid;grid-template-columns:9% 1fr 9%;align-items:center;justify-items:center;border:3px ridge #87938a;border-radius:5px;background:repeating-linear-gradient(125deg,#0b1811 0 8%,#14271c 8% 9%,#0d1811 9% 16%);box-shadow:inset 0 0 17px #000}
 .dg117 .dg117-rear-lamp{height:72%;width:43%;border-radius:3px;border:1px solid #9ba99a;background:linear-gradient(90deg,#223d28,#cbf8b2 41%,#f6ffca 52%,#487f43);box-shadow:0 0 8px #aaff90}
 .dg117 .dg117-medallion{position:relative;width:68%;aspect-ratio:1;max-height:94%;display:grid;place-items:center;border-radius:50%;background:conic-gradient(from 30deg,#24170a,#ffe9a6,#80571d,#fff3c3,#a27635,#26190b,#d3aa63,#fce8af,#342109);box-shadow:0 4px 0 #6d4c1d,0 7px 8px #000,inset 0 0 0 2px #ffffc0;transform:scale(.82);opacity:.85}
 .dg117 .dg117-medallion-rim{position:absolute;inset:9%;border-radius:50%;border:2px ridge #f9df96;background:radial-gradient(circle at 40% 32%,#41674c,#173b29 50%,#07130d 91%);box-shadow:inset 0 2px 7px #000,0 0 0 2px #61431b}
 .dg117 .dg117-cup{position:absolute;inset:17% 20% 29%;filter:drop-shadow(0 3px 1px #030905)}
 .dg117 .dg117-cup:before,.dg117 .dg117-cup:after{content:'';position:absolute;top:11%;width:29%;height:42%;border:clamp(2px,1cqw,5px) solid #d7b472;border-radius:9px 9px 45% 45%;box-shadow:inset 0 0 2px #552e06,0 1px #fff0b3}
 .dg117 .dg117-cup:before{left:0;transform:rotate(-13deg)}.dg117 .dg117-cup:after{right:0;transform:rotate(13deg)}
 .dg117 .dg117-cup i,.dg117 .dg117-cup b,.dg117 .dg117-cup em{position:absolute;display:block;background:linear-gradient(100deg,#926429,#fff6bd 18%,#c88e38 37%,#f8e09b 54%,#7c4b17 80%,#d6ae63)}
 .dg117 .dg117-cup i{inset:4% 20% 36%;clip-path:polygon(0 0,100% 0,92% 50%,69% 87%,50% 100%,31% 87%,8% 50%);border-top:2px solid #fff1c2;z-index:1}
 .dg117 .dg117-cup b{top:58%;bottom:13%;left:41%;right:41%;border-radius:0 0 40% 40%}
 .dg117 .dg117-cup em{bottom:5%;height:12%;left:20%;right:20%;border-radius:20% 20% 4% 4%;border-bottom:1px solid #422b0e}
 .dg117 .dg117-crest-name{position:absolute;bottom:16%;font:900 clamp(7px,3.5cqw,15px) Georgia,serif;letter-spacing:.06em;color:#fff0b3;text-shadow:0 1px 2px #000;white-space:nowrap}
 .dg117 .dg117-rear-glass{position:absolute;inset:0;box-shadow:inset 0 0 12px #07140d;background:linear-gradient(125deg,#d7fff022 0 17%,#fff0 18% 51%,#c5ffda14 52% 57%,#fff0 58%);pointer-events:none}
 .dg117 .dg-mech.on[data-kind=gate] .dg117-recess{visibility:visible;opacity:1;animation:dg117Bay 1.05s linear both}
 .dg117 .dg-mech.on[data-kind=gate] .dg117-medallion{animation:dg117Crest 1.05s cubic-bezier(.18,.8,.3,1) both}
 .dg117 .dg-mech.on[data-kind=gate] .dg-door{z-index:2;animation:dg117GateCloseOpen 1.05s ease-in-out both;transform:translateX(var(--dg117-door-out))}
 .dg117 .dg-door.left{--dg117-door-out:-106%;--dg117-door-part:-89%}.dg117 .dg-door.right{--dg117-door-out:106%;--dg117-door-part:89%}
 .dg117 .dg-mech.on[data-kind=gate] .dg-gateword{visibility:hidden}
 @keyframes dg117GateCloseOpen{0%{transform:translateX(var(--dg117-door-out))}22%,30%{transform:translateX(0)}52%,90%{transform:translateX(var(--dg117-door-part))}100%{transform:translateX(var(--dg117-door-out))}}
 @keyframes dg117Crest{0%,24%{transform:scale(.68);opacity:.3}53%,84%{transform:scale(1);opacity:1}100%{transform:scale(.86);opacity:.6}}
 @keyframes dg117Bay{0%,18%{opacity:0}30%,84%{opacity:1}100%{opacity:0}}
 @media(max-width:760px){.dg116.dg117{box-shadow:0 0 0 1px #141814,0 0 0 2px #9aa59a,0 8px 15px #000a}.dg117 .board{box-shadow:0 0 0 1px #080b09,0 0 0 3px #9fa79e}.dg117 .board .lcd{box-shadow:0 0 0 1px #c0c8bd,0 0 0 2px #504b38,0 1px 3px 2px #0008}.dg117 .dg117-rear-bay{border-width:2px}}
 `;
 document.head.append(style);mech.dataset.dg117Recess='ready';
})();
