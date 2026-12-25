// Only ciphertext and a random lookup ID go to the shared calendar.
const LetterLinks=(()=>{
 const endpoint='https://qxz-boston-shared.safesole256.chatgpt.site/collection'
 const encode=bytes=>btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 const decode=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
 const bytes=card=>new TextEncoder().encode(JSON.stringify(card))
 const parse=data=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data))
 const link=token=>new URL('l/#'+token,location.href).href
 const lookupId=async raw=>encode(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)).slice(0,16))
 const direct=card=>new URL('celebrate.html?v=26#d.'+encode(bytes(card)),location.href).href
 async function snapshot(){
  const response=await fetch(endpoint,{cache:'no-store',signal:AbortSignal.timeout(8000)})
  if(!response.ok)throw Error('Calendar unavailable')
  return response.json()
 }
 async function lookup(id){
  const catalog=(await snapshot()).state['qxz-local-catalog']
  return catalog.specialDates?.find(row=>row.letters?.[id])?.letters[id]??catalog.sharedLetters?.[id]
 }
 async function recover(event,id,value){
  for(let i=0;i<3;i++){
   const {rev,state}=await snapshot()
   const catalog=state['qxz-local-catalog']
   const target=catalog.specialDates?.find(row=>row.id===event)
   if(target)target.letters={...target.letters,[id]:value}
   else catalog.sharedLetters={...catalog.sharedLetters,[id]:value}
   const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({rev,state}),signal:AbortSignal.timeout(12000)})
   if(r.status===409)continue
   if(!r.ok)throw Error('Upload failed')
   return
  }
  throw Error('Calendar busy')
 }
 async function share(card,write){
  const cache='rc-letter-link-'+card.id
  const digest=encode(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(card))))
  try{
   const prev=JSON.parse(localStorage.getItem(cache))
   if(prev?.token?.length===22 && prev.digest===digest && await lookup(prev.id)===prev.value)return link(prev.token)
  }catch{}
  const raw=crypto.getRandomValues(new Uint8Array(16))
  const id=await lookupId(raw)
  const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt'])
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes(card))
  const value=encode(iv)+'.'+encode(new Uint8Array(cipher))
  if(!write)await recover(card.event,id,value)
  else if(!write(rows=>rows.map(row=>row.id===card.event?
   {...row,letters:{...row.letters,[id]:value}}:row)))throw Error('Save failed')
  for(const delay of [450,900,1800,3200]){
   await new Promise(resolve=>setTimeout(resolve,delay))
   if(await lookup(id)===value){
    const token=encode(raw)
    try{localStorage.setItem(cache,JSON.stringify({digest,id,value,token}))}catch{}
    return link(token)
   }
  }
  throw Error('Not synced')
 }
 async function open(hash){
  const token=hash.slice(1).trim()
  if(token.startsWith('d.'))return parse(decode(token.slice(2)))
  if(/^[\w-]{22}$/.test(token)){
   const secret=token,id=await lookupId(decode(token))
   const value=await lookup(id)
   if(!value)throw Error('Unavailable')
   const [iv,data]=value.split('.')
   const key=await crypto.subtle.importKey('raw',decode(secret),'AES-GCM',false,['decrypt'])
   return parse(await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(iv)},key,decode(data)))
  }
  // Legacy links may already have been URL-decoded by a chat client.
  try{return JSON.parse(decodeURIComponent(token))}catch{return JSON.parse(token)}
 }
 return {open,share,direct}
})()
