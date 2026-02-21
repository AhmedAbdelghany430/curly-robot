let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsContainer = document.getElementById("products");
const categoriesContainer = document.getElementById("categories");

// استخراج الفئات بدون تكرار
const categories = ["All", ...new Set(products.map(p => p.category))];

// عرض أزرار الفئات
function displayCategories(){
categoriesContainer.innerHTML="";

categories.forEach(cat=>{
const btn=document.createElement("button");
btn.innerText=cat;
btn.classList.add("category-btn");

btn.addEventListener("click",()=>{
document.querySelectorAll(".category-btn").forEach(b=>b.classList.remove("active"));
btn.classList.add("active");

if(cat==="All"){
displayProducts(products);
}else{
displayProducts(products.filter(p=>p.category===cat));
}
});

categoriesContainer.appendChild(btn);
});
}

// عرض المنتجات
function displayProducts(items){
productsContainer.innerHTML="";

items.forEach(product=>{
productsContainer.innerHTML+=`
<div class="card">
<img src="${product.image}">
<h3>${product.name}</h3>
<p>$${product.price}</p>
<p><small>${product.category}</small></p>
<button onclick="addToCart(${product.id})">Add</button>
</div>
`;
});

updateCartCount();
}

// إضافة للسلة
function addToCart(id){
let product=products.find(p=>p.id===id);
cart.push(product);
localStorage.setItem("cart",JSON.stringify(cart));
updateCartCount();
}

function updateCartCount(){
document.getElementById("cart-count").innerText=cart.length;
}

function logout(){
localStorage.removeItem("currentUser");
window.location.href="login.html";
}

// تشغيل الصفحة
displayCategories();
displayProducts(products);
