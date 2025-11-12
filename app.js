// Product data
const products = [
  { id: 1, name: "Smartphone", price: 14999, img: "https://via.placeholder.com/200x180?text=Smartphone" },
  { id: 2, name: "Headphones", price: 1999, img: "https://via.placeholder.com/200x180?text=Headphones" },
  { id: 3, name: "Smartwatch", price: 4999, img: "https://via.placeholder.com/200x180?text=Smartwatch" },
  { id: 4, name: "Laptop", price: 55999, img: "https://via.placeholder.com/200x180?text=Laptop" },
  { id: 5, name: "Shoes", price: 1299, img: "https://via.placeholder.com/200x180?text=Shoes" },
];

// Show products dynamically
if (document.getElementById("productGrid")) {
  const container = document.getElementById("productGrid");
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToWishlist(${p.id})">Add to Wishlist</button>
      <button onclick="addToOrders(${p.id})">Buy Now</button>
    </div>
  `).join('');
}

// Wishlist & Orders
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];

function addToWishlist(id) {
  const item = products.find(p => p.id === id);
  if (!wishlist.find(p => p.id === id)) wishlist.push(item);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  alert(`${item.name} added to Wishlist!`);
}

function addToOrders(id) {
  const item = products.find(p => p.id === id);
  orders.push(item);
  localStorage.setItem('orders', JSON.stringify(orders));
  alert(`Order placed for ${item.name}!`);
}

// Dashboard data
if (document.getElementById("wishlist")) {
  const wl = JSON.parse(localStorage.getItem('wishlist')) || [];
  const od = JSON.parse(localStorage.getItem('orders')) || [];
  document.getElementById("wishlist").innerHTML = `<h3>Wishlist</h3>${wl.map(i => `<p>${i.name} - ₹${i.price}</p>`).join('')}`;
  document.getElementById("orders").innerHTML = `<h3>Orders</h3>${od.map(i => `<p>${i.name} - ₹${i.price}</p>`).join('')}`;
}

// Registration & Login
document.getElementById("registerForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  document.getElementById("registerMessage").textContent = "Registration Successful!";
});

document.getElementById("loginForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.email === email && user.password === password) {
    document.getElementById("loginMessage").textContent = "Login Successful!";
    setTimeout(() => location.href = "dashboard.html", 1000);
  } else {
    document.getElementById("loginMessage").textContent = "Invalid credentials!";
  }
});
