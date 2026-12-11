const $=(s,r=document)=>r.querySelector(s);
const money=n=>"R"+n.toFixed(2);
let cart=JSON.parse(localStorage.getItem("mm_cart")||"{}");
const f={q:"",cat:"All",max:1000,sort:"popular",vq:""};
const vend=id=>VENDORS.find(v=>v.id==id);

/* ---------- cart ---------- */
const items=()=>Object.keys(cart).map(id=>({...PRODUCTS.find(x=>x.id==id),qty:cart[id]}));
const total=()=>items().reduce((s,i)=>s+i.price*i.qty,0);
const save=()=>{localStorage.setItem("mm_cart",JSON.stringify(cart));drawCart()};
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),1500)}
function add(id,n=1){const p=PRODUCTS.find(x=>x.id==id);if(p.stock<=0)return toast("Out of stock");
  cart[id]=Math.min((cart[id]||0)+n,p.stock);save();toast("Added to cart")}
function qty(id,d){cart[id]=Math.min(cart[id]+d,PRODUCTS.find(x=>x.id==id).stock);if(cart[id]<=0)delete cart[id];save()}
function drawCart(){
  const it=items();
  $("#cartCount").textContent=it.reduce((s,i)=>s+i.qty,0);
  $("#cartTotal").textContent=money(total());
  $("#cartList").innerHTML=it.length?it.map(i=>`<div class="line"><div><b>${i.n}</b><div class="muted">${money(i.price)} - ${vend(i.v).name}</div></div>
  <div class="qty"><button data-q="${i.id}" data-d="-1" aria-label="Decrease">-</button>${i.qty}<button data-q="${i.id}" data-d="1" aria-label="Increase">+</button></div></div>`).join(""):'<p class="muted">Your cart is empty. Find something you like in Products.</p>';
}
const openCart=o=>{$("#drawer").classList.toggle("open",o);$("#scrim").classList.toggle("show",o)};

/* ---------- reusable pieces ---------- */
const stars=r=>"★ "+r.toFixed(1);
const prodCard=p=>`<article class="card"><a class="thumb" href="#product/${p.id}" aria-label="View ${p.n}">${p.e}</a><div class="body">
 <h3><a href="#product/${p.id}">${p.n}</a></h3><div class="muted"><a href="#vendor/${p.v}"><u>${vend(p.v).name}</u></a> - ${p.c}</div>
 <div class="muted">${stars(p.rating)}</div><span class="tag ${p.stock?"ok":"off"}">${p.stock?p.stock+" in stock":"Out of stock"}</span>
 <div class="row" style="margin-top:auto"><span class="price">${money(p.price)}</span><button class="btn sm" data-add="${p.id}" ${p.stock?"":"disabled"}>Add to cart</button></div></div></article>`;
const vendCard=v=>`<article class="card"><a class="thumb" href="#vendor/${v.id}">${v.e}</a><div class="body"><h3><a href="#vendor/${v.id}">${v.name}</a></h3>
 <p class="muted">${v.desc}</p><div class="muted">${v.cats.join(", ")} - ${stars(v.rating)}</div><div class="muted">${PRODUCTS.filter(p=>p.v==v.id).length} products</div>
 <a class="btn sm ghost" style="margin-top:auto;text-align:center" href="#vendor/${v.id}">Visit store</a></div></article>`;
const grid=(l,fn,empty)=>l.length?`<div class="grid">${l.map(fn).join("")}</div>`:`<p class="muted">${empty}</p>`;

/* ---------- views ---------- */
const views={
 home:()=>`<div class="hero"><div><h1>One marketplace. Every kind of seller.</h1><p>Shop electronics, fashion, home, beauty and sports gear from independent vendors. One cart, one checkout.</p>
  <div class="cta"><a class="btn" href="#products">Shop products</a><a class="btn ghost" href="#vendors">Meet the vendors</a></div></div>
  <div class="hero-art"><span>🎧</span><span>🧥</span><span>🛋️</span><span>🧴</span><span>🧘</span><span>🔋</span></div></div>
  <div class="sec"><h2>Categories</h2><div class="chips">${CATS.map(c=>`<a class="chip" href="#products" data-cat="${c}">${c}</a>`).join("")}</div></div>
  <div class="sec soft"><h2>Featured products</h2>${grid([...PRODUCTS].sort((a,b)=>b.pop-a.pop).slice(0,4),prodCard)}</div>
  <div class="sec"><h2>Top vendors</h2>${grid([...VENDORS].sort((a,b)=>b.rating-a.rating).slice(0,3),vendCard)}</div>
  <div class="sec soft"><div class="offers"><div class="offer"><b>10% off</b>your first order with MARKET10</div><div class="offer"><b>Free delivery</b>over R500</div><div class="offer"><b>New vendors</b>apply to sell on Bazaar Row</div></div></div>`,
 products:()=>{
  let l=PRODUCTS.filter(p=>p.n.toLowerCase().includes(f.q.toLowerCase())&&(f.cat=="All"||p.c==f.cat)&&p.price<=f.max);
  l.sort((a,b)=>f.sort=="rating"?b.rating-a.rating:f.sort=="low"?a.price-b.price:f.sort=="high"?b.price-a.price:b.pop-a.pop);
  return `<div class="sec"><h2>Products</h2><div class="bar"><label>Search products<input id="q" value="${f.q}" placeholder="e.g. mug"></label>
  <label>Category<select id="cat"><option>All</option>${CATS.map(c=>`<option ${c==f.cat?"selected":""}>${c}</option>`).join("")}</select></label>
  <label>Max price: <span id="maxLbl">R${f.max}</span><input type="range" id="max" min="50" max="1000" step="50" value="${f.max}"></label>
  <label>Sort by<select id="sort">${[["popular","Most popular"],["rating","Top rated"],["low","Price: low to high"],["high","Price: high to low"]].map(o=>`<option value="${o[0]}" ${o[0]==f.sort?"selected":""}>${o[1]}</option>`).join("")}</select></label></div>
  <div id="plist">${grid(l,prodCard,"No products match your filters. Try a higher price or another category.")}</div></div>`},
 vendors:()=>`<div class="sec"><h2>Vendors</h2><div style="max-width:320px;margin-bottom:1rem"><input id="vq" value="${f.vq}" placeholder="Search vendors" aria-label="Search vendors"></div>
  <div id="vlist">${grid(VENDORS.filter(v=>v.name.toLowerCase().includes(f.vq.toLowerCase())),vendCard,"No vendors match that name.")}</div></div>`,
 product:id=>{const p=PRODUCTS.find(x=>x.id==id);if(!p)return views.notfound();const v=vend(p.v);
  return `<div class="sec"><p class="muted"><a href="#products"><u>Products</u></a> / ${p.n}</p><div class="detail" style="margin-top:1rem"><div class="thumb">${p.e}</div><div>
  <h1>${p.n}</h1><p class="muted">Sold by <a href="#vendor/${v.id}"><u>${v.name}</u></a> - ${stars(p.rating)}</p><p class="price" style="font-size:1.8rem;margin:.6rem 0">${money(p.price)}</p>
  <p>${p.d}</p><p style="margin:.8rem 0"><span class="tag ${p.stock?"ok":"off"}">${p.stock?p.stock+" in stock":"Out of stock"}</span></p>
  <button class="btn" data-add="${p.id}" ${p.stock?"":"disabled"}>Add to cart</button>
  <h3 style="margin:1.5rem 0 .5rem">Specifications</h3><table>${Object.entries(p.specs).map(([k,x])=>`<tr><th>${k}</th><td>${x}</td></tr>`).join("")}</table></div></div>
  <h3 style="margin:2rem 0 .5rem">Reviews</h3>${REVIEWS.map(r=>`<div class="review"><b>${r.n}</b> <span class="muted">${"★".repeat(r.s)}</span><p>${r.t}</p></div>`).join("")}</div>`},
 vendor:id=>{const v=vend(id);if(!v)return views.notfound();
  return `<div class="sec"><div class="vhead"><div class="thumb">${v.e}</div><div><h1>${v.name}</h1><p>${v.desc}</p><p class="muted">${stars(v.rating)} - ${v.email} - ${v.phone}</p></div></div>
  <h2>Products from ${v.name}</h2>${grid(PRODUCTS.filter(p=>p.v==v.id),prodCard,"No products yet.")}</div>`},
 checkout:()=>`<div class="sec"><h2>Checkout</h2><div class="two"><form id="orderForm" novalidate class="box">
  <div class="f"><label for="name">Full name</label><input id="name" autocomplete="name"><div class="err" data-e="name"></div></div>
  <div class="f"><label for="email">Email</label><input id="email" type="email" autocomplete="email"><div class="err" data-e="email"></div></div>
  <div class="f"><label for="phone">Phone number</label><input id="phone" type="tel" autocomplete="tel"><div class="err" data-e="phone"></div></div>
  <div class="f"><label for="addr">Delivery address</label><textarea id="addr" rows="3"></textarea><div class="err" data-e="addr"></div></div>
  <button class="btn" type="submit">Confirm order</button></form>
  <div class="box"><h3>Order summary</h3>${items().length?items().map(i=>`<div class="line"><span>${i.qty} x ${i.n}</span><b>${money(i.price*i.qty)}</b></div>`).join("")+`<div class="line"><b>Total</b><b>${money(total())}</b></div>`:'<p class="muted">Your cart is empty. <a href="#products"><u>Browse products</u></a>.</p>'}</div></div></div>`,
 order:()=>{const o=JSON.parse(localStorage.getItem("mm_order")||"null");
  return `<div class="sec">${!o?'<p>No recent order. <a href="#products"><u>Start shopping</u></a>.</p>':`<div class="ok-msg">Order confirmed. Thank you, ${o.name}! A confirmation will be sent to ${o.email}.</div>
  <div class="two"><div class="box"><h3>Items</h3>${o.items.map(i=>`<div class="line"><span>${i.qty} x ${i.n} <span class="muted">(${vend(i.v).name})</span></span><b>${money(i.price*i.qty)}</b></div>`).join("")}<div class="line"><b>Total</b><b>${money(o.total)}</b></div></div>
  <div class="box"><h3>Delivery details</h3><p>${o.name}</p><p>${o.phone}</p><p>${o.addr}</p><p class="muted">Order #${o.id}</p></div></div>`}</div>`},
 notfound:()=>'<div class="sec"><h2>Page not found</h2><p><a href="#home"><u>Go back home</u></a></p></div>'
};

/* ---------- router ---------- */
function route(){
  const [name,id]=(location.hash.slice(1)||"home").split("/");
  $("#app").innerHTML=(views[name]||views.notfound)(id);
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("on",a.dataset.nav==name||(name=="product"&&a.dataset.nav=="products")||(name=="vendor"&&a.dataset.nav=="vendors")));
  openCart(false);scrollTo(0,0);
}
function refresh(){const h=location.hash;const y=scrollY;route();scrollTo(0,y)}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-add],[data-q],[data-cat]");if(!t)return;
  if(t.dataset.add)add(+t.dataset.add);
  else if(t.dataset.q)qty(+t.dataset.q,+t.dataset.d);
  else if(t.dataset.cat)f.cat=t.dataset.cat;
});
document.addEventListener("input",e=>{
  const i=e.target.id;
  if(i=="q"){f.q=e.target.value;$("#plist").innerHTML=filtered()}
  if(i=="max"){f.max=+e.target.value;$("#maxLbl").textContent="R"+f.max;$("#plist").innerHTML=filtered()}
  if(i=="vq"){f.vq=e.target.value;$("#vlist").innerHTML=grid(VENDORS.filter(v=>v.name.toLowerCase().includes(f.vq.toLowerCase())),vendCard,"No vendors match that name.")}
});
document.addEventListener("change",e=>{
  if(e.target.id=="cat"){f.cat=e.target.value;$("#plist").innerHTML=filtered()}
  if(e.target.id=="sort"){f.sort=e.target.value;$("#plist").innerHTML=filtered()}
});
function filtered(){
  let l=PRODUCTS.filter(p=>p.n.toLowerCase().includes(f.q.toLowerCase())&&(f.cat=="All"||p.c==f.cat)&&p.price<=f.max);
  l.sort((a,b)=>f.sort=="rating"?b.rating-a.rating:f.sort=="low"?a.price-b.price:f.sort=="high"?b.price-a.price:b.pop-a.pop);
  return grid(l,prodCard,"No products match your filters. Try a higher price or another category.");
}
$("#cartBtn").onclick=()=>openCart(true);$("#closeCart").onclick=()=>openCart(false);$("#scrim").onclick=()=>openCart(false);
$("#clearBtn").onclick=()=>{cart={};save()};

/* ---------- checkout validation ---------- */
document.addEventListener("submit",e=>{
  if(e.target.id!="orderForm")return;e.preventDefault();
  const v={name:$("#name").value.trim(),email:$("#email").value.trim(),phone:$("#phone").value.trim(),addr:$("#addr").value.trim()};
  const err={};
  if(v.name.length<2)err.name="Enter your full name.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))err.email="Enter a valid email address.";
  if(!/^[0-9+\s()-]{9,15}$/.test(v.phone))err.phone="Enter a valid phone number (9-15 digits).";
  if(v.addr.length<8)err.addr="Enter your full delivery address.";
  document.querySelectorAll("[data-e]").forEach(d=>d.textContent=err[d.dataset.e]||"");
  if(!items().length)return toast("Your cart is empty");
  if(Object.keys(err).length)return;
  localStorage.setItem("mm_order",JSON.stringify({...v,items:items(),total:total(),id:Date.now().toString().slice(-6)}));
  cart={};save();location.hash="order";
});
addEventListener("hashchange",route);
drawCart();route();
