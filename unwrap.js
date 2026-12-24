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
 const wishes=sample(card.stars,t(['I love the way you laugh before you finish a story.','You always notice the little things.','I save the best part of my day to tell you.','Even a quiet walk feels like a date with you.'],['喜欢你故事没讲完就先笑了。','你总能注意到小细节。','每天最有意思的事，我都想留着讲给你听。','一起散步也像一场约会。']))
 const labels=t(['When you miss me','When you feel low','When sleep won’t come'],['想我的时候','心情不好的时候','睡不着的时候'])
 const notes=sample(card.later,t(['Look for the moon. If we both look up tonight, the distance between us gets a little smaller.','I’m saving you a long hug. Tell me the messy version of your day. I want to hear it all.','Picture us on a quiet train by the sea. You take the window. I’ll wake you at our stop.'],['今晚一起抬头看看月亮吧，这样我们就离得近一点了。','给你攒了一个很久很久的拥抱。今天的委屈慢慢讲给我听吧。','想象我们坐在海边的小火车上。你靠窗睡吧，到站我叫你。']))
 const photos=[card.photo,...(Array.isArray(card.album)?card.album:[])].filter(x=>typeof x==='string'&&/^https:\/\//i.test(x)).slice(0,4)
 if(!photos.length)photos.push('qxz-sunset.jpg')
 const ids=[jar,letter,film,stars,later,ticket,question,end]
 let index=-1,epoch=0,lit=new Set(),seen=new Set(),frame=0,opened=false,uncovered=false,answer='',started=false,released=false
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
 const tip=el(bar,'span')
 const next=button(bar,'pill','',()=>go(index+1))
 const heading=(small,title,accent)=>{
  el(scene,'p','kicker',small)
  if(title){
   const h=el(scene,'h2','',title)
   if(accent)el(h,'em','',' '+accent)
  }
 }
 const hint=text=>el(scene,'p','hint',text)
 const proceed=()=>{next.textContent=t('Continue  ›','继续  ›')}
 const skip=()=>{next.textContent=t('Skip  ›','跳过  ›')}
 function go(n){
  if(n<0||n>=ids.length)return
  index=n;epoch++
  progress.hidden=by.hidden=false;bar.hidden=n===7
  back.style.visibility=n?'visible':'hidden'
  tip.textContent=[1,2,3].includes(n)?t('tap to explore','轻触探索'):''
  ticks.forEach((tick,i)=>tick.classList.toggle('passed',i<=n))
  if(scene.querySelector('section'))$('article').append(scene.querySelector('section'))
  scene.className='';scene.replaceChildren();scene.onclick=null
  void scene.offsetWidth;scene.className='enter'
  proceed();ids[n]()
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
  const b=button(scene,'','',null,t('Hold and release to unwrap','长按后松开拆礼物'))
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
  const instruction=el(scene,'div'),meter=el(el(instruction,'div','meter'),'i')
  const cue=el(instruction,'p');cue.id='cue';cue.setAttribute('aria-live','polite')
  const wait=t('Press and hold the box','长按礼盒')
  cue.textContent=wait
  let start=0,ready=false,done=false
  function hold(){
   if(start||done)return
   cue.textContent=wait;start=performance.now();b.className='held'
   const advance=()=>{
    if(!start||done)return
    const ratio=Math.min((performance.now()-start)/1420,1)
    meter.style.transform='scaleX('+ratio+')'
    if(ratio<1)requestAnimationFrame(advance)
    else {ready=true;cue.textContent=t('Now release ✨','现在松开 ✨')}
   }
   advance()
  }
  function reset(){
   if(done)return
   start=0;ready=false;b.className='';cue.textContent=wait;meter.style.transform='scaleX(0)'
  }
  function release(){
   if(done)return
   if(!ready&&!still){reset();cue.textContent=t('Keep holding until the bar fills','请长按至进度条填满');return}
   done=true;b.className='depart';scene.classList.add('leaving')
   after(1750,()=>go(0))
  }
  b.onpointerdown=e=>{if(e.isPrimary&&e.button===0){b.setPointerCapture(e.pointerId);hold()}}
  b.onpointerup=e=>{if(e.isPrimary)release()}
  b.onpointercancel=b.onblur=reset
  b.oncontextmenu=e=>e.preventDefault()
  b.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();hold()}}
  b.onkeyup=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();release()}}
  b.onclick=e=>{if(e.detail===0&&!start){ready=true;release()}}
 }
 function jar(){
  heading(t('A surprise for you','为你准备的惊喜'),card.name+' · '+guest)
  const sub=hint(t('Tap the jar to free the fireflies','轻触玻璃瓶，放飞萤火虫'))
  const holder=el(scene,'div','centered')
  const glass=button(holder,'','',light,t('Release fireflies','放飞萤火虫'));glass.id='jar'
  for(let i=0;i<33;i++){
   el(glass,'i').style.cssText='left:'+(10+80*Math.random())+'%;top:'+(13+74*Math.random())+'%;animation-delay:-'+3*Math.random()+'s'
  }
  if(released)light();else skip()
  function light(){
   const version=epoch
   released=true;glass.disabled=true;glass.className='released';sub.textContent=''
   const canvas=el(scene,'canvas');canvas.id='fire'
   const ctx=canvas.getContext('2d'),w=canvas.width=740,h=canvas.height=240
   canvas.style.cssText='top:44%;height:auto;aspect-ratio:740/240'
   ctx.font='600 168px Caveat, cursive';ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(guest,w/2,110,w-48)
   const mask=ctx.getImageData(0,0,w,h).data,points=[]
   for(let y=0;y<h;y+=6)for(let x=0;x<w;x+=6){
    if(mask[(y*w+x)*4+3]>96)points.push([x,y,Math.random()*2-1,Math.random()*6])
   }
   const start=performance.now()
   function draw(now){
    if(version!==epoch)return
    const t=still?1:Math.min(1,(now-start)/2460)
    ctx.clearRect(0,0,w,h)
    ctx.shadowBlur=8;ctx.shadowColor='#ffbd36'
    for(const [x,y,k,a] of points){
     const r=Math.max(0,1-t*1.32+a*.047)
     const px=x+(370-x)*r+Math.sin(a+t*5)*180*Math.sin(r*Math.PI)
     const py=y+(330-y)*r+Math.sin(a+t)*180*Math.sin(r*Math.PI)
     ctx.fillStyle='rgba(255,225,144,'+(.72+.26*Math.sin(a+now*.004))+')'
     ctx.beginPath();ctx.arc(px,py,2.3+k,0,7);ctx.fill()
    }
    if(t<1)requestAnimationFrame(draw)
   }
   requestAnimationFrame(draw)
   after(3070,()=>{sub.textContent=t('You were on my mind today.','今天，突然很想你。');proceed()})
  }
 }
 function letter(){
  const area=el(scene,'div','centered')
  el(area,'p','kicker',t('A letter from ','来自 ')+host)
  const seal=button(area,'','',()=>{seal.classList.add('broken');seal.disabled=true;after(830,read)},t('Open letter','拆信'))
  seal.id='wax';el(seal,'b','',initial)
  el(area,'p','hint',t('Tap to open','轻触拆开'))
  function read(){
   opened=true
   area.replaceChildren()
   const paper=el(area,'div','sheet');paper.tabIndex=0
   el(paper,'div','kicker',card.name+' · '+card.date).style.color='#8b713b'
   let delay=0
   for(const line of [$('#to').textContent,...card.note.split('\n'),card.where].filter(Boolean)){
    el(paper,'p','',line).style.animationDelay=(delay++*.34)+'s'
   }
   el(paper,'p','signature','— '+host).style.animationDelay=delay*.34+'s'
  }
  if(opened)read()
 }
 function film(){
  heading(t('Our memories','我们的回忆'),t('Moments','我们的'),t('of us','时光'))
  const strip=el(scene,'div','film')
  const photo=el(strip,'img')
  photo.referrerPolicy='no-referrer'
  photo.alt=t('Memory','照片')
  const number=el(strip,'span')
  button(strip,'expand','⤢',()=>{const img=el(modal(''),'img');img.referrerPolicy='no-referrer';img.src=photo.src;img.alt=photo.alt},t('Enlarge photo','放大照片'))
  const caption=el(scene,'p','caption')
  function display(){
   photo.onerror=()=>{photo.onerror=null;photo.src='qxz-sunset.jpg';caption.textContent=t('Photo unavailable','照片暂时无法显示')}
   photo.src=photos[frame]
   number.textContent='▸ '+(frame+1)+' / '+photos.length
   caption.textContent=card.captions?.[frame]||t('A little moment worth keeping','想珍藏的瞬间')
   if(!still)photo.animate([{opacity:.1,transform:'translateX(32px)'},{opacity:1,transform:'none'}],{duration:460})
  }
  display()
  if(photos.length>1){
   const advance=()=>{frame=(frame+1)%photos.length;display()}
   button(scene,'pill',t('Next photo ›','下一张 ›'),advance)
   photo.onclick=advance;photo.style.cursor='pointer'
   let x
   photo.ontouchstart=e=>x=e.touches[0].clientX
   photo.ontouchend=e=>{if(Math.abs(x-e.changedTouches[0].clientX)>40)advance()}
  }
 }
 function stars(){
  heading(t('Things I want to tell you','想对你说的话'),t('From the','来自'),t('heart','心底'))
  const sky=el(scene,'div','constellation')
  const msg=el(scene,'p','wish',t('Touch a star to discover its message.','轻触星星，看看藏在里面的话。'));msg.setAttribute('aria-live','polite')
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
 function later(){
  heading(t('Save for later','留给未来的你'),t('Open when','在你'),t('you need me','需要我的时候'))
  hint(t('Keep this link and come back any time.','保存这个链接，随时可以回来。')).style.marginBottom='16px'
  labels.forEach((label,i)=>{
   const b=button(scene,'choice later','',()=>{
    seen.add(i);b.firstChild.textContent='✓';modal(label,notes[i])
   })
   el(b,'span','gold',seen.has(i)?'✓':'✉')
   el(b,'span','',label)
  })
 }
 function ticket(){
  heading(t('From ','来自 ')+host,t('A hidden','隐藏的'),t('surprise','惊喜'))
  const sub=hint(t('Scratch away the gold','刮开金色涂层'))
  el(scene,'div','badge',t('✦  GIFT CERTIFICATE  ✦','✦  专属礼券  ✦'))
  const box=el(scene,'div','ticket')
  el(box,'div','',card.name)
  el(box,'h2','',card.secret||t('A date for two','两个人的约会'))
  el(box,'div','','— '+host)
  if(uncovered){sub.textContent='✦';return}
  box.setAttribute('aria-hidden','true')
  const canvas=el(box,'canvas')
  const instant=button(scene,'under',t('Reveal instantly','直接揭晓'),show)
  const w=canvas.width=760,h=canvas.height=450,g=canvas.getContext('2d')
  const grad=g.createLinearGradient(0,0,w,h)
  ;['#c29531','#ffe385','#e6b449','#fff8cc','#f1ce68','#d99f33','#ffe988','#b07a19'].forEach((v,i)=>grad.addColorStop(i/7,v))
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  for(let i=0;i<60;i++){g.fillStyle='#fff9';g.fillText('✦',Math.random()*w,Math.random()*h)}
  g.lineWidth=3;g.strokeStyle='#7e501c99';g.beginPath();g.roundRect(18,18,w-36,h-36,35);g.stroke()
  g.lineWidth=2;g.strokeStyle='#fff5ba';g.beginPath();g.roundRect(25,25,w-50,h-50,29);g.stroke()
  g.fillStyle='#45240f';g.textAlign='center'
  g.font='bold 42px Georgia';g.fillText(t('A surprise for you','为你准备的惊喜'),380,220)
  g.font='25px Georgia';g.fillText(t('Scratch here','在这里刮开'),380,277)
  g.globalCompositeOperation='destination-out';g.lineWidth=90;g.lineCap='round'
  let last
  function rub(e){
   const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*w/r.width,y=(e.clientY-r.top)*h/r.height
   g.beginPath();g.moveTo(last?.x??x,last?.y??y);g.lineTo(x+.01,y);g.stroke();last={x,y}
  }
  function show(){
   canvas.remove();instant.remove();box.removeAttribute('aria-hidden')
   sub.textContent='✦';uncovered=true;box.tabIndex=-1;box.focus({preventScroll:true})
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=null;rub(e)}
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))rub(e)}
  canvas.onlostpointercapture=()=>{
   const pixels=g.getImageData(0,0,w,h).data
   let cleared=0
   for(let i=3;i<pixels.length;i+=100)if(pixels[i]<90)cleared++
   if(cleared>w*h/25*.35)show()
  }
 }
 function question(){
  skip()
  const ask=el(scene,'div','ask')
  el(ask,'p','kicker',host+t(' is asking',' 想问你'))
  el(ask,'h2','',card.question||t('Will you make another memory with me?','愿意和我一起创造新的回忆吗？'))
  const reply=value=>{answer=value;go(7)}
  for(const [cls,value] of [['choice primary',t('Yes','愿意')],['choice',t('No','不愿意')],['under',t('I’ll decide later','晚点再说')]]){
   button(ask,cls,value,()=>reply(value))
  }
 }
 function end(){
  el(scene,'div','moon','☽')
  el(scene,'p','kicker',t('With love','爱你的'))
  el(scene,'h2','sender',host)
  hint(t('Just for you, ','只为你，')+guest+t('. Keep this link to visit again.','。记得保存链接，随时回来。'))
  const panel=el(scene,'div','finale')
  const thanks=el(panel,'a','choice primary',t('Reply on WhatsApp','用 WhatsApp 回复'))
  thanks.href='https://wa.me/?text='+encodeURIComponent(t('Thank you, ','谢谢你，')+host+'! '+(answer?(card.question||t('Your question','你的问题'))+' — '+answer:'')+' — '+guest)
  thanks.rel='noreferrer noopener';thanks.target='_blank'
  button(panel,'choice',t('Your open-when letters','留给你的信'),()=>go(4))
  button(panel,'choice',t('↻  Replay','↻  重播'),()=>location.reload())
  const copy=button(panel,'choice',t('Copy link','复制链接'),async()=>{
   try{await navigator.clipboard.writeText(location.href);copy.textContent=t('Copied','已复制')}
   catch{const field=el(scene,'textarea');field.value=location.href;field.select()}
  })
  if(answer)hint(t('Your answer is private until you share it.','选择仅自己可见，分享后才会发出。'))
  if(card.gift){
   if(!started){
    started=true
    root.after($('section'))
    reveal()
   }
   scene.append($('section'))
  }
  button(scene,'under',t('Back','返回'),()=>go(6))
 }
 intro()
}