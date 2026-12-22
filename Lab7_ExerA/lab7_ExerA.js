// Automatic slideshow
let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  if (slides.length === 0) {
    return;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer registration progress bar
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("resetProgress");
const barEl = document.getElementById("bar");
const statusEl = document.getElementById("statusMsg");

function updateProgressUI() {
  barEl.style.width = progress + "%";
  barEl.textContent = progress + "%";

  if (progress >= 100) {
    statusEl.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    statusEl.textContent = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress = Math.min(100, progress + 10);
    updateProgressUI();
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgressUI();
});

// Independent FAQ accordions
const faqButtons = document.querySelectorAll(".collapsible");
faqButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.nextElementSibling;
    const isOpen = panel.style.display === "block";
    panel.style.display = isOpen ? "none" : "block";
  });
});