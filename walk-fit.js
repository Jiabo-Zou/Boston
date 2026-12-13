(()=>{
const skip=$('#skip'),cue=$('#cue'),tools=document.createElement('div'),actions=document.createElement('div');
actions.append($('#replay'));
const measure=()=>document.body.style.setProperty('--bar',$('header').offsetHeight+'px');
measure();new ResizeObserver(measure).observe($('header'));
document.querySelectorAll('.logo').forEach(link=>link.onclick=e=>{
 e.preventDefault();$('.nav[data-section="Restaurant"]').click();$('#reset').click();scrollTo({top:0,behavior:'instant'});
});
tools.id='tools';actions.id='actions';$('#explore').prepend(tools);tools.after(actions);
tools.innerHTML='<select id="cuisine" aria-label="Cuisine"></select><select id="area" aria-label="Area"><option value="">Area</option></select><button id="clear">Reset</button>';
const slots=['.search','#budget-filter','#diet-filter','#sort-places','#add-restaurant','#open-cart','#surprise'].map(s=>{const el=$(s),slot=document.createComment(s);el.before(slot);return [el,slot]});
const fields=[['.search','Search'],['#cuisine','Cuisine'],['#area','Area'],['#budget-filter','Budget'],['#diet-filter','Dietary preference'],['#sort-places','Sort']].map(([selector,title])=>{
 const box=document.createElement('div'),label=document.createElement('label');
 label.htmlFor=selector==='.search'?'search':selector.slice(1);
 label.textContent=title;box.append(label);tools.insertBefore(box,$('#clear'));
 return [box,$(selector)];
});
function moveIn(){for(const [box,control] of fields)box.append(control);$('#search').placeholder='Search stores';

for(const id of ['#add-restaurant','#open-cart','#surprise'])actions.append($(id));
}
let active=false;
function mode(){
 if(active===(section==='Favorites'))return;
 active=!active;
 $('#dogStyle').media=active?'all':'not all';
 if(active){moveIn();area.value='';if(matchMedia('(prefers-reduced-motion: reduce)').matches)finish();else start()}
 else{
 slots.forEach(([el,slot])=>slot.after(el));
 document.body.style.height='';$('#directory').querySelectorAll('[inert]').forEach(el=>el.inert=false);$('#cards').style.transform='';
 document.querySelectorAll('#directory header,#directory .card,#empty,#order-panel').forEach(el=>{el.style.opacity='';el.style.transform=''});
 scrollTo({top:0,behavior:'instant'});
 }
}
const area=$('#area'),food=$('#cuisine');
for(const name of [...new Set(places.map(p=>p.area).filter(Boolean))].sort())area.add(new Option(name,name));
const base=filtered,previous=render;
filtered=()=>base().filter(p=>!active||!area.value||p.area===area.value);
render=()=>{
 mode();previous();if(!active)return;
 tools.hidden=section==='Order';$('#window').hidden=tools.hidden;$('#surprise').hidden=tools.hidden||!filtered().length;
 food.replaceChildren(...[...document.querySelectorAll('[data-category]')].map(b=>new Option(b.dataset.category==='All'?'Cuisine':b.dataset.category,b.dataset.category)));
 food.value=category;
 queue();
};
food.onchange=()=>{category=food.value;renderFilters();render();if(position===1)finish()};
area.onchange=()=>{render();if(position===1)finish()};
$('#clear').onclick=()=>$('#reset').click();
$('#reset').addEventListener('click',()=>{area.value='';render()});
$('.search').oninput=()=>{if(position===1)finish()};
$('#add-form').addEventListener('submit',()=>{if(!$('#add-dialog').open){area.value='';render();finish()}});
$('#replay').onclick=()=>start();
$('#cards').onfocusin=e=>{if(!active)return;if(e.target.matches(':focus-visible'))scrollTo(0,distance()+Math.max(0,e.target.closest('article').offsetTop-$('#window').clientHeight/2))};
// Cache enlarged sprite frames once rather than resampling the full sheet on each scroll.
const frames=new WeakMap();
function dogFrame(sheet,i){
 if(!frames.has(sheet))frames.set(sheet,[]);
 const cache=frames.get(sheet);
 if(cache[i])return cache[i];
 const sw=sheet.naturalWidth/4,sh=sheet.naturalHeight/2;
 const tile=document.createElement('canvas'),n=tile.width=tile.height=880;
 const ctx=tile.getContext('2d',{willReadFrequently:true});
 ctx.imageSmoothingQuality='high';
 ctx.drawImage(sheet,i%4*sw+2,Math.floor(i/4)*sh+2,sw-4,sh-4,0,0,n,n);
 // A mild unsharp mask restores edge contrast lost during enlargement.
 const sharp=ctx.getImageData(0,0,n,n);
 ctx.filter='blur(1.25px)';ctx.drawImage(tile,0,0);
 const soft=ctx.getImageData(0,0,n,n).data,data=sharp.data;
 for(let j=0;j<data.length;j+=4){
  for(let k=j;k<j+3;k++)data[k]+=Math.max(-14,Math.min(14,(data[k]-soft[k])*.8));
 }
 ctx.putImageData(sharp,0,0);
 return cache[i]=tile;
}
const portrait=new Image();portrait.onload=()=>queue();portrait.src='poodle.png';const c=$('#dogCanvas'),g=c.getContext('2d'),img=new Image(),cl=x=>Math.max(0,Math.min(1,x)),ease=x=>cl(x)**2*(3-2*cl(x));const walk=new Image();walk.onload=()=>queue();walk.src="walk.png";let raf=0,position=0;
const distance=()=>document.querySelector('#track').offsetHeight;
function finish(){if(!active)return;lastTrack=0;scrollTo(0,distance());position=1;draw()}
function start(){lastTrack=0;scrollTo(0,0);position=0;draw()}
let lastTrack=0,lastWidth=0,ratio=0,listFraction=0;
function draw(){raf=0;if(!active)return;
const track=distance(),resized=lastTrack&&(lastTrack!==track||lastWidth!==innerWidth);
const mobile=innerWidth<=760&&innerHeight>540;
const stageTop=tools.getBoundingClientRect().bottom+actions.offsetHeight+8;
const available=Math.max(1,innerHeight-stageTop);
const room=mobile?Math.min(innerWidth*.68,available*.42):0;
$('#directory').style.setProperty('--dog-room',room+'px');
const names=$('#cards'),extra=Math.max(0,names.offsetHeight-names.parentNode.clientHeight);
document.body.style.height=(track+innerHeight+extra)+'px';
if(resized)scrollTo({top:ratio*track+extra*listFraction,behavior:'instant'});
lastTrack=track;lastWidth=innerWidth;
ratio=cl(scrollY/track);listFraction=extra?cl((scrollY-track)/extra):0;
let target=ratio;position=target===0?0:position+(target-position)*.155;if(Math.abs(position-target)<.0004)position=target;else queue();let progress=position,t=progress*5.8;
const main=$('#directory'),fade=ease((t-3.52)/1.92);
skip.hidden=t>3.2;
$('#window').scrollTop=0;
names.style.transform='translateY('+(-Math.min(extra,Math.max(0,scrollY-distance())))+'px)';
for(const panel of main.querySelectorAll('#actions,#window,#empty'))panel.inert=progress<.999;
const pieces=main.querySelectorAll('#actions,.card,#empty,#order-panel');
pieces.forEach((el,i)=>{
 const f=ease((t-3.74-Math.min(i,9)*.075)/1.34);
 el.style.opacity=f;el.style.transform=fade===1&&f===1?'none':'translate3d('+((fade-1)*innerWidth*.29)+'px,'+((1-f)*10)+'px,0)';
});
cue.textContent=progress<.01?'Scroll to begin':'Keep scrolling';
cue.style.opacity=1-ease((t-3)/.4);
if(!img.naturalWidth)return;
if(!frames.has(img)&&'requestIdleCallback' in window){
 frames.set(img,[]);
 const pending=[4,5,6,7];
 function warm(){if(!active||!pending.length)return;dogFrame(img,pending.shift());requestIdleCallback(warm)}
 requestIdleCallback(warm);
}
let w=innerWidth,h=innerHeight,d=Math.min(3,devicePixelRatio);if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}g.setTransform(d,0,0,d,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.clearRect(0,0,w,h);if(progress===0)return;
const base=mobile?room:Math.min(w*.47,available*.96),size=base;
const u=cl(t/2.15),travel=u<.8?1-u/.9:(1-u)**2/.36;
const x=w/2+(w/2+base*.51)*travel+(mobile?0:w*.29)*fade;
const y=stageTop+available*.5+fade*(mobile?(room-available)*.5:0);
const step=(w/2+base*.51)*(1-travel)*8/(size*.69),k=t<2.03?Math.floor(step)%4:t<2.28?4:t<2.54?5:t<2.86?6:7;
const bounce=k<4?-.009*size*Math.sin(Math.PI*step)**2:0;
const settle=(ease((t-2.44)/.45)-ease((t-2.89)/.28))*.018*size;
function paint(frame,alpha){
 g.globalAlpha=alpha;g.drawImage(dogFrame(img,frame),x-size*.5,y-size*.5+(frame<4?size*.035:0)+bounce+settle,size,size);
}
if(t<2.03&&walk.naturalWidth){
 const phase=step%8;
 const stride=(i,alpha)=>{
 
 g.globalAlpha=alpha;
 g.drawImage(dogFrame(walk,i),x-size*.5,y-size*.465+size*.006*Math.cos(step*Math.PI/2),size,size);
 };
 stride(Math.floor(phase),1);
 stride((Math.floor(phase)+1)%8,ease((phase%1-.48)/.52));
 if(t>1.88)paint(4,ease((t-1.88)/.15));
}else{
 paint(k,1);
 for(const [edge,next] of [[2.28,5],[2.54,6],[2.86,7]])if(t<edge&&t>edge-.12)paint(next,ease((t-edge+.12)/.12));
}
if(t>=2.86&&portrait.naturalWidth){g.globalAlpha=ease((t-2.86)/.32);g.drawImage(portrait,x-size/2,y-size/2,size,size)}g.globalAlpha=1;
}
function queue(){if(!raf)raf=requestAnimationFrame(draw)}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);
skip.onclick=finish;img.onload=()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)finish();else draw()};
img.src='sit.png';
const observer=new ResizeObserver(queue);
for(const el of [$('#cards'),tools,actions,$('header')])observer.observe(el);render();draw();
})();