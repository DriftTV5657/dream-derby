/* Original articulated race animation. Presentation only; never selects outcomes,
   touches the RNG, changes recorded game state, or introduces new wait time. */
(()=>{
'use strict';
const movie=$('movie10'),raceEl=$('race'),hero=$('mhorse10'),rival=$('mrival10');
if (!movie||!raceEl||!hero||!rival)return;
const palettes=[null,
 ['#bb6b36','#e9a35c','#6a3827','#42251e','#22834e','#eaf4ce','blaze'],
 ['#66463e','#a27a62','#462e2b','#3f2928','#2b65b1','#f9c8e0','nose'],
 ['#3e4147','#777a80','#24252d','#242630','#efa913','#fff3ad','blaze'],
 ['#b96b26','#efac49','#6a3821','#402821','#dc414a','#ffe4bc','blaze'],
 ['#bc8953','#f4bc79','#6c4733','#4b3028','#52863b','#f5e5a2','blinkers'],
 ['#b85b2d','#ef9c55','#713b21','#632e1e','#b92537','#f8d15a','blaze'],
 ['#eae6d9','#fffaf1','#949289','#e7c778','#e3ac26','#fff1b0','white'],
 ['#4e526a','#858ca3','#2f3246','#222638','#803eb2','#e9d3ff','blaze'],
 ['#929194','#cbc7bd','#565257','#49444c','#aa3945','#bde9f7','blaze']
];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
const pi=Math.PI, TAU=2*pi;
const trace=[];let seq=0,raf=0,movieRun=null,trackRun=null,lastPaint=0;
const motionOn=()=>!reduce12()&&!document.hidden;
const stageSpec={
 start:{label:'発走',tempo:1.75,effort:.30,pose:.36},
 middle:{label:'折り合い',tempo:1.80,effort:.16,pose:.26},
 corner:{label:'仕掛け',tempo:2.00,effort:.55,pose:.60},
 final:{label:'追い出し',tempo:2.30,effort:.94,pose:.93},
 finish:{label:'ゴール',tempo:2.05,effort:.78,pose:.83},
 'photo-cross':{label:'写真判定',tempo:0,effort:.82,pose:.85},
 photo:{label:'写真判定',tempo:0,effort:.82,pose:.85}
};
const cadence=[0,1.00,1.01,1.10,.94,1.06,.95,1.02,.97,.96];
function profile(n,phase,progress){
 const s=stageSpec[phase]||stageSpec.middle,style=DD120Character(n).style,g=DD120Character(n).gap;
 const forward=style==='逃げ'||style==='先行',late=style==='追込'||style==='差し';
 let effort=s.effort,pose=s.pose,tempo=s.tempo*cadence[n];
 if(phase==='start'){effort+=forward?.23:0;pose+=forward?.14:-.07;}
 if(phase==='middle'){effort+=forward?.15:late?-.05:0;pose+=forward?.09:-.03;}
 if(phase==='corner'){const ramp=clamp(progress*1.4,0,1);effort+=ramp*(late?.22:.12);pose+=ramp*(late?.18:.10);}
 if(phase==='final'){effort+=late?.10:0;pose+=late?.07:0;tempo+=late?.13:0;}
 return {style,tempo:Math.max(0,tempo),effort:clamp(effort,.06,1),pose:clamp(pose,.12,1),stride:clamp(1+g[0]*.004+effort*.14,.85,1.25)};
}
function layer(parent,cls){const c=document.createElement('canvas');c.className=cls;c.setAttribute('aria-hidden','true');parent.appendChild(c);const cx=c.getContext('2d');return cx?{c,cx}:null;}
const film=layer(movie,'dd123-film'),field=layer(raceEl,'dd123-field');
if(!film||!field){film?.c.remove();field?.c.remove();return;}
function shape(c,fill,line,width,draw){
 c.beginPath();draw(c);if(fill){c.fillStyle=fill;c.fill();}if(line){c.lineWidth=width;c.strokeStyle=line;c.lineJoin='round';c.lineCap='round';c.stroke();}
}
function ellipse(c,x,y,rx,ry,fill,line=null,w=2,rot=0){shape(c,fill,line,w,p=>p.ellipse(x,y,rx,ry,rot,0,TAU));}
function poly(c,points,fill,line=null,w=2){shape(c,fill,line,w,p=>{points.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();});}
function stroke(c,pts,col,w){shape(c,null,col,w,p=>pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y)));}
function grad(c,y1,y2,a,b){const g=c.createLinearGradient(0,y1,0,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g;}
const outline='#201c20';
// Hoof trajectories for one complete four-beat gallop. The suspension / folded
// phase and extended/stance phase interpolate separately between key poses.
const fore=[[-26,69],[-35,47],[-9,20],[33,20],[48,48],[32,75],[4,79],[-20,75]];
const hind=[[33,42],[45,67],[16,79],[-18,78],[-43,68],[-47,37],[-19,19],[18,20]];
function hoof(table,t,amp){const q=((t%1+1)%1)*table.length,i=Math.floor(q),f=q-i,a=table[i],b=table[(i+1)%table.length];return [mix(a[0],b[0],f)*amp,mix(a[1],b[1],f)];}
function leg(c,x,y,t,amp,front,far,pal,n){
 const [dx,dy]=hoof(front?fore:hind,t,amp),foot=[x+dx,y+dy],joint=[x+dx*.55+(front?-15:20),y+dy*.47-(dy<43?10:0)],upper=far?pal[2]:pal[0],lower=far?pal[2]:pal[1];
 stroke(c,[[x,y],joint,foot],outline,far?13:17);
 stroke(c,[[x,y],joint],upper,far?10:13);
 stroke(c,[joint,foot],lower,far?6.5:8.5);
 if(n===2||n===3||n===6||n===9)stroke(c,[[mix(joint[0],foot[0],.72),mix(joint[1],foot[1],.72)],foot],far?'#c8c1b4':'#f2ede0',far?6.5:8.5);
 const heel=dy>69?0:-.2; c.save();c.translate(foot[0],foot[1]);c.rotate(heel);poly(c,[[-5,-5],[5,-4],[11,1],[10,6],[-7,6],[-8,1]],'#3b3233',outline,2);c.restore();
}
// Side projection with separately drawn far legs, body, tail, head, near legs,
// saddle, hands, and rider. Coordinates live in a fixed 360×260 artwork box.
function side(c,n,t,m,stage,angle){
 const pal=palettes[n],eff=m.effort,lean=m.pose,amp=m.stride;
 // Suspension lowers the hips only a few units: hooves, not the whole image,
 // provide the strong motion. The jockey follows the saddle independently.
 const bob=Math.sin(t*TAU*2)*2.5,reach=Math.cos(t*TAU)*3.2,tor=Math.sin(t*TAU)*.032;
 c.save(); c.translate(0,2+bob);
 if(angle){c.translate(16,0);c.scale(.91,1);c.rotate(-.018);}
 const bodyGrad=grad(c,90,184,pal[1],pal[0]),neckGrad=grad(c,65,171,pal[1],pal[0]);
 ellipse(c,180,243-bob,110,5,'#111a1266');
 // Tail: two curves with an animated fork, always behind the body.
 const flick=Math.sin(t*TAU+.8)*10;
 shape(c,pal[3],outline,3,p=>{p.moveTo(97,129);p.bezierCurveTo(70,105,52,122,32,131+flick);p.bezierCurveTo(20,139+flick,10,140+flick,5,152+flick);p.quadraticCurveTo(19,149+flick,23,160+flick);p.quadraticCurveTo(41,169+flick,57,161+flick);p.bezierCurveTo(80,159,94,148,106,143);p.closePath();});
 shape(c,null,pal[2],2,p=>{p.moveTo(91,127);p.bezierCurveTo(58,122,51,155+flick,23,153+flick);p.moveTo(88,134);p.quadraticCurveTo(55,150+flick,35,160+flick);});
 leg(c,109,155,t+.48,amp,false,true,pal,n);
 leg(c,232,150,t+.45,amp,true,true,pal,n);
 shape(c,bodyGrad,outline,3.8,p=>{p.moveTo(106,107);p.bezierCurveTo(128,94,160,99,185,103);p.bezierCurveTo(216,101,243,105,256,128);p.bezierCurveTo(268,147,247,174,223,179);p.bezierCurveTo(185,188,140,179,115,172);p.bezierCurveTo(87,167,79,141,91,120);p.quadraticCurveTo(98,111,106,107);p.closePath();});
 shape(c,null,pal[2],2.3,p=>{p.moveTo(104,163);p.quadraticCurveTo(128,175,153,173);p.moveTo(217,166);p.quadraticCurveTo(234,161,240,148);});
 shape(c,'#ffffff25',null,0,p=>{p.moveTo(107,119);p.quadraticCurveTo(145,104,184,113);p.quadraticCurveTo(152,120,118,127);p.closePath();});
 // Neck and flowing mane.
 c.save();c.translate(232,137);c.rotate(tor-eff*.055);c.translate(-232,-137);
 shape(c,neckGrad,outline,3.6,p=>{p.moveTo(210,149);p.bezierCurveTo(207,127,221,107,236,80);p.bezierCurveTo(245,64,266,60,282,76);p.bezierCurveTo(291,91,281,115,264,144);p.bezierCurveTo(249,167,229,171,210,149);p.closePath();});
 shape(c,pal[3],outline,3,p=>{p.moveTo(252,62);p.bezierCurveTo(233,74,223,85,212,98);p.lineTo(196,99);p.lineTo(204,108);p.lineTo(190,116);p.lineTo(209,121);p.lineTo(201,130);p.quadraticCurveTo(224,125,237,103);p.quadraticCurveTo(248,86,261,78);p.closePath();});
 shape(c,null,pal[2],2,p=>{p.moveTo(247,72);p.quadraticCurveTo(227,91,211,108);});
 c.save();c.translate(271+reach*.55,89+reach*.25);c.rotate(-.07+Math.sin(t*TAU)*.045+eff*.075);c.translate(-271,-89);
 // Original face markings and equipment: individual coats, noses/blinkers,
 // a golden mane for Miracle; silhouettes stay recognisable at LCD scale.
 poly(c,[[248,78],[241,47],[254,47],[266,71]],pal[0],outline,3);
 poly(c,[[273,73],[278,47],[289,50],[291,78]],pal[1],outline,3);
 poly(c,[[245,52],[253,55],[259,69]],pal[2]);
 poly(c,[[281,53],[286,56],[286,69]],pal[2]);
 shape(c,grad(c,66,139,pal[1],pal[0]),outline,3.6,p=>{p.moveTo(259,71);p.bezierCurveTo(284,60,303,76,307,96);p.quadraticCurveTo(315,112,335,124);p.bezierCurveTo(346,141,334,157,311,151);p.quadraticCurveTo(289,147,275,133);p.bezierCurveTo(251,129,244,103,250,85);p.closePath();});
 if(pal[6]==='blaze')shape(c,n===9?'#eeece6':'#fff1dd',null,0,p=>{p.moveTo(287,76);p.lineTo(301,82);p.lineTo(302,99);p.lineTo(314,115);p.lineTo(305,123);p.lineTo(292,102);p.lineTo(288,92);p.closePath();});
 if(pal[6]==='white')shape(c,'#fff5d4',null,0,p=>{p.moveTo(280,73);p.quadraticCurveTo(297,82,300,104);p.lineTo(287,97);p.closePath();});
 ellipse(c,316,133,22,15,n===2?'#9b7769':pal[1],outline,2.6,.22);
 ellipse(c,327,132,3.3,4.2,pal[2],null,0,.22);
 shape(c,null,pal[2],1.8,p=>{p.moveTo(311,143);p.quadraticCurveTo(317,147,327,144);});
 if(pal[6]==='blinkers')ellipse(c,274,97,17,20,'#383438',outline,2,0);
 ellipse(c,277,96,6.8,9.4,'#211e24',null,0,-.2);ellipse(c,278.5,93,2.1,2.6,'#fff5df');
 // Bridle in leather, nose roll, bit.
 shape(c,null,'#342822',4.7,p=>{p.moveTo(266,72);p.quadraticCurveTo(266,99,289,126);p.lineTo(309,140);p.moveTo(298,93);p.quadraticCurveTo(312,113,331,121);});
 shape(c,null,'#b7a17b',1.3,p=>{p.moveTo(266,72);p.quadraticCurveTo(266,99,289,126);p.lineTo(309,140);});
 if(pal[6]==='nose')shape(c,null,'#f3e9de',8,p=>{p.moveTo(301,109);p.quadraticCurveTo(314,114,332,123);});
 ellipse(c,303,135,5,5,null,'#d9d1bc',2.3);
 c.restore();c.restore();
 // Near limbs occlude the distant legs; visible hooves alternate through contact.
 leg(c,113,155,t+.02,amp,false,false,pal,n);leg(c,231,150,t+.16,amp,true,false,pal,n);
 ellipse(c,117,150,16,20,pal[0],null,0,-.35);ellipse(c,228,146,14,19,pal[0],null,0,.25);
 // Saddlecloth and number, matching the established nine characters.
 shape(c,pal[4],outline,3,p=>{p.moveTo(134,111);p.quadraticCurveTo(161,103,200,113);p.lineTo(195,158);p.quadraticCurveTo(159,165,132,150);p.closePath();});
 shape(c,null,pal[5],2,p=>{p.moveTo(138,115);p.quadraticCurveTo(164,109,195,117);p.lineTo(190,153);p.quadraticCurveTo(160,159,137,147);p.closePath();});
 c.font='bold 32px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.strokeStyle='#0007';c.lineWidth=2;c.strokeText(String(n),164,139);c.fillText(String(n),164,139);
 shape(c,'#47352b',outline,2,p=>{p.moveTo(131,107);p.quadraticCurveTo(155,98,193,107);p.lineTo(203,112);p.lineTo(137,115);p.closePath();});
 // Rider hip, two jointed legs, bent torso and head. Push effort changes hand
 // travel and torso elevation; the reins remain connected to the horse bit.
 const pump=Math.sin(t*TAU*2+.7)*(2+eff*5),hip=[164,106],shoulder=[mix(173,213,lean),mix(48,77,lean)+pump*.19],head=[shoulder[0]+16,shoulder[1]-17];
 const knee=[201+lean*2,132],ankle=[180,155],hand=[mix(222,253,lean)+pump,mix(91,115,lean)+pump*.48],elbow=[shoulder[0]+16,shoulder[1]+20+pump*.4];
 stroke(c,[hip,[181,130],[161,150]],outline,13);stroke(c,[hip,[181,130],[161,150]],'#c2c3c4',9);stroke(c,[[161,150],[167,158]],'#29262b',10);
 shape(c,null,'#9a7955',2,p=>{p.moveTo(188,113);p.lineTo(180,155);p.lineTo(186,155);});
 stroke(c,[hip,knee,ankle],outline,17);stroke(c,[hip,knee],grad(c,104,145,'#fffaf2','#e6dfd6'),13);stroke(c,[knee,ankle],'#e8e4dd',9);
 stroke(c,[[184,148],[180,155],[190,157]],outline,11);stroke(c,[[184,148],[180,155],[190,157]],'#4b4545',7);
 shape(c,null,'#ded2b4',2,p=>{p.moveTo(176,151);p.lineTo(176,159);p.lineTo(190,159);p.lineTo(192,154);});
 shape(c,grad(c,shoulder[1],hip[1],pal[5],pal[4]),outline,3,p=>{p.moveTo(hip[0]-12,hip[1]+1);p.quadraticCurveTo(hip[0]-17,hip[1]-13,shoulder[0]-13,shoulder[1]+2);p.quadraticCurveTo(shoulder[0],shoulder[1]-11,shoulder[0]+11,shoulder[1]);p.quadraticCurveTo(shoulder[0]+8,shoulder[1]+18,hip[0]+12,hip[1]+3);p.closePath();});
 shape(c,null,pal[5],4,p=>{p.moveTo(hip[0]-5,hip[1]-2);p.lineTo(shoulder[0]-5,shoulder[1]+2);});
 stroke(c,[shoulder,elbow,hand],outline,12);stroke(c,[shoulder,elbow],pal[4],9);stroke(c,[elbow,hand],pal[5],7);ellipse(c,hand[0],hand[1],5.5,4.6,'#302b2c',outline,1.5);
 shape(c,null,'#37291d',2.1,p=>{p.moveTo(hand[0],hand[1]);p.quadraticCurveTo((hand[0]+303)/2,hand[1]+7,303+reach*.55,135+reach*.25);});
 ellipse(c,head[0],head[1]+5,13.2,14.5,'#d9aa81',outline,2.5,.15);
 shape(c,grad(c,head[1]-16,head[1]+3,pal[5],pal[4]),outline,3,p=>{p.moveTo(head[0]-16,head[1]+2);p.bezierCurveTo(head[0]-17,head[1]-13,head[0]-3,head[1]-20,head[0]+11,head[1]-10);p.quadraticCurveTo(head[0]+16,head[1]-4,head[0]+16,head[1]+1);p.closePath();});
 shape(c,null,outline,3,p=>{p.moveTo(head[0]+6,head[1]+1);p.lineTo(head[0]+22,head[1]+4);});
 ellipse(c,head[0]+7,head[1]+5,8,4.8,'#282f33',outline,1.8,.12);ellipse(c,head[0]+8,head[1]+4,2,1.7,'#d5edf7');
 shape(c,null,'#5f4240',1.9,p=>{p.moveTo(head[0]-5,head[1]+6);p.lineTo(head[0]+2,head[1]+17);});
 c.restore();
}
function rear(c,n,t,m){
 const pal=palettes[n],b=Math.sin(t*TAU*2)*2.8,lean=m.pose,amp=m.stride;
 c.save();c.translate(0,b);
 ellipse(c,180,244-b,72,5,'#111a1255');
 // Rear projection: the far forelimbs and head appear beyond the croup.
 for(let i=0;i<2;i++){
  const x=154+i*52,offset=hoof(fore,t+i*.5,amp);
  stroke(c,[[x,125],[x+offset[0]*.18,157],[x+offset[0]*.28,177+offset[1]*.45]],outline,12);
  stroke(c,[[x,125],[x+offset[0]*.18,157],[x+offset[0]*.28,177+offset[1]*.45]],pal[2],8);
 }
 ellipse(c,180,107,47,53,grad(c,55,159,pal[1],pal[0]),outline,3.5);
 poly(c,[[145,83],[134,51],[149,52],[166,82]],pal[0],outline,3);
 poly(c,[[195,82],[210,51],[224,55],[215,92]],pal[0],outline,3);
 // The rider, viewed from behind: elbows, boots and forward crouch.
 let torsoY=68+lean*14,headY=torsoY-21,pump=Math.sin(t*TAU*2)*2;
 stroke(c,[[150,torsoY+17],[127,torsoY+41],[142,135]],outline,13);stroke(c,[[150,torsoY+17],[127,torsoY+41],[142,135]],pal[4],9);
 stroke(c,[[210,torsoY+17],[234,torsoY+41],[218,135]],outline,13);stroke(c,[[210,torsoY+17],[234,torsoY+41],[218,135]],pal[4],9);
 stroke(c,[[158,108],[130,139],[135,165]],outline,15);stroke(c,[[158,108],[130,139]],'#eee4d8',11);stroke(c,[[130,139],[135,165]],'#3b3233',8);
 stroke(c,[[202,108],[230,139],[225,165]],outline,15);stroke(c,[[202,108],[230,139]],'#eee4d8',11);stroke(c,[[230,139],[225,165]],'#3b3233',8);
 shape(c,grad(c,torsoY,torsoY+52,pal[5],pal[4]),outline,3,p=>{p.moveTo(155,torsoY);p.quadraticCurveTo(180,torsoY-8,205,torsoY);p.lineTo(214,torsoY+29);p.quadraticCurveTo(203,torsoY+52,180,torsoY+55);p.quadraticCurveTo(157,torsoY+52,146,torsoY+29);p.closePath();});
 shape(c,null,pal[5],5,p=>{p.moveTo(159,torsoY+5);p.lineTo(201,torsoY+38);p.moveTo(201,torsoY+5);p.lineTo(159,torsoY+38);});
 ellipse(c,180,headY+pump,19,19,pal[4],outline,3);ellipse(c,180,headY+pump-5,10,9,pal[5]);stroke(c,[[163,headY+pump+8],[197,headY+pump+8]],outline,3);
 // Broad croup and two rear legs, with alternating hocks and footfall.
 ellipse(c,180,161,63,55,grad(c,105,216,pal[1],pal[0]),outline,4);
 for(let i=0;i<2;i++){
  const x=153+i*54,offset=hoof(hind,t+i*.42,amp),foot=[x+offset[0]*.26,184+offset[1]*.72],joint=[x+offset[0]*.18,177+offset[1]*.38];
  stroke(c,[[x,160],joint,foot],outline,20);stroke(c,[[x,160],joint],pal[0],15);stroke(c,[joint,foot],pal[1],9);ellipse(c,foot[0],foot[1]+3,9,6,'#362d2d',outline,2);
 }
 const tail=Math.sin(t*TAU)*13;
 shape(c,pal[3],outline,3,p=>{p.moveTo(177,137);p.bezierCurveTo(196,151,195+tail,181,192+tail,203);p.bezierCurveTo(187+tail,221,166+tail,219,160+tail,205);p.quadraticCurveTo(171+tail,181,170,154);p.closePath();});
 shape(c,null,pal[2],2,p=>{p.moveTo(180,146);p.quadraticCurveTo(183+tail,185,173+tail,205);});
 // Readable number at the rear of the saddlecloth.
 ellipse(c,180,131,16,12,pal[4],outline,2);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='bold 18px system-ui';c.fillText(String(n),180,131);
 c.restore();
}
function drawHorse(c,rect,base,n,t,m,camera,phase,captionSafe=false){
 const w=rect.width,h=rect.height;if(!(w>0&&h>0))return;
 const scale=Math.min(w/360,h/260)*.99;
 const x=rect.left-base.left+(w-360*scale)/2;
 let y=rect.top-base.top+(h-260*scale)/2;
 // Preserve the source positioning and size, but keep the actual painted
 // hooves above the race-caption strip; symbols retain their original bounds.
 if(captionSafe)y=Math.min(y,base.height*.747-250*scale);
 
 c.save();c.translate(x,y);c.scale(scale,scale);
 if(camera==='rear')rear(c,n,t,m);else side(c,n,t,m,phase,camera==='angle');
 c.restore();
}
function fit(L,el){
 const b=el.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1),w=Math.max(1,Math.round(b.width*dpr)),h=Math.max(1,Math.round(b.height*dpr));
 if(L.c.width!==w||L.c.height!==h){L.c.width=w;L.c.height=h;}
 L.cx.setTransform(w/Math.max(1,b.width),0,0,h/Math.max(1,b.height),0,0);L.cx.clearRect(0,0,b.width,b.height);return b;
}
function horseId(el){const n=Number(el.dataset.horse12||el.alt?.split(' ')[0]);return n>=1&&n<=9?n:null;}
function speedScale(){return 1/Math.max(.35,Number($('speed')?.value)||1);}
function snapshot(run,n,index,now){
 const elapsed=Math.max(0,now-run.t0)*speedScale()/1000,progress=clamp(elapsed/1.2,0,1),v=profile(n,run.phase,progress);
 const still=!motionOn()||run.phase==='photo'||run.phase==='photo-cross';
 const offset=(n*.137+index*.233)%1,t=still?(run.phase==='photo'||run.phase==='photo-cross'?.73+offset*.14:.77+offset*.18):elapsed*v.tempo+offset;
 // Return independently resolved leg phases and rider lean for automated tests.
 return {...v,n,frame:t%1,effort:v.effort,pose:v.pose,fore:hoof(fore,t+.16,v.stride),hind:hoof(hind,t+.02,v.stride),still};
}
function paintFilm(now){
 if(!movieRun||!movie.classList.contains('on'))return;
 const base=fit(film,movie),c=film.cx,run=movieRun;
 const entries=[];
 if(run.phase==='middle')document.querySelectorAll('#movie10 .dd122-pack').forEach((e,i)=>{if(run.pack[i])entries.push({el:e,n:run.pack[i],index:i+2,camera:'wide'});});
 entries.push({el:rival,n:run.op,index:1,camera:run.camera},{el:hero,n:run.n,index:0,camera:run.camera});
 run.poses=entries.map(e=>{const state=snapshot(run,e.n,e.index,now);drawHorse(c,e.el.getBoundingClientRect(),base,e.n,state.frame,state,e.camera,run.phase,true);return state;});
}
function paintTrack(now){
 if(!trackRun||!raceEl.classList.contains('on'))return;
 const base=fit(field,raceEl),c=field.cx,run=trackRun;
 run.poses=[...raceEl.querySelectorAll('.runner img')].map((el,index)=>{const n=horseId(el);if(!n)return null;const state=snapshot(run,n,index,now);const b=el.closest('.runner').getBoundingClientRect();drawHorse(c,b,base,n,state.frame,state,run.phase==='corner'?'angle':'wide',run.phase);return state;}).filter(Boolean);
}
function active(){return (movieRun&&movie.classList.contains('on'))||(trackRun&&raceEl.classList.contains('on'));}
function tick(now){raf=0;if(document.hidden||!active())return;
 if(now-lastPaint>=1000/(motionOn()?40:15)){lastPaint=now;paintFilm(now);paintTrack(now);}
 // Even in reduced-motion mode the base race can reposition runners/cameras;
 // paint their static poses while they are visible. No limb cycling occurs.
 if(active()&&!document.hidden)raf=requestAnimationFrame(tick);
}
function schedule(){if(!document.hidden&&active()&&!raf)raf=requestAnimationFrame(tick);}
function stopIfIdle(){if(!active()&&raf){cancelAnimationFrame(raf);raf=0;}}
function clearFilm(){movieRun=null;delete movie.dataset.dd123;film.cx.clearRect(0,0,film.c.width,film.c.height);stopIfIdle();}
function clearTrack(){trackRun=null;delete raceEl.dataset.dd123;field.cx.clearRect(0,0,field.c.width,field.c.height);stopIfIdle();}
const show=movieShow10;
movieShow10=function(o){
 clearFilm();const result=show(o),q=DD122Info().current;if(!q||!stageSpec[q.phase])return result;
 movieRun={phase:q.phase,camera:q.camera,n:q.n,op:q.op,pack:q.pack,route:q.route,t0:performance.now(),poses:[]};
 movie.dataset.dd123=q.phase;
 // Keep the horses above the actual ground line. Daytime domestic start and
 // corner cuts can use the original high-resolution turf plate; all other
 // venue backgrounds are preserved. Crop only, never alter the camera identity.
 if(['start','corner'].includes(q.phase)&&['normal','rush'].includes(q.route)&&Number(o.bg)===3&&q.surface==='turf')$('mback10').style.backgroundImage="url('assets/race119_homestretch.webp')";
 
 trace.push({seq:++seq,phase:q.phase,n:q.n,op:q.op,route:q.route});if(trace.length>140)trace.shift();
 paintFilm(performance.now());schedule();return result;
};
const hud=raceHud;
raceHud=function(name,d){const result=hud(name,d),phase=raceEl.dataset.r119;if(stageSpec[phase]){
 trackRun={phase,camera:'wide',t0:performance.now(),poses:[]};raceEl.dataset.dd123=phase;paintTrack(performance.now());schedule();}return result;};
const off=movieOff10;movieOff10=function(){clearFilm();return off();};
const oldClean=clean;clean=function(){clearFilm();clearTrack();return oldClean();};
new MutationObserver(()=>{if(!raceEl.classList.contains('on'))clearTrack();else schedule();}).observe(raceEl,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else schedule();});
window.addEventListener('pagehide',()=>{clearFilm();clearTrack();});
$('motion09')?.addEventListener('change',()=>{paintFilm(performance.now());paintTrack(performance.now());schedule();});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',()=>{paintFilm(performance.now());paintTrack(performance.now());schedule();});
window.DD123Info=()=>({active:!!movieRun,film:movieRun?{...movieRun,poses:movieRun.poses.map(x=>({...x}))}:null,track:trackRun?{...trackRun,poses:trackRun.poses.map(x=>({...x}))}:null,history:trace.slice(),reduced:!motionOn()});
const style=document.createElement('style');
style.textContent=`
#movie10 .dd123-film,#race .dd123-field{display:none;pointer-events:none;position:absolute;inset:0;width:100%;height:100%;background:transparent}
#movie10[data-dd123] .dd123-film{display:block;z-index:4}
#movie10:is([data-dd123=start],[data-dd123=corner]) .mback{background-size:auto 170%!important;background-position:50% 100%!important}
#movie10[data-dd123] .mhorse,#movie10[data-dd123] .dd122-pack{opacity:0!important}
#race[data-dd123] .dd123-field{display:block;z-index:5}
#race[data-dd123] .runner img{opacity:0!important}
`;
document.head.append(style);
})();
