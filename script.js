const products = [
  {id:1,title:"Neon Starter",type:"nfa",skins:12,skinGroup:"1-20",price:9.99,badge:"NFA"},
  {id:2,title:"OG Locker",type:"full",skins:28,skinGroup:"20+",price:24.99,badge:"FULL ACCESS"},
  {id:3,title:"Galaxy Vault",type:"full",skins:57,skinGroup:"50+",price:39.99,badge:"FEATURED"},
  {id:4,title:"Loaded Collection",type:"nfa",skins:108,skinGroup:"100+",price:59.99,badge:"NFA"},
  {id:5,title:"Legend Locker",type:"full",skins:214,skinGroup:"200+",price:99.99,badge:"FULL ACCESS"},
  {id:6,title:"Random Drop #01",type:"random",skins:17,skinGroup:"1-20",price:6.99,badge:"RANDOM"},
  {id:7,title:"Random Drop #02",type:"random",skins:44,skinGroup:"20+",price:12.99,badge:"RANDOM"},
  {id:8,title:"Rare Locker",type:"nfa",skins:76,skinGroup:"50+",price:34.99,badge:"NFA"}
];

let currentType = null, currentSkins = null, cart = 0;

const productsEl = document.getElementById("products");
const activeFilter = document.getElementById("activeFilter");

function render(list = products){
  productsEl.innerHTML = list.map(p => `
    <article class="product">
      <div class="product-image">
        <span class="badge">${p.badge}</span>
        <span class="skin-number">${p.skins}</span>
      </div>
      <div class="product-info">
        <div class="product-title">${p.title}</div>
        <div class="meta"><span>${p.type.toUpperCase()}</span><span>${p.skins} skins</span></div>
        <div class="price-row">
          <span class="price">€${p.price.toFixed(2)}</span>
          <button class="buy" onclick="openProduct(${p.id})">View account</button>
        </div>
      </div>
    </article>`).join("");
}

function applyFilters(){
  let list = products.filter(p => !currentType || p.type === currentType);
  if(currentSkins){
    if(currentSkins === "1-20") list = list.filter(p => p.skins >= 1 && p.skins <= 20);
    else if(currentSkins === "20+") list = list.filter(p => p.skins >= 20);
    else if(currentSkins === "50+") list = list.filter(p => p.skins >= 50);
    else if(currentSkins === "100+") list = list.filter(p => p.skins >= 100);
    else if(currentSkins === "200+") list = list.filter(p => p.skins >= 200);
  }
  const sort = document.getElementById("sortSelect").value;
  if(sort==="low") list.sort((a,b)=>a.price-b.price);
  if(sort==="high") list.sort((a,b)=>b.price-a.price);
  if(sort==="skins") list.sort((a,b)=>b.skins-a.skins);
  render(list);
  const parts = [];
  if(currentType) parts.push(currentType.toUpperCase());
  if(currentSkins) parts.push(currentSkins+" SKINS");
  activeFilter.textContent = parts.length ? "Filtered by: " + parts.join(" • ") : "Showing all accounts";
}
function openProduct(id){
  const p = products.find(x=>x.id===id);
  document.getElementById("modalContent").innerHTML = `
    <span class="kicker">${p.badge}</span>
    <h2 class="modal-title">${p.title}</h2>
    <p class="modal-detail">Example storefront listing. Replace this text with the real account details, skin list, platform information and delivery terms.</p>
    <p class="modal-detail"><b>Type:</b> ${p.type.toUpperCase()} &nbsp; • &nbsp; <b>Skins:</b> ${p.skins}</p>
    <div class="modal-price">€${p.price.toFixed(2)}</div>
    <button class="btn primary" onclick="addToCart(${p.id})">Add to cart</button>`;
  document.getElementById("productModal").classList.add("open");
}
function addToCart(id){
  cart++;
  document.getElementById("cartCount").textContent = cart;
  document.getElementById("productModal").classList.remove("open");
  showToast("Added to cart.");
}
function showToast(text){
  const t=document.getElementById("toast");t.textContent=text;t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2200);
}
document.querySelectorAll(".type-filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".category-card").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active"); currentType=btn.dataset.filter; currentSkins=null; applyFilters();
  document.getElementById("shop").scrollIntoView({behavior:"smooth"});
}));
document.querySelectorAll(".skin-filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".category-card").forEach(x=>x.classList.remove("active"));
  btn.classList.add("active"); currentSkins=btn.dataset.skins; currentType=null; applyFilters();
  document.getElementById("shop").scrollIntoView({behavior:"smooth"});
}));
document.getElementById("clearFilters").addEventListener("click",()=>{
  currentType=null;currentSkins=null;document.querySelectorAll(".category-card").forEach(x=>x.classList.remove("active"));applyFilters();
});
document.getElementById("sortSelect").addEventListener("change",applyFilters);
document.getElementById("modalClose").addEventListener("click",()=>document.getElementById("productModal").classList.remove("open"));
document.getElementById("productModal").addEventListener("click",e=>{if(e.target.id==="productModal")e.currentTarget.classList.remove("open")});
document.getElementById("cartBtn").addEventListener("click",()=>showToast(cart ? `${cart} item(s) in cart.` : "Your cart is empty."));
document.getElementById("searchBtn").addEventListener("click",()=>document.getElementById("shop").scrollIntoView({behavior:"smooth"}));
document.getElementById("discordBtn").addEventListener("click",e=>{e.preventDefault();showToast("Add your Discord invite link in index.html.");});
document.getElementById("menuBtn").addEventListener("click",()=>showToast("Mobile menu: add your preferred links here."));
render();
