(() => {
  "use strict";

  // 1. Dynamic copyright year
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Close mobile navbar collapse menu after tapping a link
  const navCollapseEl = document.getElementById("mainNav");
  const navLinks = Array.from(document.querySelectorAll(".navbar-nav .nav-link"));

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const instance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        instance.hide();
      }
    });
  });

  // 3. Highlight active nav link based on visible section
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // 4. Pre-select room type when clicking a Book / Claim Offer button
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const room = btn.dataset.room;
      if (roomSelect && room) {
        roomSelect.value = room;
        roomSelect.dispatchEvent(new Event("change"));
      }
      const contactEl = document.getElementById("contact");
      if (contactEl && !btn.hasAttribute("data-bs-dismiss")) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 5. Bootstrap form validation + success alert
  const form = document.getElementById("bookingForm");
  const alertBox = document.getElementById("enquiryAlert");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        if (alertBox) alertBox.classList.add("d-none");
        return;
      }

      form.classList.add("was-validated");
      if (alertBox) {
        alertBox.classList.remove("d-none");
        alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
      form.classList.remove("was-validated");
    });
  }
})();