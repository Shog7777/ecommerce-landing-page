// get category name from the url
const params = new URLSearchParams(window.location.search);
const category = params.get("category");

// change the page title
document.getElementById("category-title").textContent = category;

// update the breadcrumb to match the category
if(document.getElementById("breadcrumb-current")) {
    document.getElementById("breadcrumb-current").textContent = category;
}

// stores filtered products so they can be sorted later
let filteredProducts = [];

// fetch products
fetch("products.json")
.then(response => response.json())
.then(data => {
    // filter products based on the current category
    filteredProducts = data.products.filter(product => {
        if(product.category == category) return true;
        
        if(category == "البوكسات" && (
            product.category == "بوكس ماتشا" ||
            product.category == "بوكس سيروب ماتشا" ||
            product.category == "بوكس قهوة مختصة"
        )) return true;

        if(category == "أدوات التحضير" && (
            product.category == "أدوات ماتشا" ||
            product.category == "أدوات تقديم"
        )) return true;

        return false;
    });

    // show products in default order first
    renderProducts(filteredProducts);
    
    // update cart counter on page load (function comes from app.js)
    if(typeof updateCartCounter === 'function') {
        updateCartCounter();
    }
});

// builds and displays the product cards
function renderProducts(productsList) {
    const productsContainer = document.getElementById("products");
    productsContainer.innerHTML = ""; // clear before rendering again

    productsList.forEach(product => {
        let card = `
        <article class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
            <div class="product-image">
                <img src="images/products/${product.image}" alt="${product.name}">
            </div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">${product.price} ر.س</p>
            <div class="product-actions">
                <button class="btn-icon btn-add" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}', event)">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
        </article>
        `;
        productsContainer.innerHTML += card;
    });
}

// listen for sort option changes
document.getElementById("sort-products").addEventListener("change", function(e) {
    const sortValue = e.target.value;
    let sorted = [...filteredProducts]; // copy so we don't mess up the original order

    if (sortValue === "price-low") {
        sorted.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (sortValue === "price-high") {
        sorted.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    }

    renderProducts(sorted);
});