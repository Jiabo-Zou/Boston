const Travel=(()=>{
const boston={name:'Boston',code:'US',key:'Boston',point:[-71.064,42.355]},gz={name:'Guangzhou',code:'CN',key:'Guangzhou',point:[113.324,23.118]};
let current=boston,manual=false,all=false,sequence=0;
const by=id=>document.getElementById(id),dialog=by('cities'),msg=by('cityMessage');
try{const last=JSON.parse(localStorage.getItem('qxz-travel'));if(last?.point?.length===2&&last.point.every(Number.isFinite)&&typeof last.name==='string'&&typeof last.key==='string'){current=last;manual=!!last.manual}}catch{}
function labels(){
 const name=current.name;
 for(const k of ['cityIntro','cityButton'])by(k).textContent='⌖ '+name;
 by('storeCity').textContent=name;
 by('scopeCity').options[0].textContent=name+' only';by('scopeCity').value=all?'all':'city';
 document.querySelector('#arrival b').textContent=name;
 document.querySelector('#arrival b').style.fontSize=Math.min(16,93/Math.max(1,name.length*.7))+'vw';
 document.querySelector('#mapIntro small').textContent='Scroll to '+name+' ↓';
 by('scenes').setAttribute('aria-label',name+' photography');
 by('cityHint').textContent='Search '+name+' · '+(current.code==='CN'?'2':'3')+' letters';
}
function choose(place,pinned=true){
 sequence++;manual=pinned;current=place;all=false;
 try{localStorage.setItem('qxz-travel',JSON.stringify({...place,manual}))}catch{}
 labels();dialog.close();window.dispatchEvent(new Event('qxz-city'));
}
async function lookup(path,params){
 const u=new URL('https://photon.komoot.io/'+path);
 u.search=new URLSearchParams({...params,lang:'en'});
 const r=await fetch(u,{signal:AbortSignal.timeout(9000),referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error();return (await r.json()).features;
}
function placeOf(f){
 const p=f.properties,point=f.geometry.coordinates;
 if(!p.name||!point.every(Number.isFinite))return;
 if(Math.abs(point[0]-113.3)<.35&&Math.abs(point[1]-23.13)<.25&&/Guangzhou|广州/i.test(p.name))return gz;
 if(Math.abs(point[0]+71.06)<.1&&Math.abs(point[1]-42.36)<.1)return boston;
 return {name:p.name,point,key:p.osm_type+p.osm_id,code:p.countrycode}
}
function near(lon,lat,p,r){return Math.hypot((p.point[0]-lon)*Math.cos(lat*Math.PI/180),p.point[1]-lat)*111<r}
async function detect(){
 const token=++sequence;
 msg.textContent='Finding your city…';
 try{
 const pos=await new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{timeout:10000,maximumAge:120000}));
 if(token!==sequence)return;
 const lat=+pos.coords.latitude.toFixed(2),lon=+pos.coords.longitude.toFixed(2);
 let city=near(lon,lat,boston,25)?boston:near(lon,lat,gz,28)?gz:null;
 if(!city){
 const f=(await lookup('reverse',{lat,lon}))[0]?.properties;
 const q=f?.city||f?.town||f?.locality||f?.county;
 if(!q)throw Error();
 if(f.countrycode==='CN'&&/Guangzhou|广州/i.test(q))city=gz;
 else{
 const hits=await lookup('api/',{q,lat,lon,layer:'city',limit:5});
 city=hits.map(placeOf).find(p=>p&&near(lon,lat,p,60));
 if(!city)throw Error()
 }
 }
 if(token===sequence)choose(city,false)
 }catch{if(token===sequence){msg.textContent='Location unavailable. Select a city or search by name.';if(!dialog.open)by('cityIntro').textContent='⌖ '+current.name+' · Change city'}}
}
function open(){
 by('cityQuery').value='';by('cityHits').replaceChildren();msg.textContent='';dialog.showModal()
}
by('cityIntro').onclick=by('cityButton').onclick=open;
by('autoCity').onclick=detect;by('locateHere').onclick=()=>{open();detect()};
by('pickBoston').onclick=()=>choose(boston);
by('pickGZ').onclick=()=>choose(gz);
by('closeCity').onclick=()=>dialog.close();
dialog.onclose=()=>sequence++;
by('cityForm').onsubmit=async e=>{
 e.preventDefault();const q=by('cityQuery').value.trim(),token=++sequence;
 const list=by('cityHits');list.replaceChildren();msg.textContent='Searching…';
 try{
 const hits=await lookup('api/',{q,layer:'city',limit:6});
 if(token!==sequence)return;
 for(const f of hits){const c=placeOf(f);if(!c)continue;
 const b=document.createElement('button');b.type='button';b.className='filter';
 b.textContent=[c.name,f.properties.state,f.properties.country].filter(Boolean).join(', ');
 b.onclick=()=>choose(c);list.append(b)}
 msg.textContent=list.childElementCount?'':'No city found. Try a nearby city.'
 }catch{if(token===sequence)msg.textContent='City search unavailable. Try again later.'}
};
by('scopeCity').onchange=()=>{all=by('scopeCity').value==='all';window.dispatchEvent(new Event('qxz-scope'))};
document.addEventListener("DOMContentLoaded",labels);
document.addEventListener('DOMContentLoaded',async()=>{try{if(!manual&&navigator.permissions&&(await navigator.permissions.query({name:'geolocation'})).state==='granted'&&!manual)detect()}catch{}});
return {get city(){return current},get all(){return all},matches:p=>all||(p.cityKey||'Boston')===current.key,labels,
 params(q){const [lon,lat]=current.point;return {q,lat,lon,bbox:current.key==='Boston'?'-71.6,42,-70.5,42.8':[Math.max(-180,lon-.45),Math.max(-90,lat-.33),Math.min(180,lon+.45),Math.min(90,lat+.33)].join(','),limit:25,...(current.code==='CN'?{}:{lang:'en'})}}}
})();