(()=>{
const nav=document.querySelector('header nav'),tab=document.createElement('button'),box=document.createElement('dialog')
tab.type='button';tab.id='dateTab';nav.append(tab)
box.id='specialDates';document.body.append(box)
const style=document.createElement('style')
style.textContent=`
#specialDates h3{font:600 14px system-ui;text-transform:uppercase;letter-spacing:.1em;color:#9c4d31;margin:28px 0 4px}
#specialDates aside{width:100%;display:flex;flex-wrap:wrap;gap:6px}
#specialDates aside button:first-child,#rcStudio button[type=submit]:not([value=preview]),#rcStudio .link-actions button{background:#294938;color:white}
#rcStudio{width:min(92vw,480px);padding:24px;background:#fffbf3;border:0;border-radius:22px;color:#263e30;max-height:90dvh;overflow:auto;overflow-wrap:anywhere}
#rcStudio::backdrop{background:#14261dc2}
#rcStudio h2{font:30px Georgia;margin:12px 0}
#rcStudio form{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
#rcStudio .link-actions button{width:100%;margin:0}
#rcStudio [role=status]:empty{display:none}
#rcStudio small{color:#735c4a}
#rcStudio input,#rcStudio textarea,#rcStudio select{display:block;width:100%;min-width:0;border:1px solid #d7dacc;border-radius:10px;background:white;color:#263e30;padding:10px;font:16px system-ui}
#rcStudio button{display:inline-block;border:1px solid #d6dacd;padding:9px 13px;border-radius:24px;background:white;color:#294938;margin:3px}
#rcStudio select{appearance:auto;cursor:pointer}
#rcStudio .exit{float:right}
#rcStudio [data-receipt]:not([hidden]){display:block;background:#edf2e8;color:#294938;border-radius:8px;padding:10px}

#dateTab{white-space:nowrap;border:0;background:#edf2e8;color:#284431;border-radius:30px;padding:8px 12px;font:600 14px system-ui}
header nav{overflow-x:auto;min-width:0;align-items:center}
header nav>*{flex-shrink:0}
@media(max-width:1250px){header .demo{display:none!important}}
@media(max-width:760px){#dateTab{font-size:12px;padding:7px}header nav{gap:2px!important;scrollbar-width:thin}}
#specialDates{width:min(94vw,580px);max-height:86dvh;overflow:auto;padding:clamp(16px,4vw,32px);color:#213526;background:#fbfcfa;border:0;border-radius:22px}
#specialDates::backdrop{background:#11271eb0}
#specialDates h2{margin:0;font: bold 30px Georgia}
#specialDates p{font-size:14px;color:#596657}
#specialDates form{background:#eef2ea;border-radius:16px;padding:16px;display:grid;gap:10px}
#specialDates input:not([type=checkbox]){display:block;width:100%;min-width:0;padding:10px;background:white;border:1px solid #ced7c9;border-radius:9px;margin-top:4px}
#specialDates input[type=checkbox]{width:auto;accent-color:#30543b}
#specialDates button{padding:8px 12px;border:1px solid #d3ddd0;background:white;color:#284431;border-radius:24px}
#specialDates button[type=submit]{background:#304f38;color:white}
#specialDates article{display:flex;gap:6px;align-items:center;border-bottom:1px solid #dfe5dc;padding:15px 0;flex-wrap:wrap}
#specialDates article div{flex:1;min-width:118px;overflow-wrap:anywhere}
#specialDates small{display:block;color:#667260}
#specialDates [data-close]{float:right}
#specialDates [role=status]{color:#9d3921}
`
document.head.append(style)
const tr=(en,zh)=>document.documentElement.lang.startsWith('zh')?zh:en
function title(){tab.textContent=tr('Special Date','特别日子')}
title();new MutationObserver(title).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
const key='specialDates'
function readDates(){
 const rows=JSON.parse(QSync.getItem('qxz-local-catalog')||'{}')[key]
 return Array.isArray(rows)?rows.filter(x=>x&&typeof x.name==='string'&&typeof x.id==='string'&&/^\d{4}-\d\d-\d\d$/.test(x.date)&&Number.isFinite(Date.parse(x.date))):[]
}
function iso(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function next(row,today){
 if(!row.yearly||row.date>=today)return row.date
 for(let year=Number(today.slice(0,4));year<=9999;year++){
  const date=year+row.date.slice(4)
  if(date>=today&&new Date(date).toISOString().slice(0,10)===date)return date
 }
 return row.date
}
let editing=null,stamp='',timer
const el=s=>box.querySelector(s)
const sandbox=location.pathname.endsWith('/gift-studio-demo.html')
const recordsKey=sandbox?'rc-sandbox-letters':'online-rc-sent-letters'
function records(){
 try{const a=JSON.parse(localStorage.getItem(recordsKey));return Array.isArray(a)?a:[]}catch{return []}
}
function gifts(r){return Array.isArray(r.gifts)?r.gifts.filter(g=>g&&typeof g.id==='string'):[]}
function letterLink(card){
 return LetterLinks.direct(sandbox?{...card,preview:true}:card)
}
function button(text,action){
 const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=action;return b
}
const studio=document.createElement('dialog')
studio.id='rcStudio';document.body.append(studio)
function greeting(c){
 return typeof c.greeting==='string'?c.greeting:(c.zh?'亲爱的 '+c.guest+'，':'Dear '+c.guest+',')
}
function makeCard(row,date,old=null,style='box'){
 studio.innerHTML=`<button type="button" class="exit" aria-label="Close / 关闭">×</button><small>ONLINE RC &nbsp; / &nbsp; ${date}</small><h2></h2>
 <form><select name="kind" aria-label="${tr('Letter type','信件类型')}"><option value="wish">${tr('Celebration letter','祝福信')}</option><option value="invite">${tr('Invitation','邀请函')}</option></select>
 <label>${tr('Opening style','打开方式')}<select name="wrap"><option value="box">${tr('3D gift box','立体礼盒')}</option><option value="letter">${tr('Classic envelope','经典信封')}</option></select></label>
 <label>${tr('To','收信人')}<input name="guest" maxlength="45" required></label>
 <label>${tr('Opening line (optional)','开头称呼（可选）')}<input name="opening" maxlength="120" placeholder="${tr('Leave blank to skip the greeting','留空则不显示称呼')}"></label>
 <label>${tr('From','署名')}<input name="host" maxlength="45" required></label>
 <label hidden>${tr('Time and meeting place','时间和地点')}<input name="where" maxlength="130"></label>
 <label>${tr('Your message','留言')}<textarea name="note" rows="4" maxlength="450" required></textarea></label>
 <div id="extras"><details><summary style="cursor:pointer">${tr('Personalize your gift','自定义礼盒')}</summary> <label>${tr('Three or four star messages (one per line)','三至四颗星星的祝福（每行一句）')}<textarea name="stars" rows="3" maxlength="300"></textarea></label>
 <label>${tr('Gift card message','礼物卡寄语')}<input name="secret" maxlength="140"></label> <label>${tr('New Year wish','新年心愿')}<textarea name="question" rows="6" maxlength="300"></textarea></label>
 <small>${tr('Preview before sharing. The wish records no answer.','分享前请预览。最后的心愿不记录回答。')}</small></details></div>
 <label>${tr('Gift status','礼物状态')}<select name="gift"><option value="">${tr('No gift','不附礼物')}</option><option value="preparing">${tr('In progress','准备中')}</option><option value="sent">${tr('On its way','已寄出')}</option><option value="arrived">${tr('Already arrived','礼物已送达')}</option></select></label>
 <small data-receipt hidden></small>
 <small>${tr('Anyone with the link can read this letter and confirm receipt. Creating a short link saves an encrypted copy with the date. Without a matching date the copy is saved separately. Gift status is public.','拥有链接的人均可阅读和确认收礼。生成短链接时，加密副本随日期保存，没有对应日期时副本单独保存。礼物状态公开。')}</small>
 <button type="submit">${tr('Save','保存')}</button><p role="status"></p></form>`
 studio.querySelector('h2').textContent=row.name
 studio.querySelector('.exit').onclick=()=>studio.close()
 const form=studio.querySelector('form'),f=form.elements
 const isBox=style==='box'
 const xmas=isBox&&date==='2026-12-25'&&/圣诞|christmas/i.test(row.name)
 const personal=new URLSearchParams(location.hash.slice(1)).get('xmas')||''
 const preset=christmasCard(personal)
 const original=xmas?records().filter(c=>c?.date==='2026-12-24'&&c.wrap!=='box'&&c.note&&(c.guest===preset.guest||c.greeting===preset.greeting||c.note===preset.note)&&/平安夜/.test(c.name)).at(-1):null
 const saved=copies(row,date,style)
 if(saved.length){
  const choice=document.createElement('select')
  choice.setAttribute('aria-label',isBox?tr('Saved gift boxes','已存礼盒'):tr('Saved letters','已存信件'))
  saved.forEach((c,i)=>{
   const excerpt=String(c.note||'').replace(/\s+/g,' ').slice(0,26)
   choice.add(new Option((i+1)+' · '+c.guest+' · '+excerpt,c.id))
  })
  choice.add(new Option(isBox?tr('＋ New gift box','＋ 另做一个礼盒'):tr('＋ New letter','＋ 另写一封信'),''))
  choice.value=old?.id||''
  choice.onchange=()=>makeCard(row,date,saved.find(c=>c.id===choice.value)||null,style)
  const label=document.createElement('label')
  label.textContent=choice.getAttribute('aria-label')
  label.append(choice)
  form.prepend(label)
 }
 f.gift.value='sent'
 const receipt=form.querySelector('[data-receipt]')
 function showReceipt(){
  if(!old||!f.gift.value){receipt.hidden=true;return}
  const gift=gifts(readDates().find(x=>x.id===row.id)||{}).find(g=>g.id===old.id)
  const reply=localReply(old)
  receipt.textContent=gift?.received||reply==='received'?tr('Recipient confirmed receipt.','对方已确认收礼。'):
    gift?.waiting||reply==='waiting'?tr('Recipient replied “Not yet”.','对方回复：还没收到。'):''
  receipt.hidden=!receipt.textContent
 }
 f.gift.onchange=showReceipt

 f.wrap.value=old?old.wrap||'letter':style
 if(!old&&style==='box'){f.guest.value='Sweetheart';f.host.value='Z'}
 f.stars.value=(storyStars(old?.stars)||tr(['A little more time together','A new place to explore','愿我们在一起时，总能轻松地笑，也能这样笑上很久很久。','和你在一起，生活里的每一刻都可以是一场约会。'],['喜欢你滔滔不绝的讲你身边的故事。','一起去没去过的地方','愿我们在一起时，总能轻松地笑，也能这样笑上很久很久。','和你在一起，生活里的每一刻都可以是一场约会。'])).join('\n')
 const wording=giftWording(old)
 f.secret.value=wording.secret
 f.question.value=wording.question
 f.wrap.onchange=()=>{
  form.querySelector('button[type=submit]').textContent=old?tr('Save changes','保存修改'):f.wrap.value==='box'?tr('Save gift box','保存礼盒'):tr('Save letter','保存信件')
  studio.querySelector('#extras').hidden=f.stars.disabled=f.wrap.value!=='box'
  f.secret.required=f.wrap.value==='box'
 }
 f.wrap.onchange()
 let template=''
 f.kind.onchange=()=>{
  const invite=f.kind.value==='invite'
  f.where.parentElement.hidden=!invite;f.where.required=invite
  const next=invite?tr('I’d love to celebrate with you. Hope to see you there!','想和你一起庆祝，期待见到你！'):tr('Happy '+row.name+'! Here’s to another year of little moments worth remembering.','祝你'+row.name+'快乐！愿这一年有更多值得珍藏的小美好。')
  if(!f.note.value||f.note.value===template)f.note.value=next
  template=next
 }
 if(old){
  f.kind.value=old.kind;f.host.value=old.host;f.guest.value=old.guest;f.where.value=old.where||''
  const current=gifts(readDates().find(x=>x.id===row.id)||{}).find(g=>g.id===old.id)
  f.gift.value=current?(current.stage==='none'?'':current.arrived?'arrived':current.stage||'sent'):old.gift||''
 }
 showReceipt()
 f.kind.onchange()
 if(old)f.note.value=old.note
 let opening=old?.greeting
 if(xmas&&(!old||['贝贝','贝贝球','Sweetheart'].includes(old.guest))){
  const source=original||preset
  if(!old||old.guest==='Sweetheart')f.guest.value=preset.guest
  if(!old||(!old.christmas&&personal&&!old.gift))f.gift.value='sent'
  if((!old||/^(Z|zjb)$/i.test(old.host))&&(original||personal))f.host.value=personal?preset.host:source.host
  if(!old||old.note===template||(!old.christmas&&(personal||original))){
   f.note.value=source.note
   opening=source.greeting??preset.greeting
  }
  if(!old?.question||(personal&&!old.christmas)||wording.question===wording.wish)f.question.value=preset.question
 }
 let custom=typeof opening==='string'
 function defaultOpening(){
  const guest=f.guest.value.trim()
  return guest?greeting({guest,zh:document.documentElement.lang.startsWith('zh')}):''
 }
 f.opening.value=custom?opening:defaultOpening()
 f.guest.oninput=()=>{if(!custom)f.opening.value=defaultOpening()}
 f.opening.oninput=()=>{custom=true}
 form.onsubmit=e=>{
  e.preventDefault()
  const lines=field=>field.value.split('\n').map(x=>x.trim()).filter(Boolean)
  const stars=lines(f.stars)
  if(f.wrap.value==='box'&&(stars.length<3||stars.length>4||!f.secret.value.trim())){
   form.querySelector('p').textContent=tr('Enter three or four wishes and a gift card message.','请填写三至四句祝福和礼物卡寄语。')
   return
  }
  const c={v:6,wrap:f.wrap.value,...(f.wrap.value==="box"?{stars,christmas:xmas,question:f.question.value.trim(),secret:f.secret.value.trim()}:{}),id:old?.id||crypto.randomUUID(),event:row.id,name:row.name,date,zh:(xmas&&!!personal)||document.documentElement.lang.startsWith('zh'),kind:f.kind.value,host:f.host.value.trim(),guest:f.guest.value.trim(),...(custom||f.opening.value?{greeting:f.opening.value.trim()}:{}),note:f.note.value.trim(),where:f.where.required?f.where.value.trim():'',gift:f.gift.value}
  const warn=form.querySelector('p')
  if(!c.host||!c.guest||!c.note||(f.where.required&&!c.where)){warn.textContent=tr('Please complete all fields.','请填写完整。');return}
  if(e.submitter?.value==='preview'){
   window.open(letterLink({...c,preview:true}),'_blank','noopener')
   return
  }
  let saved=true
  try{localStorage.setItem(recordsKey,JSON.stringify([c,...records().filter(x=>x?.id!==c.id)]))}catch{
   if(old){warn.textContent=tr('Could not save edits. Check browser storage.','无法保存更改，请检查浏览器存储空间。');return}
   saved=false
  }
  const parent=readDates().find(x=>x.id===row.id)
  const current=gifts(parent||{}).find(g=>g.id===c.id)
  const stage=c.gift||'none'
  let syncFailed=false
  if((current||c.gift)&&(!current||stage!==current.stage||!!current.arrived!==(stage==='arrived'))){
   const updated={...current,id:c.id,date,stage,arrived:stage==='arrived'}
   syncFailed=!parent||!write(rows=>rows.map(x=>x.id!==row.id?x:{...x,gifts:[...gifts(x).filter(g=>g.id!==c.id),updated]}))
  }
  draw()
  showLink(c,saved,syncFailed)

 }
 const peek=document.createElement('button')
 peek.type='submit';peek.value='preview';peek.textContent=tr('Preview before saving','保存前预览')
 form.append(peek)
 if(!studio.open)studio.showModal()
 studio.scrollTop=0
}
async function showLink(card,saved,syncFailed,sharing=false){
 studio.innerHTML='<button type="button" class="exit" aria-label="Close / 关闭">×</button><small>ONLINE RC</small><h2></h2><p role="status"></p><div class="link-actions"></div>'
 studio.querySelector('.exit').onclick=()=>studio.close()
 studio.querySelector('h2').textContent=card.name+' · '+card.guest
 const msg=studio.querySelector('p'),actions=studio.querySelector('.link-actions')
 msg.textContent=!saved?tr('Storage full. Copy the link now to keep this letter.','本机保存失败，请立即复制链接保留信件。'):
   syncFailed?tr('Saved in this browser. Gift tracking could not sync. Reopen the editor and save again to retry.','已保存到本机。礼物状态未同步，请重新编辑并保存以重试。'):
   tr('Saved in this browser. Share this link for the latest text. Older links keep the original text.','已保存到本机。请分享新链接，旧链接仍保留原文。')
 let link=sandbox?letterLink(card):null
 if(!sandbox&&!sharing){
  actions.append(button(tr('Create short link','生成短链接'),()=>showLink(card,saved,syncFailed,true)))
  const help=document.createElement('small')
  help.textContent=tr('Saves an encrypted copy with this date. Anyone with the link can read it.','加密副本随日期保存，持有链接的人可以阅读。')
  actions.append(help)
  studio.scrollTop=0
  return
 }
 if(!sandbox){
  const status=msg.textContent
  msg.textContent=tr('Preparing encrypted link…','正在生成加密短链接…')
  try{
   link=await LetterLinks.share(card)
   const verified=await LetterLinks.open(new URL(link).hash)
   if(verified.id!==card.id||verified.note!==card.note)throw Error('Letter mismatch')
   QSync.refreshIfClean?.()
   msg.textContent=status
  }catch(error){
   msg.textContent=error.message==='Calendar busy'?tr('Calendar changed. Please retry.','日历刚有更新，请重试。'):
    error.message==='Upload failed'?tr('Storage rejected this letter. Try recovery.','服务器未保存这封信，请尝试找回信件。'):
    tr('Could not verify this link. The original is unchanged.','暂时无法验证短链接，原信件未更改。')
   const recovery=document.createElement('a')
   recovery.href='recover.html'
   recovery.textContent=tr('Recover letter','找回信件')
   actions.append(button(tr('Retry','重试'),()=>showLink(card,saved,syncFailed,true)),recovery)
   return
  }
  if(!actions.isConnected)return
 }
 const copy=button(tr('Copy link','复制链接'),async()=>{
  try{
   await navigator.clipboard.writeText(link)
   copy.textContent=tr('Copied!','已复制')
  }catch{
   let field=actions.querySelector('textarea')
   if(!field){
    field=document.createElement('textarea');field.readOnly=true;field.value=link
    field.setAttribute('aria-label',tr('Letter link','信件链接'));actions.append(field)
   }
   field.focus();field.select()
  }
 })
 const preview=document.createElement('a')
 preview.href=link
 preview.target='_blank'
 preview.rel='noopener noreferrer'
 preview.textContent=tr('Open link','打开链接')
 actions.append(copy,preview)
 studio.scrollTop=0
}
function localReply(c){
 try{return localStorage.getItem('rc-reply-'+c.id)}catch{return null}
}
function copies(row,date,style){
 const matches=records().filter(c=>c?.event===row.id&&c.date===date&&(c.wrap==='box'?'box':'letter')===style)
 const unique=new Map()
 for(const card of matches)if(!unique.has(card.id))unique.set(card.id,card)
 return [...unique.values()]
}
function decorate(item,row,date){
 const panel=document.createElement('aside')
 for(const style of ['box','letter']){
  const saved=copies(row,date,style)[0]
  const label=style==='box'
   ? saved?tr('Edit gift box','修改惊喜礼盒'):tr('Create gift box','制作惊喜礼盒')
   : saved?tr('Edit letter','修改信件'):tr('Write a letter','写信')
  panel.append(button(label,()=>makeCard(row,date,copies(row,date,style)[0],style)))
  if(saved&&!sandbox)panel.append(button(style==='box'?tr('Box short link','礼盒短链接'):tr('Letter short link','信件短链接'),()=>{
   studio.showModal()
   showLink(saved,true,false,true)
  }))
 }
 item.append(panel)
}

function draw(){
 const today=iso(new Date()),rows=readDates()
 stamp=today+JSON.stringify(rows)
 const list=el('section');list.replaceChildren()
 if(!rows.length)list.textContent=tr('Add your first holiday above.','在上方添加第一个节日吧。')
 const entries=[]
 for(const row of rows){
   const d=next(row,today);entries.push({row,d})
   if(row.yearly){
    for(let year=Number(row.date.slice(0,4));year<=Number(today.slice(0,4));year++){
     const past=year+row.date.slice(4)
     if(past<today&&past!==d&&new Date(past).toISOString().startsWith(past))entries.push({row,d:past})
    }
   }
 }
 if(!sandbox){
  const local=records().filter(c=>c?.id&&c.note&&!entries.some(e=>e.row.id===c.event&&e.d===c.date))
  if(local.length){
   const h=document.createElement('h3')
   h.textContent=tr('Saved on this device · no matching date','本机信件 · 暂无对应日期')
   list.append(h)
   for(const card of local){
    const item=document.createElement('article'),label=document.createElement('div')
    label.textContent=[card.date,card.name,card.guest].join(' · ')
    item.append(label,button(card.wrap==='box'?tr('Box short link','礼盒短链接'):tr('Letter short link','信件短链接'),()=>{
     studio.showModal()
     showLink(card,true,false,true)
    }))
    list.append(item)
   }
  }
 }
 let group=''
 const sorted=entries.sort((a,b)=>(a.d<today)-(b.d<today)||(a.d<today?b.d.localeCompare(a.d):a.d.localeCompare(b.d)))
 for(const {row,d} of sorted){
  const section=d<today?tr('Past dates','往日记录'):tr('Coming up','即将到来')
  if(group!==section){
   group=section;const head=document.createElement('h3');head.textContent=section;list.append(head)
  }
  const item=document.createElement('article')
  item.innerHTML='<div><strong></strong><small></small></div><button></button><button></button>'
  item.querySelector('strong').textContent=row.name
  const days=Math.round((Date.parse(d)-Date.parse(today))/86400000)
  item.querySelector('small').textContent=d+' · '+(days===0?tr('Today','今天'):days<0?tr('Past','已过'):tr('In '+days+' days',days+' 天后'))+(row.yearly?tr(' · Yearly',' · 每年'):'')
  const [edit,del]=item.querySelectorAll('button')
  edit.textContent=tr('Edit','编辑');del.textContent=tr('Delete','删除')
  edit.onclick=()=>{editing=row;el('details').open=true;el('summary').textContent=tr('Edit date','编辑日子');el('[name=holiday]').value=row.name;el('[type=date]').value=row.date;el('[type=checkbox]').checked=!!row.yearly;el('[type=submit]').textContent=tr('Save changes','保存修改');el('[data-cancel]').hidden=false;el('[name=holiday]').focus();box.scrollTop=0}
  del.onclick=()=>{if(confirm(row.yearly?tr('Delete all years and their gift tracking?','删除所有年份及礼物记录吗？'):tr('Delete this date for everyone?','为所有人删除这个日子吗？'))&&write(rowsNow=>rowsNow.filter(x=>x.id!==row.id))&&editing?.id===row.id)reset()}
  decorate(item,row,d);list.append(item)
 }
}
function reset(){
 editing=null
 el('details').open=!readDates().length
 el('summary').textContent=tr('+ Add date','＋ 添加日子')
 el('form').reset()
 el('[type=submit]').textContent=tr('Save date','保存日子')
 el('[data-cancel]').hidden=true
}
function write(fn){
 try{saveChange(key,fn(readDates()));draw();el('[role=status]').textContent='';return true}
 catch{el('[role=status]').textContent=tr('Sync unavailable. Please retry.','同步不可用，请重试。');return false}
}
tab.onclick=()=>{
 box.innerHTML=`<button data-close aria-label="${tr('Close','关闭')}">×</button><h2>${tab.textContent}</h2><p>${tr('A shared calendar. Anyone with the link can view, edit or delete dates.','共享日历。拥有链接的任何人都可以查看、编辑或删除日子。')}</p>
 <details><summary style="cursor:pointer">${tr('+ Add date','＋ 添加日子')}</summary>
 <form><label>${tr('Holiday or occasion','节日或纪念日')}<input name="holiday" required maxlength="80" pattern=".*\\S.*"></label>
 <label>${tr('Date','日期')}<input type="date" min="1000-01-01" max="9999-12-31" required></label>
 <label><input type="checkbox"> ${tr('Repeat yearly from this date · edits apply to all years','从此日期每年重复，修改适用于所有年份')}</label>
 <div><button type="submit"></button> <button type="button" data-cancel>${tr('Cancel','取消')}</button></div></form></details><p role="status"></p><section></section>`
 el('[data-close]').onclick=()=>box.close();el('[data-cancel]').onclick=reset
 el('form').onsubmit=e=>{
  e.preventDefault()
  if(editing&&!readDates().some(x=>JSON.stringify(x)===JSON.stringify(editing))){el('[role=status]').textContent=tr('This entry changed. Cancel and reopen it.','记录已更改，请取消后重新打开。');return}
  const row={...editing,id:editing?.id||crypto.randomUUID(),name:el('[name=holiday]').value.trim(),date:el('[type=date]').value,yearly:el('[type=checkbox]').checked}
  if(row.name&&write(rows=>[...rows.filter(x=>x.id!==row.id),row]))reset()
 }
 reset();draw();box.showModal()
 const recovery=document.createElement('a')
 recovery.href='recover.html'
 recovery.textContent=tr('Recover a letter or shorten an old link','找回信件或转换旧链接')
 box.querySelector('h2').after(recovery)
 timer=setInterval(()=>{if(stamp!==iso(new Date())+JSON.stringify(readDates()))draw()},1000)
}
if(new URLSearchParams(location.search).has('gifts'))window.addEventListener('load',()=>tab.click())
box.onclose=()=>clearInterval(timer)
})()