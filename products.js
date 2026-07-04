let cart = JSON.parse(localStorage.getItem("cart")) || [];
const products = [
    {
        id: "1",
        name: "Wireless Noise-Caneling Headphones",
        price: "199.99",
        category: "Audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
        rating: 4.7
    },
    {
        id: "2",
        name: "Ultra HD 4k Action Camera",
        price: "249.99",
        category: "Video",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80",
        rating: 4.5
    },
    {
        id: "3",
        name: "Waterproof Smartwatch Serires 5",
        price: "75.99",
        category: "",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
        rating: 4.7
    },
    {
        id: "4",
        name: "Standalone Virtual Reality Headset",
        price: "399.99",
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=500&q=80",
        rating: 4.8
    },
    {
        id: "5",
        name: "Streamer 4k Pro Webcam",
        price: "99.99",
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1612444530582-fc66183b16f7?w=500&q=80",
        rating: 4.4
    },
    {
        id: "6",
        name: "Portable Bluetooth Speaker",
        price: "59.99",
        category: "Audio",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
        rating: 4.6
    },
    {
        id: "7",
        name: "Mechanical Gaming Keyboard",
        price: "129.99",
        category: "Gaming",
        image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&q=80",
        rating: 4.5
    },
    {
        id: "8",
        name: "3-Axis Handeld Gimbal Stabilizer",
        price: "149.99",
        category: "Video",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOHM_9mDDBRGcklL70Hw8Rw3G2mbm3wiUTLDhWI8XghT_-7ErbNw6d7gc&s=10",
        rating: 4.5
    },
];

const productContainer = document.querySelector(".container");

function renderProducts (productsArray){
    productContainer.innerHTML = "";

productsArray.forEach(product => {
    const cardHTML = `
    <div class="boxes">
    <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 200px; object-fit: cover;">
    <h3>${product.name}</h3>
    <p> Category: ${product.category}</p>
    <p>Rating: * ${product.rating}</p>
    <p><strong>$${product.price}</strong></p>
    <a href="P_Details.html?id=${product.id}" class="view-details-link" style="margin-right: 10px;"> View Details</a>
    <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
</div>
    `;

    productContainer.innerHTML += cardHTML;
});
}
renderProducts(products);

let currentSearchTerm = "";
let currentCategory = "All";
let currentSortValue = "";

function applyFilters(){
    let filteredProducts = [...products];

    if(currentSearchTerm !== ""){
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(currentSearchTerm)
        );
    }
    if(currentSortValue === "lowToHigh"){
        filteredProducts.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if(currentSortValue === "highToLow"){
        filteredProducts.sort((a,b) => parseFloat(b.price) - parseFloat(a.price));
    }

    renderProducts(filteredProducts);
}

const searchInput = document.getElementById("search");
searchInput.addEventListener("input", (event) =>{
    currentSearchTerm = event.target.value.toLocaleLowerCase();
    applyFilters();
});

const categoryFilter = document.getElementById("categoryFilter");
categoryFilter.addEventListener("change", (event) =>{
    currentCategory = event.target.value;
    applyFilters();

});

const sortSelect = document.getElementById("sortPrice");

sortSelect.addEventListener("change", (event) =>{
    currentSortValue= event.target.value;
    applyFilters();
});

productContainer.addEventListener("click", (event) =>{
    if(event.target.classList.contains("add-to-cart-btn")) {
        const prouctId = parseInt(event.target.getAttribute("data-id"));

        const productToAdd = products.find(p => p.id == prouctId);

        addToCart(productToAdd);
    }
})

function addToCart(product) {
    const existingItem = cart.find(item => item.id=== product.id);
    if(existingItem){
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1});
    }
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${product.name} added to cart!`);
};