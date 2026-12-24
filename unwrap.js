function unwrap(card,t,reveal){
 const find=s=>document.querySelector(s),body=document.body
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 body.classList.add('wrapped')
 find('#open').hidden=find('footer').hidden=true
 const stage=document.createElement('div')
 stage.id='stage'
 find('article').before(stage)
 const faces='<i class="face"></i>'.repeat(5)
 stage.innerHTML=`<h2></h2><p></p>
 <button id="present" aria-describedby="prompt"><span class="parcel" aria-hidden="true">
 <span class="piece base">${faces}</span><span class="piece lid">${faces}
 <svg class="bow" viewBox="0 0 200 80">
 <defs><linearGradient id="satin" x2="0.25" y2="1"><stop stop-color="#fff5bf"/><stop offset=".4" stop-color="#f7bf5e"/><stop offset=".76" stop-color="#b06824"/><stop offset="1" stop-color="#ffdd84"/></linearGradient></defs>
 <g id="loop"><path fill="#9e4b18" d="M103 72Q0 91 8 39Q22 -6 103 72"/>
 <path fill="url(#satin)" d="M103 72C61 64 4 17 8 51C-9 3 52 -35 103 72"/></g>
 <use href="#loop" transform="translate(200 0) scale(-1 1)"/>
 <rect x="82" y="48" width="36" height="32" rx="10" fill="url(#satin)"/></svg>
 </span></span></button><label for="present" id="prompt"></label>`
 find('#stage h2').textContent=t('For ','致 ')+card.guest
 find('#stage p').textContent=t('A surprise from ','来自 ')+card.host+t('',' 的惊喜')
 const b=find('#present')
 b.setAttribute('aria-label',t('Unwrap gift','拆开礼物'))
 find('#prompt').textContent=t('Hold to unwrap  ·  or tap','长按或轻触拆开礼物')
 for(let i=0;i<65;i++){
  const d=document.createElement('i')
  d.className='dust'
  const size=1+Math.random()*3
  d.style.cssText='width:'+size+'px;height:'+size+'px;left:'+Math.random()*99+'%;top:'+Math.random()*99+'%;opacity:.5'
  body.append(d)
  if(!still)d.animate([{opacity:.1},{opacity:.85,transform:'translateY(-14px)'}],{duration:1800+Math.random()*2700,iterations:Infinity,direction:'alternate'})
 }
 let hold,done=false
 function cancel(){clearTimeout(hold);body.classList.remove('holding')}
 b.onpointerdown=e=>{
  if(done||e.button!==0)return
  cancel();body.classList.add('holding');hold=setTimeout(openGift,850)
 }
 b.onpointercancel=b.onpointerleave=b.onpointerup=cancel
 b.onclick=openGift
 function openGift(){
  if(done)return
  done=true;cancel();b.disabled=true;body.classList.add('opening')
  if(!still)setTimeout(()=>{
   for(let i=0;i<72;i++){
    const p=document.createElement('i')
    p.style.cssText='position:fixed;pointer-events:none;z-index:3;left:50%;top:46%;width:6px;height:11px;background:'+['#ffcf71','#ffeec7','#f36879'][i%3]
    body.append(p)
    const x=Math.random()*110-55
    p.animate([{transform:'scale(0)'},{transform:'translate('+x+'vw,-'+(12+Math.random()*36)+'vh) rotate(260deg)',offset:.38},{transform:'translate('+x+'vw,55vh) rotate(740deg)',opacity:0}],1400+Math.random()*700).onfinish=()=>p.remove()
   }
  },490)
  setTimeout(()=>{
   body.classList.remove('opening')
   jar()
  },still?0:1300)
 }
 function node(tag,text,parent=stage){
  const el=document.createElement(tag)
  if(text)el.textContent=text
  parent.append(el)
  return el
 }
 function action(label,fn,parent=stage){
  const btn=node('button',label,parent)
  btn.onclick=fn
  return btn
 }
 function scene(title){
  stage.replaceChildren()
  const heading=node('h2',title)
  heading.tabIndex=-1;heading.focus({preventScroll:true})
  window.scrollTo(0,0)
 }
 const photos=[card.photo,...(Array.isArray(card.album)?card.album:[])].filter(src=>typeof src==='string'&&(/^https:\/\//i.test(src)||src==='qxz-sunset.jpg')).slice(0,4)
 function jar(){
  scene(t('Make a wish','许一个愿吧'))
  const glass=action('',()=>{
   glass.disabled=true
   glass.classList.add('released')
   const name=find('#stage h2')
   name.textContent=card.guest
   name.classList.add('lit')
   node('p',card.name+' · '+card.date)
   action(t('Find your letter →','打开信件 →'),seal)
  })
  glass.id='jar';glass.setAttribute('aria-label',t('Release fireflies','放飞萤火虫'))
  for(let i=0;i<32;i++){
   const spark=node('i','',glass)
   spark.style.cssText='left:'+Math.random()*95+'%;top:'+Math.random()*94+'%;--x:'+(Math.random()*320-160)+'px;animation-delay:-'+Math.random()*3+'s'
  }
  node('p',t('Tap the jar to let the fireflies out','轻触玻璃瓶，放飞萤火虫'))
  glass.addEventListener('click',()=>glass.nextElementSibling.remove(),{once:true})
 }
 function seal(){
  scene(t('A letter from ','来自 ')+card.host)
  const env=action('♥',()=>{
   env.disabled=true;env.style.transform='rotateX(70deg)'
   setTimeout(()=>{
    scene(card.name)
    const paper=node('div')
    paper.id='paper'
    for(const part of [find('#to').textContent,card.note,card.where,'— '+card.host].filter(Boolean)){
     const line=node('p',part,paper)
     line.style.animationDelay=paper.children.length*.28+'s'
    }
    action(photos.length?t('See our memories →','看看回忆 →'):t('Look up →','抬头看 →'),()=>album(0))
   },still?0:350)
  })
  env.id='wax';env.setAttribute('aria-label',t('Break the seal','拆开火漆'))
  node('p',t('Tap the seal','轻触火漆'))
 }
 function album(i){
  if(i>=photos.length)return stars()
  scene(t('A moment in time','时光剪影'))
  const img=node('img')
  img.id='snapshot';img.alt=t('Memory ','回忆 ')+(i+1);img.referrerPolicy='no-referrer'
  img.onerror=()=>album(i+1);img.src=photos[i]
  node('p',(i+1)+' / '+photos.length)
  action(i+1<photos.length?t('Next photo →','下一张 →'):t('Look up →','抬头看 →'),()=>album(i+1))
 }
 function stars(){
  scene(t('Three wishes','三个心愿'))
  const sky=node('div'),hint=node('p',t('Tap each star','点亮每一颗星'))
  sky.id='sky';hint.setAttribute('aria-live','polite')
  const wishes=Array.isArray(card.stars)&&card.stars.length===3?card.stars:t(['More time together','New places to explore','More reasons to laugh'],['多一些相聚的时光','一起去没去过的地方','再一起笑上好久'])
  let count=0
  wishes.forEach((wish,i)=>{
   const star=action('✦',()=>{
    hint.textContent=wish
    if(star.classList.contains('lit'))return
    star.classList.add('lit')
    if(++count===3){
     sky.classList.add('complete')
     action(card.secret?t('One last surprise →','最后一份惊喜 →'):t('Your keepsake →','查看纪念卡 →'),card.secret?scratchCard:finish)
    }
   },sky)
   star.setAttribute('aria-label',t('Wish ','心愿 ')+(i+1))
  })
 }
 function finish(){
  stage.remove();reveal()
  const again=document.createElement('button')
  again.id='again';again.textContent=t('Replay surprise','再看一次');again.onclick=()=>location.reload()
  find('article').after(again)
 }
 function scratchCard(){
  scene(t('A little something','一份小惊喜'))
  node('p',t('Rub the gold away with your finger or mouse','用手指或鼠标刮开金色涂层'))
  const foil=document.createElement('div'),canvas=document.createElement('canvas'),btn=document.createElement('button')
  foil.id='foil';foil.textContent=card.secret;foil.setAttribute('aria-hidden','true')
  stage.append(foil,btn);foil.append(canvas)
  btn.id='uncover';btn.textContent=t('Tap to reveal instead','也可以点这里揭晓')
  function show(){canvas.remove();btn.remove();foil.removeAttribute('aria-hidden');foil.tabIndex=-1;foil.focus({preventScroll:true});find('#from').after(foil.cloneNode(true));action(t('Your keepsake →','查看纪念卡 →'),finish)}
  btn.onclick=show
  canvas.width=640;canvas.height=220
  const g=canvas.getContext('2d'),grad=g.createLinearGradient(0,0,640,180)
  ;['#bb7a27','#ffedaa','#d1a047','#ffdc86'].forEach((v,i)=>grad.addColorStop(i/3,v))
  g.fillStyle=grad;g.fillRect(0,0,640,220);g.font='italic 36px Georgia';g.textAlign='center';g.fillStyle='#542b11'
  g.fillText(t('Scratch for one more surprise','刮开，发现另一个惊喜'),320,120)
  g.globalCompositeOperation='destination-out'
  const cells=new Set()
  function scratch(e){
   const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
   if(x<0||x>=1||y<0||y>=1)return
   g.beginPath();g.arc(x*640,y*220,49,0,7);g.fill()
   cells.add(Math.floor(x*8)+8*Math.floor(y*3))
   if(cells.size>=10)show()
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);scratch(e)}
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))scratch(e)}
 }
}