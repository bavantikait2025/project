// Navigation
function navigate(id) {
  document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Registration Validation
document.getElementById("registerForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = regName.value.trim();
  const email = regEmail.value.trim();
  const password = regPassword.value;

  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  alert("Registration Successful!");
  navigate('login');
});

// Login Validation
document.getElementById("loginForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = loginEmail.value.trim();
  const password = loginPassword.value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    alert("Login Successful!");
    navigate('products');
  } else {
    alert("Invalid Credentials");
  }
});

// Wishlist
const wishlist = [];
function addToWishlist(item) {
  wishlist.push(item);
  renderWishlist();
  navigate('wishlist');
}
function renderWishlist() {
  wishlistItems.innerHTML = wishlist.map(i => `<li>${i}</li>`).join('');
}

// Reviews
function addReview() {
  const review = reviewText.value.trim();
  if (!review) return alert("Please write a review!");
  const li = document.createElement("li");
  li.textContent = review;
  reviewList.appendChild(li);
  reviewText.value = "";
}

// Reports
document.getElementById("reportForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = reportName.value.trim();
  const msg = reportMessage.value.trim();
  if (!name || !msg) return alert("Please fill all fields!");
  alert("Thank you for reporting the issue. We will look into it soon.");
  reportForm.reset();
});
