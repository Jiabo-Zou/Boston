const storePhotos=["https://s3-media0.fl.yelpcdn.com/bphoto/WA986XLM8YrRpeQuRjn4KQ/l.jpg","https://images.squarespace-cdn.com/content/v1/65046e322780fe6b9a951741/692f47c4-d2e7-40f9-a14e-040deedc3615/Yakitori_Exterior-1.jpg","https://www.thefoodlens.com/uploads/2019/03/YUME-GA-ARUKARA_THE-FOOD-LENS_BRIAN-SAMUELS-PHOTOGRAPHY_MARCH-2019-0450-copy-2048x842.jpg","https://res.cloudinary.com/the-infatuation/image/upload/c_scale%2Cw_1200%2Cq_auto%2Cf_auto/images/somenya.boston_1694022063_3186010446666391748_50683502784_vsgmsh","https://images.squarespace-cdn.com/content/v1/65f3450767eac353fd26fca1/bcd91b42-4c35-467a-9404-95661239659b/Miraku%2BBoston%2BFront.jpg","https://pub-ba1a74be17d7442a9f2541946eb9510e.r2.dev/shops/cf1c3475-7240-457b-8283-30d4d05f6d84/0.jpg","https://pub-ba1a74be17d7442a9f2541946eb9510e.r2.dev/shops/43296343-f42a-4566-bb3a-d9bc04e21912/4.jpg","https://www.hiddenboston.com/images/CafePolonia.jpg","https://media-cdn.tripadvisor.com/media/photo-s/29/1f/8a/2f/the-facade-of-bar-vlaha.jpg","https://bomag.o0bc.com/wp-content/uploads/sites/2/2025/12/moona-central-rachel-leah-blumenthal-18-900px.jpg"];
function photoURL(value){try{const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?url.href:''}catch{return ''}}
function storeImage(p,detail=false){
 const src=photoURL(p.photo)||storePhotos[p.id-101];
 const fallback=detail?'detail-food':'food';
 return '<span class="'+fallback+'" aria-hidden="true">'+p.emoji+'</span>'+(src?'<img class="store-photo" referrerpolicy="no-referrer" alt="" loading="lazy" src="'+escapeHTML(src)+'" onerror="this.remove()">':'');
}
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
const boston=[["Futago Udon","Fenway","508–512 Park Dr, Boston, MA","20–35","Sweet beef udon and rich sea urchin cream noodles.","Sukiyaki udon|Uni cream udon|Ankake udon",[2500],"https://www.ubereats.com/store/futago-udon/53Nz6iq6RUaLwSGr92Byfw","Delivery listing"],["Yakitori Totto","Assembly Row","455 Foley St, Somerville, MA","30–50","Japanese grilled skewers and chicken rice bowls.","Negi tori don|Oyako don|Una-ju|Chicken thigh skewer|Chicken skin skewer|Tsukune",[1500,1500,2900],"https://static1.squarespace.com/static/65046e322780fe6b9a951741/t/67f7d9ae6b545e71e84ae086/1744296442170/Sommerville%2BYakitorri%2BTotto%2BConsolidated%2BMenu%2B2025.pdf","Published menu"],["Yume Ga Arukara","Porter Square","1815 Massachusetts Ave, Cambridge, MA","15–25","Handmade udon with sweet beef, served cold or hot.","Cold niku udon|Spicy cold niku udon|Hot niku udon",[],"https://www.yumegaarukara.com/","Check Porter Square prices"],["Somenya","Chinatown","23 Hudson St, Boston, MA","20–35","Japanese soba and udon with seafood and curry.","Beef curry udon|Spicy snow crab soba|Takoyaki|Scallop sashimi",[2000,2500,1000,1300],"https://boston.eater.com/dining-report/123801/somenya-review-boston-japanese-restaurant-udon-soba","Eater Boston review"],["Miraku Boston","Brookline","9 Babcock St, Brookline, MA","20–30","Hokkaido ramen with a kelp-based broth.","Yaki shoyu ramen|Roasted sesame miso ramen",[1700,1900],"https://menutoeat.com/miraku-boston/","Menu listing"],["Seoul Soulongtang","Allston","1245 Commonwealth Ave, Allston, MA","20–35","Korean ox bone soup, beef short rib soup and savory pancakes.","Soulongtang|Kalbitang|Seafood pancake",[1895,1995],"https://www.doordash.com/store/seoul-soulongtang-32410647/","Delivery listing"],["Carmelina’s","North End","307 Hanover St, Boston, MA","35–60","Sicilian pasta, seafood and slow-cooked meat sauces.","Sunday Macaroni|Frutti di Mare|Fried calamari|Baked meatballs",[4000,3800,1800,1500],"https://www.carmelinasboston.com/menu","Restaurant menu"]];
boston.push(...[["Café Polonia","South Boston","611 Dorchester Ave, Boston, MA","25–40","Polish comfort food, including potato and cheese pierogi and cabbage rolls.","Potato and cheese pierogi|Stuffed cabbage|Meat pierogi|Potato pancakes",[1800,1800,2200,1600],"https://cafepolonia.com/menu/","Restaurant menu"],["Bar Vlaha","Brookline","1653 Beacon St, Brookline, MA","45–75","Greek mountain cooking with lamb chops, oyster mushrooms and fried cheese.","Lamb chops|Manitaria (oyster mushrooms)|Saganaki (fried cheese)",[6200,1800,1800],"https://www.barvlaha.com/dinner/","Dinner menu"],["Moona","Cambridge","750 Main St, Cambridge, MA","35–60","Lebanese-inspired Eastern Mediterranean mezze. Try grilled chicken with garlic sauce or honeyed feta fritters.","Grilled chicken shish tawouk (Central)|Muhammara (Central)|Fattoush (Central)|Feta fritters (Inman)",[2400,1400,1700,1400],"https://moonarestaurant.com/menu","Central Square menu"]]);
places.unshift(...boston.map(([name,area,address,range,desc,menu,prices,url,source],i)=>({
 id:101+i,type:'Restaurant',name,area,address,range,desc,dishes:menu.split('|').join(' · '),prices,url,source,
 cuisine:i<5?'Japanese':i===5?'Korean':['Italian','Polish','Greek','Lebanese'][i-6],emoji:['🍜','🍢','🍜','🥢','🍜','🍲','🍝','🥟','🍖','🍗'][i],color:['#f4e5d4','#f0dfd9','#e4ebdd'][i%3],mood:area
})));
const cuisines=['Chinese','Korean','Japanese','Thai','Mexican','Italian','Indian','Vietnamese','Polish','Greek','Lebanese','Other'];
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const originals=new Map(places.map(p=>[p.id,{...p}]));
const categoriesFor=type=>type==='Dessert'?['Cakes','Matcha','Bakery','Ice cream','Bubble tea','Café','Other']:cuisines;
const placeLabel=type=>type==='Dessert'?'dessert shop':'restaurant';
let custom=[];
const $=s=>document.querySelector(s),dialog=$('#details');
const menuFor=p=>validRows(p)?.map(r=>r.name)??legacyMenu(p);
function legacyMenu(p){return p.dishes==='No dishes added yet.'?[]:p.dishes.split(/[·,，、\n]/).map(s=>s.trim()).filter(Boolean);}
const read=(key,fallback)=>{try{return JSON.parse(QSync.getItem(key))??fallback;}catch{return fallback;}};
const validItem=i=>i&&Number.isSafeInteger(i.placeId)&&typeof i.restaurant==='string'&&(i.storeOnly===true||typeof i.dish==='string'&&i.dish.length>0)&&Number.isInteger(i.qty)&&i.qty>0&&i.qty<=99;
let orders,cart,orderName,orderNotes,editingId;
function reloadOrders(){
const raw=read('bq-orders-v1',{});
orders=Array.isArray(raw.orders)?raw.orders.filter(o=>o&&typeof o.id==='string'&&typeof o.name==='string'&&typeof o.notes==='string'&&Array.isArray(o.items)&&o.items.length&&o.items.every(validItem)):[];
cart=Array.isArray(raw.cart)?raw.cart.filter(validItem):[];
orderName=typeof raw.orderName==='string'?raw.orderName:'',orderNotes=typeof raw.orderNotes==='string'?raw.orderNotes:'';
editingId=typeof raw.editingId==='string'&&orders.some(o=>o.id===raw.editingId)?raw.editingId:null;

}
reloadOrders();
let section='Restaurant',category='All';
function persist(next={}){const value={orders,cart,orderName,orderNotes,editingId,...next};try{QSync.setItem('bq-orders-v1',JSON.stringify(value));return true;}catch{$('#notice').textContent=$('#cart-message').textContent='Could not save changes. Check the public sync status and try again.';return false;}}
function candidates(){return places.filter(p=>p.type===section&&Travel.matches(p));}
function baseFiltered(){const q=$('#search').value.trim().toLowerCase();return candidates().filter(p=>(category==='All'||p.cuisine===category)&&[p.name,p.cuisine,p.desc,p.dishes,p.area,p.address,p.branch?.address,...[p.cuisine,p.desc,...menuFor(p)].map(s=>window.qxzText?.(s)||s)].join(' ').toLowerCase().includes(q));}
function renderFilters(){const cats=['All',...new Set(section==='Restaurant'?cuisines:candidates().map(p=>p.cuisine))];if(!cats.includes(category))category='All';$('#filters').innerHTML=cats.map(c=>`<button class="filter ${category===c?'active':''}" aria-pressed="${category===c}" data-category="${c}">${c==='All'?'All categories':c}</button>`).join('');}
function render(){
 $('#cityBar').style.display=['Restaurant','Dessert'].includes(section)?'flex':'none';
 $('#mine').hidden=section==='Order';
 $('#mine').textContent=$('#mine-title').textContent='My '+placeLabel(section)+'s';
 $('#add-restaurant').textContent='+ Add '+placeLabel(section);
 const isOrder=section==='Order',list=filtered();
 $('#section-title').textContent=section;$('#order-count').textContent=orders.length;$('#cart-count').textContent=cart.reduce((n,i)=>n+i.qty,0);
 $('#add-restaurant').hidden=isOrder;$('#filters').hidden=isOrder;$('#discovery-controls').hidden=isOrder;$('.search').hidden=isOrder;$('.results-line').hidden=isOrder;$('#cards').hidden=isOrder;$('#order-panel').hidden=!isOrder;$('.banner').hidden=isOrder;
 $('#result-count').textContent=list.length+' places to explore';$('#empty').hidden=isOrder||list.length>0;
 $('#cards').innerHTML=list.map(p=>`<article class="card"><button class="place-open" data-view="${p.id}" aria-label="View menu for ${escapeHTML(p.name)}"><div class="card-art" style="--tint:${p.color}">${storeImage(p)}</div><div class="card-body"><span class="category">${p.cuisine}</span><h3>${escapeHTML(p.name)}</h3>${p.address?`<strong>Est. ${p.range} per person</strong>`:p.branch?.address?`<small>${escapeHTML(p.branch.address)}</small>`:""}<p>${escapeHTML(p.desc)}</p><div class="card-bottom"><span>${escapeHTML(p.cityName||p.mood)}</span><span class="view">View menu</span></div></div></button>${managePlace(p)}</article>`).join('');
 $('#order-panel').innerHTML=orders.length?orders.map(o=>`<article class="order-card"><h3>${escapeHTML(o.name)}</h3><p>${o.items.every(i=>i.storeOnly)?"Store only":o.items.filter(i=>!i.storeOnly).reduce((n,i)=>n+i.qty,0)+" dish(es)"} · Shared collection</p><ul>${o.items.map(i=>i.storeOnly?`<li>${escapeHTML(i.restaurant)} · Choose dishes later</li>`:`<li>${i.qty} × ${escapeHTML(i.dish)} <small>— ${escapeHTML(i.restaurant)}</small>${i.options?`<small> · ${escapeHTML(i.options)}</small>`:''}${i.instructions?`<small> · ${escapeHTML(i.instructions)}</small>`:''}</li>`).join('')}</ul>${o.notes?`<p>Notes: ${escapeHTML(o.notes)}</p>`:''}<button class="filter" data-edit="${escapeHTML(o.id)}">Open & edit</button><button class="filter" data-reorder="${escapeHTML(o.id)}">Order again</button><button class="filter" data-delete-order="${escapeHTML(o.id)}">Delete</button>${hasLetters(o.id)?`<button class="filter" data-letters="${escapeHTML(o.id)}">Dinner invitations</button>`:''}<p>${summary(o.items)}</p></article>`).join(''):'<div class="order-card"><h3>No orders yet</h3><p>Open a menu and choose a store or individual dishes to save your first order.</p></div>';
}
function navigate(next){$('#notice').textContent='';section=next;category='All';$('#search').value='';document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.section===section));renderFilters();render();}
function originalShowDetails(id){const p=places.find(p=>p.id===id);if(!p)return;const menu=menuFor(p);
 $('#detail-content').innerHTML=`<div class="menu-picture">${storeImage(p,true)}</div><p class="eyebrow">${p.cuisine} · ${p.type}</p><h2 id="menu-title">${escapeHTML(p.name)}</h2><p>${escapeHTML(p.desc)}</p><h3>Menu</h3>${menu.length?menu.map((dish,index)=>`<div class="menu-row"><span>${escapeHTML(dish)}</span><button class="filter" data-add="${p.id}" data-dish="${index}">Add to cart</button></div>`).join(''):'<p>No menu dishes yet.</p>'}<p><small>${p.custom?'Your restaurant entry.':'Fictional example restaurant and sample menu.'} Orders are plans only.</small></p><p id="menu-message" role="status"></p><button class="primary" id="menu-cart">View cart</button>`;dialog.setAttribute('aria-labelledby','menu-title');dialog.showModal();
}
function addItem(placeId,index){const p=places.find(p=>p.id===placeId),dish=p&&menuFor(p)[index];if(!dish)return;const next=cart.map(i=>({...i}));const found=next.find(i=>i.placeId===placeId&&i.dish===dish&&!i.options&&!i.instructions);if(found&&found.qty>=99){$('#menu-message').textContent='Maximum 99 per dish.';return;}if(found)found.qty++;else next.push({placeId,restaurant:p.name,dish,qty:1});if(!persist({cart:next})){$('#menu-message').textContent='Could not save cart. Check the public sync status and try again.';return;}cart=next;render();$('#menu-message').textContent=dish+' added to cart.';}
function baseRenderCart(){
 $('#cart-title').textContent=editingId?'Edit order':'Your cart';$('#save-order').textContent=editingId?'Save changes':'Save order';$('#save-order').disabled=!cart.length;$('#cancel-edit').hidden=!editingId;
 $('#order-name').value=orderName;$('#order-notes').value=orderNotes;
 $('#cart-items').innerHTML=cart.length?cart.map((i,index)=>i.storeOnly?`<div class="cart-row"><div><strong>${escapeHTML(i.restaurant)}</strong><small>Store only · No dishes selected</small></div><div class="quantity">${places.some(p=>p.id===i.placeId)?`<button data-pick="${i.placeId}">Choose dishes</button>`:""}<button data-remove="${index}">Remove</button></div></div>`:`<div class="cart-row"><div><strong>${escapeHTML(i.dish)}</strong><small>${escapeHTML(i.restaurant)}</small>${i.options?`<small>${escapeHTML(i.options)}</small>`:''}${i.instructions?`<small>Note: ${escapeHTML(i.instructions)}</small>`:''}<small>${Number.isInteger(i.unitCents)?money(i.unitCents*i.qty):'Price not provided'}</small></div><div class="quantity"><button data-qty="${index}" data-delta="-1" aria-label="Decrease ${escapeHTML(i.dish)}">−</button><span>${i.qty}</span><button data-qty="${index}" data-delta="1" aria-label="Increase ${escapeHTML(i.dish)}" ${i.qty>=99?'disabled':''}>+</button><button data-remove="${index}" aria-label="Remove ${escapeHTML(i.dish)}">Remove</button></div></div>`).join(''):'<p>Choose a store or add dishes from a menu.</p>';
}
$('#detail-content').addEventListener('click',e=>{
 const btn=e.target.closest('[data-store]');if(!btn)return;
 const p=places.find(p=>p.id===Number(btn.dataset.store));if(!p)return;
 if(!cart.some(i=>i.placeId===p.id)){
 const next=[...cart,{placeId:p.id,restaurant:p.name,storeOnly:true,qty:1}];
 if(!persist({cart:next})){btn.nextElementSibling.textContent='Unable to save. Check the public sync status and try again.';return}
 cart=next;render();
 }
 openCart();
 if(cart.some(i=>i.placeId===p.id&&!i.storeOnly))$('#cart-message').textContent='This store already has dishes in your cart. Your selections have been kept.';
});
$('#cart-items').addEventListener('click',e=>{
 const btn=e.target.closest('[data-pick]');if(!btn)return;
 $('#cart-dialog').close();showDetails(Number(btn.dataset.pick));
});
function openCart(){if(dialog.open)dialog.close();$('#cart-message').textContent='';renderCart();$('#cart-dialog').showModal();}

// Private checkout data stays outside QSync.
const contactKey='qxz-private-contacts-v1',letterKey='qxz-private-letters-v1';
function privateList(key){
 try{const items=JSON.parse(localStorage.getItem(key));return Array.isArray(items)?items:[]}catch{return []}
}
function savePrivate(key,list){
 try{localStorage.setItem(key,JSON.stringify(list));return true}
 catch{$('#cart-message').textContent='Browser storage unavailable. Enable storage or skip the invitation.';return false}
}
function el(tag,text,cls){
 const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;
}
function action(text,fn){
 const b=el('button',text,'filter');b.type='button';b.onclick=fn;return b
}
function contacts(){
 const list=privateList(contactKey),box=$('#contactList');box.replaceChildren();
 if(!list.length)box.append(el('small','No saved contacts yet.'));
 for(const person of list){
  const row=el('p',person.name+' · '+person.email);
  row.append(action('Forget',()=>{
   if(savePrivate(contactKey,privateList(contactKey).filter(c=>c.email!==person.email)))contacts()
  }));box.append(row)
 }
 for(const picker of document.querySelectorAll('#inviteFields select')){
  picker.replaceChildren(el('option','Choose saved contact'));
  picker.options[0].value='';
  for(const c of list)picker.add(new Option(c.name+' · '+c.email,c.email));
  picker.hidden=!list.length;
 }
}
function addContact(host=false){
 const row=el('fieldset'),title=host?'Organizer':'Guest';
 row.append(el('legend',title));
 const picker=el('select');picker.setAttribute('aria-label','Choose saved contact');row.append(picker);
 function field(label,type,length){
  const l=el('label',label),i=el('input');i.type=type;i.maxLength=length;i.required=true;i.autocomplete='off';l.append(i);row.append(l);return i
 }
 const name=field('Name','text',60),email=field('Email address','email',160);
  name.oninput=email.onchange=()=>{picker.value=''};
 picker.onchange=()=>{
  const c=privateList(contactKey).find(p=>p.email===picker.value);
  name.value=c?.name||'';email.value=c?.email||'';
 };
 if(!host&&$('#guestContacts').children.length)row.append(action('Remove',()=>row.remove()));
 $(host?'#hostContact':'#guestContacts').append(row);contacts();
}
function clearInvite(){
 $('#inviteOn').checked=false;$('#inviteFields').hidden=true;
 $('#rememberPeople').checked=false;$('#inviteTime').value='';$('#invitePlace').value='';
 $('#guestContacts').replaceChildren();$('#hostContact').replaceChildren();$('#addressBook').open=false;
}
$('#inviteOn').onchange=()=>{
 $('#inviteFields').hidden=!$('#inviteOn').checked;
 if(!$('#inviteOn').checked||$('#hostContact').children.length)return;
 addContact(true);addContact();
 const item=cart[0],p=places.find(p=>p.id===item?.placeId);
 $('#invitePlace').value=[item?.restaurant,p?.address||p?.branch?.address].filter(Boolean).join(', ').slice(0,190);
};
$('#moreGuest').onclick=()=>addContact();
$('#addressBook').ontoggle=()=>{if($('#addressBook').open)contacts()};
function prepareInvite(id){
 const people=[],seen=new Set();
 for(const row of document.querySelectorAll('#inviteFields fieldset')){
  const n=row.querySelector('[type=text]'),e=row.querySelector('[type=email]');
  n.value=n.value.trim();e.value=e.value.trim();
  e.setCustomValidity(seen.has(e.value.toLowerCase())?'Use a different email for each person.':'');
  e.oninput=()=>e.setCustomValidity('');
  if(!n.reportValidity()||!e.reportValidity())return;
  seen.add(e.value.toLowerCase());people.push({name:n.value,email:e.value})
 }
 const time=$('#inviteTime'),place=$('#invitePlace');
 time.required=place.required=true;place.value=place.value.trim();
 if(!time.reportValidity()||!place.reportValidity())return;
 const [host,...guests]=people;
 return {id,stamp:crypto.randomUUID(),host,guests,time:time.value,place:place.value,zh:document.documentElement.lang.startsWith('zh'),remember:$('#rememberPeople').checked}
}
function saveInvite(data){
 const {host,guests,remember,...rest}=data;
 if(remember){
  const list=new Map(privateList(contactKey).map(c=>[c.email.toLowerCase(),c]));
  rest.contactIds=[host,...guests].map(c=>{
   const key=c.email.toLowerCase(),uid=list.get(key)?.uid||crypto.randomUUID();
   list.set(key,{...c,uid});return uid
  });
  if(!savePrivate(contactKey,[...list.values()]))return false;
 }
 return savePrivate(letterKey,[{...rest,host:host.name,guests:guests.map(c=>c.name)},...privateList(letterKey)])
}
function hasLetters(id){return privateList(letterKey).some(r=>r.id===id)}
function invitationMarkup(subject,message,when,place,url,label){
 const safe=escapeHTML;
 return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4eee3;padding:32px 12px"><tr><td align="center">
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:500px;background:#fffdf7;border:1px solid #e2d4bf"><tr><td align="center" style="padding:36px 20px;color:#463a31;font:18px/1.6 Georgia,serif">
 <div style="color:#914331;font:600 17px Georgia;letter-spacing:3px">Online RC &nbsp; ♥</div>
 <h1 style="font:italic 32px Georgia;color:#823e2e;margin:22px 0">${safe(subject)}</h1>
 <p>${safe(message)}</p>
 <p style="color:#37563f;font:16px/1.6 Arial,sans-serif"><strong>${safe(when)}</strong><br>${safe(place)}</p>
 <table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px auto"><tr><td bgcolor="#8c3e2e" style="border-radius:28px;padding:14px 24px"><a href="${safe(url)}" style="font:bold 16px Arial,sans-serif;color:#fffaf1;text-decoration:none">${safe(label)}</a></td></tr></table>
 </td></tr></table></td></tr></table>`
}
function invitationFile(to,subject,plain,html){
 const encode=s=>btoa(Array.from(new TextEncoder().encode(s),n=>String.fromCharCode(n)).join(''));
 const boundary='qxz_letter_alt';
 const parts=['X-Unsent: 1',...(/^[^\s<>;,]+@[^\s<>;,]+$/.test(to)?['To: '+to]:[]),'Subject: =?UTF-8?B?'+encode(subject)+'?=','MIME-Version: 1.0','Content-Type: multipart/alternative; boundary="'+boundary+'"',''];
 for(const [type,body] of [['plain',plain],['html',html]])parts.push('--'+boundary,'Content-Type: text/'+type+'; charset=UTF-8','Content-Transfer-Encoding: base64','',...encode(body).match(/.{1,76}/g));
 return [...parts,'--'+boundary+'--',''].join('\r\n')
}
function showLetters(id,current){
 const box=$('#letterList');box.replaceChildren();
 for(const r of privateList(letterKey).filter(r=>r.id===id)){
  const card=el('article');box.append(card);
  card.append(el('strong',r.place),el('p',r.time.replace('T',' ')));
  const people=current?.stamp===r.stamp?[current.host,...current.guests]:(r.contactIds||[]).map(uid=>privateList(contactKey).find(c=>c.uid===uid));
  [r.host,...r.guests].forEach((name,i)=>{
   const line=el('p',name);card.append(line);
   const data=[r.host,i?name:r.guests.join(', '),r.time,r.place,r.zh,!i];
   const url=new URL('letter.html',location.href).href+'#'+encodeURIComponent(JSON.stringify(data));
   const view=el('a',i?'Guest letter':'Organizer copy','filter');
   view.target='_blank';view.rel='noopener noreferrer';view.href=url;line.append(view);
   const subject=r.zh?(i?'晚餐邀请':'晚餐安排'):(i?'Dinner invitation':'Your dinner plans');
   const message=r.zh?(i?name+'，'+r.host+' 邀请你共进晚餐。':'你为以下来宾准备了晚餐邀请：'+data[1]):(i?'Dear '+name+', '+r.host+' invites you to dinner.':'Your invitation for '+data[1]+' is ready.');
   const draft=el('a','Open email draft','primary');
   draft.href='mailto:'+encodeURIComponent(people[i]?.email||'').replace('%40','@')+'?subject='+encodeURIComponent(subject);
   const label=r.zh?(i?'打开邀请函':'查看晚餐安排'):(i?'Open your invitation':'View dinner plans');
   const when=new Intl.DateTimeFormat(r.zh?'zh-CN':'en-US',{dateStyle:'long',timeStyle:'short'}).format(new Date(r.time));
   const plain=[message,when,r.place,'',label,url].join('\r\n');
   const markup=invitationMarkup(subject,message,when,r.place,url,label);
   draft.href+='&body='+encodeURIComponent(plain);
   line.append(action('Download email (.eml)',()=>{
    const file=new Blob([invitationFile(people[i]?.email||'',subject,plain,markup)],{type:'message/rfc822'});
    const a=el('a');a.href=URL.createObjectURL(file);a.download='Online RC-'+(i?'invitation-'+i:'organizer')+'.eml';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   }));
   line.append(draft,action('Copy link',async()=>{try{await navigator.clipboard.writeText(url);$('#letterNotice').textContent='Link copied'}catch{prompt('Copy link',url)}}))
  });
  card.append(action('Delete local copy',()=>{
   if(!confirm('Delete this letter from this browser?'))return;
   if(savePrivate(letterKey,privateList(letterKey).filter(x=>x.stamp!==r.stamp))){card.remove();render();if(!box.querySelector('article'))$('#letters').close()}
  }))
 }
 const note=el('small');note.id='letterNotice';note.role='status';box.append(note);$('#letters').showModal()
}
$('#order-panel').addEventListener('click',e=>{const a=e.target.closest('[data-letters]');if(a)showLetters(a.dataset.letters)});

function saveOrder(){
 if(!cart.length)return false;
 const now=new Date().toISOString(),id=editingId||crypto.randomUUID(),existing=orders.find(o=>o.id===id);
 const invitation=$('#inviteOn').checked?prepareInvite(id):null;
 if($('#inviteOn').checked&&(!invitation||!saveInvite(invitation)))return false;
 const order={id,name:orderName.trim()||(cart.length===1&&cart[0].storeOnly?cart[0].restaurant:'Order '+new Date().toLocaleDateString()),notes:orderNotes.trim(),items:cart.map(i=>({...i})),createdAt:existing?.createdAt||now,updatedAt:now};
 const next=editingId?orders.map(o=>o.id===id?order:o):[order,...orders];
 if(!persist({orders:next,cart:[],editingId:null,orderName:'',orderNotes:''})){
  if(invitation)savePrivate(letterKey,privateList(letterKey).filter(r=>r.stamp!==invitation.stamp));
  return false;
 }
 orders=next;cart=[];editingId=null;orderName='';orderNotes='';$('#cart-dialog').close();navigate('Order');$('#notice').textContent='Order added to the shared collection. You can open and edit it here.';clearInvite();if(invitation)showLetters(id,invitation);return true;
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
$('#detail-content').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)configureDish(Number(b.dataset.add),Number(b.dataset.dish));if(e.target.closest('#menu-cart'))openCart();});
$('#order-panel').addEventListener('click',e=>{const b=e.target.closest('[data-edit]');if(b)editOrder(b.dataset.edit);});
$('#close').addEventListener('click',()=>dialog.close());
$('#open-cart').addEventListener('click',openCart);$('#cart-dialog').addEventListener('close',clearInvite);$('#close-cart').addEventListener('click',()=>$('#cart-dialog').close());
$('#cart-items').addEventListener('click',e=>{const b=e.target.closest('[data-qty],[data-remove]');if(!b)return;const next=cart.map(i=>({...i})),idx=Number(b.dataset.qty??b.dataset.remove);if(!next[idx])return;
 const item=next[idx],removing=b.dataset.remove!==undefined||(item.qty===1&&b.dataset.delta==='-1');
 if(removing&&!confirm('Remove “'+(item.storeOnly?item.restaurant:item.dish)+'” from the shared cart?'))return;
 if(b.dataset.remove!==undefined)next.splice(idx,1);else{next[idx].qty+=Number(b.dataset.delta);if(next[idx].qty<1)next.splice(idx,1);else next[idx].qty=Math.min(99,next[idx].qty);}if(persist({cart:next})){cart=next;renderCart();render();}});
for(const [selector,key] of [['#order-name','orderName'],['#order-notes','orderNotes']])$(selector).addEventListener('input',()=>{const value=$(selector).value;if(key==='orderName')orderName=value;else orderNotes=value;persist();});
$('#save-order').addEventListener('click',saveOrder);
$('#cancel-edit').addEventListener('click',()=>{if(cart.length&&!confirm('Discard your unsaved edits? The saved order will remain unchanged.'))return;if(!persist({cart:[],editingId:null,orderName:'',orderNotes:''}))return;cart=[];editingId=null;orderName='';orderNotes='';$('#cart-dialog').close();render();});
$('#surprise').addEventListener('click',()=>{const list=filtered();showDetails((list.length?list:places)[Math.floor(Math.random()*(list.length||places.length))].id);});
$('#reset').addEventListener('click',()=>{$('#budget-filter').value='all';$('#diet-filter').value='all';$('#sort-places').value='default';category='All';$('#search').value='';renderFilters();render();});
const changesKey='qxz-local-catalog';
let changes=read(changesKey,{});
if(!changes||typeof changes!=='object'||Array.isArray(changes))changes={};
function saveChange(id,value){
 const next={...changes,[id]:value};
 if(value===undefined)delete next[id];
 QSync.setItem(changesKey,JSON.stringify(next));changes=next;
}
function reloadCatalog(){
 places.splice(0,places.length,...Array.from(originals.values(),p=>({...p})));
 custom=[];
 try{const data=JSON.parse(QSync.getItem('bq-restaurants')||'[]');if(Array.isArray(data)){custom=data.filter(p=>p&&Number.isSafeInteger(p.id)&&p.id>9&&typeof p.name==='string'&&p.name.trim()&&categoriesFor(p.type).includes(p.cuisine)&&typeof p.desc==='string'&&typeof p.dishes==='string').map(p=>({id:p.id,branch:cleanBranch(p.branch),area:cleanBranch(p.branch)?.area||'',cityKey:typeof p.cityKey==='string'?p.cityKey:'Boston',cityName:typeof p.cityName==='string'?p.cityName:'Boston',name:p.name.slice(0,80),type:p.type==='Dessert'?'Dessert':'Restaurant',cuisine:p.cuisine,desc:p.desc.slice(0,300),photo:photoURL(p.photo),menuRows:validRows(p),dishes:p.dishes,emoji:p.type==='Dessert'?'🍰':'🍽️',color:'#e4ebdd',mood:'Added by you',custom:true}));places.push(...custom);}}catch{}


 changes=read(changesKey,{});
 for(const [id,original] of originals){
 const change=changes[id],p=places.find(x=>x.id===id);
 if(change===null)places.splice(places.indexOf(p),1);
 else if(change&&categoriesFor(original.type).includes(change.cuisine)&&['name','desc','dishes'].every(k=>typeof change[k]==='string')){
 const {name,desc,dishes,cuisine}=change;Object.assign(p,{menuRows:validRows(change),name,desc,dishes,cuisine,photo:photoURL(change.photo)});
 }
}

}
reloadCatalog();
let editingPlace=null;
function managePlace(p,showDelete=false){
 return `<div class="manage-place"><button class="filter" data-change="${p.id}">Edit ${placeLabel(p.type)}</button>${showDelete?`<button class="filter" data-erase="${p.id}">Delete</button>`:""}</div>`;
}
let dishRows=[];
function validRows(p){
 return Array.isArray(p.menuRows)&&p.menuRows.every(r=>typeof r?.name==='string'&&r.name.trim())&&
 (p.menuRows.map(r=>r.name).join(' · ')||'No dishes added yet.')===p.dishes?p.menuRows:null;
}
function loadDishes(p){
 $('#dish-add').value='';
 const original=originals.get(p?.id);
 dishRows=p?validRows(p)?.map(r=>({...r}))||menuFor(p).map(name=>({name,source:original?menuFor(original).indexOf(name):-1})):[];
 renderDishes();
}
function syncDishes(){
 $('#new-dishes').value=dishRows.map(r=>r.name).join(' · ');
}
function renderDishes(){
 syncDishes();
 const list=$('#dish-rows');list.replaceChildren();
 for(const row of dishRows){
  const line=document.createElement('div');line.className='dish-line';
  function button(label,cls,action){
   const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.onclick=action;line.append(b);return b;
  }
  function rename(){
   if(!line.contains(title))return;
   const input=document.createElement('input');input.value=row.name;input.maxLength=120;input.setAttribute('aria-label','Dish name');
   input.onblur=()=>{if(input.value.trim())row.name=input.value.trim();title.textContent=row.name;input.replaceWith(title);syncDishes()};
   input.onkeydown=e=>{
    if(e.isComposing||!['Enter','Escape'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();if(e.key==='Escape')input.value=row.name;input.blur();title.focus();
   };
   title.replaceWith(input);input.focus();input.select();
  }
  const title=button(row.name,'dish-name',e=>{if(e.detail===0)rename()});
  title.ondblclick=rename;
  button('Edit','filter',rename);
  button('Remove','filter dish-remove',()=>{dishRows=dishRows.filter(r=>r!==row);line.remove();syncDishes()});
  list.append(line);
 }
}
function addDish(){
 const input=$('#dish-add'),name=input.value.trim();
 if(name){dishRows.push({name,source:-1});input.value='';renderDishes()}
 input.focus();
}
$('#dish-plus').onclick=addDish;
$('#dish-add').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addDish()}};
function openEditor(p){
 editingPlace=p;clearSuggestions();$('#storeCity').textContent=p?(p.cityName||'Boston'):Travel.city.name;
 const type=p?.type||section,options=categoriesFor(type);
 $('#new-name').parentElement.firstChild.textContent=type==='Dessert'?'Dessert shop name':'Restaurant name';
 $('#new-cuisine').parentElement.firstChild.textContent=type==='Dessert'?'Dessert category':'Cuisine';
 $('#new-cuisine').replaceChildren(...options.map(c=>new Option(c,c)));
 $('#add-form').reset();$('#form-error').textContent='';
 $('#add-title').textContent=(p?'Edit ':'Add ')+placeLabel(type);
 $('#add-form [type=submit]').textContent=p?'Save changes':'Add '+placeLabel(type);
 $('#new-name').value=p?.name||'';
 $('#new-cuisine').value=p?.cuisine||(options.includes(category)?category:options[0]);
 $('#new-description').value=p?.desc||'';
 $('#photo-url').value=p?.photo===p?.branch?.autoPhoto?'':p?.photo||'';
 loadDishes(p);
 $("#official").open=false;$("#web-domain").value="";resetWeb();resetBranch(p);addDialog.showModal();$('#new-name').focus();
}
const mineDialog=$('#mine-dialog');
function listMine(){
 const active=[...custom].reverse().concat(places.filter(p=>originals.has(p.id))).filter(p=>p.type===section);
 const reset=[...originals.values()].filter(p=>p.type===section&&changes[p.id]!==undefined);
 $('#mine-list').innerHTML=(reset.length?'<h3>Restore original listings</h3>'+reset.map(p=>`<button class="filter" data-restore="${p.id}">Restore ${escapeHTML(p.name)}</button>`).join(''):'')+'<h3>'+$('#mine-title').textContent+'</h3>'+active.map(p=>`<article><strong>${escapeHTML(p.name)}</strong> · ${escapeHTML(p.cuisine)}${managePlace(p)}</article>`).join('');
}
$('#mine').onclick=()=>{listMine();mineDialog.showModal()};
$('#mine-list').addEventListener('click',manageClick);
$('#notice').addEventListener('click',manageClick);
function manageClick(e){
 const restore=e.target.closest('[data-restore]');
 if(restore){
 const id=Number(restore.dataset.restore),original=originals.get(id);
 if(!original||!confirm('Restore the original listing for '+original.name+'? This replaces shared edits.'))return;
 try{saveChange(id,undefined)}catch{alert('Unable to restore. Check the public sync status and try again.');return;}
 const current=places.find(p=>p.id===id);
 if(current)Object.assign(current,original);else places.push({...original});
 $('#notice').textContent='';listMine();$('#reset').click();return;
 }
 const button=e.target.closest('[data-change],[data-erase]');
 if(!button)return;
 const p=places.find(x=>x.id===Number(button.dataset.change||button.dataset.erase));
 if(!p)return;
 if(button.dataset.change){if(mineDialog.open)mineDialog.close();if(dialog.open)dialog.close();openEditor(p);return;}
 if(!confirm('Delete “'+p.name+'” for everyone? Saved orders and cart items will remain.'))return;
 const next=custom.filter(x=>x!==p);
 try{if(originals.has(p.id))saveChange(p.id,null);else QSync.setItem('bq-restaurants',JSON.stringify(next));}
 catch{alert('Deletion failed. Check the public sync status and try again.');return;}
 custom=next;places.splice(places.indexOf(p),1);listMine();
 if(dialog.open)dialog.close();
 document.dispatchEvent(new CustomEvent('restaurant-removed',{detail:p.id}));
 renderFilters();render();$('#notice').textContent=p.name+' deleted.';
}
$('#cards').addEventListener('click',manageClick);
$('#detail-content').addEventListener('click',manageClick);
const addDialog=$('#add-dialog');
$('#add-restaurant').addEventListener('click',()=>openEditor(null));
$('#cancel-add').addEventListener('click',()=>addDialog.close());
$('#add-form').addEventListener('submit',event=>{
 event.preventDefault();
 const name=$('#new-name').value.trim(),cuisine=$('#new-cuisine').value;
 if(!name){$('#form-error').textContent='Please enter a store name.';$('#new-name').focus();return;}
 const type=editingPlace?.type||section;
 if(!categoriesFor(type).includes(cuisine))return;
 const photo=$("#photo-url").value.trim()?photoURL($("#photo-url").value):selectedBranch.autoPhoto||"";if($("#photo-url").value.trim()&&!photo){$("#form-error").textContent="Use an HTTPS image link.";return;}
 const branch=readBranch();
 if($('#branchMenu').value.trim()&&!branch.menu){$('#form-error').textContent='Use an HTTPS menu link.';$('#branchExtras').open=true;return}
 if($("#dish-add").value.trim())addDish();
 const entry={menuRows:dishRows,branch,area:branch.area,cityKey:editingPlace?(editingPlace.cityKey||'Boston'):Travel.city.key,cityName:editingPlace?(editingPlace.cityName||'Boston'):Travel.city.name,photo,id:editingPlace?.id??Math.max(Date.now(),...places.map(p=>p.id+1)),name,type,cuisine,desc:$('#new-description').value.trim()||'Your new discovery.',dishes:$('#new-dishes').value.trim()||'No dishes added yet.',emoji:type==='Dessert'?'🍰':'🍽️',color:'#e4ebdd',mood:'Added by you',custom:true};
 const builtIn=originals.has(entry.id);
 const fields={menuRows:dishRows,name,cuisine,photo,desc:entry.desc,dishes:entry.dishes};
 try{if(builtIn)saveChange(entry.id,fields);else QSync.setItem('bq-restaurants',JSON.stringify(editingPlace?custom.map(p=>p===editingPlace?entry:p):[...custom,entry]));}
 catch{$('#form-error').textContent='Unable to save. Check the public sync status and try again.';return;}
 if(editingPlace)Object.assign(editingPlace,builtIn?fields:entry);else{custom.push(entry);places.push(entry);}$('#budget-filter').value='all';$('#diet-filter').value='all';category=cuisine;$('#search').value='';renderFilters();render();addDialog.close();$('#notice').textContent=name+(editingPlace?' updated in ':' added to ')+cuisine+'. Shared collection.';
 const shortcut=document.createElement('button');
 shortcut.className='filter';shortcut.dataset.change=entry.id;shortcut.textContent='Edit '+placeLabel(type);
 $('#notice').append(shortcut);
 $('#add-restaurant').scrollIntoView({block:'center',behavior:'instant'});
});



const sampleMenus={
 1:[['Dumplings',1200,false],['Sides',650,true],['Mains',1450,false]],
 2:[['Mains',1500,false],['Soups',1400,false],['Sides',850,true]],
 3:[['Sushi',1350,false],['Sides',950,true],['Soups',450,false]],
 4:[['Noodles',1400,false],['Curries',1550,false],['Desserts',800,true]],
 5:[['Tacos',1200,true],['Sides',650,true],['Sides',750,true]],
 6:[['Pasta',1450,true],['Pasta',1300,true],['Desserts',850,true]],
 7:[['Cakes',750,true],['Cakes',850,true],['Pastries',450,true]],
 8:[['Cakes',800,true],['Ice cream',650,true],['Mochi',600,true]],
 9:[['Pastries',450,true],['Pastries',550,true],['Tarts',750,true]]
};
function money(cents){return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);}
function menuInfo(p,index){const original=originals.get(p.id);if(original&&validRows(p)){index=p.menuRows[index]?.source;if(!Number.isInteger(index)||index<0||index>=menuFor(original).length)return {group:"Menu",cents:null,vegetarian:false};}else if(original&&original.dishes!==p.dishes){index=menuFor(original).indexOf(menuFor(p)[index]);if(index<0)return {group:"Menu",cents:null,vegetarian:false};}if(p.address)return {group:"Menu highlights",cents:p.prices[index]??null,vegetarian:false};const d=sampleMenus[p.id]?.[index];return {group:d?.[0]||'Menu',cents:d?.[1]??null,vegetarian:d?.[2]??false};}
function startingPrice(p){const prices=menuFor(p).map((_,i)=>menuInfo(p,i).cents).filter(Number.isInteger);return prices.length?Math.min(...prices):Infinity;}
function budgetMatches(p,band){
 const estimate=String(p.branch?.price||p.range||'').trim();
 const match=estimate.replace(/USD|US\$|\$|\s/gi,'').match(/^(\d+(?:\.\d{1,2})?)(?:[-–—~至](\d+(?:\.\d{1,2})?))?(\+)?$/);
 let low,high;
 if(match){
  const a=Number(match[1]),b=Number(match[2]??a);
  low=Math.min(a,b);high=match[3]?Infinity:Math.max(a,b);
 }else{
  low=high=startingPrice(p)/100;
  if(!Number.isFinite(low))return false;
 }
 switch(band){
  case 'under20':return low<20;
  case '20to50':return high>=20&&low<50;
  case '50to100':return high>=50&&low<=100;
  case 'above100':return high>100;
  default:return true;
 }
}
function filtered(){let list=baseFiltered();const budget=$('#budget-filter').value,diet=$('#diet-filter').value,sort=$('#sort-places').value;
 if(budget!=='all')list=list.filter(p=>budgetMatches(p,budget));
 if(diet==='vegetarian')list=list.filter(p=>menuFor(p).some((_,i)=>menuInfo(p,i).vegetarian));
 if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
 if(sort==='price')list.sort((a,b)=>startingPrice(a)-startingPrice(b));
 return list;
}
function summary(items){items=items.filter(i=>!i.storeOnly);if(!items.length)return "No dishes selected";const known=items.filter(i=>Number.isInteger(i.unitCents)),unknown=items.length-known.length,total=known.reduce((n,i)=>n+i.unitCents*i.qty,0);return (known.length?'Estimated subtotal: '+money(total):'Prices not provided')+(unknown&&known.length?' + '+unknown+' unpriced item(s)':'');}
function renderCart(){baseRenderCart();$('#checkout-summary').textContent=summary(cart)+'. No payment, tax, or delivery charges are collected.';}
function showDetails(id){const p=places.find(p=>p.id===id);if(!p)return;
 const menu=menuFor(p),groups=[...new Set(menu.map((_,i)=>menuInfo(p,i).group))];
 $('#detail-content').innerHTML=`<div class="menu-picture">${storeImage(p,true)}</div><p class="eyebrow">${p.cuisine} · ${p.type}</p><h2 id="menu-title">${escapeHTML(p.name)}</h2><p>${escapeHTML(p.desc)}</p><button class="primary" data-store="${p.id}">Choose store only</button><p>Save your order now and pick dishes later.</p>${managePlace(p,true)}<p class="sample-note">${p.address?`<strong>${p.area} · Est. ${p.range} per person</strong><br>${p.address}<br><a style="text-decoration:underline" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+" "+p.address)}">Map</a> · <a style="text-decoration:underline" target="_blank" rel="noopener" href="${p.url}">${p.source}</a>${p.id===110?`<br>Inman Square · 243 Hampshire St, Cambridge, MA<br><a style="text-decoration:underline" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Moona+243+Hampshire+St+Cambridge+MA">Map</a> · <a style="text-decoration:underline" href="https://www.opentable.com/r/moona-cambridge-inman-square" target="_blank" rel="noopener">Inman Square menu</a>`:""}<br>Selected dishes only. Listed prices may change or differ from dine-in.`:p.custom?branchCard(p.branch,p.name,p.cityName):'Sample menu and prices. Vegetarian labels describe this fictional menu only.'}</p><label class="order-label">Search this menu<input id="menu-search" type="search" placeholder="Find a dish"></label><div id="menu-groups">${groups.map(g=>`<section class="menu-group"><h3>${g}</h3>${menu.map((dish,i)=>({dish,i,info:menuInfo(p,i)})).filter(x=>x.info.group===g).map(x=>`<div class="menu-row" data-menu-name="${escapeHTML(x.dish.toLowerCase())}"><div><strong>${escapeHTML(x.dish)}</strong><small>${Number.isInteger(x.info.cents)?money(x.info.cents):'Price not provided'}${x.info.vegetarian?' · Vegetarian':''}</small></div><button class="filter" data-add="${id}" data-dish="${x.i}">Choose dish</button></div>`).join('')}</section>`).join('')}</div><p id="menu-empty" hidden>No dishes match your search.</p>${!menu.length?'<p>No menu dishes yet.</p>':''}<p id="menu-message" role="status"></p><button class="primary" id="menu-cart">View cart</button>`;
 dialog.setAttribute('aria-labelledby','menu-title');dialog.showModal();
 $('#menu-search').addEventListener('input',()=>{const q=$('#menu-search').value.toLowerCase().trim();let count=0;document.querySelectorAll('[data-menu-name]').forEach(row=>{row.hidden=!row.dataset.menuName.includes(q)&&!row.querySelector('strong').textContent.toLowerCase().includes(q);if(!row.hidden)count++;});document.querySelectorAll('.menu-group').forEach(group=>{group.hidden=![...group.querySelectorAll('.menu-row')].some(row=>!row.hidden);});$('#menu-empty').hidden=count>0;});
}
let chosen=null;
function configureDish(id,index){const p=places.find(p=>p.id===id),dish=p&&menuFor(p)[index];if(!dish)return;chosen={p,index,dish,info:menuInfo(p,index)};
 $('#dish-title').textContent=dish;$('#dish-form').reset();$('#dish-note').textContent=p.address?'Planning only. Confirm availability and prices with the restaurant.':p.custom?'Price not provided. This item will be listed separately from the priced subtotal.':'Sample options and prices. This is not a live restaurant menu.';
 $('#dish-options').hidden=!!(p.custom||p.address);$('#dish-error').textContent='';updateDishTotal();$('#dish-dialog').showModal();
}
function configuredPrice(){if(chosen?.p.address)return chosen.info.cents;if(!chosen||!Number.isInteger(chosen.info.cents))return null;return chosen.info.cents+($('#dish-size').value==='large'?300:0)+($('#dish-extra').checked?150:0);}
function updateDishTotal(){const cents=configuredPrice(),qty=Number($('#dish-quantity').value)||1;$('#dish-total').textContent=Number.isInteger(cents)?'Estimated item total: '+money(cents*qty):'Price not provided';}
for(const id of ['#dish-size','#dish-extra','#dish-quantity'])$(id).addEventListener('input',updateDishTotal);
$('#cancel-dish').addEventListener('click',()=>$('#dish-dialog').close());
$('#dish-form').addEventListener('submit',e=>{e.preventDefault();if(!chosen)return;const qty=Number($('#dish-quantity').value);if(!Number.isInteger(qty)||qty<1||qty>99){$('#dish-error').textContent='Choose a quantity from 1 to 99.';return;}
 const instructions=$('#dish-instructions').value.trim(),options=(chosen.p.custom||chosen.p.address)?'':($('#dish-size').value==='large'?'Large portion':'Regular portion')+($('#dish-extra').checked?' + extra topping':'');
 const unitCents=configuredPrice(),next=cart.filter(i=>!i.storeOnly||i.placeId!==chosen.p.id).map(i=>({...i}));const match=next.find(i=>i.placeId===chosen.p.id&&i.dish===chosen.dish&&(i.options||'')===options&&(i.instructions||'')===instructions&&i.unitCents===unitCents);
 if(match&&match.qty+qty>99){$('#dish-error').textContent='Maximum 99 of the same dish configuration.';return;}
 if(match)match.qty+=qty;else next.push({placeId:chosen.p.id,restaurant:chosen.p.name,dish:chosen.dish,qty,unitCents,options,instructions});
 if(!persist({cart:next})){$('#dish-error').textContent='Unable to save cart. Check the public sync status and try again.';return;}
 cart=next;render();$('#dish-dialog').close();$('#menu-message').textContent=chosen.dish+' added to cart.';
});
for(const id of ['#budget-filter','#diet-filter','#sort-places'])$(id).addEventListener('change',render);
$('#order-panel').addEventListener('click',e=>{
 const reorder=e.target.closest('[data-reorder]'),del=e.target.closest('[data-delete-order]');
 if(reorder){const o=orders.find(o=>o.id===reorder.dataset.reorder);if(!o)return;if(cart.length&&!confirm('Replace the current cart draft? Saved orders will remain unchanged.'))return;const next=o.items.map(i=>({...i}));if(!persist({cart:next,editingId:null,orderName:o.name+' (again)',orderNotes:o.notes}))return;cart=next;editingId=null;orderName=o.name+' (again)';orderNotes=o.notes;render();openCart();}
 if(del){const id=del.dataset.deleteOrder;if(!confirm('Delete this saved order for everyone?'))return;const next=orders.filter(o=>o.id!==id),nextEditing=editingId===id?null:editingId;if(!persist({orders:next,editingId:nextEditing}))return;orders=next;editingId=nextEditing;render();}
});
renderFilters();render();

const knownBrands=[["tattebakery.com","https://tattebakery.com/menu/","https://storyblok.pleinaircdn.com/f/320617/822x820/241572d978/salmon-with-mixed-vegetable-lunch-bowl.jpg/m/800x0/filters:format(webp)","Shakshuka · Ham and cheese croissant","Bakery"],["flourbakery.com","https://www.flourbakery.com/menu","https://cdn.sanity.io/images/38f3s2bw/production/5ec082490e59b0763aa0679d7965c6ce32ea117e-1920x1080.jpg?w=1170&q=75&fit=clip&auto=format","Avocado toast · Almond croissant · Sticky sticky bun","Bakery"],["mikespastry.com","https://www.mikespastry.com/","","Cannoli","Bakery"],["sweetgreen.com","https://www.sweetgreen.com/menu","https://images.ctfassets.net/eum7w7yri3zr/7wCWCkIRynMhnMygOJATnl/4732973d3a84725a8520a80b80755c9a/Chicky_Chicky_Parm_Parm.png?w=600&fm=avif&q=75","Harvest Bowl · Chicken Pesto Parm · Chicky Chicky Parm Parm","Other"]];
let selectedBranch={},branchSeq=0,autoValues={};
function cleanBranch(b={}){
 const val=(s,n)=>typeof s==='string'?s.trim().slice(0,n):'';
 const coords=Array.isArray(b?.coords)&&b.coords.length===2&&b.coords.every(Number.isFinite)?b.coords:null;
 return {address:val(b?.address,220),area:val(b?.area,75),coords,autoPhoto:photoURL(b?.autoPhoto),website:photoURL(b?.website),menu:photoURL(b?.menu),price:val(b?.price,34),note:val(b?.note,120)}
}
function readBranch(){
 return cleanBranch({...selectedBranch,address:$('#branchAddr').value,price:$('#branchPrice').value,menu:$('#branchMenu').value})
}
function branchCard(b,name,city){
 const data=cleanBranch(b),query=data.coords?data.coords.slice().reverse().join(','):name+' '+(data.address||city||'');
 const link=(url,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+escapeHTML(url)+'">'+title+'</a>';
 const map=link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query),'Map');
 const urls=[map];
 if(data.menu)urls.push(link(data.menu,'Menu'));
 if(data.website&&data.website!==data.menu)urls.push(link(data.website,'Website'));
 if(!data.menu)urls.push(link('https://www.google.com/search?q='+encodeURIComponent(name+' '+(data.address||city||'')+' menu'),'Search for menu'));
 return '<strong>'+escapeHTML(data.area||city||'Store')+(data.price?' · Est. '+escapeHTML(data.price)+' per person':'')+'</strong><br>'+
 (data.address?escapeHTML(data.address)+'<br>':'')+urls.join(' · ')+'<br>'+escapeHTML(data.note||'Check current prices and availability with the store.')
}
function previewBranch(msg){
 const b=readBranch();
 $('#branchPreview').hidden=false;
 $('#branchLinks').innerHTML=branchCard(b,$('#new-name').value,Travel.city.name);
 if(msg!==undefined)$('#branchStatus').textContent=msg;
 const pic=$('#branchImg'),url=photoURL($('#photo-url').value)||b.autoPhoto;
 pic.hidden=true;pic.referrerPolicy='no-referrer';
 pic.onload=()=>pic.hidden=false;pic.onerror=()=>{pic.hidden=true;$('#branchStatus').textContent+=' Image unavailable.'};
 if(url){if(pic.src===url&&pic.naturalWidth)pic.hidden=false;else pic.src=url}
 else pic.removeAttribute('src')
}
function lookupBusy(busy){
 $('#add-form [type=submit]').disabled=busy;
 $('#add-form').setAttribute('aria-busy',String(busy))
}
function resetBranch(p){
 lookupBusy(false);
 branchSeq++;autoValues={};selectedBranch=cleanBranch(p?.branch);
 $('#branchFields').hidden=$('#branchExtras').hidden=!!p&&!p.custom;
 $('#branchExtras').open=false;
 $('#branchAddr').value=selectedBranch.address;
 $('#branchPrice').value=selectedBranch.price;
 $('#branchMenu').value=selectedBranch.menu;
 $('#branchPreview').hidden=true;
 if(p?.custom)previewBranch('')
}
function fillField(id,value){
 const el=$(id);if(!value||el.value.trim()&&el.value!==autoValues[id])return;
 el.value=value;autoValues[id]=value;
}
function invalidateBranch(){
 lookupBusy(false);
 branchSeq++;
 for(const [key,value] of Object.entries(autoValues))if($(key).value===value)$(key).value='';
 if(!$('#new-dishes').value)loadDishes(null);
 autoValues={};selectedBranch={};$('#branchPreview').hidden=true
}
async function chooseBranch(p,address){
 resetWeb();$("#official").open=false;
 const seq=++branchSeq;
 clearSuggestions();
 $('#new-name').value=p.name.slice(0,80);
 $('#branchAddr').value=address.slice(0,220);
 autoValues['#branchAddr']=$('#branchAddr').value;
 selectedBranch={area:p.district||p.locality||p.city||Travel.city.name,coords:p.coords};
 const neat=s=>s.toLowerCase().replace(/[^a-z0-9\u3400-\u9fff]/g,'');
 const match=[...originals.values()].find(x=>x.address&&Travel.city.key==='Boston'&&neat(x.name)===neat(p.name)&&p.street&&neat(x.address).includes(neat(p.street).slice(0,6))&&p.housenumber&&x.address.startsWith(p.housenumber.split(/\D/)[0]));
 const duplicate=places.some(x=>x!==editingPlace&&x.type===section&&((match&&match.id===x.id)||(x.branch?.address===address&&x.name===p.name)));
 const warning=duplicate?'Already listed at this address. ':'';
 lookupBusy(true);
 previewBranch(warning+'Checking the listing and linked menu…');
 const ref=({N:'node',W:'way',R:'relation'})[p.osm_type]+'/'+p.osm_id;
 let info=p.siteInfo||{};
 if(!p.siteInfo)try{
  const r=await fetch('https://qxz-boston-shared.safesole256.chatgpt.site/venue?id='+ref,{signal:AbortSignal.timeout(11000)});
  if(r.ok)info=await r.json()
 }catch{}
 if(seq!==branchSeq||!$('#add-dialog').open)return;
 lookupBusy(false);
 const site=photoURL(info.website),host=site?new URL(site).hostname.replace(/^www\./,''):'';
 const brand=knownBrands.find(([domain])=>host===domain||host.endsWith('.'+domain));
 const photo=photoURL(match&&storePhotos[match.id-101]||info.photo||brand?.[2]);
 const dishes=match?.dishes||info.items?.join(' · ')||brand?.[3]||'';
 const menu=photoURL(match?.url||info.menu||(brand?.[1]!==site?brand?.[1]:''));
 selectedBranch.website=site;
 selectedBranch.note=brand?'Brand highlights. Items may vary by location.':'Confirm availability and prices with the store.';
 const hint=match?.cuisine||(categoriesFor(section).includes(info.cuisine)?info.cuisine:null)||categoriesFor(section).find(c=>info.cuisine?.toLowerCase().split(';').includes(c.toLowerCase()))||
 (section==='Dessert'?brand?.[4]||({bakery:'Bakery',ice_cream:'Ice cream',cafe:'Café',pastry:'Bakery',coffee:'Café'})[p.osm_value]:null);
 if(!editingPlace&&category==='All'&&$('#new-cuisine').value===categoriesFor(section)[0])$('#new-cuisine').value=hint||'Other';
 selectedBranch.autoPhoto=photo;
 fillField('#new-description',match?.desc||'');
 if(dishes&&!$('#new-dishes').value){loadDishes({dishes});autoValues['#new-dishes']=$('#new-dishes').value}
 fillField('#branchMenu',menu);
 if(match?.range)fillField('#branchPrice',/^[0-9]/.test(match.range)?'$'+match.range:match.range);
 previewBranch(warning+[(photo||photoURL($('#photo-url').value))?'Photo found.':'No photo found.',dishes?'Review the dishes below.':menu?'Open Menu for current items.':'No published dishes found. Add dishes manually or save the store only.'].join(' '))
}
for(const id of ['#branchPrice','#branchMenu','#photo-url'])$(id).addEventListener('change',()=>previewBranch());
$('#add-dialog').addEventListener('close',()=>branchSeq++);

let searchTimer,lookup;
function clearSuggestions(){
 clearTimeout(searchTimer);lookup?.abort();$('#matches').replaceChildren()
}
const tartSite={name:'Diamond Tart',address:'181 Harvard Ave, Allston, Boston, MA 02134',website:'https://www.diamondtart.com/',menu:'https://www.diamondtart.com/menu/',photo:'https://website-cdn.menusifu.com/wp-content/uploads/diamondtart.com/2025/06/Diamond-Tart-Bubble-Tea-Store-Pistachio-Croissant-Egg-Tart-Boston.png',items:['Classic Croissant Egg Tart','Pistachio Croissant Egg Tart','Cinnamon Apple Croissant Egg Tart','Pistachio Canele','Roselle Lychee Bloom','Pistachio Coconut Tea'],cuisine:'Bakery'};
let webToken=0;
function resetWeb(){
 webToken++;
 $('#web-choice').replaceChildren();
 $('#web-state').textContent='';
 $('#web-find').href='https://www.google.com/search?q='+encodeURIComponent([$('#new-name').value,Travel.city.name,'official website menu'].join(' '));
}
function offerWebsite(info){
 const name=typeof info.name==='string'&&info.name.trim()||$('#new-name').value.trim();
 const choice=document.createElement('button');
 choice.type='button';choice.className='filter';
 choice.textContent=[info.title||name,info.address,new URL(info.website).hostname].filter(Boolean).join(' · ');
 choice.onclick=()=>{
  const address=info.address||$('#branchAddr').value.trim();
  invalidateBranch();
  $('#official').open=false;
  resetWeb();
  chooseBranch({name,city:Travel.city.name,siteInfo:info},address);
 };
 $('#web-choice').replaceChildren(choice);
 $('#web-state').textContent='Check the store and address. Select the result to use it.';
}
function suggestWebsite(){
 resetWeb();
 $("#web-domain").value="";
 const key=$('#new-name').value.toLowerCase().replace(/\s/g,'');
 if(Travel.city.key==='Boston'&&section==='Dessert'&&['diamondtart','dimondtart'].some(n=>key.length>=5&&n.startsWith(key))){
  $('#official').open=true;offerWebsite(tartSite);
 }
}
$('#new-name').addEventListener('input',suggestWebsite);
$('#web-domain').addEventListener('input',resetWeb);
$('#web-domain').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('#web-check').click()}};
$('#web-check').onclick=async()=>{
 resetWeb();
 const token=webToken,name=$('#new-name').value.trim();
 if(!name){$('#new-name').focus();return}
 const raw=$('#web-domain').value.trim()||name.toLowerCase().replace(/[^a-z0-9]/g,'')+'.com';
 try{
  const url=new URL(/^https?:\/\//i.test(raw)?raw:'https://'+raw);
  const host=url.hostname.replace(/^www\./,'');
  if(!host.includes('.')||url.username||url.password||url.port)throw Error();
  if(host==='diamondtart.com'&&Travel.city.key==='Boston')return offerWebsite(tartSite);
  $('#web-state').textContent='Checking website…';
  for(const domain of [url.hostname,url.hostname===host?'www.'+host:host]){
   const res=await fetch('https://qxz-boston-shared.safesole256.chatgpt.site/homepage?host='+encodeURIComponent(domain),{signal:AbortSignal.timeout(10000)});
   if(token!==webToken)return;
   if(!res.ok)continue;
   const info=await res.json();
   if(token!==webToken)return;
   if(!$('#web-domain').value.trim()&&![info.title,info.name].some(v=>v&&v.toLowerCase().replace(/[^a-z0-9]/g,'').includes(host.split('.')[0])))continue;
   return offerWebsite(info);
  }
  const brand=knownBrands.find(b=>b[0]===host);
  if(brand)return offerWebsite({website:'https://'+host+'/',menu:brand[1],photo:brand[2],items:brand[3].split(' · '),cuisine:brand[4]});
  throw Error();
 }catch{if(token===webToken)$('#web-state').textContent='No details found. Check the website or enter the store manually.'}
};
function findBranches(e){
 clearSuggestions();
 if($('#branchFields').hidden)return;
 if(e.target.id==='branchAddr'&&selectedBranch.website&&!selectedBranch.coords){selectedBranch.address=e.target.value;previewBranch();return}
 if(e.target.id==='new-name'&&editingPlace&&!autoValues['#branchAddr'])return;
 invalidateBranch();
 const loc=$('#branchAddr').value.trim();
 const q=$('#new-name').value.trim(),box=$('#matches');
 if(q.length<(Travel.city.code==='CN'?2:3))return;
 box.textContent='Looking near '+Travel.city.name+'…';
 searchTimer=setTimeout(async()=>{
  const task=lookup=new AbortController();
  const url=new URL('https://photon.komoot.io/api/');
  url.search=new URLSearchParams(Travel.params(q));
  const timeout=setTimeout(()=>task.abort(),9000);
  try{
   const data=await fetch(url,{signal:task.signal,referrerPolicy:'no-referrer'}).then(r=>r.json());
   if(lookup!==task||!$('#add-dialog').open||$('#new-name').value.trim()!==q)return;
   const dessert=section==='Dessert';
   const tags=dessert?['bakery','cafe','ice_cream','pastry','confectionery','chocolate','tea','coffee','dessert','restaurant','fast_food']:['restaurant','fast_food','food_court','cafe','bar','pub','bakery','deli','pizza','biergarten'];
   const hits=data.features.map(x=>({...x.properties,coords:x.geometry.coordinates})).filter(p=>p.name&&tags.includes(p.osm_value));
   if(dessert)hits.sort((a,b)=>Number(tags.indexOf(a.osm_value)>8)-Number(tags.indexOf(b.osm_value)>8));
   box.replaceChildren();
   const seen=new Set();
   for(const p of hits){
    const location=[[p.housenumber,p.street].filter(Boolean).join(' '),p.district||p.locality,p.city,p.state].filter(Boolean).join(', ');
    if(loc&&!location.toLowerCase().includes(loc.toLowerCase()))continue;
    if(seen.has(p.name+location)&&p.housenumber)continue;
    seen.add(p.name+location);
    const button=document.createElement('button'),label=document.createElement('strong'),detail=document.createElement('small');
    button.type='button';label.textContent=p.name;detail.textContent=(location||p.osm_value)+(!p.street?' · '+p.coords[1].toFixed(4)+', '+p.coords[0].toFixed(4):'');
    button.append(label,detail);
    button.onclick=()=>chooseBranch(p,location);
    box.append(button);if(box.children.length>=7)break
   }
   if(!seen.size){box.textContent='No map matches. Try the official website below.';$('#official').open=true}
  }catch{if(lookup===task&&$('#new-name').value.trim()===q){box.textContent='Map search unavailable. Try the official website below.';$('#official').open=true}}
  finally{clearTimeout(timeout)}
 },450)
}
$('#new-name').addEventListener('input',findBranches);
$('#branchAddr').addEventListener('input',findBranches);
$('#add-dialog').addEventListener('close',clearSuggestions);