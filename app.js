const places=[
{id:1,name:'Little Dumpling',type:'Restaurant',cuisine:'Chinese',emoji:'🥟',color:'#f4e5d4',desc:'Hand-folded dumplings and comforting classics.',dishes:'Pork & chive dumplings · Scallion pancakes · Mapo tofu',mood:'Comfort food'},
{id:2,name:'Seoul Table',type:'Restaurant',cuisine:'Korean',emoji:'🍲',color:'#f0dfd9',desc:'Sizzling bowls, bold flavors, and a little heat.',dishes:'Bibimbap · Kimchi stew · Vegetable pancakes',mood:'Bold & hearty'},
{id:3,name:'Momo Kitchen',type:'Restaurant',cuisine:'Japanese',emoji:'🍣',color:'#e4ebdd',desc:'Fresh rolls and thoughtfully crafted little plates.',dishes:'Salmon rolls · Vegetable tempura · Miso soup',mood:'Fresh favorites'},
{id:4,name:'Basil & Lime',type:'Restaurant',cuisine:'Thai',emoji:'🍜',color:'#f2e8ce',desc:'Bright herbs, coconut curries, and noodle favorites.',dishes:'Pad Thai · Green curry · Mango sticky rice',mood:'Bright & fragrant'},
{id:5,name:'Casa Verde',type:'Restaurant',cuisine:'Mexican',emoji:'🌮',color:'#e5ead4',desc:'Colorful tacos made for sharing with friends.',dishes:'Mushroom tacos · Street corn · Guacamole',mood:'Made to share'},
{id:6,name:'Pasta Club',type:'Restaurant',cuisine:'Italian',emoji:'🍝',color:'#f3e0d4',desc:'Slow afternoons and a very good bowl of pasta.',dishes:'Basil pesto pasta · Tomato spaghetti · Tiramisu',mood:'Slow & cozy'},
{id:7,name:'Sunday Coffee',type:'Cafés',cuisine:'Coffee',emoji:'☕',color:'#eaded2',desc:'Your quiet corner for a coffee and a good book.',dishes:'Flat white · Cold brew · Almond croissant',mood:'A quiet moment'},
{id:8,name:'Matcha Room',type:'Cafés',cuisine:'Tea',emoji:'🍵',color:'#e1ead8',desc:'Earthy matcha and delicate afternoon treats.',dishes:'Matcha latte · Hojicha · Strawberry mochi',mood:'Take it slow'},
{id:9,name:'Butter Days',type:'Cafés',cuisine:'Bakery',emoji:'🥐',color:'#f4e7cf',desc:'Golden pastries and a little everyday sweetness.',dishes:'Butter croissant · Cinnamon bun · Espresso',mood:'Freshly baked'}];
const cuisines=['Chinese','Korean','Japanese','Thai','Mexican','Italian','Indian','Vietnamese','Other'];
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let custom=[];
try{const data=JSON.parse(localStorage.getItem('bq-restaurants')||'[]');if(Array.isArray(data)){custom=data.filter(p=>p&&Number.isSafeInteger(p.id)&&p.id>9&&typeof p.name==='string'&&p.name.trim()&&cuisines.includes(p.cuisine)&&typeof p.desc==='string'&&typeof p.dishes==='string').map(p=>({id:p.id,name:p.name.slice(0,80),type:'Restaurant',cuisine:p.cuisine,desc:p.desc.slice(0,300),dishes:p.dishes.slice(0,200),emoji:'🍽️',color:'#e4ebdd',mood:'Added by you',custom:true}));places.push(...custom);}}catch{}
let section='Restaurant',category='All',saved=[];try{const value=JSON.parse(localStorage.getItem('around-saved')||'[]');if(Array.isArray(value))saved=value.filter(id=>places.some(p=>p.id===id));}catch{}
const $=s=>document.querySelector(s),dialog=$('#details');
function candidates(){return places.filter(p=>(section==='Saved'?saved.includes(p.id):p.type===section));}
function filtered(){const q=$('#search').value.trim().toLowerCase();return candidates().filter(p=>(category==='All'||p.cuisine===category)&&[p.name,p.cuisine,p.desc,p.dishes].join(' ').toLowerCase().includes(q));}
function renderFilters(){const cats=['All',...new Set(section==='Restaurant'?cuisines:candidates().map(p=>p.cuisine))];if(!cats.includes(category))category='All';$('#filters').innerHTML=cats.map(c=>`<button class="filter ${category===c?'active':''}" aria-pressed="${category===c}" data-category="${c}">${c==='All'?'All '+(section==='Restaurant'?'cuisines':'places'):c}</button>`).join('');}
function render(){$('#add-restaurant').hidden=section!=='Restaurant';const list=filtered();$('#saved-count').textContent=saved.length;$('#section-title').textContent=section;$('#result-count').textContent=`${list.length} ${list.length===1?'place':'places'} to explore`;$('#empty').hidden=list.length>0;$('#cards').innerHTML=list.map(p=>`<article class="card"><div class="card-art" style="--tint:${p.color}"><span class="food" aria-hidden="true">${p.emoji}</span><button class="save" data-save="${p.id}" aria-label="${saved.includes(p.id)?'Unsave':'Save'} ${escapeHTML(p.name)}" aria-pressed="${saved.includes(p.id)}">${saved.includes(p.id)?'♥':'♡'}</button></div><div class="card-body"><span class="category">${p.cuisine}</span><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.desc)}</p><div class="card-bottom"><span>${p.mood}</span><button class="view" data-view="${p.id}">Explore</button></div></div></article>`).join('');}
function showDetails(id){const p=places.find(p=>p.id===id);$('#detail-content').innerHTML=`<div class="detail-food" aria-hidden="true">${p.emoji}</div><p class="eyebrow">${p.cuisine} · ${p.type}</p><h2>${escapeHTML(p.name)}</h2><p>${escapeHTML(p.desc)}</p><h3>${p.custom?'Favorite dishes':'On the sample menu'}</h3><p>${escapeHTML(p.dishes)}</p><p><small>${p.custom?'Added by you. Stored only in this browser.':'This is a fictional example place, created to demonstrate the website.'}</small></p>`;dialog.showModal();}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>{section=b.dataset.section;category='All';$('#search').value='';document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n===b));renderFilters();render();}));
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b){category=b.dataset.category;renderFilters();render();}});
$('#search').addEventListener('input',render);
$('#cards').addEventListener('click',e=>{const save=e.target.closest('[data-save]'),view=e.target.closest('[data-view]');if(save){const id=Number(save.dataset.save);saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];try{localStorage.setItem('around-saved',JSON.stringify(saved));}catch{}renderFilters();render();}if(view)showDetails(Number(view.dataset.view));});
$('#close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
$('#surprise').addEventListener('click',()=>{const list=filtered();showDetails((list.length?list:places)[Math.floor(Math.random()*(list.length||places.length))].id);});
$('#reset').addEventListener('click',()=>{category='All';$('#search').value='';renderFilters();render();});renderFilters();render();

const addDialog=$('#add-dialog');
$('#add-restaurant').addEventListener('click',()=>{
 $('#add-form').reset();$('#form-error').textContent='';
 $('#new-cuisine').value=cuisines.includes(category)?category:'Chinese';
 addDialog.showModal();$('#new-name').focus();
});
$('#cancel-add').addEventListener('click',()=>addDialog.close());
$('#add-form').addEventListener('submit',event=>{
 event.preventDefault();
 const name=$('#new-name').value.trim(),cuisine=$('#new-cuisine').value;
 if(!name){$('#form-error').textContent='Please enter a restaurant name.';$('#new-name').focus();return;}
 if(!cuisines.includes(cuisine))return;
 const entry={id:Math.max(Date.now(),...places.map(p=>p.id+1)),name,type:'Restaurant',cuisine,desc:$('#new-description').value.trim()||'Your new restaurant discovery.',dishes:$('#new-dishes').value.trim()||'No dishes added yet.',emoji:'🍽️',color:'#e4ebdd',mood:'Added by you',custom:true};
 try{localStorage.setItem('bq-restaurants',JSON.stringify([...custom,entry]));}
 catch{$('#form-error').textContent='Unable to save. Your browser storage may be full or disabled. Enable storage or free up space and try again.';return;}
 custom.push(entry);places.push(entry);category=cuisine;$('#search').value='';renderFilters();render();addDialog.close();$('#notice').textContent=name+' added to '+cuisine+'. Saved on this device.';
});
