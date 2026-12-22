// Updates form completion progress (25% per filled field)
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("formProgressBar");
const progressStatus = document.getElementById("progressStatus");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    progressStatus.textContent = "Ready to submit!";
  } else {
    progressStatus.textContent = "";
  }
}

trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Coach contact action
function contactCoach() {
  alert("Coach Amirul can be reached at kampusfit@umt.edu.my.");
}

// Form submission confirmation
function submitMembership(event) {
  event.preventDefault();
  const name = document.getElementById("memberName").value.trim();
  alert("Thank you, " + name + "! Your KampusFit registration has been received.");
}