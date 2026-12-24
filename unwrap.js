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
  if(event.defaultPrevented||event.button!==0||index<0||(index>=5&&!scene.classList.contains('accepted'))||$('dialog[open]'))return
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
 function go(n){
  if(n<0||n>=ids.length)return
  changing=false
  index=n;epoch++
  root.dataset.step=n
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
 // Each particle lives only for this scene. Draw in viewport coordinates so
 // the light stays on the rim even when the window changes size.
 function burst(source,celebration=false){
  if(still)return
  const version=epoch
  const canvas=el(document.body,'canvas','burst')
  canvas.setAttribute('aria-hidden','true')
  const g=canvas.getContext('2d')
  const particles=Array.from({length:celebration?210:86},(_,i)=>({
   delay:Math.random()*(celebration?.32:1.04),x:Math.random()-.5,
   speed:.52+Math.random()*.63,phase:Math.random()*6.28,size:.55+Math.random(),
   color:['#ff8792','#fff5ca','#ecd38e','#fff','#d89193'][i%5]
  }))
  const start=performance.now()
  const clamp=x=>Math.max(0,Math.min(1,x))
  function draw(now){
   const s=(now-start)/1000
   if(version!==epoch||!source.isConnected||s>(celebration?4.2:2.1)){
    canvas.remove();return
   }
   const d=Math.min(2,devicePixelRatio||1)
   const w=innerWidth,h=innerHeight
   if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
   }
   g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
   const r=source.getBoundingClientRect()
   const cx=r.x+r.width/2,cy=r.y+(celebration?r.height/2:0)
   g.save();g.translate(cx,cy)
   if(celebration){
    for(const p of particles){
     const age=s-p.delay
     if(age<=0)continue
     const f=1-Math.exp(-2.8*age)
     const x=p.x*w*1.36*f+12*Math.sin(p.phase+age*4)
     const y=h*(.124*age*age-.34*p.speed*f)+20*Math.sin(p.phase+age*2)
     g.save()
     g.globalAlpha=clamp(3.4-age)*.94
     g.translate(x,y);g.rotate(p.phase+age*p.speed*5)
     g.fillStyle=p.color;g.scale(p.size,Math.cos(age*6+p.phase))
     g.fillRect(-3,-1.8,6,3.6);g.restore()
    }
   }else{
    const k=r.width/234
    g.scale(k,k)
    const power=clamp(s*3.7)*clamp((2.05-s)*1.7)
    g.globalCompositeOperation='lighter'
    for(let i=0;i<16;i++){
     const angle=-2.1+i*.206+.23*s
     const len=(378+94*Math.cos(i*3.43))*(.73+.27*power)
     const thickness=7+(i%3)*4
     g.save();g.rotate(angle)
     const ray=g.createLinearGradient(0,0,len,0)
     ray.addColorStop(0,'#ffe39f');ray.addColorStop(.32,'#ffd47d88');ray.addColorStop(1,'#ffe09900')
     g.fillStyle=ray;g.globalAlpha=power*(.28+.13*Math.sin(i+3*s))
     g.beginPath();g.moveTo(0,0);g.lineTo(len,thickness);g.lineTo(len,-thickness);g.fill()
     g.restore()
    }
    function glow(x,y,width,height,opacity){
     g.save();g.translate(x,y);g.scale(width,height)
     const light=g.createRadialGradient(0,0,0,0,0,1)
     light.addColorStop(0,'#fffad8');light.addColorStop(.35,'#ffd87999');light.addColorStop(1,'#ffc04f00')
     g.globalAlpha=opacity*power;g.fillStyle=light;g.fillRect(-1,-1,2,2);g.restore()
    }
    glow(0,0,238,158,.29);glow(0,-10,115,50,.99);glow(0,0,152,5,1)
    for(const p of particles){
     const age=s-p.delay
     if(age<=0)continue
     const x=p.x*(85+age*160)+Math.sin(age*4+p.phase)*18
     const y=-age*328*p.speed+32*age*age
     const alpha=clamp(age*9)*clamp((1.4-age)*2)*(.67+.32*Math.sin(age*12+p.phase))
     glow(x,y,p.size*9,p.size*9,alpha*.72)
     g.globalAlpha=power*alpha;g.fillStyle='#fff3bf'
     g.beginPath();g.arc(x,y,p.size*1.7,0,7);g.fill()
    }
   }
   g.restore();requestAnimationFrame(draw)
  }
  requestAnimationFrame(draw)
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
    burst($('.package'))
    after(2200,()=>go(0))
   })
  }
 }
 function jar(){
  scene.classList.add('jar-scene')
  const title=el(scene,'div','jar-heading')
  el(title,'p','kicker',t('A surprise for you','为你准备的惊喜'))
  const words=el(title,'h2')
  if(card.id==='sample'&&card.preview){
   words.textContent='Just because I love you, '
  }else words.textContent=card.name+' · '
  el(words,'span','',guest)
  const holder=el(scene,'div','jar-holder')
  const sub=el(holder,'p','hint',t('Tap the jar to free the fireflies','轻触玻璃瓶，放飞萤火虫'))
  const glass=button(holder,'','',light,t('Release fireflies','放飞萤火虫'))
  glass.id='jar'
  for(let i=0;i<36;i++){
   el(glass,'i').style.cssText='left:'+(10+80*Math.random())+'%;top:'+(13+74*Math.random())+'%;animation-delay:-'+3*Math.random()+'s'
  }
  function light(){
   if(glass.disabled)return
   const version=epoch
   glass.disabled=true;glass.className='released'
   sub.textContent=''
   const canvas=el(holder,'canvas');canvas.id='fire'
   canvas.setAttribute('role','img');canvas.setAttribute('aria-label',guest)
   const ctx=canvas.getContext('2d'),w=canvas.width=860,h=canvas.height=260
   const start=performance.now()
   ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.font='600 165px Caveat, "Segoe Print", cursive'
   ctx.fillText(guest,w/2,h/2,w-60)
   const mask=ctx.getImageData(0,0,w,h).data
   const dots=[]
   for(let y=0;y<h;y+=5)for(let x=0;x<w;x+=5){
    if(mask[(y*w+x)*4+3]>96)dots.push([x,y])
   }
   const count=Math.min(1720,dots.length)
   const points=Array.from({length:count},(_,i)=>{
    const [x,y]=dots[Math.floor(i*dots.length/count)]
    return {x,y,a:Math.random()*6.28,dx:Math.random()*180-90,dy:Math.random()*155-55}
   })
   function draw(now){
    if(version!==epoch)return
    const ms=still?3800:Math.max(0,now-start)
    ctx.clearRect(0,0,w,h)
    ctx.shadowBlur=8;ctx.shadowColor='#ffca59'
    for(const {x,y,a,dx,dy} of points){
     const f=Math.max(0,Math.min(1,(ms-a*96)/2050))
     const u=.5-.5*Math.cos(f*Math.PI),swirl=Math.sin(f*Math.PI)
     const px=(w/2+dx)*(1-u)+x*u+swirl*Math.cos(a+u*4)*110
     const py=(h/2+dy)*(1-u)+y*u-swirl*(120+70*Math.sin(a+u*3))
     ctx.fillStyle='rgba(255,227,146,'+(.69+.29*Math.cos(a+ms*.004))+')'
     ctx.beginPath();ctx.arc(px,py,2.35+Math.sin(a)*.61,0,7);ctx.fill()
    }
    if(ms<3800)requestAnimationFrame(draw)
   }
   requestAnimationFrame(draw)
   after(2600,()=>{sub.textContent=t('You were on my mind today.','今天，突然很想你。')})
  }
 }
 function letter(){
  const area=el(scene,'div','centered letter-area')
  el(area,'p','kicker',t('A letter from ','来自 ')+host)
  const seal=button(area,'','',unfold,t('Open your letter','开启信件'))
  seal.id='wax';el(seal,'b','',initial)
  el(area,'p','hint',t('Tap the seal to open','轻触火漆，打开信件'))
  function unfold(){
   if(seal.disabled)return
   seal.disabled=true;seal.classList.add('broken')
   after(850,()=>{
    area.replaceChildren()
    const paper=el(area,'div','sheet enter');paper.tabIndex=0
    el(paper,'div','kicker',card.name+' · '+card.date)
    let delay=0
    for(const line of [$('#to').textContent,...card.note.split('\n'),card.where].filter(Boolean)){
     el(paper,'p','',line).style.animationDelay=(delay++*.32)+'s'
    }
    el(paper,'p','signature','— '+host).style.animationDelay=delay*.32+'s'
    paper.focus({preventScroll:true})
   })
  }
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
  scene.classList.add('star-scene')
  const words=el(scene,'div','star-heading')
  el(words,'p','kicker',t('Things I want to tell you','想对你说的话'))
  const title=el(words,'h2','','From the ')
  el(title,'em','','bottom of my heart')
  const sky=el(scene,'div','constellation')
  for(let i=0;i<44;i++){
   const spark=el(sky,'i','stardust')
   spark.style.cssText='left:'+Math.random()*99+'%;top:'+Math.random()*98+'%;animation-delay:-'+Math.random()*6+'s'
  }
  const msg=el(scene,'p','wish',t('Tap a star to read a wish.','轻触星星，看看藏在里面的话。'));msg.setAttribute('aria-live','polite')
  lit.clear()
  wishes.forEach((wish,i)=>{
   const star=button(sky,lit.has(i)?'lit':'','✦',()=>{
    lit.add(i);star.className='lit';msg.textContent=wish
    if(!still)msg.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:470})
    if(lit.size===4&&!$('.heart')){
     const heart=el(sky,'div','heart')
     heart.setAttribute('aria-hidden','true')
     const sources=Array.from(sky.querySelectorAll("button")).map(s=>s.getBoundingClientRect())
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
   star.style.animationDelay=(-i*.96)+'s'
   star.style.animationDuration=(3.3+i*.44)+'s'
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
  const yes=button(ask,'choice primary',t('Yes','好呀'),celebrate)
  function celebrate(){
   scene.classList.add('accepted')
   ask.replaceChildren()
   const heart=el(ask,'div','yes-heart','♥')
   heart.setAttribute('aria-hidden','true')
   el(ask,'p','hint',title.textContent)
   const response=el(ask,'div','yes-response')
   response.setAttribute('role','status')
   el(response,'h2','','You said yes!')
   el(response,'p','',t('I’m so happy you said yes. I love you, ','听到你说「好呀」，我真的好开心。\n爱你，')+guest+' ♥')
   const finish=button(ask,'choice primary',t('See our keepsake ›','查看我们的纪念册 ›'),advance)
   finish.focus({preventScroll:true})
   next.setAttribute('aria-label',t('Finish','完成'))
   cue.hidden=false
   burst(heart,true)
  }
  const field=el(ask,'div','chase')
  let moves=0,x=0,y=0,blockedUntil=0
  const replies=['Really?', 'Are you sure?', 'Think again?', 'Catch me!', 'Almost!', 'One last try?']
  const no=button(field,'choice',t('No','不要'),hop)
  no.setAttribute('aria-live','polite')
  function hop(event){
   if(event?.type==='click'&&event.detail&&performance.now()<blockedUntil)return
   if(++moves>replies.length){
    no.remove()
    el(field,'span','caption enter','♡')
    yes.focus({preventScroll:true})
   }else{
    no.textContent=replies[moves-1]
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
