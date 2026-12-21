/* =========================
   PRODUCT DATABASE
========================= */

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2499,
        rating: 4.8,
        badge: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },

    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 3999,
        rating: 4.6,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },

    {
        id: 3,
        name: "Running Sneakers",
        category: "Fashion",
        price: 2999,
        rating: 4.7,
        badge: "TRENDING",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },

    {
        id: 4,
        name: "Classic Backpack",
        category: "Accessories",
        price: 1499,
        rating: 4.5,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },

    {
        id: 5,
        name: "Premium Sunglasses",
        category: "Accessories",
        price: 999,
        rating: 4.4,
        badge: "SALE",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },

    {
        id: 6,
        name: "Casual T-Shirt",
        category: "Fashion",
        price: 799,
        rating: 4.3,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },

    {
        id: 7,
        name: "Digital Camera",
        category: "Electronics",
        price: 12999,
        rating: 4.9,
        badge: "PREMIUM",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },

    {
        id: 8,
        name: "Leather Wallet",
        category: "Accessories",
        price: 1199,
        rating: 4.6,
        badge: "NEW",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600"
    }

];


/* =========================
   GET HTML ELEMENTS
========================= */

const productGrid = document.getElementById("productGrid");

const searchInput = document.getElementById("searchInput");

const categoryButtons = document.querySelectorAll(".category-button");

const cartButton = document.getElementById("cartButton");

const closeCartButton = document.getElementById("closeCartButton");

const cartDrawer = document.getElementById("cartDrawer");

const cartOverlay = document.getElementById("cartOverlay");

const cartCount = document.getElementById("cartCount");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");

const cartSubtitle = document.getElementById("cartSubtitle");

const emptyCart = document.getElementById("emptyCart");

const checkoutButton = document.getElementById("checkoutButton");

const toast = document.getElementById("toast");

const toastMessage = document.getElementById("toastMessage");

const noProducts = document.getElementById("noProducts");


/* =========================
   CART DATA
========================= */

// Load previously saved cart
let cart = JSON.parse(localStorage.getItem("shopSphereCart")) || [];

let selectedCategory = "All";

let toastTimer;


/* =========================
   FORMAT PRICE
========================= */

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}


/* =========================
   DISPLAY PRODUCTS
========================= */

function displayProducts(productList) {

    productGrid.innerHTML = "";

    if (productList.length === 0) {

        noProducts.hidden = false;

        return;

    }

    noProducts.hidden = true;

    productList.forEach(function(product) {

        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        productCard.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="product-badge">
                    ${product.badge}
                </span>

            </div>

            <div class="product-details">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3 class="product-name">
                    ${product.name}
                </h3>

                <div class="product-rating">

                    ★★★★★

                    <span>${product.rating} / 5</span>

                </div>

                <div class="product-bottom">

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <button
                        class="add-cart-button"
                        data-id="${product.id}"
                    >

                        <i class="fa-solid fa-plus"></i>
                        Add

                    </button>

                </div>

            </div>

        `;

        productGrid.appendChild(productCard);

    });

}


/* =========================
   SEARCH AND FILTER
========================= */

function filterProducts() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}


// Search input event
searchInput.addEventListener("input", filterProducts);


// Category buttons
categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();

    });

});


/* =========================
   ADD PRODUCT TO CART
========================= */

function addToCart(productId) {

    const product = products.find(function(item) {

        return item.id === productId;

    });

    if (!product) {
        return;
    }

    const existingItem = cart.find(function(item) {

        return item.id === productId;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: product.image,

            quantity: 1

        });

    }

    updateCart();

    showToast(product.name + " added to cart!");

}


/* =========================
   REMOVE PRODUCT FROM CART
========================= */

function removeFromCart(productId) {

    cart = cart.filter(function(item) {

        return item.id !== productId;

    });

    updateCart();

    showToast("Product removed from cart!");

}


/* =========================
   CHANGE QUANTITY
========================= */

function changeQuantity(productId, change) {

    const item = cart.find(function(product) {

        return product.id === productId;

    });

    if (!item) {
        return;
    }

    item.quantity += change;

    // Remove product if quantity becomes zero
    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }

    updateCart();

}


/* =========================
   UPDATE CART
========================= */

function updateCart() {

    cartItems.innerHTML = "";

    let totalItems = 0;

    let totalPrice = 0;


    // Calculate cart totals
    cart.forEach(function(item) {

        totalItems += item.quantity;

        totalPrice += item.price * item.quantity;

    });


    // Update cart count
    cartCount.innerText = totalItems;

    cartSubtitle.innerText =
        totalItems + (totalItems === 1 ? " item in your cart" : " items in your cart");


    // Update total price
    cartTotal.innerText = formatPrice(totalPrice);


    // Empty cart visibility
    emptyCart.hidden = cart.length > 0;

    cartItems.hidden = cart.length === 0;

    checkoutButton.disabled = cart.length === 0;


    // Display cart products
    cart.forEach(function(item) {

        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>${formatPrice(item.price)}</p>

                <div class="quantity-controls">

                    <button
                        class="quantity-button"
                        data-id="${item.id}"
                        data-change="-1"
                        aria-label="Decrease quantity"
                    >
                        −
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        class="quantity-button"
                        data-id="${item.id}"
                        data-change="1"
                        aria-label="Increase quantity"
                    >
                        +
                    </button>

                </div>

            </div>

            <button
                class="remove-button"
                data-id="${item.id}"
                aria-label="Remove product"
            >

                <i class="fa-solid fa-trash"></i>

            </button>

        `;

        cartItems.appendChild(cartItem);

    });


    // Save cart in browser storage
    localStorage.setItem(
        "shopSphereCart",
        JSON.stringify(cart)
    );

}


/* =========================
   CART BUTTON EVENTS
========================= */

// Open cart
function openCart() {

    cartDrawer.classList.add("active");

    cartOverlay.classList.add("active");

}

// Close cart
function closeCart() {

    cartDrawer.classList.remove("active");

    cartOverlay.classList.remove("active");

}

cartButton.addEventListener("click", openCart);

closeCartButton.addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);


/* =========================
   CART ITEM EVENTS
========================= */

// Event delegation for dynamically created buttons
cartItems.addEventListener("click", function(event) {

    const quantityButton = event.target.closest(".quantity-button");

    const removeButton = event.target.closest(".remove-button");


    if (quantityButton) {

        const productId = Number(quantityButton.dataset.id);

        const change = Number(quantityButton.dataset.change);

        changeQuantity(productId, change);

    }


    if (removeButton) {

        const productId = Number(removeButton.dataset.id);

        removeFromCart(productId);

    }

});


/* =========================
   PRODUCT BUTTON EVENTS
========================= */

// Event delegation for Add to Cart buttons
productGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-cart-button");

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);

    addToCart(productId);

});


/* =========================
   TOAST NOTIFICATION
========================= */

function showToast(text) {

    toastMessage.innerText = text;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 2500);

}


/* =========================
   CHECKOUT BUTTON
========================= */

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {
        return;
    }

    showToast("Demo checkout! No payment was processed.");

});


/* =========================
   KEYBOARD SUPPORT
========================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeCart();

    }

});


/* =========================
   INITIALIZE WEBSITE
========================= */

// Display all products
displayProducts(products);

// Load and display saved cart
updateCart();