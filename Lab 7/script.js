// 4. Automatic Slideshow
let slideIndex = 0;
showSlides();

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// 6. Progress Bar Animation
function fillProgressBars() {
  const bars = document.querySelectorAll(".progress-fill");
  bars.forEach((bar) => {
    const target = bar.getAttribute("data-target");
    bar.style.width = target;
    bar.textContent = target;
  });
}

// Trigger progress bars on page load and button click
window.addEventListener("load", fillProgressBars);
document.getElementById("animateProgressBtn").addEventListener("click", () => {
  const bars = document.querySelectorAll(".progress-fill");
  bars.forEach((bar) => {
    bar.style.width = "0%";
    bar.textContent = "0%";
  });
  setTimeout(fillProgressBars, 200);
});

// 7. Collapsible Section
const collapsibles = document.getElementsByClassName("collapsible");
for (let i = 0; i < collapsibles.length; i++) {
  collapsibles[i].addEventListener("click", function () {
    this.classList.toggle("active");
    const content = this.nextElementSibling;
    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
}