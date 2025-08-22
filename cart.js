// Cart array to hold added products
let cart = [];

// Add product to cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartUI();
}

// Update cart quantity
function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (!item) return;

  item.quantity += change;

  // Remove item if quantity becomes 0
  if (item.quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartUI();
}

// Clear cart
function clearCart() {
  if (confirm("Are you sure you want to clear your cart?")) {
    cart = [];
    // Also clear any applied promo code
    clearPromoCode();
    localStorage.removeItem("cart");
    updateCartUI();
  }
}

// Handle checkout
function handleCheckout() {
  if (cart.length === 0) return;

  alert(
    `Thank you for your purchase! Your total is $${calculateTotal().toFixed(2)}`
  );
  clearCart();
}

// Calculate cart subtotal (before discount)
function calculateSubtotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

// Calculate cart total (after discount if applicable)
function calculateTotal() {
  const subtotal = calculateSubtotal();
  const discount = calculateDiscount(subtotal);
  return subtotal - discount;
}

// Get cart item count
function getCartItemCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}
