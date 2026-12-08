/* Recovery controls: reload clears abandoned async scenes; safe checkpoint preserves
   completed play data and pending holds. No changes to draw or payout. */
(()=>{
 const KEY='dd115-recovery-once';
 const fields=['fired','entries','outs','gateHits','attackerHits','ordinaryHits','leftHits','rightHits','paidBalls','timeoutOut','overflowHits'];
 const readCounters=()=>({fired,entries,outs,gateHits,attackerHits,ordinaryHits,leftHits,rightHits,paidBalls,timeoutOut,overflowHits});
 const restoreCounters=c=>{({fired,entries,outs,gateHits,attackerHits,ordinaryHits,leftHits,rightHits,paidBalls,timeoutOut,overflowHits}=c);};
 let checkpoint=null,lastBusy=0,lastError='',reloading=false;
 const note=document.createElement('div');note.id='dd115Recovery';
 note.innerHTML='<div class="dd115-actions"><button type="button" id="dd115Resume">遊技復旧</button><button type="button" id="dd115Reset">リセット</button></div><small id="dd115Status" role="status">復旧：最後の安全な状態に戻る／リセット：遊技データ初期化</small>';
 const anchor=$('pause');anchor.closest('div').after(note);
 const style=document.createElement('style');style.textContent='#dd115Recovery{margin:7px 0;padding:7px;border:1px solid #8e724a;border-radius:7px;background:#20191b;color:#f6e7cb;min-width:0}#dd115Recovery .dd115-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px}#dd115Recovery button{white-space:normal;min-width:0;padding:8px;font-weight:700;color:#f6e7cb;border:1px solid #b89862;border-radius:6px;background:#352c25}#dd115Recovery #dd115Reset{background:#532c32}#dd115Status{display:block;margin-top:5px;font-size:11px;line-height:1.4;overflow-wrap:anywhere}';document.head.append(style);
 const status=$('dd115Status');
 function valid(s){
  return s&&s.schema===1&&s.state&&['normal','rush','upper','time'].includes(s.state.mode)
   &&['spins','hits','streak','balls','timeLeft'].every(k=>Number.isFinite(s.state[k])&&s.state[k]>=0)
   &&fields.every(k=>Number.isFinite(s.counters?.[k])&&s.counters[k]>=0)
   &&Array.isArray(s.queue)&&s.queue.length<=4&&Array.isArray(s.physical)&&s.physical.length<=500
   &&Number.isFinite(s.gateOpen)&&Number.isFinite(s.at);
 }
 function capture(){
  if(reloading||busy||bonus||activeHold)return false;
  try{
   const c=JSON.parse(JSON.stringify({schema:1,state,counters:readCounters(),queue,physical,gateOpen,at:Date.now()}));
   if(!valid(c))return false;
   checkpoint=c;return true;
  }catch(e){lastError='チェックポイントを記録できません';return false;}
 }
 // Restore only once after an explicit user action, never on normal navigation.
 try{
  const raw=sessionStorage.getItem(KEY);sessionStorage.removeItem(KEY);
  if(raw){const saved=JSON.parse(raw);if(!valid(saved))throw Error('invalid recovery data');
   state=saved.state;restoreCounters(saved.counters);queue=saved.queue;physical=saved.physical;gateOpen=saved.gateOpen;
   activeHold=null;busy=false;bonus=null;firing=false;paused=true;devMode=false;
   update();checkpoint=saved;
   status.textContent='復旧完了。最後の安全な状態に戻りました。打ち出し開始・保留消化で再開してください。';
  }
 }catch(e){status.textContent='復旧データを読み込めませんでした。初期状態を確認してください。';lastError=String(e);}
 function reload(){
  reloading=true;firing=false;paused=true;
  // New URL avoids stale cached HTML; no global storage clearing.
  const u=new URL(location.href);u.searchParams.set('recover',Date.now().toString(36));location.replace(u.toString());
 }
 $('dd115Resume').onclick=()=>{
  if(reloading)return;
  capture();
  if(!checkpoint){status.textContent='安全な復旧データがありません。リセットを使用してください。';return;}
  const age=Math.max(0,Math.floor((Date.now()-checkpoint.at)/1000));
  if(!confirm('最後の安全な状態に戻ります（約'+age+'秒前・'+checkpoint.state.spins+'回転・仮想玉'+checkpoint.state.balls+'）。途中の演出や未確定の進行は失われる場合があります。よろしいですか？'))return;
  try{sessionStorage.setItem(KEY,JSON.stringify(checkpoint));}catch(e){status.textContent='復旧データを保存できません。リセットは利用できます。';return;}
  reload();
 };
 $('dd115Reset').onclick=()=>{
  if(reloading||!confirm('回転数・当たり回数・仮想玉・保留を初期化します。音量などの設定は削除しません。よろしいですか？'))return;
  try{sessionStorage.removeItem(KEY);}catch{}
  reload();
 };
 window.addEventListener('error',e=>{lastError=String(e.message||'スクリプトエラー').slice(0,250);});
 window.addEventListener('unhandledrejection',e=>{lastError=String(e.reason?.message||e.reason||'非同期エラー').slice(0,250);});
 capture();
 setInterval(()=>{
  if(reloading)return;
  if(!busy){lastBusy=0;capture();}
  else if(!lastBusy)lastBusy=Date.now();
  if(lastBusy&&Date.now()-lastBusy>90000&&!bonus){
   status.textContent='変動が長時間続いています。進行しない場合は遊技復旧をお試しください。'+(lastError?' ('+lastError+')':'');
  }
 },200);
 // QA read-only diagnostics.
 window.DD115RecoveryInfo=()=>({checkpoint:checkpoint?{at:checkpoint.at,spins:checkpoint.state.spins,balls:checkpoint.state.balls,mode:checkpoint.state.mode,queue:checkpoint.queue.length}:null,lastError});
})();
