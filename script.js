
// =================== DATA ===================
const products = [
  { id:1, brand:"Maison Alva", name:"Oversized Linen Blazer", price:289, oldPrice:389, img:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80&auto=format", badge:"new", category:"women", rating:5, reviews:128 },
  { id:2, brand:"Stride Co.", name:"Runner Pro Elite Sneakers", price:175, oldPrice:220, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&auto=format", badge:"sale", category:"shoes", rating:4, reviews:342 },
  { id:3, brand:"Noir Atelier", name:"Structured Leather Tote", price:420, oldPrice:null, img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80&auto=format", badge:"gold", category:"accessories", rating:5, reviews:89 },
  { id:4, brand:"Velour", name:"Merino Wool Crewneck", price:145, oldPrice:195, img:"https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80&auto=format", badge:"sale", category:"men", rating:4, reviews:217 },
  { id:5, brand:"La Femme", name:"Satin Slip Midi Dress", price:198, oldPrice:null, img:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80&auto=format", badge:"new", category:"women", rating:5, reviews:156 },
  { id:6, brand:"Urban Edge", name:"Cargo Utility Pants", price:129, oldPrice:160, img:"https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&q=80&auto=format", badge:"", category:"men", rating:4, reviews:93 },
  { id:7, brand:"Lux Timepiece", name:"Gold Minimalist Watch", price:650, oldPrice:null, img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80&auto=format", badge:"gold", category:"accessories", rating:5, reviews:441 },
  { id:8, brand:"Sole Story", name:"Patent Block Heel Pumps", price:215, oldPrice:270, img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80&auto=format", badge:"sale", category:"shoes", rating:4, reviews:78 },
];

let cart = [];
let currentFilter = "all";

// =================== CURSOR ===================
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx=0, my=0, rx=0, ry=0;
document.addEventListener('mousemove', e => {
  mx=e.clientX; my=e.clientY;
  cursor.style.left = mx+'px'; cursor.style.top = my+'px';
});
function animRing(){
  rx += (mx-rx)*0.13; ry += (my-ry)*0.13;
  ring.style.left = rx+'px'; ring.style.top = ry+'px';
  ring.style.transform = 'translate(-50%,-50%)';
  cursor.style.transform = 'translate(-50%,-50%)';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a,button,.product-card,.cat-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{
    cursor.style.transform='translate(-50%,-50%) scale(2)';
    ring.style.transform='translate(-50%,-50%) scale(1.5)';
    ring.style.opacity='0.3';
  });
  el.addEventListener('mouseleave',()=>{
    cursor.style.transform='translate(-50%,-50%) scale(1)';
    ring.style.transform='translate(-50%,-50%) scale(1)';
    ring.style.opacity='0.6';
  });
});

// =================== PRODUCTS ===================
function renderStars(rating) {
  let html = '<div class="stars">';
  for(let i=1;i<=5;i++){
    html += `<span class="star ${i<=rating?'':'empty'}">&#9733;</span>`;
  }
  html += '</div>';
  return html;
}
function getBadgeLabel(badge){
  if(badge==='new') return 'New';
  if(badge==='sale') return 'Sale';
  if(badge==='gold') return 'Editor Pick';
  return '';
}
function renderProducts(filter='all'){
  const grid = document.getElementById('productsGrid');
  const filtered = filter==='all' ? products : products.filter(p=>p.category===filter);
  grid.innerHTML = filtered.map((p,i)=>`
    <div class="product-card" style="animation:fadeUp .5s ease ${i*0.07}s both">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<div class="product-badge ${p.badge}">${getBadgeLabel(p.badge)}</div>` : ''}
        <div class="product-actions">
          <button class="add-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
          <button class="wish-btn" title="Wishlist">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          ${renderStars(p.rating)}
          <span class="review-count">(${p.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-current">$${p.price}</span>
          ${p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}
renderProducts();

// =================== FILTER TABS ===================
document.getElementById('filterTabs').addEventListener('click', e=>{
  if(e.target.classList.contains('filter-tab')){
    document.querySelectorAll('.filter-tab').forEach(t=>t.classList.remove('active'));
    e.target.classList.add('active');
    currentFilter = e.target.dataset.filter;
    renderProducts(currentFilter);
  }
});

// =================== CART ===================
function addToCart(id){
  const prod = products.find(p=>p.id===id);
  if(!prod) return;
  const existing = cart.find(i=>i.id===id);
  if(existing){ existing.qty++; }
  else { cart.push({...prod, qty:1}); }
  updateCartUI();
  showToast(`${prod.name} added to cart`);
}
function removeFromCart(id){
  cart = cart.filter(i=>i.id!==id);
  updateCartUI();
}
function updateCartUI(){
  const count = cart.reduce((a,b)=>a+b.qty,0);
  document.getElementById('cartCount').textContent = count;
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  if(cart.length===0){
    itemsEl.innerHTML = `<div class="empty-cart"><svg fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18"/><line x1="16" y1="10" x2="16" y2="6"/><line x1="8" y1="10" x2="8" y2="6"/></svg><p>Your cart is empty.<br/>Start shopping to add items.</p></div>`;
    footerEl.style.display='none';
    return;
  }
  footerEl.style.display='block';
  itemsEl.innerHTML = cart.map(item=>`
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}"/>
      <div class="cart-item-info">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-name">${item.name} x${item.qty}</div>
        <div class="cart-item-price">$${(item.price*item.qty).toFixed(2)}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
  `).join('');
  const total = cart.reduce((a,b)=>a+b.price*b.qty,0);
  document.getElementById('cartTotalPrice').textContent = `$${total.toFixed(2)}`;
}
function toggleCart(){
  const overlay = document.getElementById('cartOverlay');
  const sidebar = document.getElementById('cartSidebar');
  overlay.classList.toggle('open');
  sidebar.classList.toggle('open');
}

// =================== MOBILE MENU ===================
function toggleMenu(){
  document.getElementById('mobileMenu').classList.toggle('open');
}

// =================== SEARCH ===================
function openSearch(){
  const q = prompt('Search products:');
  if(q && q.trim()){
    const results = products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase()));
    if(results.length>0){
      const grid = document.getElementById('productsGrid');
      grid.innerHTML = results.map((p,i)=>`
        <div class="product-card" style="animation:fadeUp .5s ease ${i*0.07}s both">
          <div class="product-img-wrap">
            <img src="${p.img}" alt="${p.name}" loading="lazy"/>
            ${p.badge ? `<div class="product-badge ${p.badge}">${getBadgeLabel(p.badge)}</div>` : ''}
            <div class="product-actions">
              <button class="add-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
              <button class="wish-btn"><svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button>
            </div>
          </div>
          <div class="product-info">
            <div class="product-brand">${p.brand}</div>
            <div class="product-name">${p.name}</div>
            <div class="product-rating">${renderStars(p.rating)}<span class="review-count">(${p.reviews})</span></div>
            <div class="product-price"><span class="price-current">$${p.price}</span>${p.oldPrice?`<span class="price-old">$${p.oldPrice}</span>`:''}</div>
          </div>
        </div>
      `).join('');
      document.getElementById('products').scrollIntoView({behavior:'smooth'});
      showToast(`${results.length} result(s) found for "${q}"`);
    } else {
      showToast(`No results found for "${q}"`);
    }
  }
}

// =================== TOAST ===================
function showToast(msg){
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 3000);
}

// =================== NEWSLETTER ===================
function handleNewsletter(e){
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  showToast(`Subscribed with ${email}!`);
  document.getElementById('newsletterEmail').value='';
}

// =================== COUNTDOWN ===================
function updateCountdown(){
  const target = new Date();
  target.setHours(target.getHours()+11, target.getMinutes()+47, target.getSeconds()+33);
  const end = target.getTime();
  setInterval(()=>{
    const now = new Date().getTime();
    const diff = end - now;
    if(diff<=0){
      document.getElementById('cd-h').textContent='00';
      document.getElementById('cd-m').textContent='00';
      document.getElementById('cd-s').textContent='00';
      return;
    }
    const h = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
    const m = Math.floor((diff%(1000*60*60))/(1000*60));
    const s = Math.floor((diff%(1000*60))/1000);
    document.getElementById('cd-h').textContent = String(h).padStart(2,'0');
    document.getElementById('cd-m').textContent = String(m).padStart(2,'0');
    document.getElementById('cd-s').textContent = String(s).padStart(2,'0');
  },1000);
}
updateCountdown();

// =================== SCROLL ANIMATIONS ===================
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.opacity='1';
      entry.target.style.transform='translateY(0)';
    }
  });
},{threshold:0.1});
document.querySelectorAll('.testimonial-card,.cat-card,.featured-banner').forEach(el=>{
  el.style.opacity='0'; el.style.transform='translateY(24px)';
  el.style.transition='opacity .6s ease, transform .6s ease';
  observer.observe(el);
});

// =================== NAVBAR SCROLL ===================
window.addEventListener('scroll',()=>{
  const nav = document.getElementById('navbar');
  if(window.scrollY>60){
    nav.style.borderBottomColor='rgba(201,168,76,0.3)';
  } else {
    nav.style.borderBottomColor='rgba(201,168,76,0.18)';
  }
});