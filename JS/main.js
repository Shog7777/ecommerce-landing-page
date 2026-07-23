fetch("products.json")
.then(response => response.json())
.then(data => {

    const shown = {};

    data.products.forEach(product => {

        if (!shown[product.category]) {
            shown[product.category] = 0;
        }

        // show only first 3 products per category
        if (shown[product.category] >= 3) {
            return;
        }

        shown[product.category]++;

        let card = `
        <article class="product-card"
            onclick="window.location.href='product.html?id=${product.id}'">

            <div class="product-image">
                <img src="images/products/${product.image}" alt="${product.name}">
            </div>

            <h3 class="product-name">
                ${product.name}
            </h3>

            <p class="product-price">
                ${product.price} ر.س
            </p>

            <div class="product-actions">
                <button class="btn-icon btn-add" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.image}', event)">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>

        </article>
        `;

        if (product.category == "ماتشا")
            document.getElementById("matcha-products").innerHTML += card;

        else if (product.category == "سيروب ماتشا")
            document.getElementById("syrup-products").innerHTML += card;

        else if (product.category == "قهوة مختصة")
            document.getElementById("coffee-products").innerHTML += card;

        else if (product.category == "مشروبات مسحوق")
            document.getElementById("taro-products").innerHTML += card;

        else if (
            product.category == "بوكس ماتشا" ||
            product.category == "بوكس سيروب ماتشا" ||
            product.category == "بوكس قهوة مختصة"
        )
            document.getElementById("boxes-products").innerHTML += card;

        else if (product.category == "أكواب")
            document.getElementById("cups-products").innerHTML += card;

        else if (
            product.category == "أدوات ماتشا" ||
            product.category == "أدوات تقديم"
        )
            document.getElementById("tools-products").innerHTML += card;

    });

})
.catch(error => {
    console.error("Error loading products:", error);
});