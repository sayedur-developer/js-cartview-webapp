// Initialize the app
function init() {
  renderProducts();

  // Load cart from localStorage if available
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }

  // Load promo code from localStorage if available
  const savedPromoCode = localStorage.getItem("appliedPromoCode");
  if (savedPromoCode && validPromoCodes.hasOwnProperty(savedPromoCode)) {
    appliedPromoCode = savedPromoCode;
    document.getElementById("appliedPromoCode").textContent = savedPromoCode;
    document.getElementById("appliedPromo").classList.remove("d-none");
  }

  updateCartUI();

  // Event listeners
  document
    .getElementById("checkoutBtn")
    .addEventListener("click", handleCheckout);
  document.getElementById("clearCartBtn").addEventListener("click", clearCart);
  document
    .getElementById("applyPromoBtn")
    .addEventListener("click", applyPromoCode);
  document
    .getElementById("removePromoBtn")
    .addEventListener("click", removePromoCode);

  // Add Enter key listener for promo code input
  document
    .getElementById("promoCodeInput")
    .addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        applyPromoCode();
      }
    });
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", init);
