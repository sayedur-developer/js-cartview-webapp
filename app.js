// Initialize the app
function init() {
  renderProducts();
  updateCartUI();

  // Load cart from localStorage if available
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartUI();
  }

  // Event listeners
  document
    .getElementById("checkoutBtn")
    .addEventListener("click", handleCheckout);
  document.getElementById("clearCartBtn").addEventListener("click", clearCart);
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", init);
