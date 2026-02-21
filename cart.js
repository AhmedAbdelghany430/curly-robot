let cart=JSON.parse(localStorage.getItem("cart"))||[];
let container=document.getElementById("cart-items");
let totalEl=document.getElementById("total");

function displayCart(){
container.innerHTML="";
let subtotal=0;

cart.forEach((item,index)=>{
subtotal+=item.price;
container.innerHTML+=`
<div class="card">
<h3>${item.name}</h3>
<p>$${item.price}</p>
<button onclick="removeItem(${index})">Remove</button>
</div>
`;
});

let discount=subtotal*0.10;
let total=subtotal-discount;

totalEl.innerHTML=`
Subtotal: $${subtotal.toFixed(2)} <br>
Discount (10%): -$${discount.toFixed(2)} <br>
<strong>Total: $${total.toFixed(2)}</strong>
`;
}

function removeItem(index){
cart.splice(index,1);
localStorage.setItem("cart",JSON.stringify(cart));
displayCart();
}

displayCart();
