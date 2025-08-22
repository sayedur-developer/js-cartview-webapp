// Promo code variables
let appliedPromoCode = null;

// Valid promo codes
const validPromoCodes = {
  ostad10: 0.1, // 10% discount
  ostad50: 0.5, // 50% discount
};

// Apply promo code
function applyPromoCode() {
  const promoCodeInput = document.getElementById("promoCodeInput");
  const promoMessage = document.getElementById("promoMessage");
  const code = promoCodeInput.value.trim();

  if (!code) {
    promoMessage.textContent = "Please enter a promo code";
    promoMessage.className = "mt-2 small text-danger";
    return;
  }

  if (appliedPromoCode) {
    promoMessage.textContent = "A promo code has already been applied";
    promoMessage.className = "mt-2 small text-danger";
    return;
  }

  if (validPromoCodes.hasOwnProperty(code)) {
    appliedPromoCode = code;
    promoMessage.textContent = "Promo code applied successfully!";
    promoMessage.className = "mt-2 small text-success";

    // Show applied promo code
    document.getElementById("appliedPromoCode").textContent = code;
    document.getElementById("appliedPromo").classList.remove("d-none");

    // Save to localStorage
    localStorage.setItem("appliedPromoCode", code);

    updateCartUI();
  } else {
    promoMessage.textContent = "Invalid promo code";
    promoMessage.className = "mt-2 small text-danger";
  }
}

// Remove applied promo code
function removePromoCode() {
  appliedPromoCode = null;
  document.getElementById("promoMessage").textContent = "";
  document.getElementById("appliedPromo").classList.add("d-none");
  document.getElementById("promoCodeInput").value = "";

  // Remove from localStorage
  localStorage.removeItem("appliedPromoCode");

  updateCartUI();
}

// Calculate discount amount
function calculateDiscount(subtotal) {
  if (!appliedPromoCode) return 0;

  const discountPercentage = validPromoCodes[appliedPromoCode];
  return subtotal * discountPercentage;
}

// Clear promo code
function clearPromoCode() {
  appliedPromoCode = null;
  document.getElementById("promoMessage").textContent = "";
  document.getElementById("appliedPromo").classList.add("d-none");
  document.getElementById("promoCodeInput").value = "";

  // Remove from localStorage
  localStorage.removeItem("appliedPromoCode");
}
