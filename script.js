// Sample Products
const products = [
  { id: 1, name: "Sneakers", price: 50, image: "images/shoes.jpg" },
  { id: 2, name: "Headphones", price: 30, image: "images/headphones.jpg" },
  { id: 3, name: "Watch", price: 80, image: "images/watch.jpg" },
  { id: 4, name: "Backpack", price: 40, image: "images/bag.jpg" }
];

let cart = [];

// Load products
const productList = document.getElementById("product-list");
products.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${p.image}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>$${p.price}</p>
    <button onclick="addToCart(${p.id})">Add to Cart</button>
  `;
  productList.appendChild(div);
});

// Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// Update Cart UI
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const totalPrice = document.getElementById("total-price");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    li.innerHTML += ` <button onclick="removeFromCart(${index})">❌</button>`;
    cartItems.appendChild(li);
  });

  cartCount.textContent = cart.length;
  totalPrice.textContent = total;
}

// Remove item
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Checkout
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Checkout successful! 🎉");
    cart = [];
    updateCart();
  }
});