/* v1.16 experimental free-play WORLD tier. Pure functions: no RNG, UI or persistence access. */
function worldDraw(ticket){
 const [u,v,w]=ticket;
 const hit=u<.95,n=1+Math.floor(v*9);
 return {hit,next:hit?'upper':'time',n,reach:true,sudden:hit&&w<.045};
}
function worldPromotion({old,next,streak,active=false}){
 return next==='upper'&&(active&&old==='upper'||old==='upper'&&streak>=9);
}
function worldTests(){
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));};
 let hits=0;
 for(let i=0;i<10000;i++){const d=worldDraw([(i+.5)/10000,.1,.5,.9]);hits+=Number(d.hit);eq(d.next,d.hit?'upper':'time');}
 eq(hits,9500);eq(worldDraw([.95,.1,.5,.9]).hit,false);eq(worldDraw([.949999,.1,.5,.9]).hit,true);
 for(let n=1;n<=9;n++){const d=worldDraw([0,(n-.5)/9,.5,.9]);eq(d.n,n);eq(d.next,'upper');}
 eq(worldPromotion({old:'upper',next:'upper',streak:8}),false);eq(worldPromotion({old:'upper',next:'upper',streak:9}),true);eq(worldPromotion({old:'rush',next:'upper',streak:9}),false);eq(worldPromotion({old:'normal',next:'upper',streak:9}),false);eq(worldPromotion({old:'upper',next:'rush',streak:9}),false);eq(worldPromotion({old:'upper',next:'time',streak:10,active:true}),false);eq(worldPromotion({old:'upper',next:'upper',streak:10,active:true}),true);
 return {grid:10000,hits,allSymbolsRetain:true,promotionThreshold:9,missToTime:true};
}
if(typeof module!=='undefined'&&module.exports){module.exports={worldDraw,worldPromotion,worldTests};if(require.main===module)console.log(JSON.stringify(worldTests()));}
