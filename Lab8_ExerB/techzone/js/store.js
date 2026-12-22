(() => {
  "use strict";

  const cart = [];
  const countEl = document.getElementById("cartCount");
  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const clearBtn = document.getElementById("clearCartBtn");

  const toast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2200 }) : null;

  function renderCart() {
    if (countEl) {
      countEl.textContent = String(cart.length);
    }

    if (!listEl || !totalEl) return;

    if (cart.length === 0) {
      listEl.innerHTML = '<li class="list-group-item text-secondary">Your cart is empty.</li>';
      totalEl.textContent = "RM 0.00";
      return;
    }

    listEl.innerHTML = "";
    let total = 0;

    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><span>RM ${item.price.toFixed(2)}</span>`;
      listEl.appendChild(li);
    });

    totalEl.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name || "Item";
      const price = Number(btn.dataset.price || 0);
      cart.push({ name, price });
      renderCart();

      if (toast && toastBodyEl) {
        toastBodyEl.textContent = `${name} added to cart.`;
        toast.show();
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      contactForm.classList.add("was-validated");
      if (contactForm.checkValidity()) {
        contactForm.reset();
        contactForm.classList.remove("was-validated");
        if (toast && toastBodyEl) {
          toastBodyEl.textContent = "Message sent to TechZone!";
          toast.show();
        }
      }
    });
  }
})();