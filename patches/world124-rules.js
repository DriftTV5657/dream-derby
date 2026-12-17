/* v1.24: 10 displayed chain wins guarantee WORLD entry. No new random draws. */
const WORLD_PROMOTION_STREAK=10;
function worldDraw(ticket){
 const [u,v,w]=ticket,hit=u<.95,n=1+Math.floor(v*9);
 return {hit,next:hit?'upper':'time',n,reach:true,sudden:hit&&w<.045};
}
function worldPromotion({old,next,streak,active=false}){
 return ['rush','upper'].includes(next)&&(
  (active&&old==='upper')||
  (['rush','upper','time'].includes(old)&&Number(streak)>=WORLD_PROMOTION_STREAK)
 );
}
function worldResolveWin({old,next,streak,active=false}){
 const world=worldPromotion({old,next,streak,active});
 return {next:world?'upper':next,world,promoted:world&&!(active&&old==='upper')};
}
// Upgrade a *currently active* chain from an older saved version. Counters,
// balls, character selection and unconsumed hold tickets remain untouched.
function worldMigrate124(s){
 if(s&&['rush','upper'].includes(s.mode)&&Number.isSafeInteger(s.streak)&&s.streak>=WORLD_PROMOTION_STREAK&&!(s.mode==='upper'&&s.world===true))
  return {...s,mode:'upper',world:true,timeLeft:0};
 return s;
}
function worldTests(){
 const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));};
 let hits=0;
 for(let i=0;i<10000;i++){const d=worldDraw([(i+.5)/10000,.1,.5,.9]);hits+=Number(d.hit);eq(d.next,d.hit?'upper':'time');}
 eq(hits,9500);
 for(const old of ['rush','upper','time'])for(const next of ['rush','upper'])for(const streak of [8,9,10,11,20]){
  const want=streak>=10;eq(worldResolveWin({old,next,streak}),{next:want?'upper':next,world:want,promoted:want});
 }
 for(let n=1;n<=9;n++){const d=worldDraw([0,(n-.5)/9,.5,.9]);eq(d.n,n);eq(worldResolveWin({old:'upper',next:d.next,streak:1,active:true}),{next:'upper',world:true,promoted:false});}
 eq(worldPromotion({old:'upper',next:'time',streak:10,active:true}),false);
 eq(worldPromotion({old:'normal',next:'rush',streak:1}),false);
 const old={mode:'rush',world:false,spins:70,hits:11,streak:11,balls:1200};
 eq(worldMigrate124(old),{...old,mode:'upper',world:true,timeLeft:0});eq(old.mode,'rush');
 eq(worldMigrate124({...old,mode:'time'}).mode,'time');
 eq(worldMigrate124({...old,streak:9}).mode,'rush');
 return {grid:10000,hits,promotionThreshold:10,bothRUSH:true,allSymbolsRetain:true,missToTime:true,migration:true};
}
if(typeof module!=='undefined'&&module.exports){module.exports={worldDraw,worldPromotion,worldResolveWin,worldMigrate124,worldTests,WORLD_PROMOTION_STREAK};if(require.main===module)console.log(JSON.stringify(worldTests()));}
