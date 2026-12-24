(()=>{
const nav=document.querySelector('header nav'),tab=document.createElement('button'),box=document.createElement('dialog')
tab.type='button';tab.id='dateTab';nav.append(tab)
box.id='specialDates';document.body.append(box)
const style=document.createElement('style')
style.textContent=`
#specialDates h3{font:600 14px system-ui;text-transform:uppercase;letter-spacing:.1em;color:#9c4d31;margin:28px 0 4px}
#specialDates aside{width:100%;display:flex;flex-wrap:wrap;gap:6px}
#specialDates aside small{width:100%;color:#36543d}
#specialDates aside button:first-child,#rcStudio button[type=submit]{background:#294938;color:white}
#rcStudio{width:min(92vw,480px);padding:24px;background:#fffbf3;border:0;border-radius:22px;color:#263e30;max-height:90dvh;overflow:auto;overflow-wrap:anywhere}
#rcStudio::backdrop{background:#14261dc2}
#rcStudio h2{font:30px Georgia;margin:12px 0}
#rcStudio form{display:grid;gap:10px}
#rcStudio small{color:#735c4a}
#rcStudio input,#rcStudio textarea,#rcStudio select{display:block;width:100%;min-width:0;border:1px solid #d7dacc;border-radius:10px;background:white;color:#263e30;padding:10px;font:16px system-ui}
#rcStudio button,#rcStudio a{display:inline-block;border:1px solid #d6dacd;padding:9px 13px;border-radius:24px;background:white;color:#294938;margin:3px}
#rcStudio .exit{float:right}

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
function giftText(g){
 return g.received?tr('Received, thank you! · ','收到了，谢谢你！ · ')+new Date(g.received).toLocaleDateString():g.arrived?tr('Gift arrived','礼物已送达'):g.stage==='preparing'?tr('In progress','准备中'):tr('On its way','礼物在路上')
}
function gifts(r){return Array.isArray(r.gifts)?r.gifts.filter(g=>g&&typeof g.id==='string'):[]}
function letterLink(card){
 const url=new URL('celebrate.html?v=9',location.href)
 url.hash=encodeURIComponent(JSON.stringify(sandbox?{...card,preview:true}:card))
 return url.href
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
 studio.innerHTML=`<button type="button" class="exit">×</button><small>ONLINE RC &nbsp; / &nbsp; ${date}</small><h2></h2>
 <form><select name="kind" aria-label="${tr('Letter type','信件类型')}"><option value="wish">${tr('Celebration letter','祝福信')}</option><option value="invite">${tr('Invitation','邀请函')}</option></select>
 <label>${tr('Opening style','打开方式')}<select name="wrap"><option value="box">${tr('3D gift box','立体礼盒')}</option><option value="letter">${tr('Classic envelope','经典信封')}</option></select></label>
 <label>${tr('To','收信人')}<input name="guest" maxlength="45" required></label>
 <label>${tr('Opening line (optional)','开头称呼（可选）')}<input name="opening" maxlength="120" placeholder="${tr('Leave blank to skip the greeting','留空则不显示称呼')}"></label>
 <label>${tr('From','署名')}<input name="host" maxlength="45" required></label>
 <label hidden>${tr('Time and meeting place','时间和地点')}<input name="where" maxlength="130"></label>
 <label>${tr('Your message','留言')}<textarea name="note" rows="4" maxlength="450" required></textarea></label>
 <div id="extras"><details><summary style="cursor:pointer">${tr('Personalize the eight scenes','自定义八个场景')}</summary><label>${tr('Photo link (optional, HTTPS)','照片链接（可选，HTTPS）')}<input name="photo" type="url" pattern="https://.+" maxlength="400"></label>
 <label>${tr('More photos (one HTTPS link per line, up to 3)','更多照片（每行一个 HTTPS 链接，最多三张）')}<textarea name="album" rows="2" maxlength="900"></textarea></label>
 <label>${tr('Three or four star messages (one per line)','三至四颗星星的祝福（每行一句）')}<textarea name="stars" rows="3" maxlength="300"></textarea></label>
 <label>${tr('Secret under the gold scratch card','刮刮卡下的惊喜')}<input name="secret" maxlength="140"></label><label>${tr('Photo captions, one per line','照片说明，每行一句')}<textarea name="captions" maxlength="360"></textarea></label>
 ${[tr('When you miss me','想我的时候'),tr('When you feel low','心情不好的时候'),tr('When sleep won’t come','睡不着的时候')].map((label,i)=>`<label>${label}<textarea maxlength="300" name="later${i}"></textarea></label>`).join('')}
 <label>${tr('Final question','最后的问题')}<input name="question" maxlength="140"></label>
 <small>${tr('Blank scenes use example text and a sunset photo. Preview all eight before sharing. Answers are only sent when the recipient shares them.','空白场景使用示例文字和晚霞照片，分享前请预览全部场景。只有收件人主动分享时才会发送回答。')}</small></details></div>
 <label>${tr('Gift','礼物')}<select name="gift"><option value="">${tr('No gift','不附礼物')}</option><option value="preparing">${tr('In progress','准备中')}</option><option value="sent">${tr('On its way','礼物在路上')}</option><option value="arrived">${tr('Already arrived','礼物已送达')}</option></select></label>
 <small>${tr('Anyone with the link can read this letter and confirm receipt. A copy stays in this browser. Gift status is public.','拥有链接的人均可阅读和确认收礼。本浏览器保存信件副本，礼物状态公开。')}</small>
 <button type="submit">${tr('Create letter','生成信件')}</button><p role="status"></p></form>`
 studio.querySelector('h2').textContent=row.name
 studio.querySelector('.exit').onclick=()=>studio.close()
 const form=studio.querySelector('form'),f=form.elements
 f.wrap.value=old?old.wrap||'letter':style
 f.photo.value=old?.photo||''
 f.album.value=(old?.album||[]).join('\n')
 f.stars.value=(old?.stars||tr(['A little more time together','A new place to explore','A hundred more reasons to laugh','One more sunset with you'],['多一些相聚的时光','一起去没去过的地方','再一起笑上好久','一起看下一场晚霞'])).join('\n')
 f.secret.value=old?.secret||tr('One dinner together. You pick the place!','送你一顿晚餐，地点你来选！')
 f.captions.value=(old?.captions||[]).join('\n')
 f.question.value=old?.question||''
 const letters=[f.later0,f.later1,f.later2]
 letters.forEach((field,i)=>field.value=old?.later?.[i]||'')
 f.wrap.onchange=()=>{
  studio.querySelector('#extras').hidden=f.album.disabled=f.stars.disabled=f.photo.disabled=f.secret.disabled=f.wrap.value!=='box'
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
  f.gift.value=current?(current.arrived?'arrived':current.stage||'sent'):old.gift||''
  f.gift.disabled=!!current?.received
  if(f.gift.value)f.gift.options[0].disabled=true
  form.querySelector('button[type=submit]').textContent=tr('Save letter','保存信件')
  form.querySelector('small').textContent=tr('Editing updates your local copy. Share the new link again. Existing links and scheduled emails keep the original text.','修改仅更新本机副本。请重新分享新链接，旧链接和已定时的邮件仍保留原文。')
 }
 f.kind.onchange()
 if(old)f.note.value=old.note
 let custom=typeof old?.greeting==='string'
 function defaultOpening(){
  const guest=f.guest.value.trim()
  return guest?greeting({guest,zh:document.documentElement.lang.startsWith('zh')}):''
 }
 f.opening.value=custom?old.greeting:defaultOpening()
 f.guest.oninput=()=>{if(!custom)f.opening.value=defaultOpening()}
 f.opening.oninput=()=>{custom=true}
 form.onsubmit=e=>{
  e.preventDefault()
  const lines=field=>field.value.split('\n').map(x=>x.trim()).filter(Boolean)
  const stars=lines(f.stars),album=lines(f.album)
  if(f.wrap.value==='box'&&((stars.length<3||stars.length>4)||album.length>3||album.some(x=>!/^https:\/\/.+/i.test(x))||!f.secret.value.trim())){
   form.querySelector('p').textContent=tr('Enter three or four wishes, up to three extra HTTPS photo links and a scratch surprise.','请填写三至四句祝福、最多三个额外的 HTTPS 照片链接和刮刮卡惊喜。')
   return
  }
  const c={wrap:f.wrap.value,...(f.wrap.value==="box"?{stars,album,captions:f.captions.value.split('\n').slice(0,4),later:letters.map(field=>field.value.trim()),question:f.question.value.trim(),photo:f.photo.value.trim(),secret:f.secret.value.trim()}:{}),id:old?.id||crypto.randomUUID(),event:row.id,name:row.name,date,zh:document.documentElement.lang.startsWith('zh'),kind:f.kind.value,host:f.host.value.trim(),guest:f.guest.value.trim(),...(custom||f.opening.value?{greeting:f.opening.value.trim()}:{}),note:f.note.value.trim(),where:f.where.required?f.where.value.trim():'',gift:f.gift.value}
  const warn=form.querySelector('p')
  if(!c.host||!c.guest||!c.note||(f.where.required&&!c.where)){warn.textContent=tr('Please complete all fields.','请填写完整。');return}
  if(e.submitter?.value==='preview'){
   window.open(letterLink({...c,preview:true}),'_blank','noopener')
   return
  }
  const giftChanged=!!c.gift&&(!old||old.gift!==c.gift)
  if(c.gift){
   const current=gifts(readDates().find(x=>x.id===row.id)||{}).find(g=>g.id===c.id)
   if(!current||(!current.received&&giftChanged)){
    write(rows=>rows.map(x=>x.id!==row.id?x:{...x,gifts:[...gifts(x).filter(g=>g.id!==c.id),{...current,id:c.id,date,stage:c.gift,arrived:c.gift==='arrived'}]}))
   }
  }
  let saved=true
  try{localStorage.setItem(recordsKey,JSON.stringify([c,...records().filter(x=>x?.id!==c.id)]))}catch{
   if(old){warn.textContent=tr('Could not save edits. Check browser storage.','无法保存更改，请检查浏览器存储空间。');return}
   saved=false
  }
  draw();share(c,saved,giftChanged?c.gift:old?null:'')
 }
 const peek=document.createElement('button')
 peek.type='submit';peek.value='preview';peek.textContent=tr('Preview before saving','保存前预览')
 form.append(peek)
 if(!studio.open)studio.showModal()
 studio.scrollTop=0
}
function schedule(actions,c,link){
 const area=document.createElement('details')
 area.style.cssText='margin:15px 0;border-top:1px solid #ddd3c5;padding-top:14px'
 area.innerHTML=`<summary style="cursor:pointer">${tr('Schedule with Gmail','使用 Gmail 定时发送')}</summary>
 <label>${tr('Send time','发送时间')}<select><option value="0">${tr('12:00 AM · Start of the date','凌晨 00:00 · 当天开始')}</option><option value="12">${tr('12:00 PM · Noon','中午 12:00')}</option></select></label>
 <label>${tr('Time zone','时区')}<select></select></label><p></p>
 <small>${tr('In Gmail, choose Schedule send → Pick date & time. Confirm it there, using the time shown for your device if Gmail uses the same time zone. Delivery may be a few minutes late. Cancel any scheduled copy before sending early.','在 Gmail 中选择定时发送 → 选择日期和时间，在那里确认。若 Gmail 与设备时区一致，请用下方本机时间。邮件可能延迟几分钟。提前发送前请先取消原定时邮件。')}</small><br>`
 actions.append(area)
 const [hour,zone]=area.querySelectorAll('select')
 const local=Intl.DateTimeFormat().resolvedOptions().timeZone
 const zones=new Set([local,'America/New_York','Asia/Shanghai','UTC',...(Intl.supportedValuesOf?.('timeZone')||[])])
 for(const name of zones)zone.add(new Option(name,name))
 const gmail=button(tr('Open Gmail draft','打开 Gmail 草稿'),()=>{
  const url=new URL('https://mail.google.com/mail/')
  url.search=new URLSearchParams({view:'cm',fs:'1',su:c.name+' · Online RC',body:(c.wrap==='box'?tr('A surprise is waiting for you','有一份惊喜等你拆开'):tr('A letter for you','给你的一封信'))+'\n\n'+link})
  window.open(url.href,'_blank','noopener,noreferrer')
 })
 area.append(gmail)
 function update(){
  const goal=Date.parse(c.date+'T'+hour.value.padStart(2,'0')+':00:00Z')
  const format=new Intl.DateTimeFormat('sv-SE',{timeZone:zone.value,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
  const wall=t=>Date.parse(format.format(t).replace(' ','T')+':00Z')
  let at=goal
  for(let i=0;i<4;i++)at+=goal-wall(at)
  gmail.disabled=at<=Date.now()||wall(at)!==goal
  area.querySelector('p').textContent=gmail.disabled?tr('This time has passed or is unavailable.','该时间已过或不可用。'):format.format(at)+' '+zone.value+' · '+tr('On your device: ','本机时间：')+new Date(at).toLocaleString()+' '+local
 }
 hour.onchange=zone.onchange=update;update()
}
function share(c,saved=true,stage=''){
 c={...c,v:5}
 studio.innerHTML='<button class="exit">×</button><small>ONLINE RC &nbsp; / &nbsp; '+tr('LETTER','信件')+'</small><h2></h2><p role="status"></p><div></div>'
 studio.querySelector('h2').textContent=c.name+' · '+c.guest
 studio.querySelector('.exit').onclick=()=>studio.close()
 const actions=studio.querySelector('div'),msg=studio.querySelector('p')
 const link=letterLink(c)
 function ready(){
  msg.textContent=saved?tr('Saved on this device. Share the link or open an email draft.','已保存到本机。可分享链接或打开邮件草稿。'):tr('Could not save a copy. Keep this link.','无法保存副本，请保留链接。')
  if(stage===null)msg.textContent=tr('Letter updated. Share the new link or replace your scheduled email.','信件已更新，请重新发送链接或替换定时邮件。')
  const paper=document.createElement('div')
  paper.style.cssText='white-space:pre-wrap;padding:18px;border:1px solid #e2d6be;background:#fffef9;border-radius:12px;line-height:1.7'
  paper.textContent=[c.date,c.where,greeting(c),c.note,'— '+c.host].filter(Boolean).join('\n\n')
  msg.before(paper)
  if(stage==='preparing'||stage==='sent'){
   const prompt=document.createElement('h3')
   prompt.textContent=(stage==='preparing'?tr('Gift in progress','礼物准备中'):tr('Gift on its way','礼物已寄出'))+tr(' · Send the letter now?',' · 现在发送信件吗？')
   msg.before(prompt)
  }
  const preview=document.createElement('a');preview.href=letterLink({...c,preview:true});preview.target='_blank';preview.rel='noopener';preview.textContent=tr('Recipient preview','收信人预览')
  const mail=document.createElement('a')
  mail.textContent=tr('Email draft','邮件草稿')
  mail.href='mailto:?subject='+encodeURIComponent(c.name+' · Online RC')+'&body='+encodeURIComponent((c.wrap==='box'?tr('A surprise is waiting for you','有一份惊喜等你拆开'):tr('A letter for you','给你的一封信'))+'\n\n'+link)
  const copy=button(tr('Copy link','复制链接'),async()=>{
    try{await navigator.clipboard.writeText(link);copy.textContent=tr('Copied!','已复制')}
    catch{const field=document.createElement('textarea');field.value=link;actions.append(field);field.select()}
  })
  if(c.gift){
   const status=button(tr('Edit gift status','修改礼物状态'),()=>{makeCard({id:c.event,name:c.name},c.date,c);studio.querySelector('[name=gift]').focus()})
   paper.after(status)
   const receipt=localReply(c)
   if(receipt)status.after(document.createTextNode(receipt))
  }
  actions.replaceChildren(button(tr('Edit letter','编辑信件'),()=>makeCard({id:c.event,name:c.name},c.date,c)),preview,copy,mail)
  studio.scrollTop=0
  if(sandbox){
   mail.remove();copy.remove()
   msg.textContent='Local preview only. Sending and live replies are disabled.'
   return
  }
  schedule(actions,c,link)
  actions.append(button(tr('Later','稍后再说'),()=>studio.close()))
  if(navigator.share)actions.append(button(tr('Share','分享'),()=>navigator.share({title:c.name,url:link}).catch(()=>{})))
 }
 if(!studio.open)studio.showModal()
 ready()
}
function localReply(c){
 try{
  const v=localStorage.getItem('rc-reply-'+c.id)
  return v==='received'?tr('Received, thank you!','收到了，谢谢你！'):v==='waiting'?tr('Not yet','还没收到'):''
 }catch{return ''}
}
function decorate(item,row,d){
 const saved=records().filter(c=>c?.event===row.id&&c.date===d)
 const panel=document.createElement('aside')
 panel.append(button(tr('Create gift box','制作惊喜礼盒'),()=>makeCard(row,d)),button(tr('Write a letter','写信'),()=>makeCard(row,d,null,'letter')))
 for(const c of saved){
  panel.append(button(tr('View letter · ','查看信件 · 致 ')+c.guest,()=>share(c)))
  if(c.gift){
   const status=button(tr('Edit gift status','修改礼物状态'),()=>{makeCard(row,d,c);studio.querySelector('[name=gift]').focus()})
   panel.append(status)
   const fallback=localReply(c)
   if(fallback||!gifts(row).some(g=>g.id===c.id)){
    const line=document.createElement('small')
    line.textContent='🎁 '+c.guest+' · '+(fallback||giftText({stage:c.gift,arrived:c.gift==='arrived'}))
    panel.append(line)
   }
  }
 }
 for(const g of gifts(row).filter(g=>g.date===d)){
  const line=document.createElement('small')
  line.textContent='🎁 '+(saved.find(c=>c.id===g.id)?.guest||'#'+g.id.slice(0,5))+' · '+giftText(g)+' '
  if(g.waiting&&!g.received)line.append(document.createTextNode(tr(' · Recipient: Not yet',' · 对方：还没收到')))
  if(!saved.some(c=>c.id===g.id)&&g.stage==='preparing'&&!g.arrived&&!g.received){
   line.append(button(tr('Mark on its way','标记为已寄出'),()=>{
    if(!write(rows=>rows.map(x=>x.id!==row.id?x:{...x,gifts:gifts(x).map(v=>v.id===g.id?{...v,stage:'sent'}:v)})))return
    const card=saved.find(c=>c.id===g.id)
    if(card)share(card,true,'sent')
    else el('[role=status]').textContent=tr('Status updated. Open the letter on the device where it was created to share it.','状态已更新，请在创建信件的设备上分享。')
   }))
  }else if(!saved.some(c=>c.id===g.id)&&!g.arrived&&!g.received)line.append(button(tr('Mark arrived','标记送达'),()=>write(rows=>rows.map(x=>x.id!==row.id?x:{...x,gifts:gifts(x).map(v=>v.id===g.id?{...v,arrived:true}:v)}))))
  panel.append(line)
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
  edit.onclick=()=>{editing=row;el('[name=holiday]').value=row.name;el('[type=date]').value=row.date;el('[type=checkbox]').checked=!!row.yearly;el('[type=submit]').textContent=tr('Save changes','保存修改');el('[data-cancel]').hidden=false;el('[name=holiday]').focus();box.scrollTop=0}
  del.onclick=()=>{if(confirm(row.yearly?tr('Delete all years and their gift tracking?','删除所有年份及礼物记录吗？'):tr('Delete this date for everyone?','为所有人删除这个日子吗？'))&&write(rowsNow=>rowsNow.filter(x=>x.id!==row.id))&&editing?.id===row.id)reset()}
  decorate(item,row,d);list.append(item)
 }
}
function reset(){editing=null;el('form').reset();el('[type=submit]').textContent=tr('+ Add date','＋ 添加日子');el('[data-cancel]').hidden=true}
function write(fn){
 try{saveChange(key,fn(readDates()));draw();el('[role=status]').textContent='';return true}
 catch{el('[role=status]').textContent=tr('Sync unavailable. Please retry.','同步不可用，请重试。');return false}
}
tab.onclick=()=>{
 box.innerHTML=`<button data-close aria-label="${tr('Close','关闭')}">×</button><h2>${tab.textContent}</h2><p>${tr('A shared calendar. Anyone with the link can view, edit or delete dates.','共享日历。拥有链接的任何人都可以查看、编辑或删除日子。')}</p>
 <form><label>${tr('Holiday or occasion','节日或纪念日')}<input name="holiday" required maxlength="80" pattern=".*\\S.*"></label>
 <label>${tr('Date','日期')}<input type="date" min="1000-01-01" max="9999-12-31" required></label>
 <label><input type="checkbox"> ${tr('Repeat yearly from this date · edits apply to all years','从此日期每年重复，修改适用于所有年份')}</label>
 <div><button type="submit"></button> <button type="button" data-cancel>${tr('Cancel','取消')}</button></div></form><p role="status"></p><section></section>`
 const demo=document.createElement('a')
 demo.href='gift-demo.html?v=9';demo.target='_blank';demo.rel='noopener'
 demo.textContent=tr('Try the interactive gift box ↗','体验互动礼盒 ↗')
 demo.style.cssText='display:block;padding:16px;background:#49162b;color:#ffedc1;border-radius:14px;margin:14px 0;text-align:center'
 el('form').before(demo)
 el('[data-close]').onclick=()=>box.close();el('[data-cancel]').onclick=reset
 el('form').onsubmit=e=>{
  e.preventDefault()
  if(editing&&!readDates().some(x=>JSON.stringify(x)===JSON.stringify(editing))){el('[role=status]').textContent=tr('This entry changed. Cancel and reopen it.','记录已更改，请取消后重新打开。');return}
  const row={...editing,id:editing?.id||crypto.randomUUID(),name:el('[name=holiday]').value.trim(),date:el('[type=date]').value,yearly:el('[type=checkbox]').checked}
  if(row.name&&write(rows=>[...rows.filter(x=>x.id!==row.id),row]))reset()
 }
 reset();draw();box.showModal()
 timer=setInterval(()=>{if(stamp!==iso(new Date())+JSON.stringify(readDates()))draw()},1000)
}
if(new URLSearchParams(location.search).has('gifts'))window.addEventListener('load',()=>tab.click())
box.onclose=()=>clearInterval(timer)
})()