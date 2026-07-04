const checkoutForm = document.getElementById("checkout-form");
checkoutForm.addEventListener("submit", (event) =>{
    event.preventDefault();

    const nameInput = document.getElementById("name").value.trim();
    const emailInput = document.getElementById("email").value.trim();
    console.log("The email ready by JS is:", emailInput);
    const addressInput = document.getElementById("address").value.trim();
    const cityInput = document.getElementById("city").value.trim();
    const cardNumberInput = document.getElementById("card-number").value.trim();
    const expiryInput = document.getElementById("expiry").value.trim();

    if(nameInput === ""){
        alert("please enter your full name.");
        return;
    }

    if(addressInput === ""){
        alert("Please enter your shipping address.");
        return;
    }
    if(cityInput === ""){
        alert("Please enter your City.");
        return;
    }
    if(cardNumberInput === ""){
        alert("Please enter your card number.");
        return;
    }
    if(expiryInput === ""){
        alert("Please enter your card expiry.");
        return;
    }

    alert("Thank you! Your order has been placed successfully.");

    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "thankyou.html";
});