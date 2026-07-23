// dark mode
const themeToggle = document.getElementById("theme-toggle");

if(localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
}

// if check to avoid errors if navbar wasn't updated yet
if(themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        if(document.body.classList.contains("dark-theme")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });
}

// mobile menu
function toggleMobileMenu() {
    const centerNav = document.querySelector(".center-nav");
    const pageOverlay = document.getElementById("page-overlay");
    if(centerNav) centerNav.classList.toggle("active");
    if(pageOverlay) pageOverlay.classList.toggle("active");
}

// cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById("cart-sidebar");
    const pageOverlay = document.getElementById("page-overlay");
    if(cartSidebar) cartSidebar.classList.toggle("open");
    if(pageOverlay) pageOverlay.classList.toggle("active");
    renderCartItems();
}

function closeAll() {
    const centerNav = document.querySelector(".center-nav");
    const cartSidebar = document.getElementById("cart-sidebar");
    const pageOverlay = document.getElementById("page-overlay");
    
    if(centerNav) centerNav.classList.remove("active");
    if(cartSidebar) cartSidebar.classList.remove("open");
    if(pageOverlay) pageOverlay.classList.remove("active");
}

function addToCart(id, name, price, image, event) {
    event.stopPropagation();
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existingProduct = cart.find(item => item.id == id);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCounter();
    
    // open cart automatically
    const cartSidebar = document.getElementById("cart-sidebar");
    const pageOverlay = document.getElementById("page-overlay");
    if(cartSidebar) cartSidebar.classList.add("open");
    if(pageOverlay) pageOverlay.classList.add("active");
    
    renderCartItems();
}

function updateCartCounter() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const cartSpan = document.getElementById("cart-count");
    if (cartSpan) cartSpan.textContent = totalItems;
}

function renderCartItems() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const container = document.getElementById("cart-items-container");
    const totalElement = document.getElementById("cart-total");
    
    // extra safety check
    if(!container || !totalElement) return;

    container.innerHTML = "";
    let totalPrice = 0;

    if(cart.length === 0) {
        container.innerHTML = "<p style='text-align:center; margin-top:20px;'>السلة فارغة حالياً</p>";
    } else {
        cart.forEach(item => {
            totalPrice += item.price * item.quantity;
            container.innerHTML += `
                <div class="cart-item">
                    <img src="images/products/${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.price} ر.س x ${item.quantity}</p>
                    </div>
                </div>
            `;
        });
    }
    totalElement.textContent = totalPrice;
}

// login modal
function toggleLoginModal() {
    const loginModal = document.getElementById("login-modal");
    if(loginModal) {
        loginModal.classList.toggle("active");
    }
}

// Ensure the page always starts at the very top on load/refresh
window.addEventListener("load", () => {
    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }
});

document.addEventListener('DOMContentLoaded', updateCartCounter);