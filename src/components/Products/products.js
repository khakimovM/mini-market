import axios from "axios";

let allProducts = [];

const loadProducts = async () => {
  try {
    const res = await axios.get("https://fakestoreapi.com/products");
    allProducts = res.data;
    displayProducts(allProducts);
  } catch (error) {
    console.error("Error loading products:", error);
    document.getElementById("products-container").innerHTML =
      "<p>Xato: Ma'lumotlar yuklanmadi.</p>";
  }
};

const displayProducts = (products) => {
  const container = document.getElementById("products-container");
  if (!container) return;

  container.innerHTML = "";
  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" loading="lazy">
      <h3>${product.title.substring(0, 50)}...</h3> <!-- Qisqartirish -->
      <p>$${product.price.toFixed(2)}</p>
      <button class="add-to-cart-btn" data-id="${product.id}">
        Add to Cart
      </button>
    `;
    container.appendChild(card);
  });

  addEventListeners();
};

const addEventListeners = () => {
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const productId = parseInt(e.target.dataset.id);
      const product = allProducts.find((p) => p.id === productId);

      if (!product) {
        console.log("Mahsulot topilmadi");
        return;
      }

      if (window.addToCartFromVanilla) {
        window.addToCartFromVanilla(product);
      } else {
        console.log("savatga qo'shilmadi");
      }

      e.target.textContent = "Added!";
      e.target.disabled = true;
      e.target.style.oppacity = 0.7;
    });
  });
};

export { loadProducts };
