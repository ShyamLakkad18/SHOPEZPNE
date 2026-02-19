const productsData=[];
let idCounter=1;
let orders=[];
let cart=[];
let currentUser=null;


function addProduct(name,price,category,sub,images){
  productsData.push({
    id:idCounter++,
    name,price,category,sub,
    rating:(Math.random()*2+3).toFixed(1),
    images,
    desc:`Premium ${name} with fast delivery`
  });
}

/* ======================
   MOBILE PRODUCTS
====================== */

addProduct("iPhone 15",79999,"mobile","",[
  "https://images.unsplash.com/photo-1695048133142-1a20484d2569"
]);

addProduct("Samsung Galaxy S24",74999,"mobile","",[
  "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf"
]);

addProduct("OnePlus 12",59999,"mobile","",[
  "https://images.unsplash.com/photo-1616348436168-de43ad0db179"
]);

addProduct("Realme GT 6",32999,"mobile","",[
  "https://images.unsplash.com/photo-1580910051074-3eb694886505"
]);

addProduct("Vivo V30 Pro",42999,"mobile","",[
  "https://images.unsplash.com/photo-1598327105666-5b89351aff97"
]);

/* ======================
   WOMEN PRODUCTS
====================== */

for(let i=1;i<=10;i++){
  addProduct(`Designer Kurti ${i}`,1200+i*50,"women","Kurti",[
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1"
  ]);
}

addProduct("Luxury Saree",4999,"women","Saree",[
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c"
]);

addProduct("Party Gown",6999,"women","Gown",[
  "https://images.unsplash.com/photo-1520975922284-5d6a6c7a0a0a"
]);

addProduct("Crop Top",1499,"women","Top",[
  "https://images.unsplash.com/photo-1503342217505-b0a15cf70489"
]);

/* ======================
   MEN PRODUCTS
====================== */

addProduct("Men Formal Shirt",1999,"men","Shirt",[
  "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
]);

addProduct("Men Casual T-Shirt",999,"men","Tshirt",[
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
]);

addProduct("Men Jeans",2499,"men","Jeans",[
  "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
]);

addProduct("Men Blazer",4999,"men","Blazer",[
  "https://images.unsplash.com/photo-1520974735194-81c4c1d27f9f"
]);

/* ======================
   SHOES
====================== */

addProduct("Nike Air Max",6999,"shoes","Sneakers",[
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
]);

addProduct("Adidas Running Shoes",5999,"shoes","Sports",[
  "https://images.unsplash.com/photo-1608231387042-66d1773070a5"
]);

addProduct("Women Heels",3499,"shoes","Heels",[
  "https://images.unsplash.com/photo-1528701800489-20be3c5fd6b5"
]);

/* ======================
   ACCESSORIES
====================== */

addProduct("Smart Watch",4999,"accessories","Watch",[
  "https://images.unsplash.com/photo-1516570161787-2fd917215a3d"
]);

addProduct("Luxury Handbag",3999,"accessories","Bag",[
  "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
]);

addProduct("Sunglasses",1999,"accessories","Glasses",[
  "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
]);

/* ======================
   LOAD PRODUCTS
====================== */

let currentProducts=[...productsData];

function loadProducts(){
  products.innerHTML="";
  currentProducts.forEach(p=>{
    products.innerHTML+=`
      <div class="product" onclick="openProductModal(${p.id})">
        <img src="${p.images[0]}">
        <h3>${p.name}</h3>
        <div>₹${p.price}</div>
      </div>`;
  });
}
loadProducts();

function searchProducts(val){
  val=val.toLowerCase();
  currentProducts=productsData.filter(p=>p.name.toLowerCase().includes(val));
  loadProducts();
}

function filterCategory(cat,el){
  document.querySelectorAll(".nav-item").forEach(s=>s.classList.remove("active"));
  el.classList.add("active");
  currentProducts = cat==="all"?productsData:productsData.filter(p=>p.category===cat);
  loadProducts();
}

/* ======================
   MODAL
====================== */

let selectedProduct=null;
let qty=1;

function openProductModal(id){
  selectedProduct=productsData.find(p=>p.id===id);
  qty=1;
  modalImg.src=selectedProduct.images[0];
  modalName.innerText=selectedProduct.name;
  modalDesc.innerText=selectedProduct.desc;
  modalPrice.innerText="₹"+selectedProduct.price;
  modalRating.innerText="⭐ "+selectedProduct.rating;
  modalQty.innerText=qty;
  productDetailModal.style.display="flex";
}

function closeProductModal(){
  productDetailModal.style.display="none";
}

function changeQty(v){
  qty=Math.max(1,qty+v);
  modalQty.innerText=qty;
}

/* ======================
   CART
====================== */

function addToCartModal(){
  let item=cart.find(c=>c.id===selectedProduct.id);
  item?item.qty+=qty:cart.push({...selectedProduct,qty});
  cartCount.innerText=cart.reduce((s,c)=>s+c.qty,0);
  closeProductModal();
}

function openCart(){
  cartItems.innerHTML="";
  let total=0;
  cart.forEach((c,i)=>{
    total+=c.price*c.qty;
    cartItems.innerHTML+=`
      <div>${c.name} × ${c.qty} 
      <button onclick="removeItem(${i})">✖</button></div>`;
  });
  cartTotal.innerText=total;
  cartBox.classList.add("active");
}

function removeItem(i){
  cart.splice(i,1);
  cartCount.innerText=cart.reduce((s,c)=>s+c.qty,0);
  openCart();
}

function closeCart(){
  cartBox.classList.remove("active");
}

/* ======================
   CHECKOUT
====================== */

function openCheckout(){
  checkoutPage.style.display="block";
}

function closeCheckout(){
  checkoutPage.style.display="none";
}

function placeOrder(){
  if(!currentUser){alert("Login first!");return;}
  orders.push({user:currentUser,items:[...cart]});
  cart=[];
  cartCount.innerText=0;
  closeCheckout();
  closeCart();
  alert("Order Placed Successfully!");
}

/* ======================
   ORDER HISTORY
====================== */

function openOrders(){
  ordersList.innerHTML="";
  orders.filter(o=>o.user===currentUser).forEach((o,i)=>{
    ordersList.innerHTML+=`<p>Order ${i+1} - ${o.items.length} items</p>`;
  });
  ordersPage.style.display="block";
}

function closeOrders(){
  ordersPage.style.display="none";
}

/* ======================
   AUTH
====================== */

function openAuth(){
  authPage.style.display="flex";
}

function closeAuth(){
  authPage.style.display="none";
}

function signup(){
  currentUser=authUser.value;
  alert("Account Created Successfully!");
  closeAuth();
}

function login(){
  currentUser=authUser.value;
  alert("Welcome "+currentUser+"!");
  closeAuth();
}

/* ======================
   DARK MODE
====================== */

function toggleDark(){
  document.body.classList.toggle("dark");
}
