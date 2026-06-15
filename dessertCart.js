
const product = [
  { id: 1, name: "Lemon Meringue Pie", price: 5.00, img: "image-meringue-tablet.jpg" },
  { id: 2, name: "Vanilla Bean Creme Brulee", price: 6.00, img: "image-creme-brulee-desktop.jpg" },
  { id: 3, name: "Salted Caramel Brownie", price: 4.00, img: "image-brownie-desktop.jpg" },
  { id: 4, name: "Macaron Mix of Five" , price:8.00,img:"image-macaron-desktop.jpg"},
  {id:5, name: "Vanilla Panna Cotta" , price:6.50,img:"image-panna-cotta-desktop.jpg"},
  {id:6, name:"Waffle with Berries", price:6.25, img:"image-waffle-desktop.jpg"}
];

let cart = [];

const productList = document.getElementById('product-cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const confirmBtn = document.getElementById("confirm-btn");
const modal = document.getElementById("confirmation-modal");

// Show product cards
product.forEach(product => {
  const card = document.createElement('div');
  card.classList = "product-cart";
  card.innerHTML = `
    <img src="${product.img}" alt="${product.name}" />
    <h4>${product.name}</h4>
    <p><span>Price: $${product.price}</span></p>
    <button class="btn-add">Add to cart</button>
  `;
  card.querySelector(".btn-add").addEventListener("click", () => addToCart(product));
  productList.appendChild(card);

});

// Add product to cart
function addToCart(product) {

 

  const existing = cart.find(item => item.id === product.id);

  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
}



// Update cart UI
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} x${item.qty} - $${(item.price * item.qty).toFixed(2)}`;
    cartItems.appendChild(li);

    total += item.price * item.qty;
    count += item.qty;
  });

  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = count;
}

// Confirm order
confirmBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
});

