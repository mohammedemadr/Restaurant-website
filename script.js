.about-content img {
    width: 100%;
    height: 350px;
    object-fit: cover;
    border-radius: 15px;
}

/* Contact */
.contact-form {
    max-width: 650px;
    margin: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.contact-form input,
.contact-form textarea {
    width: 100%;
    padding: 15px;
    border: 1px solid #ddd;
    border-radius: 8px;
    outline: none;
    font-size: 15px;
    background: white;
}

.contact-form input:focus,
.contact-form textarea:focus {
    border-color: #d58a21;
}

.contact-form textarea {
    min-height: 150px;
    resize: vertical;
}

.status-message {
    text-align: center;
    margin-top: 15px;
    color: #278047;
}

/* Shopping Cart */
.cart-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.65);
    z-index: 200;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.cart-overlay.active {
    display: flex;
}

.cart-box {
    background: white;
    width: 100%;
    max-width: 480px;
    max-height: 85vh;
    overflow-y: auto;
    border-radius: 15px;
    padding: 25px;
    position: relative;
}

.cart-box h2 {
    margin-bottom: 20px;
}

.close-cart {
    position: absolute;
    left: 20px;
    top: 20px;
    border: none;
    background: #eee;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    cursor: pointer;
}

.cart-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    border-bottom: 1px solid #eee;
    padding: 12px 0;
}

.cart-item button {
    background: #eee;
    border: none;
    padding: 5px 10px;
    cursor: pointer;
    border-radius: 5px;
}

.cart-total {
    font-weight: bold;
    font-size: 19px;
    margin: 20px 0;
    color: #bd771b;
}

.checkout-button {
    width: 100%;
}

/* Footer */
.footer {
    background: #211b18;
    color: white;
    text-align: center;
    padding: 35px 0;
}

.footer h2 {
    color: #f3b64a;
    margin-bottom: 10px;
}

.footer p {
    color: #ddd;
    margin: 5px;
    font-size: 14px;
}

/* Responsive Design */
@media (max-width: 850px) {
    .menu-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .nav-links {
        gap: 15px;
    }
}

@media (max-width: 600px) {
    .navbar {
        flex-wrap: wrap;
        padding: 12px 0;
    }

    .menu-toggle {
        display: block;
    }

    .nav-links {
        display: none;
        width: 100%;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        order: 4;
    }

    .nav-links.active {
        display: flex;
    }

    .nav-links li a {
        display: block;
        padding: 10px;
        border-top: 1px solid #403832;
    }

    .cart-button {
        padding: 8px 12px;
    }

    .hero {
        min-height: 490px;
        text-align: center;
    }

    .hero-description {
        margin-right: auto;
        margin-left: auto;
    }

    .menu-grid {
        grid-template-columns: 1fr;
    }

    .about-content {
        grid-template-columns: 1fr;
    }

    .about-content img {
        height: 250px;
    }

    .section {
        padding: 60px 0;
    }

    .section-heading h2,
    .about-content h2 {
        font-size: 28px;
    }
}
// Restaurant Website - JavaScript

// Shopping Cart
let cart = [];

// HTML Elements
const cartButton = document.getElementById("cartButton");
const closeCart = document.getElementById("closeCart");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");
const orderMessage = document.getElementById("orderMessage");

// Format Iraqi Dinar
function formatPrice(price) {
    return price.toLocaleString("en-US") + " د.ع";
}

// Add Food to Cart
document.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", function () {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        this.textContent = "تمت الإضافة ✓";

        setTimeout(() => {
            this.textContent = "أضف للسلة +";
        }, 1000);
    });
});

// Update Shopping Cart
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>سلة المشتريات فارغة حالياً.</p>";
    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const details = document.createElement("span");
        details.textContent =
            ${item.name} × ${item.quantity} - ${formatPrice(itemTotal)};

        const removeButton = document.createElement("button");
        removeButton.textContent = "حذف";

        removeButton.addEventListener("click", () => {
            removeItem(index);
        });

        div.appendChild(details);
        div.appendChild(removeButton);

        cartItems.appendChild(div);
    });

    cartCount.textContent = count;
    cartTotal.textContent = formatPrice(total);

    checkoutButton.disabled = cart.length === 0;
    checkoutButton.style.opacity = cart.length === 0 ? "0.5" : "1";
}

// Remove Food from Cart
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
    orderMessage.textContent = "";
}

// Open Cart
cartButton.addEventListener("click", () => {
    updateCart();
    cartOverlay.classList.add("active");
});

// Close Cart
closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

// Close Cart by Clicking Outside
cartOverlay.addEventListener("click", (event) => {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }
});

// Confirm Order
checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
        orderMessage.textContent = "السلة فارغة!";
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    orderMessage.textContent =
        "تم تسجيل طلبك التجريبي بنجاح. المجموع: " + formatPrice(total);

    cart = [];
    updateCart();
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const message = document.getElementById("customerMessage").value.trim();

    if (!name  !email  !message) {
        contactMessage.textContent = "يرجى ملء جميع الحقول.";
        return;
    }
    contactMessage.textContent =
        "شكراً " + name + "، تم استلام رسالتك التجريبية بنجاح.";

    contactForm.reset();
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close Mobile Menu After Clicking a Link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Initial Cart Update
updateCart();

console.log("Restaurant Website is ready!");