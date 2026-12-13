const places=[
{id:1,name:'Little Dumpling',type:'Restaurant',cuisine:'Chinese',emoji:'🥟',color:'#f4e5d4',desc:'Hand-folded dumplings and comforting classics.',dishes:'Pork & chive dumplings · Scallion pancakes · Mapo tofu',mood:'Comfort food'},
{id:2,name:'Seoul Table',type:'Restaurant',cuisine:'Korean',emoji:'🍲',color:'#f0dfd9',desc:'Sizzling bowls, bold flavors, and a little heat.',dishes:'Bibimbap · Kimchi stew · Vegetable pancakes',mood:'Bold & hearty'},
{id:3,name:'Momo Kitchen',type:'Restaurant',cuisine:'Japanese',emoji:'🍣',color:'#e4ebdd',desc:'Fresh rolls and thoughtfully crafted little plates.',dishes:'Salmon rolls · Vegetable tempura · Miso soup',mood:'Fresh favorites'},
{id:4,name:'Basil & Lime',type:'Restaurant',cuisine:'Thai',emoji:'🍜',color:'#f2e8ce',desc:'Bright herbs, coconut curries, and noodle favorites.',dishes:'Pad Thai · Green curry · Mango sticky rice',mood:'Bright & fragrant'},
{id:5,name:'Casa Verde',type:'Restaurant',cuisine:'Mexican',emoji:'🌮',color:'#e5ead4',desc:'Colorful tacos made for sharing with friends.',dishes:'Mushroom tacos · Street corn · Guacamole',mood:'Made to share'},
{id:6,name:'Pasta Club',type:'Restaurant',cuisine:'Italian',emoji:'🍝',color:'#f3e0d4',desc:'Slow afternoons and a very good bowl of pasta.',dishes:'Basil pesto pasta · Tomato spaghetti · Tiramisu',mood:'Slow & cozy'},
{id:7,name:'Sunday Sweets',type:'Dessert',cuisine:'Cakes',emoji:'🍰',color:'#eaded2',desc:'A little slice of sweetness for any afternoon.',dishes:'Chocolate cake · Strawberry cheesecake · Almond croissant',mood:'A quiet moment'},
{id:8,name:'Matcha Room',type:'Dessert',cuisine:'Matcha',emoji:'🍵',color:'#e1ead8',desc:'Earthy matcha and delicate afternoon treats.',dishes:'Matcha cake · Matcha ice cream · Strawberry mochi',mood:'Take it slow'},
{id:9,name:'Butter Days',type:'Dessert',cuisine:'Bakery',emoji:'🥐',color:'#f4e7cf',desc:'Golden pastries and a little everyday sweetness.',dishes:'Butter croissant · Cinnamon bun · Fruit tart',mood:'Freshly baked'}];
const cuisines=['Chinese','Korean','Japanese','Thai','Mexican','Italian','Indian','Vietnamese','Other'];
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let custom=[];
try{const data=JSON.parse(localStorage.getItem('bq-restaurants')||'[]');if(Array.isArray(data)){custom=data.filter(p=>p&&Number.isSafeInteger(p.id)&&p.id>9&&typeof p.name==='string'&&p.name.trim()&&cuisines.includes(p.cuisine)&&typeof p.desc==='string'&&typeof p.dishes==='string').map(p=>({id:p.id,name:p.name.slice(0,80),type:'Restaurant',cuisine:p.cuisine,desc:p.desc.slice(0,300),dishes:p.dishes.slice(0,200),emoji:'🍽️',color:'#e4ebdd',mood:'Added by you',custom:true}));places.push(...custom);}}catch{}

const $=s=>document.querySelector(s),dialog=$('#details');
const menuFor=p=>p.dishes==='No dishes added yet.'?[]:p.dishes.split(/[·,\n]/).map(s=>s.trim()).filter(Boolean);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
const validItem=i=>i&&Number.isSafeInteger(i.placeId)&&typeof i.restaurant==='string'&&typeof i.dish==='string'&&i.dish.length>0&&Number.isInteger(i.qty)&&i.qty>0&&i.qty<=99;
const raw=read('bq-orders-v1',{});
let orders=Array.isArray(raw.orders)?raw.orders.filter(o=>o&&typeof o.id==='string'&&typeof o.name==='string'&&typeof o.notes==='string'&&Array.isArray(o.items)&&o.items.length&&o.items.every(validItem)):[];
let cart=Array.isArray(raw.cart)?raw.cart.filter(validItem):[];
let orderName=typeof raw.orderName==='string'?raw.orderName:'',orderNotes=typeof raw.orderNotes==='string'?raw.orderNotes:'';
let editingId=typeof raw.editingId==='string'&&orders.some(o=>o.id===raw.editingId)?raw.editingId:null;
let section='Restaurant',category='All';
function persist(next={}){const value={orders,cart,orderName,orderNotes,editingId,...next};try{localStorage.setItem('bq-orders-v1',JSON.stringify(value));return true;}catch{$('#notice').textContent=$('#cart-message').textContent='Could not save changes. Browser storage is full or disabled. Please free space and try again.';return false;}}
function candidates(){return places.filter(p=>p.type===section);}
function filtered(){const q=$('#search').value.trim().toLowerCase();return candidates().filter(p=>(category==='All'||p.cuisine===category)&&[p.name,p.cuisine,p.desc,p.dishes].join(' ').toLowerCase().includes(q));}
function renderFilters(){const cats=['All',...new Set(section==='Restaurant'?cuisines:candidates().map(p=>p.cuisine))];if(!cats.includes(category))category='All';$('#filters').innerHTML=cats.map(c=>`<button class="filter ${category===c?'active':''}" aria-pressed="${category===c}" data-category="${c}">${c==='All'?'All categories':c}</button>`).join('');}
function render(){
 const isOrder=section==='Order',list=filtered();
 $('#section-title').textContent=section;$('#order-count').textContent=orders.length;$('#cart-count').textContent=cart.reduce((n,i)=>n+i.qty,0);
 $('#add-restaurant').hidden=section!=='Restaurant';$('#filters').hidden=isOrder;$('.search').hidden=isOrder;$('.results-line').hidden=isOrder;$('#cards').hidden=isOrder;$('#order-panel').hidden=!isOrder;$('.banner').hidden=isOrder;
 $('#result-count').textContent=list.length+' places to explore';$('#empty').hidden=isOrder||list.length>0;
 $('#cards').innerHTML=list.map(p=>`<article class="card"><button class="place-open" data-view="${p.id}" aria-label="View menu for ${escapeHTML(p.name)}"><div class="card-art" style="--tint:${p.color}"><span class="food" aria-hidden="true">${p.emoji}</span></div><div class="card-body"><span class="category">${p.cuisine}</span><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.desc)}</p><div class="card-bottom"><span>${p.mood}</span><span class="view">View menu</span></div></div></button></article>`).join('');
 $('#order-panel').innerHTML=orders.length?orders.map(o=>`<article class="order-card"><h3>${escapeHTML(o.name)}</h3><p>${o.items.reduce((n,i)=>n+i.qty,0)} dishes · Saved on this device</p><ul>${o.items.map(i=>`<li>${i.qty} × ${escapeHTML(i.dish)} <small>— ${escapeHTML(i.restaurant)}</small></li>`).join('')}</ul>${o.notes?`<p>Notes: ${escapeHTML(o.notes)}</p>`:''}<button class="filter" data-edit="${escapeHTML(o.id)}">Open & edit</button></article>`).join(''):'<div class="order-card"><h3>No orders yet</h3><p>Choose dishes from a restaurant menu, open your cart, and save your first order.</p></div>';
}
function navigate(next){section=next;category='All';$('#search').value='';document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.section===section));renderFilters();render();}
function showDetails(id){const p=places.find(p=>p.id===id);if(!p)return;const menu=menuFor(p);
 $('#detail-content').innerHTML=`<div class="detail-food" aria-hidden="true">${p.emoji}</div><p class="eyebrow">${p.cuisine} · ${p.type}</p><h2 id="menu-title">${escapeHTML(p.name)}</h2><p>${escapeHTML(p.desc)}</p><h3>Menu</h3>${menu.length?menu.map((dish,index)=>`<div class="menu-row"><span>${escapeHTML(dish)}</span><button class="filter" data-add="${p.id}" data-dish="${index}">Add to cart</button></div>`).join(''):'<p>No menu dishes yet.</p>'}<p><small>${p.custom?'Your restaurant entry.':'Fictional example restaurant and sample menu.'} Orders are plans only.</small></p><p id="menu-message" role="status"></p><button class="primary" id="menu-cart">View cart</button>`;dialog.setAttribute('aria-labelledby','menu-title');dialog.showModal();
}
function addItem(placeId,index){const p=places.find(p=>p.id===placeId),dish=p&&menuFor(p)[index];if(!dish)return;const next=cart.map(i=>({...i}));const found=next.find(i=>i.placeId===placeId&&i.dish===dish);if(found&&found.qty>=99){$('#menu-message').textContent='Maximum 99 per dish.';return;}if(found)found.qty++;else next.push({placeId,restaurant:p.name,dish,qty:1});if(!persist({cart:next})){$('#menu-message').textContent='Could not save cart. Browser storage is full or disabled.';return;}cart=next;render();$('#menu-message').textContent=dish+' added to cart.';}
function renderCart(){
 $('#cart-title').textContent=editingId?'Edit order':'Your cart';$('#save-order').textContent=editingId?'Save changes':'Save order';$('#save-order').disabled=!cart.length;$('#cancel-edit').hidden=!editingId;
 $('#order-name').value=orderName;$('#order-notes').value=orderNotes;
 $('#cart-items').innerHTML=cart.length?cart.map((i,index)=>`<div class="cart-row"><div><strong>${escapeHTML(i.dish)}</strong><small>${escapeHTML(i.restaurant)}</small></div><div class="quantity"><button data-qty="${index}" data-delta="-1" aria-label="Decrease ${escapeHTML(i.dish)}">−</button><span>${i.qty}</span><button data-qty="${index}" data-delta="1" aria-label="Increase ${escapeHTML(i.dish)}" ${i.qty>=99?'disabled':''}>+</button><button data-remove="${index}" aria-label="Remove ${escapeHTML(i.dish)}">Remove</button></div></div>`).join(''):'<p>Your cart is empty. Add dishes from a menu.</p>';
}
function openCart(){if(dialog.open)dialog.close();$('#cart-message').textContent='';renderCart();$('#cart-dialog').showModal();}
function saveOrder(){
 if(!cart.length)return false;
 const now=new Date().toISOString(),id=editingId||crypto.randomUUID(),existing=orders.find(o=>o.id===id);
 const order={id,name:orderName.trim()||'Order '+new Date().toLocaleDateString(),notes:orderNotes.trim(),items:cart.map(i=>({...i})),createdAt:existing?.createdAt||now,updatedAt:now};
 const next=editingId?orders.map(o=>o.id===id?order:o):[order,...orders];
 if(!persist({orders:next,cart:[],editingId:null,orderName:'',orderNotes:''}))return false;
 orders=next;cart=[];editingId=null;orderName='';orderNotes='';$('#cart-dialog').close();navigate('Order');$('#notice').textContent='Order saved on this device. You can open and edit it here.';return true;
}
function editOrder(id){
 const order=orders.find(o=>o.id===id);if(!order)return;
 if(editingId===id){openCart();return;}
 if(cart.length&&!confirm('Replace the current cart draft with this saved order? Saved orders will stay unchanged.'))return;
 const next=order.items.map(i=>({...i}));
 if(!persist({cart:next,editingId:id,orderName:order.name,orderNotes:order.notes}))return;
 cart=next;editingId=id;orderName=order.name;orderNotes=order.notes;openCart();
}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.section)));
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b){category=b.dataset.category;renderFilters();render();}});
$('#search').addEventListener('input',render);
$('#cards').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)showDetails(Number(b.dataset.view));});
$('#detail-content').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)addItem(Number(b.dataset.add),Number(b.dataset.dish));if(e.target.closest('#menu-cart'))openCart();});
$('#order-panel').addEventListener('click',e=>{const b=e.target.closest('[data-edit]');if(b)editOrder(b.dataset.edit);});
$('#close').addEventListener('click',()=>dialog.close());
$('#open-cart').addEventListener('click',openCart);$('#close-cart').addEventListener('click',()=>$('#cart-dialog').close());
$('#cart-items').addEventListener('click',e=>{const b=e.target.closest('[data-qty],[data-remove]');if(!b)return;const next=cart.map(i=>({...i})),idx=Number(b.dataset.qty??b.dataset.remove);if(!next[idx])return;if(b.dataset.remove!==undefined)next.splice(idx,1);else{next[idx].qty+=Number(b.dataset.delta);if(next[idx].qty<1)next.splice(idx,1);else next[idx].qty=Math.min(99,next[idx].qty);}if(persist({cart:next})){cart=next;renderCart();render();}});
for(const [selector,key] of [['#order-name','orderName'],['#order-notes','orderNotes']])$(selector).addEventListener('input',()=>{const value=$(selector).value;if(key==='orderName')orderName=value;else orderNotes=value;persist();});
$('#save-order').addEventListener('click',saveOrder);
$('#cancel-edit').addEventListener('click',()=>{if(cart.length&&!confirm('Discard your unsaved edits? The saved order will remain unchanged.'))return;if(!persist({cart:[],editingId:null,orderName:'',orderNotes:''}))return;cart=[];editingId=null;orderName='';orderNotes='';$('#cart-dialog').close();render();});
$('#surprise').addEventListener('click',()=>{const list=filtered();showDetails((list.length?list:places)[Math.floor(Math.random()*(list.length||places.length))].id);});
$('#reset').addEventListener('click',()=>{category='All';$('#search').value='';renderFilters();render();});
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

renderFilters();render();
