function unwrap(card,t,reveal) {
 const $=s=>document.querySelector(s)
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const {guest,host}=card
 const initial=Array.from(host)[0].toUpperCase()
 const el=(parent,tag,cls='',text='')=>{
  const e=document.createElement(tag)
  if(cls)e.className=cls
  e.textContent=text
  parent.append(e)
  return e
 }
 const button=(parent,cls,text,action,label)=>{
  const e=el(parent,'button',cls,text)
  if(action)e.onclick=action
  if(label)e.setAttribute('aria-label',label)
  return e
 }
 const sample=(xs,fallback)=>fallback.map((str,i)=>typeof xs?.[i]==='string'&&xs[i].trim()?xs[i]:str)
 const wishes=sample(card.stars,t(['I love the way you laugh before you finish a story.','You always notice the little things.','May we always laugh this easily together, for years and years.','With you, every moment can be a date.'],['喜欢你故事没讲完就先笑了。','你总能注意到小细节。','愿我们在一起时，总能轻松地笑，也能这样笑上很久很久。','和你在一起，生活里的每一刻都可以是一场约会。']))
 const surprise=card.secret||'有一份特别的礼物，悄悄为你准备好了。愿你拆开它的那一刻，笑得比我想象中还要开心。'
 const photos=[card.photo,...(Array.isArray(card.album)?card.album:[])].filter(x=>typeof x==='string'&&/^https:\/\//i.test(x)).slice(0,12)
 if(card.preview&&card.id==='sample')photos.unshift('qxz-sunset.jpg')
 if(!photos.length)photos.push('qxz-sunset.jpg')
 const ids=[jar,letter,film,stars,ticket,question,end]
 let index=-1,epoch=0,lit=new Set(),frame=0,started=false
 const after=(ms,fn)=>{
  const version=epoch
  setTimeout(()=>{if(version===epoch)fn()},still?0:ms)
 }
 document.title=t('For ','致 ')+guest+' · Online RC'
 document.body.classList.add('story')
 $('#open').hidden=true
 const bg=el(document.body,'canvas','sky-bg')
 if(!still)for(let i=0;i<8;i++){
  const orb=el(document.body,'div','glimmer')
  orb.style.cssText='left:'+100*Math.random()+'%;top:'+100*Math.random()+'%;animation-delay:-'+Math.random()*9+'s'
 }
 function sky(){
  const g=bg.getContext('2d'),w=bg.width=innerWidth*2,h=bg.height=innerHeight*2
  for(let i=0;i<Math.min(w*h/5500,950);i++){
   g.fillStyle='rgba(255,249,223,'+Math.random()*.7+')'
   g.beginPath();g.arc(Math.random()*w,Math.random()*h,Math.random()*1.65,0,7);g.fill()
  }
 }
 sky();window.addEventListener('resize',sky)
 const root=el($('main'),'div');root.id='story'
 const progress=el(root,'div');progress.id='progress'
 const ticks=ids.map(()=>el(progress,'i'))
 const by=el(root,'div');by.id='byline'
 el(by,'span','',host+'  ·  '+guest)
 el(by,'span','',card.date)
 const scene=el(root,'div');scene.id='scene';scene.tabIndex=-1
 const bar=el(root,'div','bar')
 const back=button(bar,'pill back','‹',()=>go(index-1),t('Back','上一步'))
 let changing=false
 const cue=el(bar,'span','tap-cue',t('Tap the background to continue','轻触空白处，翻到下一页'))
 const next=button(bar,'pill back','›',advance,t('Next scene','下一幕'))
 function advance(){
  if(changing||index<0||index>=ids.length-1)return
  changing=true
  if(!still)scene.animate([{opacity:1},{opacity:0,transform:'translateY(-8px)'}],{duration:330,easing:'ease-in'})
  after(320,()=>go(index+1))
 }
 let startPoint=null
 document.addEventListener('pointerdown',event=>{
  startPoint={x:event.clientX,y:event.clientY}
 })
 document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||index<0||index>=5||$('dialog[open]'))return
  if(event.target.closest('button,a,dialog,img,input,textarea,select,section,.sheet,.giftcard,.chase,.tile,.film,.wish,.paper-copy'))return
  if(window.getSelection()?.toString())return
  if(startPoint&&event.detail&&Math.hypot(startPoint.x-event.clientX,startPoint.y-event.clientY)>10)return
  if(index===2&&frame<photos.length){$('.photo-tools button:last-child').click();return}
  advance()
 })
 const heading=(small,title,accent)=>{
  el(scene,'p','kicker',small)
  if(title){
   const h=el(scene,'h2','',title)
   if(accent)el(h,'em','',' '+accent)
  }
 }
 const hint=text=>el(scene,'p','hint',text)
 let restoreSeal
 function go(n){
  if(restoreSeal){restoreSeal();restoreSeal=null}
  if(n<0||n>=ids.length)return
  changing=false
  index=n;epoch++
  progress.hidden=by.hidden=false;bar.hidden=n===ids.length-1
  back.style.visibility=n?'visible':'hidden'
  cue.hidden=n===5
  next.setAttribute('aria-label',n===5?t('Skip question','跳过问题'):t('Next scene','下一幕'))
  ticks.forEach((tick,i)=>tick.classList.toggle('passed',i<=n))
  if(scene.querySelector('section'))$('article').append(scene.querySelector('section'))
  scene.className='';scene.replaceChildren();scene.onclick=null
  void scene.offsetWidth;scene.className='enter'
  ids[n]()
  scene.focus({preventScroll:true});scene.style.outline='none';window.scrollTo(0,0)
 }
 function modal(title,text){
  const d=el(document.body,'dialog')
  button(d,'','×',()=>d.close(),t('Close','关闭'))
  el(d,'div','kicker',title).style.color='#836945'
  if(text){
   el(d,'p','',text).style.cssText='font:italic 22px/1.5 var(--serif);margin:18px 0;white-space:pre-wrap'
   el(d,'div','caption','— '+host).style.textAlign='right'
  }
  d.onclose=()=>d.remove()
  d.showModal()
  return d
 }
 function intro(){
  progress.hidden=by.hidden=bar.hidden=true
  scene.className='intro enter'
  const top=el(scene,'div')
  el(top,'p','kicker',t('A surprise for you','为你准备的惊喜'))
  el(top,'h2','',guest)
  el(top,'p','hint',host+t(' put this together just for you',' 为你精心准备'))
  const b=button(scene,'','',null,t('Tap to unwrap','轻触打开礼盒'))
  b.id='present'
  b.innerHTML=`<span class="parcel" aria-hidden="true">
    <span class="package"></span><span class="monogram"></span>
    <span class="band"></span><span class="tag"><span></span><span></span></span>
    <span class="cover"></span><span class="tie"></span>
    <svg class="bow" viewBox="0 0 200 130">
     <defs><linearGradient id="gold" x2=".2" y2="1"><stop stop-color="#ffdf98"/><stop offset=".55" stop-color="#c29b51"/><stop offset="1" stop-color="#926a2e"/></linearGradient></defs>
     <g id="loop"><path fill="url(#gold)" d="M99 55C67 46 57 21 34 17C-17 10 15 48 99 55M99 58C-51 44 1 -25 59 9Q91 25 99 58" fill-rule="evenodd"/>
      <path fill="#925f20" opacity=".8" d="M96 54C68 49 22 37 20 23C18 4 65 20 96 54"/>
      <path fill="url(#gold)" d="M98 57Q60 57 43 121L53 116L61 127Q73 73 98 57M98 56Q48 36 58 17Q77 14 98 56"/></g>
     <use href="#loop" transform="translate(200) scale(-1 1)"/>
     <rect x="93" y="48" width="14" height="22" rx="5" fill="url(#gold)"/>
    </svg><span class="flare"></span></span>`
  $('.monogram').textContent=initial
  $('.tag span').textContent=t('To ','致 ')+guest
  $('.tag span+span').textContent=t('from ','来自 ')+host
  const cue=button(scene,'pill',t('Tap to unwrap','轻触打开礼盒'),unpack)
  b.onclick=unpack
  function unpack(){
   if(b.disabled)return
   b.disabled=cue.disabled=true;cue.style.opacity=0
   b.className='held'
   after(1130,()=>{
    b.className='depart';scene.classList.add('leaving')
    after(1670,()=>go(0))
   })
  }
 }
 function jar(){
  heading(t('A surprise for you','为你准备的惊喜'),card.name+' · '+guest)
  const sub=hint(t('A little light, just for you','把微光送给你'))
  const holder=el(scene,'div','centered')
  const glass=button(holder,'','',light,t('Release fireflies','放飞萤火虫'));glass.id='jar'
  for(let i=0;i<33;i++){
   el(glass,'i').style.cssText='left:'+(10+80*Math.random())+'%;top:'+(13+74*Math.random())+'%;animation-delay:-'+3*Math.random()+'s'
  }
  after(1650,light)
  function light(){
   const version=epoch
   if(glass.disabled)return
   glass.disabled=true;glass.className='released';sub.textContent=''
   const canvas=el(scene,'canvas');canvas.id='fire'
   const ctx=canvas.getContext('2d'),w=canvas.width=740,h=canvas.height=240
   canvas.style.cssText='top:44%;height:auto;aspect-ratio:740/240'
   const start=performance.now()
   ctx.textAlign='center';ctx.textBaseline='middle'
   const patterns=[]
   for(const [text,font] of [[guest,'600 168px Caveat, cursive'],[card.fireText||'平安顺遂','bold 146px "Kaiti SC",KaiTi,"Microsoft YaHei",serif']]){
    ctx.clearRect(0,0,w,h)
    ctx.font=font;ctx.fillText(text,w/2,110,w-48)
    const mask=ctx.getImageData(0,0,w,h).data,dots=[]
    for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
     if(mask[(y*w+x)*4+3]>96)dots.push([x,y])
    }
    if(!dots.length)dots.push([370,120])
    patterns.push(dots)
   }
   const count=Math.min(1550,Math.max(...patterns.map(d=>d.length)))
   const points=Array.from({length:count},(_,i)=>{
    const [a,b]=patterns.map(d=>d[Math.floor(i*d.length/count)])
    return [a,b,Math.random()*2-1,Math.random()*6]
   })
   const ease=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(x,1)))
   function draw(now){
    if(version!==epoch)return
    const ms=still?7500:Math.max(0,now-start)
    ctx.clearRect(0,0,w,h)
    ctx.shadowBlur=6;ctx.shadowColor='#ffbd36'
    for(const [[x,y],[x2,y2],k,a] of points){
     const r=1-ease((ms-a*100)/1850)
     const m=ease((ms-4250-a*80)/1650)
     const swirl=Math.sin(m*Math.PI)
     const px=x+(370-x)*r+Math.sin(a+ms*.002)*180*Math.sin(r*Math.PI)+(x2-x)*m+100*k*swirl
     const py=y+(330-y)*r+Math.sin(a+ms*.001)*165*Math.sin(r*Math.PI)+(y2-y)*m+98*Math.sin(a)*swirl
     ctx.fillStyle='rgba(255,229,162,'+(.8+.19*Math.sin(a+now*.004))+')'
     ctx.beginPath();ctx.arc(px,py,2.15+k*.63,0,7);ctx.fill()
    }
    if(ms<6900)requestAnimationFrame(draw)
   }
   requestAnimationFrame(draw)
   canvas.setAttribute('role','img');canvas.setAttribute('aria-label',guest+' · '+(card.fireText||'平安顺遂'))
   after(4050,()=>{sub.textContent='新的一年，愿你'})
  }
 }
 function letter(){
  const area=el(scene,'div','centered')
  el(area,'p','kicker',t('A letter from ','来自 ')+host)
  const seal=$('#open')
  const open=seal.onclick
  area.append(seal)
  seal.hidden=false
  const unfold=()=>{
   if(seal.disabled)return
   seal.disabled=true;seal.classList.add('lift')
   after(780,()=>{
    seal.hidden=true;seal.disabled=false;seal.classList.remove('lift');seal.onclick=open
    $('main').prepend(seal)
    area.replaceChildren()
    const paper=el(area,'div','sheet');paper.tabIndex=0
    el(paper,'div','kicker',card.name+' · '+card.date)
    let delay=0
    for(const line of [$('#to').textContent,...card.note.split('\n'),card.where].filter(Boolean)){
     el(paper,'p','',line).style.animationDelay=(delay++*.32)+'s'
    }
    el(paper,'p','signature','— '+host).style.animationDelay=delay*.32+'s'
   })
  }
  seal.onclick=unfold
  restoreSeal=()=>{
   $('main').prepend(seal);seal.hidden=true;seal.onclick=open;seal.disabled=false;seal.classList.remove('lift')
  }
  after(1600,unfold)
 }
 function film(){
  heading(t('Our memories','我们的回忆'),t('Moments','我们的'),t('of us','时光'))
  const view=el(scene,'div','album-view')
  const tools=el(scene,'div','photo-tools')
  const prev=button(tools,'pill back','‹',()=>display(frame-1),t('Previous photo','上一张'))
  const count=el(tools,'span')
  const forward=button(tools,'pill back','›',()=>display(frame+1),t('Next photo or photo wall','下一张或照片墙'))
  function zoom(i){
   const d=modal('',null)
   const img=el(d,'img');img.referrerPolicy='no-referrer';img.alt=caption(i);img.src=photos[i]
   el(d,'p','caption',caption(i));credit(d,i)
  }
  function display(i){
   frame=Math.min(photos.length,Math.max(0,i))
   view.replaceChildren()
   prev.disabled=frame===0
   forward.disabled=frame===photos.length
   if(frame===photos.length){
    count.textContent=t('Our photo wall','我们的照片墙')
    const wall=el(view,'div','photo-wall')
    photos.forEach((url,n)=>{
     const tile=el(wall,'div','tile')
     const zoomPhoto=button(tile,'tile-picture','',()=>zoom(n))
     tile.style.animationDelay=n*.12+'s'
     const pic=el(zoomPhoto,'img')
     pic.referrerPolicy='no-referrer';pic.alt=caption(n);pic.src=url
     el(zoomPhoto,'span','',caption(n))
     credit(tile,n)
    })
    return
   }
   count.textContent=(i+1)+' / '+photos.length
   const strip=el(view,'div','film enter')
   const photo=el(strip,'img')
   const label=el(view,'p','caption',caption(i))
   photo.referrerPolicy='no-referrer';photo.alt=caption(i)
   photo.onerror=()=>{label.textContent=t('Photo unavailable','照片暂时无法显示')}
   photo.src=photos[i]
   credit(view,i)
   photo.onclick=()=>zoom(i);photo.style.cursor='zoom-in'
   button(strip,'expand','⤢',()=>zoom(i),t('Enlarge photo','放大照片'))
   let x
   photo.ontouchstart=e=>x=e.touches[0].clientX
   photo.ontouchend=e=>{
    const dx=e.changedTouches[0].clientX-x
    if(Math.abs(dx)>45){e.preventDefault();display(frame+(dx<0?1:-1))}
   }

  }
  display(0)
 }
 function caption(i){return card.captions?.[i]||t('A little moment worth keeping','想珍藏的瞬间')}
 function credit(parent,i){
  const ref=card.credits?.[i]
  if(!ref||!Array.isArray(ref))return
  const line=el(parent,'div','credit')
  for(const [label,url] of [[ref[0],ref[1]],[ref[2],ref[3]]]){
   if(!/^https:\/\/(commons.wikimedia.org|creativecommons.org)\//.test(url))continue
   const link=el(line,'a','',label);link.href=url;link.target='_blank';link.rel='noopener noreferrer'
  }
 }
 function stars(){
  heading(t('Things I want to tell you','想对你说的话'),t('From the','来自'),t('heart','心底'))
  const sky=el(scene,'div','constellation')
  const msg=el(scene,'p','wish',t('Touch a star to discover its message.','轻触星星，看看藏在里面的话。'));msg.setAttribute('aria-live','polite')
  lit.clear()
  wishes.forEach((wish,i)=>{
   const star=button(sky,lit.has(i)?'lit':'','✦',()=>{
    lit.add(i);star.className='lit';msg.textContent=wish
    if(lit.size===4&&!$('.heart')){
     const heart=el(scene,'div','heart')
     heart.setAttribute('aria-hidden','true')
     const sources=Array.from(sky.children).map(s=>s.getBoundingClientRect())
     const center=heart.getBoundingClientRect()
     for(let j=0;j<64;j++){
      const a=j*Math.PI/32,src=sources[j%4]
      const x=60*Math.sin(a)**3
      const y=-4*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))
      const dot=el(heart,'i')
      dot.style.cssText='left:'+x+'px;top:'+y+'px'
      if(!still)dot.animate([{transform:'translate('+(src.left+src.width/2-center.left-x)+'px,'+(src.top+src.height/2-center.top-y)+'px)',opacity:0},{transform:'none',opacity:1}],{duration:940,delay:j*8,fill:'both',easing:'ease-out'})
     }
    }
   },t('Star ','星星 ')+(i+1))
  })
 }
 function ticket(){
  heading(t('A gift from ','来自 ')+host,t('Just for you','只为你准备'))
  const box=el(scene,'div','giftcard')
  const ribbon=el(box,'div','ribbon')
  ribbon.setAttribute('aria-hidden','true')
  const body=el(box,'div','gift-copy')
  el(body,'div','gift-mark','✦   G I F T   C A R D   ✦')
  el(body,'h2','',t('For ','致 ')+guest)
  el(body,'p','',surprise)
  el(body,'div','gift-sig','— '+host)
 }
 function question(){
  const ask=el(scene,'div','ask')
  el(ask,'p','kicker',t('A wish from ','来自 ')+host)
  const text=card.question||'新的一年，愿我们一起成长，一起生活，把平凡的日子过成喜欢的样子。'
  const title=el(ask,'h2','',text)
  if(text==='新的一年，愿我们一起成长，一起生活，把平凡的日子过成喜欢的样子。'){
   title.className='new-year'
   title.textContent='新的一年，愿我们\n一起成长，一起生活，\n把平凡的日子\n过成喜欢的样子。'
  }
  const yes=button(ask,'choice primary',t('Yes','好呀'),()=>go(index+1))
  const field=el(ask,'div','chase')
  let moves=0,x=0,y=0,blockedUntil=0
  const no=button(field,'choice',t('No','不要'),hop)
  function hop(event){
   if(event?.type==='click'&&event.detail&&performance.now()<blockedUntil)return
   if(++moves>=7){
    no.remove()
    el(field,'span','caption enter','♡')
    yes.focus({preventScroll:true})
   }else{
    const dx=Math.max(0,(field.clientWidth-no.offsetWidth)/2-5)
    const dy=Math.max(0,(field.clientHeight-no.offsetHeight)/2-5)
    let a,b
    for(let i=0;i<35;i++){
     a=(Math.random()*2-1)*dx;b=(Math.random()*2-1)*dy
     if(Math.hypot(a-x,b-y)>Math.min(108,Math.max(dx,dy)*.78)&&Math.abs(b-y)>dy*.3)break
    }
    x=a;y=b
    no.style.transform='translate('+x+'px,'+y+'px) rotate('+((Math.random()-.5)*18)+'deg)'
    blockedUntil=performance.now()+240
   }
   yes.style.transform='scale('+Math.min(1+moves*.065,(ask.clientWidth-4)/yes.offsetWidth)+')'
  }
  no.onpointerenter=e=>{if(e.pointerType==='mouse'&&!still&&performance.now()>blockedUntil)hop(e)}
 }
 function end(){
  el(scene,'div','moon','☽')
  heading(t('From ','来自 ')+host,t('For ','致 ')+guest)
  hint(t('The end · A little piece of us to keep','故事到这里，回忆留给你。'))
  const album=el(scene,'div','finish-gallery')
  photos.forEach((src,i)=>{
   const figure=el(album,'div','finish-tile')
   const btn=button(figure,'','',()=>{
    const d=modal('',null)
    const image=el(d,'img');image.referrerPolicy='no-referrer';image.alt=caption(i);image.src=src
    el(d,'p','caption',caption(i));credit(d,i)
   })
   const img=el(btn,'img')
   img.referrerPolicy='no-referrer';img.alt=caption(i);img.src=src
   credit(figure,i)
  })
  const paper=el(scene,'div','sheet paper-copy')
  for(const line of [$('#to').textContent,card.note,card.where].filter(Boolean))el(paper,'p','',line)
  el(paper,'p','signature','— '+host)
  const actions=el(scene,'div','downloads')
  const download=button(actions,'choice primary',t('↓  Download keepsake','↓  下载纪念册'),async()=>{
   download.disabled=true
   status.textContent=t('Preparing your keepsake…','正在准备纪念册…')
   try{
    const doc=document.implementation.createHTMLDocument(card.name)
    doc.documentElement.lang=card.zh?'zh-CN':'en'
    const charset=doc.createElement('meta');charset.setAttribute('charset','utf-8');doc.head.prepend(charset)
    const viewport=el(doc.head,'meta');viewport.name='viewport';viewport.content='width=device-width,initial-scale=1'
    const meta=el(doc.head,'meta');meta.name='referrer';meta.content='no-referrer'
    el(doc.head,'style','',`body{max-width:700px;margin:6vh auto;padding:24px;background:#fffaf0;color:#202538;font:20px/1.55 Georgia;overflow-wrap:anywhere}h1,h2,header{text-align:center}header{color:#845c23}p{white-space:pre-wrap}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:16px}figure{margin:0;background:white;padding:12px;text-align:center;break-inside:avoid;font-style:italic}img{width:100%;height:auto}a{font:12px system-ui;margin:4px;color:#756242}aside{padding:16px;background:#f7edd7;text-align:center}footer{text-align:right;font-style:italic}`)
    const page=doc.body
    el(page,'header','',card.name+' · '+card.date)
    el(page,'h1','',guest)
    for(const text of [$('#to').textContent,card.note,card.where])if(text)el(page,'p','',text)
    el(page,'footer','','— '+host)
    el(page,'h2','',t('Our memories','我们的回忆'))
    const grid=el(page,'main')
    let linked=0
    const jobs=photos.map((url,i)=>{
     const fig=el(grid,'figure')
     const pic=el(fig,'img')
     pic.alt=caption(i)
     el(fig,'figcaption','',caption(i));credit(fig,i)
     return async()=>{
      try{
       const response=await fetch(url,{referrerPolicy:'no-referrer',credentials:'omit',signal:AbortSignal.timeout(6500)})
       if(!response.ok)throw Error()
       const blob=await response.blob()
       if(!['image/jpeg','image/webp','image/png','image/gif','image/avif'].includes(blob.type)||blob.size>8000000)throw Error()
       pic.src=await new Promise((resolve,reject)=>{
        const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)
       })
      }catch{linked++;pic.src=new URL(url,location.href).href}
     }
    })
    await Promise.all(jobs.map(job=>job()))
    el(page,'h2','',t('From the heart','来自心底'))
    for(const text of wishes)el(page,'p','','✦  '+text)
    el(page,'aside','',surprise)
    saveFile('<!doctype html>'+doc.documentElement.outerHTML,'text/html','Online-RC.html')
    status.textContent=linked?t('Some photos need internet access. Open the downloaded HTML in a browser.','部分照片需联网查看。请用浏览器打开下载的 HTML。'):t('Open the downloaded HTML in a browser, even offline.','下载的 HTML 可以用浏览器离线打开。')
   }catch{status.textContent=t('Could not create this file. Try downloading the letter.','纪念册生成失败，请尝试下载信件。')}
   finally{download.disabled=false}
  })
  button(actions,'choice',t('↓  Letter only (.txt)','↓  仅下载信件 (.txt)'),()=>saveFile([card.name,card.date,card.where,$('#to').textContent,card.note,'— '+host].filter(Boolean).join('\n\n'),'text/plain','Letter.txt'))
  scene.querySelector('.paper-copy').before(actions)
  const status=hint('');actions.after(status);status.setAttribute('role','status')
  if(card.gift){
   if(!started){started=true;reveal()}
   scene.append($('section'))
  }
 }
 function saveFile(content,type,name){
  const url=URL.createObjectURL(new Blob([content],{type:type+';charset=utf-8'}))
  const a=el(document.body,'a');a.href=url;a.download=name;a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
 }
 intro()
}
