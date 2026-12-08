
// ==========================================
// ABDUL BONABERI POULTRY FARMING
// COMPLETE WEBSITE JAVASCRIPT
// ==========================================


// 1. BUSINESS WHATSAPP CONTACT

const BUSINESS_WHATSAPP = "237683511915";

function openWhatsApp(message) {

    const url =
        "https://wa.me/" +
        BUSINESS_WHATSAPP +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");

}


// 2. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const open = navLinks.classList.contains("active");

    menuToggle.textContent = open ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", open);

});

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 3. SHOPPING CART

let cart = [];

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is currently empty.</p>";

    }

    cart.forEach(function(product, index) {

        const item = document.createElement("div");

        item.className = "cart-item";

        const productName = document.createElement("span");

        productName.textContent = product;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {

            cart.splice(index, 1);

            updateCart();

        });

        item.appendChild(productName);

        item.appendChild(removeButton);

        cartItems.appendChild(item);

    });

    cartCount.textContent = "Items: " + cart.length;

}


// 4. ADD PRODUCTS TO CART

document.querySelectorAll(".add-cart").forEach(function(button) {

    button.addEventListener("click", function() {

        const product = button.dataset.product;

        cart.push(product);

        updateCart();

        alert(product + " added to your cart!");

    });

});


// 5. CLEAR SHOPPING CART

document.getElementById("clearCart").addEventListener("click", function() {

    cart = [];

    updateCart();

});


// 6. CHECKOUT

document.getElementById("checkoutButton").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Please add a product to your cart first.");

        return;

    }

    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });

});


// 7. CUSTOMER ORDER FORM

document.getElementById("orderForm").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Please add products to your shopping cart first.");

        return;

    }

    const name = document.getElementById("buyerName").value;

    const phone = document.getElementById("buyerPhone").value;

    const location = document.getElementById("buyerLocation").value;

    const delivery = document.getElementById("deliveryMethod").value;

    const notes = document.getElementById("buyerNotes").value;

    const message =
        "POULTRY FARM ORDER" +
        "\nBusiness: ABDUL BONABERI POULTRY FARMING" +
        "\nWhatsApp: +237 683 511 915" +
        "\n\nCustomer: " + name +
        "\nPhone: " + phone +
        "\nLocation: " + location +
        "\nOrder method: " + delivery +
        "\n\nProducts:\n- " + cart.join("\n- ") +
        "\n\nAdditional notes: " + (notes || "None") +
        "\n\nPlease confirm product availability and prices.";

    openWhatsApp(message);

});


// 8. POULTRY FARM SERVICE REQUEST

document.getElementById("serviceForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("serviceName").value;

    const service = document.getElementById("serviceType").value;

    const details = document.getElementById("serviceDetails").value;

    const message =
        "POULTRY FARM SERVICE REQUEST" +
        "\nBusiness: ABDUL BONABERI POULTRY FARMING" +
        "\nCustomer: " + name +
        "\nService: " + service +
        "\nDetails: " + details;

    openWhatsApp(message);

});


// 9. CUSTOMER CONTACT FORM

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value;

    const email = document.getElementById("contactEmail").value;

    const message = document.getElementById("contactMessage").value;

    const whatsappMessage =
        "BUSINESS ENQUIRY" +
        "\nBusiness: ABDUL BONABERI POULTRY FARMING" +
        "\nCustomer: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message;

    openWhatsApp(whatsappMessage);

});


// 10. FLOATING WHATSAPP BUTTON

document.getElementById("whatsappFloat").addEventListener("click", function(event) {

    event.preventDefault();

    openWhatsApp(
        "Hello ABDUL BONABERI POULTRY FARMING. I would like to make an enquiry."
    );

});


// 11. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 12. INITIALIZE SHOPPING CART

updateCart();


// ==========================================
// END OF JAVASCRIPT FILE
// ==========================================
