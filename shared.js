const QSync=(()=>{
 const api='https://qxz-boston-shared.safesole256.chatgpt.site/collection';
 const initial={'around-saved':[],'bq-restaurants':[],'qxz-local-catalog':{},'bq-orders-v1':{orders:[],cart:[],orderName:'',orderNotes:'',editingId:null}};
 const badge=document.querySelector('#syncStatus'),info=document.querySelector('#syncInfo');
 let state=structuredClone(initial),rev=-1,busy=false,changed=false,conflict=false,timer,loaded=false;
 function status(s){badge.textContent='Public · '+s;document.querySelector('#syncText').textContent=s}
 function saveLocal(){try{localStorage.setItem('qxz-public-cache',JSON.stringify({state,rev,changed}))}catch{}}
 try{let cache=JSON.parse(localStorage.getItem('qxz-public-cache'));if(cache?.rev>=0){state=cache.state;rev=cache.rev;changed=!!cache.changed}}catch{}
 function write(k,v){
  if(rev<0||conflict)throw Error('Sync unavailable');
  state[k]=JSON.parse(v);changed=true;saveLocal();status('Saving…');clearTimeout(timer);timer=setTimeout(sync,160)
 }
 function refresh(){
  reloadCatalog();reloadOrders();window.refreshHearts();
  renderFilters();render();
  if(document.querySelector('#cart-dialog').open)renderCart();
  if(document.querySelector('#mine-dialog').open)listMine()
 }
 async function sync(){
  if(busy||conflict||(!changed&&document.hidden))return;
  busy=true;
  const sending=changed,snapshot=JSON.stringify({rev,state});
  try{
   const res=await fetch(api,{cache:'no-store',signal:AbortSignal.timeout(12000),...(sending?{method:'POST',headers:{'Content-Type':'application/json'},body:snapshot,keepalive:snapshot.length<18000}:{})});
   if(res.status===409){
    const latest=await fetch(api,{cache:'no-store'}).then(r=>r.json());
    if(JSON.stringify(latest.state)===JSON.stringify(state)){rev=latest.rev;changed=false;saveLocal();status('Synced');return}
    conflict=true;status('Conflict · review');document.querySelector('#resolveSync').hidden=false;
    if(!info.open)info.showModal();return
   }
   if(!res.ok)throw Error(String(res.status));
   const data=await res.json();
   if(sending){
    changed=snapshot!==JSON.stringify({rev,state});rev=data.rev;saveLocal()
   }else if(!changed&&data.rev!==rev){
    if(loaded&&(document.querySelector('#add-dialog[open],#dish-dialog[open],#details[open]')||document.activeElement.matches('#order-name,#order-notes'))){status('Updates pending');return}
    state=data.state||structuredClone(initial);rev=data.rev;saveLocal();refresh()
   }
   loaded=true;status(changed?'Saving…':'Synced')
  }catch(err){status(changed?'Not synced · retry':rev<0?'Connecting…':'Offline')}
  finally{busy=false;if(changed&&!conflict&&sending&&snapshot!==JSON.stringify({rev:JSON.parse(snapshot).rev,state}))setTimeout(sync,200)}
 }
 function localData(k){try{return JSON.parse(localStorage.getItem(k))||initial[k]}catch{return initial[k]}}
 const oldFav=localData('around-saved');
 const shareFav=document.querySelector('#shareFav');
 shareFav.hidden=!oldFav.length;
 shareFav.onclick=()=>{
  if(rev<0||conflict||changed){status('Wait for sync');return}
  const oldShops=localData('bq-restaurants').filter(p=>oldFav.includes(p.id)&&!state['bq-restaurants'].some(s=>s.id===p.id));
  if(!confirm('Share your previous favorites and '+oldShops.length+' linked custom listings with all visitors? Orders and carts will stay private.'))return;
  state['bq-restaurants'].push(...oldShops);
  write('around-saved',JSON.stringify([...new Set([...state['around-saved'],...oldFav])]));
  refresh();info.close();
 };
 badge.onclick=()=>{info.showModal();if(changed||rev<0)sync()};
 document.querySelector('#closeSync').onclick=()=>info.close();
 document.querySelector('#resolveSync').onclick=()=>{
  if(!confirm('Use the latest public version? Unsynced edits will be discarded.'))return;
  localStorage.removeItem('qxz-public-cache');location.reload()
 };
 document.querySelector('#shareLocal').onclick=()=>{
  if(rev<0||conflict||changed){status('Wait for sync');return}
  const local=localData('around-saved'),shops=localData('bq-restaurants'),edits=localData('qxz-local-catalog'),old=localData('bq-orders-v1');
  if(!local.length&&!shops.length&&!Object.keys(edits).length&&!old.orders?.length&&!old.cart?.length){alert('No older data found in this browser.');return}
  if(!confirm('Publish this browser’s previous favorites, new shops, listing edits, saved orders and cart, including notes, to everyone? Existing shared records take priority. Old deletions will not be imported.'))return;
  const merge=(a,b,key)=>a.concat(b.filter(x=>!a.some(y=>key(x)===key(y))));
  const id=x=>x.id,b=state['bq-orders-v1'];
  state['bq-restaurants']=merge(state['bq-restaurants'],shops,id);
  state['qxz-local-catalog']={...Object.fromEntries(Object.entries(edits).filter(([,v])=>v)),...state['qxz-local-catalog']};
  b.orders=merge(b.orders,old.orders||[],id);
  b.cart=merge(b.cart,old.cart||[],x=>JSON.stringify([x.placeId,x.dish,x.options,x.instructions]));
  write('around-saved',JSON.stringify([...new Set([...state['around-saved'],...local])]));
  refresh();info.close()
 };
 window.addEventListener('online',sync);
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('pagehide',()=>{if(changed)sync()});
 document.addEventListener("close",()=>{if(!changed)sync()},true);setInterval(sync,5000);setTimeout(sync,0);
 return {refreshIfClean:()=>{if(!changed&&!conflict)return sync()},setItem:write,getItem:key=>JSON.stringify(state[key])};
})();