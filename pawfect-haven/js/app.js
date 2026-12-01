const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const peso=n=>'₱'+Math.round(n).toLocaleString();
const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SEED_P=[
[1,'Premium Dog Kibble 5kg','Food',1250,'🍖','Balanced everyday nutrition for adult dogs.','https://loremflickr.com/480/320/dog,food?lock=1'],
[2,'Ocean Fish Cat Food 3kg','Food',980,'🐟','Omega-rich recipe for a shiny coat.','https://loremflickr.com/480/320/cat,food?lock=2'],
[3,'Puppy Growth Formula 2kg','Food',720,'🥣','Soft kibble with calcium for growing pups.','https://loremflickr.com/480/320/puppy,food?lock=3'],
[4,'Squeaky Bone Toy','Toys',150,'🦴','Durable chew toy with a loud squeak.','https://loremflickr.com/480/320/dog,toy?lock=4'],
[5,'Feather Wand Teaser','Toys',120,'🪶','Keeps indoor cats sprinting.','https://loremflickr.com/480/320/cat,toy?lock=5'],
[6,'Rope Tug Ball','Toys',180,'🪢','Cotton rope for tug-of-war and teeth.','https://loremflickr.com/480/320/dog,rope?lock=6'],
[7,'Adjustable Paw Collar','Accessories',220,'🎀','Soft nylon, quick-release buckle.','https://loremflickr.com/480/320/dog,collar?lock=7'],
[8,'Cozy Cloud Pet Bed','Accessories',1450,'🛏️','Washable bed with a raised edge.','https://loremflickr.com/480/320/pet,bed?lock=8'],
[9,'Reflective Walking Leash','Accessories',340,'🦮','1.5m leash, visible at night.','https://loremflickr.com/480/320/dog,leash?lock=9'],
[10,'Oatmeal Pet Shampoo','Care',260,'🧴','Gentle for sensitive skin.','https://loremflickr.com/480/320/dog,bath?lock=10'],
[11,'Deshedding Brush','Care',310,'🪮','Cuts loose fur by half.','https://loremflickr.com/480/320/dog,brush?lock=11'],
[12,'Dental Chew Sticks (20)','Care',280,'🪥','Fresher breath, cleaner teeth.','https://loremflickr.com/480/320/dog,treat?lock=12']];
const SEED_USERS=[{name:'Demo Owner',username:'pawlover',email:'demo@pawfect.com',password:'Paw12345',role:'user'},{name:'Shop Admin',username:'admin',email:'admin@pawfect.com',password:'Admin123',role:'admin'}];
const allUsers=()=>{let u=store('users');if(!u){u=SEED_USERS;store('users',u)}return u};
const getP=()=>{let p=store('products2');if(!p){p=SEED_P;store('products2',p)}return p};
let PRODUCTS=getP();
const esc=s=>String(s).replace(/"/g,'&quot;').replace(/</g,'&lt;');
const pic=p=>p[6]?`<img src="${esc(p[6])}" alt="${esc(p[1])}" loading="lazy" onerror="this.outerHTML='${esc(p[4]||'🐾')}'">`:(p[4]||'🐾');
const badge=s=>`<span class="bd ${s}">${s=='accepted'?'Accepted':s=='declined'?'Declined':'Pending'}</span>`;
const dt=d=>new Date(d).toLocaleString('en-PH',{dateStyle:'medium',timeStyle:'short'});
function receipt(o){const m=$('#rc');
m.innerHTML=`<div class="rec"><h3>🐾 PawFect Haven</h3><p>Official receipt (simulated)</p><hr>
<p><b>Order no.</b> ${o.id}<br><b>Date</b> ${dt(o.date)}<br><b>Customer</b> ${o.name}<br><b>Deliver to</b> ${o.address}<br><b>Status</b> ${badge(o.status)}</p><hr>
${o.items.map(i=>`<div class="rl"><span>${i.qty} × ${i.name}</span><span>${peso(i.price*i.qty)}</span></div>`).join('')}<hr>
<div class="rl"><b>Total (cash on delivery)</b><b>${peso(o.total)}</b></div><p style="margin-top:14px;font-size:.85rem;color:var(--mut)">Thank you for shopping at PawFect Haven!</p>
<div class="row no-print"><button class="btn s b" onclick="print()">Print receipt</button><button class="btn s" id="rx">Close</button></div></div>`;
m.classList.add('on');$('#rx').onclick=()=>m.classList.remove('on')}

let cart=store('cart')||{};
function toast(m){let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.append(t)}
t.textContent=m;requestAnimationFrame(()=>t.classList.add('on'));clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),3200)}
const NAV=[['index','Home'],['about','About'],['shop','Shop'],['services','Grooming'],['contact','Book']];
function layout(){
const pg=document.body.dataset.page,u=store('user');PRODUCTS=getP();const nv=[...NAV,...(u?[['orders','My Orders']]:[]),...(u&&u.role=='admin'?[['admin','Admin']]:[])];
$('#hdr').innerHTML=`<header><div class="wrap bar"><a class="logo" href="index.html">🐾 PawFect Haven</a>
<nav id="nav" aria-label="Main">${nv.map(([f,n])=>`<a class="l ${pg==f?'on':''}" href="${f}.html">${n}</a>`).join('')}</nav>
<div class="tools"><button class="cartb" id="cb" aria-label="Open cart">🛒<b id="cn">0</b></button>
${u?`<a class="btn s b" href="#" id="out">Hi, ${u.name.split(' ')[0]} · Log out</a>`:`<a class="btn s b" href="login.html">Log in</a>`}
<button class="burger" id="bg" aria-label="Menu">☰</button></div></div></header>
<div class="ov" id="ov"></div><aside class="drawer" id="dr" aria-label="Shopping cart"><div class="top"><h3>Your cart</h3><button class="chip" id="cx">Close</button></div>
<div class="items" id="ci"></div><div class="field" style="margin:10px 0 0"><input id="addr" placeholder="Delivery address (required)" aria-label="Delivery address" autocomplete="street-address"><small></small></div><div class="tot"><span>Total</span><span id="ct">₱0</span></div><button class="btn b w" id="co">Check out</button></aside>`;
$('#ftr').innerHTML=`<footer><div class="wrap"><div class="g"><div><a class="logo" href="index.html">🐾 PawFect Haven</a><p style="margin-top:10px;max-width:320px">Pet supplies and grooming for the ones who greet you at the door.</p></div>
<div><h3>Explore</h3>${NAV.map(([f,n])=>`<a href="${f}.html">${n}</a>`).join('')}</div><div><h3>Account</h3><a href="login.html">Log in</a><a href="signup.html">Sign up</a><a href="forgot.html">Forgot password</a></div></div>
<div class="c"><span>© 2026 PawFect Haven · Student project</span><span id="clk"></span></div></div></footer>`;
const hd=$('header');addEventListener('scroll',()=>hd.classList.toggle('sc',scrollY>10),{passive:true});
$('#bg').onclick=()=>$('#nav').classList.toggle('on');
$('#cb').onclick=()=>drawer(1);$('#cx').onclick=$('#ov').onclick=()=>drawer(0);
$('#co').onclick=checkout;const o=$('#out');if(o)o.onclick=e=>{e.preventDefault();if(confirm('Log out of PawFect Haven?')){store('user',null);location.href='index.html'}};
const tick=()=>$('#clk').textContent=new Date().toLocaleString('en-PH',{weekday:'short',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});tick();setInterval(tick,30000);
renderCart();
}
const drawer=on=>{$('#dr').classList.toggle('on',!!on);$('#ov').classList.toggle('on',!!on)};
function renderCart(bump){
const ids=Object.keys(cart),n=ids.reduce((s,i)=>s+cart[i],0),tot=ids.reduce((s,i)=>s+cart[i]*PRODUCTS.find(p=>p[0]==i)[3],0);
const b=$('#cn');b.textContent=n;if(bump){b.classList.add('pop');setTimeout(()=>b.classList.remove('pop'),250)}
$('#ci').innerHTML=ids.length?ids.map(i=>{const p=PRODUCTS.find(p=>p[0]==i);return`<div class="it"><em>${pic(p)}</em><div><b>${p[1]}</b><br>${peso(p[3])}</div>
<div class="q"><button data-d="-1" data-i="${i}" aria-label="Less">−</button>${cart[i]}<button data-d="1" data-i="${i}" aria-label="More">+</button></div></div>`}).join(''):'<p class="empty">Your cart is empty. Add something tail-wag worthy.</p>';
$('#ct').textContent=peso(tot);store('cart',cart);
$$('.q button').forEach(x=>x.onclick=()=>{const i=x.dataset.i;cart[i]+=+x.dataset.d;if(cart[i]<1)delete cart[i];renderCart()});
}
function add(id){cart[id]=(cart[id]||0)+1;renderCart(1);toast('Added to cart')}
function checkout(){
const ids=Object.keys(cart);if(!ids.length)return toast('Add an item before checking out');
const u=store('user');if(!u){toast('Please log in to check out');return setTimeout(()=>location.href='login.html',1200)}
const a=$('#addr').value.trim();if(!check($('#addr'),a.length>=8,'Enter your delivery address (8+ characters).'))return;
const items=ids.map(i=>{const p=PRODUCTS.find(p=>p[0]==i);return{id:+i,name:p[1],price:p[3],qty:cart[i],img:p[6]||'',emoji:p[4]}});
const total=items.reduce((s,x)=>s+x.price*x.qty,0);
if(!confirm(`Place this order for ${peso(total)}? Payment: cash on delivery.`))return;
store('orders',[{id:'PFH-'+Date.now().toString().slice(-7),email:u.email,name:u.name,address:a,items,total,status:'pending',date:new Date().toISOString()},...(store('orders')||[])]);
cart={};renderCart();drawer(0);toast('Order sent! Waiting for shop approval.');setTimeout(()=>location.href='orders.html',1000)}
function check(el,ok,msg){const f=el.closest('.field');f.classList.toggle('err',!ok);f.classList.toggle('ok',ok);$('small',f).textContent=ok?'':msg;return ok}
function show(el,type,text){el.className='msg show '+type;el.textContent=text}
function eyes(){$$('.eye').forEach(b=>b.onclick=()=>{const i=b.previousElementSibling;const s=i.type=='password';i.type=s?'text':'password';b.textContent=s?'🙈':'👁️'})}
function count(){$$('[data-count]').forEach(e=>{const t=+e.dataset.count;let n=0;const s=t/50;const iv=setInterval(()=>{n+=s;if(n>=t){n=t;clearInterval(iv)}e.textContent=Math.round(n).toLocaleString()+(e.dataset.s||'')},28)})}
const P={
index(){
$('#bubs').innerHTML=Array.from({length:14},()=>{const s=10+Math.random()*34;return`<i class="bub" style="width:${s}px;height:${s}px;left:${Math.random()*100}%;animation-duration:${8+Math.random()*10}s;animation-delay:${-Math.random()*14}s"></i>`}).join('');
$('#feat').innerHTML=PRODUCTS.filter(p=>[1,5,8,10].includes(p[0])).map(card).join('');bindAdd();count()},
shop(){
let cat='All';const cats=['All',...new Set(PRODUCTS.map(p=>p[2]))];
$('#chips').innerHTML=cats.map(c=>`<button class="chip ${c==cat?'on':''}">${c}</button>`).join('');
const run=()=>{const q=$('#q').value.toLowerCase().trim(),s=$('#sort').value;
let l=PRODUCTS.filter(p=>(cat=='All'||p[2]==cat)&&(p[1]+p[5]).toLowerCase().includes(q));
if(s=='lo')l.sort((a,b)=>a[3]-b[3]);if(s=='hi')l.sort((a,b)=>b[3]-a[3]);if(s=='az')l.sort((a,b)=>a[1].localeCompare(b[1]));
$('#grid').innerHTML=l.length?l.map((p,i)=>card(p,i)).join(''):'<p class="empty">No products match. Try a different word or category.</p>';
$('#cnt').textContent=l.length+' product'+(l.length==1?'':'s');bindAdd()};
$$('.chip',$('#chips')).forEach(b=>b.onclick=()=>{cat=b.textContent;$$('.chip',$('#chips')).forEach(x=>x.classList.toggle('on',x==b));run()});
$('#q').oninput=$('#sort').onchange=run;run()},
services(){
const base={Bath:350,Groom:650,Spa:950},mult={S:1,M:1.3,L:1.6};
const calc=()=>{let t=base[$('#pk').value]*mult[$('#sz').value]*($('#pt').value=='Cat'?1.15:1);
$$('.ad:checked').forEach(a=>t+=+a.value);const r=$('#rs');r.textContent=peso(t);r.classList.add('pop');setTimeout(()=>r.classList.remove('pop'),250)};
$$('#calc select,#calc input').forEach(x=>x.onchange=calc);calc();
$$('[data-pk]').forEach(b=>b.onclick=()=>{$('#pk').value=b.dataset.pk;calc();$('#calc').scrollIntoView({behavior:'smooth',block:'center'})})},
contact(){
const d=$('#dt');d.min=new Date().toISOString().slice(0,10);
const pk=new URLSearchParams(location.search).get('pkg');if(pk)$('#sv').value=pk;
$('#bf').onsubmit=e=>{e.preventDefault();const g=i=>$(i).value.trim();
const r=[check($('#nm'),g('#nm').length>=2,'Enter your full name.'),check($('#em'),EMAIL.test(g('#em')),'Enter a valid email like name@mail.com.'),
check($('#ph'),/^(09|\+639)\d{9}$/.test(g('#ph')),'Use a PH mobile number, e.g. 09171234567.'),
check($('#sv'),!!g('#sv'),'Choose a service.'),check($('#dt'),!!g('#dt')&&g('#dt')>=d.min,'Pick today or a future date.'),check($('#tm'),!!g('#tm'),'Pick a time.')];
if(r.includes(false))return show($('#bm'),'bad','Please fix the highlighted fields.');
if(confirm(`Request ${g('#sv')} on ${g('#dt')} at ${g('#tm')}?`)){store('bookings',[{id:'BK-'+Date.now().toString().slice(-6),name:g('#nm'),email:g('#em').toLowerCase(),phone:g('#ph'),service:g('#sv'),date:g('#dt'),time:g('#tm'),notes:g('#nt'),status:'pending'},...(store('bookings')||[])]);show($('#bm'),'good',`Thanks ${g('#nm').split(' ')[0]}! Your request is in. We'll confirm by email shortly.`);e.target.reset();$$('.field').forEach(f=>f.classList.remove('ok'))}}},
login(){eyes();
$('#lf').onsubmit=e=>{e.preventDefault();const id=$('#id').value.trim().toLowerCase(),pw=$('#pw').value;
const a=check($('#id'),id.length>0,'Enter your email or username.'),b=check($('#pw'),pw.length>0,'Enter your password.');if(!(a&&b))return;
const u=allUsers().find(u=>(u.email.toLowerCase()==id||u.username.toLowerCase()==id)&&u.password==pw);
if(!u)return show($('#lm'),'bad','Wrong email/username or password. Try again or reset your password.');
store('user',{name:u.name,email:u.email,role:u.role});show($('#lm'),'good',`Welcome back, ${u.name.split(' ')[0]}! Taking you to the shop…`);setTimeout(()=>location.href=u.role=='admin'?'admin.html':'shop.html',1100)}},
signup(){eyes();
$('#sf').onsubmit=e=>{e.preventDefault();const g=i=>$(i).value.trim(),pw=$('#pw').value;
const r=[check($('#fn'),g('#fn').length>=3,'Enter your full name.'),check($('#un'),/^\w{4,}$/.test(g('#un')),'4+ letters, numbers or underscores.'),
check($('#em'),EMAIL.test(g('#em')),'Enter a valid email.'),check($('#pw'),pw.length>=8&&/\d/.test(pw)&&/[A-Za-z]/.test(pw),'8+ characters with a letter and a number.'),
check($('#cp'),pw!==''&&pw===$('#cp').value,'Passwords do not match.')];
if(r.includes(false))return show($('#sm'),'bad','Please fix the highlighted fields.');
if(allUsers().some(u=>u.email==g('#em').toLowerCase()||u.username.toLowerCase()==g('#un').toLowerCase()))return show($('#sm'),'bad','That email or username is already registered.');
store('users',[...(store('users')||[]),{name:g('#fn'),username:g('#un'),email:g('#em').toLowerCase(),password:pw,role:'user'}]);
show($('#sm'),'good','Account created! Redirecting to log in…');setTimeout(()=>location.href='login.html',1300)}},
forgot(){
$('#ff').onsubmit=e=>{e.preventDefault();const em=$('#em').value.trim().toLowerCase();
if(!check($('#em'),EMAIL.test(em),'Enter a valid email address.'))return;
allUsers().some(u=>u.email==em)?show($('#fm'),'good',`Reset link sent to ${em} (simulated). Check your inbox.`):show($('#fm'),'bad','No account found with that email. Check the spelling or sign up.')}},
about(){count()},orders(){const u=store('user');
if(!u){$('#ol').innerHTML='<p class="empty">Please <a class="lnk" href="login.html">log in</a> to see your orders.</p>';return}
const draw=()=>{const l=$('#ol');if(!l)return;const os=(store('orders')||[]).filter(o=>o.email==u.email),bk=(store('bookings')||[]).filter(b=>b.email==u.email.toLowerCase()||b.email==u.email);
l.innerHTML=os.length?os.map(o=>`<article class="card"><div class="row" style="margin:0"><div><h3>${o.id}</h3><p>${dt(o.date)}</p></div>${badge(o.status)}</div>
<p style="margin:12px 0">${o.items.map(i=>i.qty+'× '+i.name).join(', ')}</p><div class="row"><span class="price">${peso(o.total)}</span>${o.status=='accepted'?`<button class="btn s b" data-r="${o.id}">View receipt</button>`:`<small style="color:var(--mut)">${o.status=='pending'?'Waiting for shop approval':'Order declined'}</small>`}</div></article>`).join(''):'<p class="empty">No orders yet. Visit the <a class="lnk" href="shop.html">shop</a> to place one.</p>';
$('#bl').innerHTML=bk.length?bk.map(b=>`<article class="card"><div class="row" style="margin:0"><h3>${b.service}</h3>${badge(b.status)}</div><p style="margin-top:8px">${b.date} at ${b.time}</p></article>`).join(''):'<p class="empty">No grooming bookings yet.</p>';
$$('[data-r]').forEach(b=>b.onclick=()=>receipt(os.find(o=>o.id==b.dataset.r)))};
draw();addEventListener('storage',draw);setInterval(()=>{if(!$('#rc.on'))draw()},3000)}
,admin(){const root=$('#ad'),u=store('user');
if(!u||u.role!='admin'){root.innerHTML='<h2>Admins only</h2><p style="margin:12px 0 20px;color:var(--mut)">Log in with the admin account to manage orders and products.</p><a class="btn b" href="login.html">Log in</a>';return}
let tab='orders',edit=null;
const F=(i,l,v='',x='')=>`<div class="field"><label for="${i}">${l}</label><input id="${i}" value="${esc(v)}" ${x}><small></small></div>`;
const setS=(k,id,s)=>{store(k,(store(k)||[]).map(x=>x.id==id?{...x,status:s}:x));R();toast('Marked '+s)};
const act=(k,o)=>['accepted','declined','pending'].filter(s=>s!=o.status).map(s=>`<button class="btn s ${s=='accepted'?'b':''}" data-k="${k}" data-i="${o.id}" data-s="${s}">${s=='pending'?'Reset':s=='accepted'?'Accept':'Decline'}</button>`).join(' ');
const R=()=>{const os=store('orders')||[],bk=store('bookings')||[];PRODUCTS=getP();const ep=PRODUCTS.find(p=>p[0]==edit)||[];
let h=`<div class="stats" style="margin:0 0 28px"><div><b>${os.length}</b>orders</div><div><b>${os.filter(o=>o.status=='pending').length}</b>pending</div><div><b>${peso(os.filter(o=>o.status=='accepted').reduce((s,o)=>s+o.total,0))}</b>accepted sales</div></div>
<div class="filters">${[['orders','Orders'],['bookings','Bookings'],['products2','Products']].map(([t,n])=>`<button class="chip ${t==tab?'on':''}" data-t="${t}">${n}</button>`).join('')}</div>`;
if(tab=='orders')h+=os.length?`<div class="grid">${os.map(o=>`<article class="card"><div class="row" style="margin:0"><h3>${o.id}</h3>${badge(o.status)}</div><p style="margin-top:8px">${o.name} (${o.email})<br>${o.address}<br>${dt(o.date)}</p><p style="margin:10px 0;color:var(--ink)">${o.items.map(i=>i.qty+'× '+i.name).join(', ')}</p><div class="price" style="margin-bottom:12px">${peso(o.total)}</div>${act('orders',o)}</article>`).join('')}</div>`:'<p class="empty">No orders yet.</p>';
if(tab=='bookings')h+=bk.length?`<div class="grid">${bk.map(b=>`<article class="card"><div class="row" style="margin:0"><h3>${b.service}</h3>${badge(b.status)}</div><p style="margin:8px 0 12px">${b.name} · ${b.phone}<br>${b.email}<br>${b.date} at ${b.time}${b.notes?'<br>Notes: '+esc(b.notes):''}</p>${act('bookings',b)}</article>`).join('')}</div>`:'<p class="empty">No booking requests yet.</p>';
if(tab=='products2')h+=`<div class="split" style="align-items:start"><form id="pf" novalidate><h3 style="margin-bottom:14px">${edit?'Edit product':'Add product'}</h3>${F('pn','Name',ep[1])}<div class="two">${F('pc','Category',ep[2],'list="cl"')}${F('pp','Price (₱)',ep[3],'type="number" min="1"')}</div><datalist id="cl"><option>Food<option>Toys<option>Accessories<option>Care</datalist>
${F('pd','Description',ep[5])}${F('pe','Fallback emoji',ep[4],'maxlength="4"')}${F('pi','Image link (URL)',ep[6],'placeholder="https://example.com/photo.jpg"')}<div class="tile" id="pv">${pic(ep)}</div>
<button class="btn b" type="submit">Save product</button> ${edit?'<button class="btn" type="button" id="pcx">Cancel</button>':''}</form>
<div>${PRODUCTS.map(p=>`<div class="ar"><span class="th">${pic(p)}</span><div style="flex:1"><b>${p[1]}</b><br><small>${p[2]} · ${peso(p[3])}</small></div><button class="btn s b" data-e="${p[0]}">Edit</button><button class="btn s" data-x="${p[0]}">Delete</button></div>`).join('')}</div></div>`;
root.innerHTML=h;
$$('[data-t]',root).forEach(b=>b.onclick=()=>{tab=b.dataset.t;edit=null;R()});
$$('[data-s]',root).forEach(b=>b.onclick=()=>setS(b.dataset.k,b.dataset.i,b.dataset.s));
$$('[data-e]',root).forEach(b=>b.onclick=()=>{edit=+b.dataset.e;R();scrollTo({top:0,behavior:'smooth'})});
$$('[data-x]',root).forEach(b=>b.onclick=()=>{if(confirm('Delete this product?')){store('products2',PRODUCTS.filter(p=>p[0]!=b.dataset.x));R();toast('Product deleted')}});
if(!$('#pf'))return;const px=$('#pcx');if(px)px.onclick=()=>{edit=null;R()};
$('#pi').oninput=()=>{const v=$('#pi').value.trim();$('#pv').innerHTML=pic(['','','','','',''+'',v]).replace('undefined','🐾')};
$('#pf').onsubmit=e=>{e.preventDefault();const g=i=>$(i).value.trim();
const r=[check($('#pn'),g('#pn').length>=3,'Enter a product name.'),check($('#pc'),g('#pc').length>=2,'Enter a category.'),check($('#pp'),+g('#pp')>0,'Enter a price above 0.'),check($('#pi'),!g('#pi')||/^https?:\/\//i.test(g('#pi')),'Image link must start with http:// or https://')];
if(r.includes(false))return;
const row=[edit||Math.max(0,...PRODUCTS.map(p=>p[0]))+1,g('#pn'),g('#pc'),+g('#pp'),g('#pe')||'🐾',g('#pd'),g('#pi')];
store('products2',edit?PRODUCTS.map(p=>p[0]==edit?row:p):[...PRODUCTS,row]);edit=null;R();toast('Product saved')}};
R()}
};
function card(p,i=0){return`<article class="card pop-in" style="animation-delay:${i*50}ms"><div class="tile">${pic(p)}</div><h3>${p[1]}</h3><p>${p[5]}</p><div class="row"><span class="price">${peso(p[3])}</span><button class="btn s b" data-add="${p[0]}">Add to cart</button></div></article>`}
const bindAdd=()=>$$('[data-add]').forEach(b=>b.onclick=()=>add(+b.dataset.add));
window.addEventListener('load',()=>{layout();const pg=document.body.dataset.page;P[pg]&&P[pg]();
const u=store('user');if(pg=='index'&&!sessionStorage.getItem('welcomed')){sessionStorage.setItem('welcomed',1);setTimeout(()=>toast(u?`Welcome back, ${u.name.split(' ')[0]}! 🐾`:'Welcome to PawFect Haven! 🐾'),900)}});
