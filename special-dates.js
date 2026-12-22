(()=>{
const nav=document.querySelector('header nav'),tab=document.createElement('button'),box=document.createElement('dialog')
tab.type='button';tab.id='dateTab';nav.append(tab)
box.id='specialDates';document.body.append(box)
const style=document.createElement('style')
style.textContent=`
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
function draw(){
 const today=iso(new Date()),rows=readDates()
 stamp=today+JSON.stringify(rows)
 const list=el('section');list.replaceChildren()
 if(!rows.length)list.textContent=tr('Add your first holiday above.','在上方添加第一个节日吧。')
 const sorted=rows.map(row=>({row,d:next(row,today)})).sort((a,b)=>(a.d<today)-(b.d<today)||(a.d<today?b.d.localeCompare(a.d):a.d.localeCompare(b.d)))
 for(const {row,d} of sorted){
  const item=document.createElement('article')
  item.innerHTML='<div><strong></strong><small></small></div><button></button><button></button>'
  item.querySelector('strong').textContent=row.name
  const days=Math.round((Date.parse(d)-Date.parse(today))/86400000)
  item.querySelector('small').textContent=d+' · '+(days===0?tr('Today','今天'):days<0?tr('Past','已过'):tr('In '+days+' days',days+' 天后'))+(row.yearly?tr(' · Yearly',' · 每年'):'')
  const [edit,del]=item.querySelectorAll('button')
  edit.textContent=tr('Edit','编辑');del.textContent=tr('Delete','删除')
  edit.onclick=()=>{editing=row;el('[name=holiday]').value=row.name;el('[type=date]').value=row.date;el('[type=checkbox]').checked=!!row.yearly;el('[type=submit]').textContent=tr('Save changes','保存修改');el('[data-cancel]').hidden=false;el('[name=holiday]').focus();box.scrollTop=0}
  del.onclick=()=>{if(confirm(tr('Delete this date for everyone?','为所有人删除这个日子吗？'))&&write(rowsNow=>rowsNow.filter(x=>x.id!==row.id))&&editing?.id===row.id)reset()}
  list.append(item)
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
 <label><input type="checkbox"> ${tr('Repeat every year on this date','每年同一天重复')}</label>
 <div><button type="submit"></button> <button type="button" data-cancel>${tr('Cancel','取消')}</button></div></form><p role="status"></p><section></section>`
 el('[data-close]').onclick=()=>box.close();el('[data-cancel]').onclick=reset
 el('form').onsubmit=e=>{
  e.preventDefault()
  if(editing&&!readDates().some(x=>JSON.stringify(x)===JSON.stringify(editing))){el('[role=status]').textContent=tr('This entry changed. Cancel and reopen it.','记录已更改，请取消后重新打开。');return}
  const row={id:editing?.id||crypto.randomUUID(),name:el('[name=holiday]').value.trim(),date:el('[type=date]').value,yearly:el('[type=checkbox]').checked}
  if(row.name&&write(rows=>[...rows.filter(x=>x.id!==row.id),row]))reset()
 }
 reset();draw();box.showModal()
 timer=setInterval(()=>{if(stamp!==iso(new Date())+JSON.stringify(readDates()))draw()},1000)
}
box.onclose=()=>clearInterval(timer)
})()