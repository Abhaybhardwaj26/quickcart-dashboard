const apiURL = "https://fakestoreapi.com/products";

let allProductsData = [];
let filteredProductsData = [];
let cartItemCount = 0;

async function fetchProductsFromAPI() {
  showLoader(true);
  try {
    const response = await fetch(apiURL);
    const data = await response.json();

    allProductsData = data;
    filteredProductsData = data;

    populateCategoryDropdown(data);
    renderProductCards(data);
    showLoader(false);

  } catch (error) {
    showLoader(false);
    document.getElementById("error").innerText = "Failed to load products!";
  }
}

function showLoader(status) {
  document.getElementById("loader").style.display = status ? "block" : "none";
}

function renderProductCards(productArray) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  productArray.forEach(product => {
    const col = document.createElement("div");
    col.className = "col-md-3 mb-4";

    col.innerHTML = `
      <div class="card p-2">
        <img src="${product.image}" class="card-img-top">
        <div class="card-body">
          <h6>${product.title.substring(0, 40)}...</h6>
          <p>₹${product.price}</p>
          <p><small>${product.category}</small></p>

          <button class="btn btn-primary mb-2" onclick="showProductDetails(${product.id})">
            View Details
          </button>

          <button class="btn btn-success" onclick="addToCart()">
            Add to Cart
          </button>
        </div>
      </div>
    `;

    container.appendChild(col);
  });
}

function populateCategoryDropdown(products) {
  const categories = [...new Set(products.map(p => p.category))];
  const dropdown = document.getElementById("categoryFilter");

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.innerText = cat;
    dropdown.appendChild(option);
  });
}

document.getElementById("categoryFilter").addEventListener("change", function () {
  const selected = this.value;

  filteredProductsData = selected === "all"
    ? allProductsData
    : allProductsData.filter(p => p.category === selected);

  renderProductCards(filteredProductsData);
});

document.getElementById("searchInput").addEventListener("input", function () {
  const value = this.value.toLowerCase();

  const searchResult = filteredProductsData.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  renderProductCards(searchResult);
});

document.getElementById("sortPrice").addEventListener("change", function () {
  let sorted = [...filteredProductsData];

  if (this.value === "low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (this.value === "high") {
    sorted.sort((a, b) => b.price - a.price);
  }

  renderProductCards(sorted);
});

function showProductDetails(id) {
  const product = allProductsData.find(p => p.id === id);

  document.getElementById("modalTitle").innerText = product.title;
  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalDesc").innerText = product.description;
  document.getElementById("modalPrice").innerText = product.price;
  document.getElementById("modalRating").innerText = product.rating.rate;

  const modal = new bootstrap.Modal(document.getElementById("productModal"));
  modal.show();
}

function addToCart() {
  cartItemCount++;
  document.getElementById("cartCount").innerText = cartItemCount;
}

fetchProductsFromAPI();