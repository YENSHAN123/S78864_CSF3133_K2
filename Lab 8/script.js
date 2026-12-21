/**
 * FutureTech Solutions - Client-Side Interactivity
 * Handles contact form validation and user feedback.
 */

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const successAlert = document.getElementById('formSuccessAlert');
    const submittedNameSpan = document.getElementById('submittedName');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            event.stopPropagation();

            // Check Bootstrap HTML5 form validity
            if (contactForm.checkValidity()) {
                const userName = document.getElementById('fullName').value.trim();
                
                // Display personalized confirmation message
                submittedNameSpan.textContent = userName;
                successAlert.classList.remove('d-none');

                // Reset form fields and validation styling
                contactForm.reset();
                contactForm.classList.remove('was-validated');
            } else {
                // Trigger Bootstrap validation feedback messages
                contactForm.classList.add('was-validated');
            }
        });
    }
});