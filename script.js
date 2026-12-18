
function searchProducts() {
    const input = document.getElementById("searchInput");
    const query = input.value.toLowerCase().trim();

    const products = document.querySelectorAll(".product");
    let found = 0;

    products.forEach(product => {
        const text = product.innerText.toLowerCase();
        const matches = text.includes(query);

        product.style.display = matches ? "block" : "none";

        if (matches) found++;
    });

    document.getElementById("emptyMessage").hidden = found > 0;
}

function filterCategory(category) {
    const products = document.querySelectorAll(".product");
    let found = 0;

    products.forEach(product => {
        const matches = product.dataset.category === category;
        product.style.display = matches ? "block" : "none";

        if (matches) found++;
    });

    document.getElementById("emptyMessage").hidden = found > 0;
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

function showAll() {
    document.querySelectorAll(".product").forEach(product => {
        product.style.display = "block";
    });

    document.getElementById("emptyMessage").hidden = true;
}

function addAd() {
    alert("Скоро здесь появится форма публикации объявления AQLONS!");
}
function openRegister() {
  document.getElementById("registerModal").style.display = "flex";
}

function closeRegister() {
  document.getElementById("registerModal").style.display = "none";
}