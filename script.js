let cartCount = 0;

const products = [
  {
    name: "Bamboo Toothbrush Adult",
    price: 11.99,
    category: "bamboo",
    image: "images/brush.png"
  },
  {
    name: "Natural Toothpaste Mint",
    price: 3.99,
    category: "toothpaste",
    image: "images/toothpaste.png"
  },
  {
    name: "Natural Chewing Gum",
    price: 2.99,
    category: "plant",
    image: "images/chewinggum.png"
  },
  {
    name: "Plant-based Toothbrush",
    price: 6.59,
    category: "plant",
    image: "images/plantbasedbrush.png"
  },
  {
    name: "Eco Dental Floss Mint",
    price: 4.49,
    category: "floss",
    image: "images/dentalfloss.png"
  }
];

let currentProducts = [...products];
const grid = document.getElementById("productGrid");

/* DISPLAY PRODUCTS */
function displayProducts(list) {
  grid.innerHTML = "";
  list.forEach(p => {
    grid.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>€${p.price}</p>
        <button class="add-btn" onclick="addToCart()">Add to Cart</button>
      </div>
    `;
  });
}

displayProducts(currentProducts);

/* ADD TO CART */
function addToCart() {
  cartCount++;
  document.getElementById("cartCount").innerText = cartCount;
}

/* CATEGORY FILTER */
document.querySelectorAll(".tab-button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const cat = btn.getAttribute("data-category");

    currentProducts = cat === "all" 
      ? [...products]
      : products.filter(p => p.category === cat);

    displayProducts(currentProducts);
  });
});

/* FILTER DROPDOWN */
document.querySelector(".filter-toggle").addEventListener("click", () => {
  const panel = document.getElementById("filterPanel");
  panel.style.display = panel.style.display === "block" ? "none" : "block";
});

/* SORTING */
document.querySelectorAll(".sort-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.sort;
    if (type === "low-high") {
      currentProducts.sort((a, b) => a.price - b.price);
    } else {
      currentProducts.sort((a, b) => b.price - a.price);
    }
    displayProducts(currentProducts);
  });
});
