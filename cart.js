let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartContainer = document.getElementById("cart-items-container");
    const totalCountElement = document.getElementById("total-count");
    const totalPriceElement = document.getElementById("cart-total-price");
function displayCart (){

    cartContainer.innerHTML = "";

    if(cart.length === 0){
        cartContainer.innerHTML = "<p> Your Cart is Empty.</p>";
        totalCountElement.innerText = "0";
        totalPriceElement.innerText = "0.00";
        return;
    }

    let totalItems = 0;
    let totalPrice = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;

        totalItems += item.quantity;
        totalPrice += itemTotal;

        const itemHTML = `
        
<div class="cart-item" style="display: flex;  align-items: center; border-bottom: 1px solid #ddd; padding: 10px 0;">
    <img src="${item.image}" alt="${item.name}" style="width: 80px; height: auto; margin-right: 20px;">
    <div style="flex: 2;">
        <h4>${item.name}</h4>
        <p>Price : $${item.price}</p>
    </div>
    <div style="flex: 1; text-align: center; display: flex;
    align-items: center; justify-content: center; gap: 8px;">
    <button class="qty-btn minus-btn" data-id="${item.id}">-</button>
    <input type="number" class="qty-input" value="${item.quantity}" min= "1" style =" width: 40px; text-align: center;" readonly>
    <button class="qty-btn plus-btn" data-id="${item.id}">+</button>
    <button class="delete-btn" data-id="${item.id}" style="margin-left:15px; color: red; background: none; border:none; cursor: pointer;"><i class="fa-solid fa-trash-can"></i></button>
    </div>
    <div style= "flex: 1; text-align: right;">
    <p> <strong>$${itemTotal.toFixed(2)}</strong></p>
</div>
</div>
        `;
        cartContainer.innerHTML += itemHTML;
    });

    totalCountElement.innerText = totalItems;
    totalPriceElement.innerText = totalPrice.toFixed(2);
};

displayCart();

cartContainer.addEventListener("click", (event) =>{
    console.log("actual element clicked", event.target);
    const targetBtn = event.target.closest("button");
    const productId = targetBtn ? targetBtn.getAttribute("data-id") : null;
    console.log("Clicked Product ID:", productId);

    if(!productId) return;

    const item = cart.find(p => p.id== productId);
    console.log("Found item in cart:", item);

    if(event.target.classList.contains("plus-btn")){
        item.quantity +=1;
        console.log("New Quantity: ", item.quantity);
    }
    if(event.target.classList.contains("minus-btn")){
        if(item.quantity > 1){
            item.quantity -=1;
        }
    }

    if(targetBtn && targetBtn.classList.contains("delete-btn")){
        cart = cart.filter(p => p.id != productId)
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
});