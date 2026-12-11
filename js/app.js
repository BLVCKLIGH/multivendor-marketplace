const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>"R"+n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const MAXP=Math.ceil(Math.max(...PRODUCTS.map(p=>p.price))/500)*500;
let cart={};try{cart=JSON.parse(localStorage.getItem("mm_cart2")||"{}")}catch(e){}
const f={q:"",cat:"All",brand:"All",max:MAXP,sort:"popular",vq:""};
const vend=id=>VENDORS.find(v=>v.id==id),prod=id=>PRODUCTS.find(x=>x.id==id);
const ALLBRANDS=[...new Set(PRODUCTS.map(p=>p.brand))].sort((a,b)=>a.localeCompare(b));
const REALBRANDS=ALLBRANDS.filter(b=>BRANDS[b]);
const initials=n=>n.replace(/[^A-Za-z0-9 ]/g,"").split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const shop=p=>"https://www.takealot.com/all?qsearch="+encodeURIComponent(p.n);

/* ---------- images (real photos, emoji if one fails to load) ---------- */
const pic=(key,e,alt,w=640)=>`<img src="${U(IMG[key],w)}" alt="${esc(alt)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'fb',textContent:'${e}'}))">`;

/* ---------- cart ---------- */
const items=()=>Object.keys(cart).map(id=>prod(id)&&{...prod(id),qty:cart[id]}).filter(Boolean);
const total=()=>items().reduce((s,i)=>s+i.price*i.qty,0);
const save=()=>{try{localStorage.setItem("mm_cart2",JSON.stringify(cart))}catch(e){}drawCart()};
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),1600)}
function add(id,n=1){const p=prod(id);if(p.stock<=0)return toast("Out of stock");cart[id]=Math.min((cart[id]||0)+n,p.stock);save();toast("Added to cart")}
function qty(id,d){cart[id]=Math.min(cart[id]+d,prod(id).stock);if(cart[id]<=0)delete cart[id];save()}
function drawCart(){
  const it=items();
  $("#cartCount").textContent=it.reduce((s,i)=>s+i.qty,0);
  $("#cartTotal").textContent=money(total());
  $("#cartList").innerHTML=it.length?it.map(i=>`<div class="line"><div class="cl"><div class="cthumb">${pic(i.i,i.e,i.n,160)}</div><div><b>${esc(i.n)}</b><div class="muted">${money(i.price)} - ${esc(vend(i.v).name)}</div></div></div>
  <div class="qty"><button data-q="${i.id}" data-d="-1" aria-label="Decrease quantity of ${esc(i.n)}">-</button>${i.qty}<button data-q="${i.id}" data-d="1" aria-label="Increase quantity of ${esc(i.n)}">+</button></div></div>`).join(""):'<p class="muted">Your cart is empty. Find something you like in Products.</p>';
}
const openCart=o=>{$("#drawer").classList.toggle("open",o);$("#scrim").classList.toggle("show",o)};

/* ---------- reusable pieces ---------- */
const stars=r=>`<span class="star">★</span> ${r.toFixed(1)}`;
const prodCard=p=>`<article class="card"><div class="media"><a class="thumb" href="#product/${p.id}" aria-label="View ${esc(p.n)}">${pic(p.i,p.e,p.n)}</a><span class="brand-pill">${esc(p.brand)}</span>
 <a class="ext" href="${shop(p)}" target="_blank" rel="noopener noreferrer" title="Find this product online" aria-label="Find ${esc(p.n)} online (opens in a new tab)">↗</a>${p.stock?"":'<span class="sold">Sold out</span>'}</div>
 <div class="body"><h3><a href="#product/${p.id}">${esc(p.n)}</a></h3><div class="muted">by <a href="#vendor/${p.v}"><u>${esc(vend(p.v).name)}</u></a> - ${esc(p.c)}</div>
 <div class="muted">${stars(p.rating)}</div>
 <div class="row" style="margin-top:auto;padding-top:.5rem"><span class="price">${money(p.price)}</span><button class="btn sm" data-add="${p.id}" ${p.stock?"":"disabled"}>Add to cart</button></div></div></article>`;
const vendCard=v=>{const n=PRODUCTS.filter(p=>p.v==v.id).length;return `<article class="card vcard"><div class="media"><a class="thumb" href="#vendor/${v.id}" aria-label="Visit ${esc(v.name)}">${pic(v.i,v.e,v.name)}</a><span class="mono" style="--c:${v.color}" aria-hidden="true">${initials(v.name)}</span></div>
 <div class="body"><h3><a href="#vendor/${v.id}">${esc(v.name)}</a></h3><p class="muted">${esc(v.desc)}</p><div class="muted">${esc(v.cats.join(", "))} - ${stars(v.rating)}</div><div class="muted">${n} products</div>
 <a class="btn sm ghost" style="margin-top:auto" href="#vendor/${v.id}">Visit store</a></div></article>`};
const grid=(l,fn,empty)=>l.length?`<div class="grid">${l.map(fn).join("")}</div>`:`<p class="muted">${empty}</p>`;
const brandLinks=hidden=>REALBRANDS.map(b=>`<a class="bchip" href="#products" data-brand="${esc(b)}" ${hidden?'tabindex="-1"':""}>${esc(b)}</a>`).join("");

/* ---------- filtering ---------- */
function list(){
  const q=f.q.toLowerCase();
  const l=PRODUCTS.filter(p=>(p.n+" "+p.brand+" "+p.c).toLowerCase().includes(q)&&(f.cat=="All"||p.c==f.cat)&&(f.brand=="All"||p.brand==f.brand)&&p.price<=f.max);
  l.sort((a,b)=>f.sort=="rating"?b.rating-a.rating:f.sort=="low"?a.price-b.price:f.sort=="high"?b.price-a.price:b.pop-a.pop);
  return l;
}
function plist(){const l=list();return `<p class="muted count" aria-live="polite">${l.length} product${l.length==1?"":"s"}${f.brand!="All"?" from "+esc(f.brand):""}${f.cat!="All"?" in "+esc(f.cat):""}</p>`+grid(l,prodCard,"No products match your filters. Try a higher price, another brand or another category.")}

/* ---------- views ---------- */
const HERO=[["sneakerRed","👟"],["headphones","🎧"],["skincare","🧴"],["laptop","💻"],["yoga","🧘"],["backpack","🎒"]];
const views={
 home:()=>`<section class="hero"><div><span class="pill">${VENDORS.length} vendors · ${PRODUCTS.length} products · ${REALBRANDS.length} brands</span>
  <h1>Shop the brands you love, <em>all in one place.</em></h1><p>Nike, Apple, Sony, CeraVe and more, from independent vendors. One cart, one checkout.</p>
  <div class="cta"><a class="btn" href="#products">Shop products</a><a class="btn ghost" href="#vendors">Meet the vendors</a></div>
  <div class="stats"><div><b>${VENDORS.length}</b><span>vendors</span></div><div><b>${PRODUCTS.length}</b><span>products</span></div><div><b>${REALBRANDS.length}</b><span>brands</span></div></div></div>
  <div class="hero-art" aria-hidden="true">${HERO.map(([k,e])=>`<figure>${pic(k,e,"",480)}</figure>`).join("")}</div></section>
  <div class="marquee" aria-label="Brands we stock"><div class="track"><div class="group">${brandLinks(false)}</div><div class="group" aria-hidden="true">${brandLinks(true)}</div></div></div>
  <div class="sec"><div class="sec-head"><h2>Shop by category</h2></div><div class="tiles">${CATS.map(c=>`<a class="tile" href="#products" data-cat="${esc(c)}"><div class="fill">${pic(CATIMG[c][0],CATIMG[c][1],c,480)}</div><span>${esc(c)}<small>${PRODUCTS.filter(p=>p.c==c).length} products</small></span></a>`).join("")}</div></div>
  <div class="sec soft"><div class="sec-head"><h2>Featured products</h2><a href="#products">See all</a></div>${grid([...PRODUCTS].sort((a,b)=>b.pop-a.pop).slice(0,8),prodCard)}</div>
  <div class="sec"><div class="sec-head"><h2>Top vendors</h2><a href="#vendors">All vendors</a></div>${grid([...VENDORS].sort((a,b)=>b.rating-a.rating).slice(0,4),vendCard)}</div>
  <div class="sec soft"><div class="offers"><div class="offer"><b>10% off</b>your first order with MARKET10</div><div class="offer"><b>Free delivery</b>over R500</div><div class="offer"><b>New vendors</b>apply to sell on Bazaar Row</div></div></div>`,
 products:()=>`<div class="sec"><h2>Products</h2><div class="bar"><label>Search<input id="q" value="${esc(f.q)}" placeholder="e.g. Nike, headphones"></label>
  <label>Category<select id="cat"><option>All</option>${CATS.map(c=>`<option ${c==f.cat?"selected":""}>${esc(c)}</option>`).join("")}</select></label>
  <label>Brand<select id="brand"><option>All</option>${ALLBRANDS.map(b=>`<option ${b==f.brand?"selected":""}>${esc(b)}</option>`).join("")}</select></label>
  <label>Max price: <span id="maxLbl">${money(f.max).replace(".00","")}</span><input type="range" id="max" min="50" max="${MAXP}" step="50" value="${f.max}"></label>
  <label>Sort by<select id="sort">${[["popular","Most popular"],["rating","Top rated"],["low","Price: low to high"],["high","Price: high to low"]].map(o=>`<option value="${o[0]}" ${o[0]==f.sort?"selected":""}>${o[1]}</option>`).join("")}</select></label></div>
  <div id="plist">${plist()}</div></div>`,
 vendors:()=>`<div class="sec"><h2>Vendors</h2><div style="max-width:340px;margin-bottom:1.2rem"><input id="vq" value="${esc(f.vq)}" placeholder="Search vendors" aria-label="Search vendors"></div>
  <div id="vlist">${grid(VENDORS.filter(v=>v.name.toLowerCase().includes(f.vq.toLowerCase())),vendCard,"No vendors match that name.")}</div></div>`,
 product:id=>{const p=prod(id);if(!p)return views.notfound();const v=vend(p.v),site=BRANDS[p.brand];
  const rel=PRODUCTS.filter(x=>x.id!=p.id&&(x.c==p.c)).sort((a,b)=>b.pop-a.pop).slice(0,4);
  return `<div class="sec"><p class="muted crumbs"><a href="#products"><u>Products</u></a> / <a href="#products" data-cat="${esc(p.c)}"><u>${esc(p.c)}</u></a> / ${esc(p.n)}</p><div class="detail" style="margin-top:1.2rem"><div class="big"><div class="thumb">${pic(p.i,p.e,p.n,1000)}</div></div><div>
  <p class="muted"><b>${esc(p.brand)}</b></p><h1>${esc(p.n)}</h1><p class="muted" style="margin-top:.5rem">Sold by <a href="#vendor/${v.id}"><u>${esc(v.name)}</u></a> - ${stars(p.rating)}</p>
  <p class="price" style="font-size:2rem;margin:.7rem 0 .2rem">${money(p.price)}</p><p class="small" style="margin:0 0 .8rem">Demo price. Check the retailer for today's price.</p>
  <p>${esc(p.d)}</p><p style="margin:.9rem 0"><span class="tag ${p.stock?"ok":"off"}">${p.stock?p.stock+" in stock":"Out of stock"}</span></p>
  <button class="btn" data-add="${p.id}" ${p.stock?"":"disabled"}>Add to cart</button>
  <div class="links"><a class="btn ghost sm" href="${shop(p)}" target="_blank" rel="noopener noreferrer">Find this product online ↗</a>${site?`<a class="btn ghost sm" href="${site}" target="_blank" rel="noopener noreferrer">Visit ${esc(p.brand)} ↗</a>`:""}</div>
  <p class="small">The first link opens a search for this exact product on Takealot in a new tab. The photo shows this type of product.</p>
  <h3 style="margin:1.4rem 0 .4rem">Specifications</h3><table><tr><th>Brand</th><td>${esc(p.brand)}</td></tr><tr><th>Category</th><td>${esc(p.c)}</td></tr>${Object.entries(p.specs).map(([k,x])=>`<tr><th>${esc(k.replace(/_/g," "))}</th><td>${esc(x)}</td></tr>`).join("")}</table></div></div>
  <h3 style="margin:2.2rem 0 .5rem">Reviews <span class="muted">(sample reviews)</span></h3>${REVIEWS.map(r=>`<div class="review"><b>${esc(r.n)}</b> <span class="star">${"★".repeat(r.s)}</span><p>${esc(r.t)}</p></div>`).join("")}
  ${rel.length?`<h2 style="margin:2.6rem 0 1rem">You may also like</h2>${grid(rel,prodCard)}`:""}</div>`},
 vendor:id=>{const v=vend(id);if(!v)return views.notfound();const ps=PRODUCTS.filter(p=>p.v==v.id),bs=[...new Set(ps.map(p=>p.brand))];
  return `<div class="sec"><div class="vhead"><div class="logo-lg" style="--c:${v.color}" aria-hidden="true">${initials(v.name)}</div><div><h1>${esc(v.name)}</h1><p>${esc(v.desc)}</p><p class="muted">${stars(v.rating)} - ${esc(v.email)} - ${esc(v.phone)}</p>
  <div class="chips">${bs.map(b=>`<a class="bchip" href="#products" data-brand="${esc(b)}">${esc(b)}</a>`).join("")}</div></div></div>
  <h2>Products from ${esc(v.name)}</h2>${grid(ps,prodCard,"No products yet.")}</div>`},
 checkout:()=>`<div class="sec"><h2>Checkout</h2><div class="two"><form id="orderForm" novalidate class="box">
  <div class="f"><label for="name">Full name</label><input id="name" autocomplete="name"><div class="err" data-e="name"></div></div>
  <div class="f"><label for="email">Email</label><input id="email" type="email" autocomplete="email"><div class="err" data-e="email"></div></div>
  <div class="f"><label for="phone">Phone number</label><input id="phone" type="tel" autocomplete="tel"><div class="err" data-e="phone"></div></div>
  <div class="f"><label for="addr">Delivery address</label><textarea id="addr" rows="3"></textarea><div class="err" data-e="addr"></div></div>
  <button class="btn" type="submit">Confirm order</button></form>
  <div class="box"><h3>Order summary</h3>${items().length?items().map(i=>`<div class="line"><span>${i.qty} x ${esc(i.n)}</span><b>${money(i.price*i.qty)}</b></div>`).join("")+`<div class="line"><b>Total</b><b>${money(total())}</b></div>`:'<p class="muted">Your cart is empty. <a href="#products"><u>Browse products</u></a>.</p>'}</div></div></div>`,
 order:()=>{let o=null;try{o=JSON.parse(localStorage.getItem("mm_order")||"null")}catch(e){}
  return `<div class="sec">${!o?'<p>No recent order. <a href="#products"><u>Start shopping</u></a>.</p>':`<div class="ok-msg">Order confirmed. Thank you, ${esc(o.name)}! A confirmation will be sent to ${esc(o.email)}.</div>
  <div class="two"><div class="box"><h3>Items</h3>${o.items.map(i=>`<div class="line"><span>${i.qty} x ${esc(i.n)} <span class="muted">(${esc(vend(i.v)?vend(i.v).name:"")})</span></span><b>${money(i.price*i.qty)}</b></div>`).join("")}<div class="line"><b>Total</b><b>${money(o.total)}</b></div></div>
  <div class="box"><h3>Delivery details</h3><p>${esc(o.name)}</p><p>${esc(o.phone)}</p><p>${esc(o.addr)}</p><p class="muted">Order #${esc(o.id)}</p></div></div>`}</div>`},
 notfound:()=>'<div class="sec"><h2>Page not found</h2><p><a href="#home"><u>Go back home</u></a></p></div>'
};

/* ---------- router ---------- */
function route(){
  const [name,id]=(location.hash.slice(1)||"home").split("/");
  $("#app").innerHTML=(views[name]||views.notfound)(id);
  $$("[data-nav]").forEach(a=>a.classList.toggle("on",a.dataset.nav==name||(name=="product"&&a.dataset.nav=="products")||(name=="vendor"&&a.dataset.nav=="vendors")));
  openCart(false);scrollTo(0,0);
}

/* ---------- events ---------- */
const resetF=()=>{f.cat="All";f.brand="All";f.q="";f.max=MAXP;f.sort="popular"};
document.addEventListener("click",e=>{
  const pl=e.target.closest('a[href="#products"]');
  if(pl&&!pl.dataset.cat&&!pl.dataset.brand){resetF();if(location.hash=="#products")setTimeout(route);return}
  const t=e.target.closest("[data-add],[data-q],[data-cat],[data-brand]");if(!t)return;
  if(t.dataset.add)add(+t.dataset.add);
  else if(t.dataset.q)qty(+t.dataset.q,+t.dataset.d);
  else{
    resetF();
    if(t.dataset.cat)f.cat=t.dataset.cat;
    if(t.dataset.brand)f.brand=t.dataset.brand;
    if(location.hash=="#products")setTimeout(route);
  }
});
document.addEventListener("input",e=>{
  const i=e.target.id;
  if(i=="q"){f.q=e.target.value;$("#plist").innerHTML=plist()}
  if(i=="max"){f.max=+e.target.value;$("#maxLbl").textContent=money(f.max).replace(".00","");$("#plist").innerHTML=plist()}
  if(i=="vq"){f.vq=e.target.value;$("#vlist").innerHTML=grid(VENDORS.filter(v=>v.name.toLowerCase().includes(f.vq.toLowerCase())),vendCard,"No vendors match that name.")}
});
document.addEventListener("change",e=>{
  const i=e.target.id;
  if(i=="cat"){f.cat=e.target.value;$("#plist").innerHTML=plist()}
  if(i=="brand"){f.brand=e.target.value;$("#plist").innerHTML=plist()}
  if(i=="sort"){f.sort=e.target.value;$("#plist").innerHTML=plist()}
});
$("#cartBtn").onclick=()=>openCart(true);$("#closeCart").onclick=()=>openCart(false);$("#scrim").onclick=()=>openCart(false);
$("#clearBtn").onclick=()=>{cart={};save()};
document.addEventListener("keydown",e=>{if(e.key=="Escape"){openCart(false);closeTheme()}});

/* ---------- theme picker ---------- */
const themeBtn=$("#themeBtn"),themeMenu=$("#themeMenu");
const META={aurora:"#0b0a1f",midnight:"#070910",ocean:"#04141f",sunset:"#fff6ee",clean:"#f3f5fb"};
function closeTheme(){themeMenu.hidden=true;themeBtn.setAttribute("aria-expanded","false")}
function setTheme(t,persist){document.documentElement.dataset.theme=t;$("#metaTheme").content=META[t]||"#0b0a1f";
  $$("[data-theme-opt]").forEach(b=>b.setAttribute("aria-checked",b.dataset.themeOpt==t));if(persist){try{localStorage.setItem("mm_theme",t)}catch(e){}}}
themeBtn.addEventListener("click",e=>{e.stopPropagation();const o=themeMenu.hidden;themeMenu.hidden=!o;themeBtn.setAttribute("aria-expanded",o)});
themeMenu.addEventListener("click",e=>{const b=e.target.closest("[data-theme-opt]");if(b){setTheme(b.dataset.themeOpt,true);closeTheme()}});
document.addEventListener("click",e=>{if(!e.target.closest(".theme"))closeTheme()});
setTheme(document.documentElement.dataset.theme||"aurora",false);

/* ---------- checkout validation ---------- */
document.addEventListener("submit",e=>{
  if(e.target.id!="orderForm")return;e.preventDefault();
  const v={name:$("#name").value.trim(),email:$("#email").value.trim(),phone:$("#phone").value.trim(),addr:$("#addr").value.trim()};
  const err={};
  if(v.name.length<2)err.name="Enter your full name.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))err.email="Enter a valid email address.";
  if(!/^[0-9+\s()-]{9,15}$/.test(v.phone))err.phone="Enter a valid phone number (9-15 digits).";
  if(v.addr.length<8)err.addr="Enter your full delivery address.";
  $$("[data-e]").forEach(d=>d.textContent=err[d.dataset.e]||"");
  if(!items().length)return toast("Your cart is empty");
  if(Object.keys(err).length)return;
  try{localStorage.setItem("mm_order",JSON.stringify({...v,items:items(),total:total(),id:Date.now().toString().slice(-6)}))}catch(x){}
  cart={};save();location.hash="order";
});
addEventListener("hashchange",route);
drawCart();route();
