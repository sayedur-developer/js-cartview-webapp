// Render product list
function renderProducts() {
  const productListEl = document.getElementById("productList");
  productListEl.innerHTML = products
    .map(
      (product) => `
        <div class="col-md-6 mb-4">
            <div class="card h-100">
                <img src="${
                  product.image
                }" class="card-img-top product-img" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted">${product.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="h5 text-primary mb-0">$${product.price.toFixed(
                          2
                        )}</span>
                        <button class="btn btn-primary add-to-cart" data-id="${
                          product.id
                        }">
                            <i class="fas fa-cart-plus me-1"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `
    )
    .join("");

  // Add event listeners to Add to Cart buttons
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (e) => {
      const productId = parseInt(e.target.closest(".add-to-cart").dataset.id);
      addToCart(productId);

      // Show toast notification
      const toast = new bootstrap.Toast(
        document.getElementById("addedToCartToast")
      );
      toast.show();
    });
  });
}

// Update cart UI
function updateCartUI() {
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartTotalEl = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const discountRow = document.getElementById("discountRow");
  const discountAmountEl = document.getElementById("discountAmount");

  // Update cart count
  cartCountEl.textContent = getCartItemCount();

  // Enable/disable buttons based on cart content
  checkoutBtn.disabled = cart.length === 0;
  clearCartBtn.disabled = cart.length === 0;

  // Calculate totals
  const subtotal = calculateSubtotal();
  const discount = calculateDiscount(subtotal);
  const total = subtotal - discount;

  // Update subtotal and total displays
  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  cartTotalEl.textContent = `$${total.toFixed(2)}`;

  // Update discount display if applicable
  if (discount > 0) {
    discountRow.classList.remove("d-none");
    discountAmountEl.textContent = `-$${discount.toFixed(2)}`;
  } else {
    discountRow.classList.add("d-none");
  }

  // Update cart items display
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
  } else {
    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
            <div class="cart-item p-3 border-bottom">
                <div class="d-flex">
                    <img src="${item.image}" alt="${
          item.name
        }" class="rounded" width="60" height="60">
                    <div class="ms-3 flex-grow-1">
                        <h6 class="mb-0">${item.name}</h6>
                        <div class="text-muted">$${item.price.toFixed(
                          2
                        )} each</div>
                        <div class="d-flex align-items-center mt-2">
                            <button class="btn btn-sm btn-outline-secondary quantity-btn decrease" data-id="${
                              item.id
                            }">-</button>
                            <span class="mx-2">${item.quantity}</span>
                            <button class="btn btn-sm btn-outline-secondary quantity-btn increase" data-id="${
                              item.id
                            }">+</button>
                        </div>
                    </div>
                    <div class="text-end">
                        <div class="fw-bold">$${(
                          item.price * item.quantity
                        ).toFixed(2)}</div>
                        <button class="btn btn-sm btn-link text-danger remove-item" data-id="${
                          item.id
                        }">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `
      )
      .join("");

    // Add event listeners to quantity buttons
    document.querySelectorAll(".increase").forEach((button) => {
      button.addEventListener("click", (e) => {
        const productId = parseInt(e.target.closest(".increase").dataset.id);
        updateQuantity(productId, 1);
      });
    });

    document.querySelectorAll(".decrease").forEach((button) => {
      button.addEventListener("click", (e) => {
        const productId = parseInt(e.target.closest(".decrease").dataset.id);
        updateQuantity(productId, -1);
      });
    });

    document.querySelectorAll(".remove-item").forEach((button) => {
      button.addEventListener("click", (e) => {
        const productId = parseInt(e.target.closest(".remove-item").dataset.id);
        cart = cart.filter((item) => item.id !== productId);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartUI();
      });
    });
  }
}
