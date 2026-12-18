// External JavaScript for Personal Portfolio Website
// Only handles: 1) Live Date & Time in Footer, 2) Contact Form Validation

// 1. Live Date and Time in Footer
function showDateTime() {
    const dtElement = document.getElementById("live-date-time");
    if (dtElement) {
        const now = new Date();
        dtElement.innerText = now.toLocaleString();
    }
}
setInterval(showDateTime, 1000);
showDateTime();

// 2. Contact Form Validation (runs only on contact.html)
var contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault(); // Stop page reload

        // Get input values
        var nameInput = document.getElementById("fullName").value.trim();
        var emailInput = document.getElementById("email").value.trim();
        var phoneInput = document.getElementById("phone").value.trim();
        var addressInput = document.getElementById("address").value.trim();
        var messageInput = document.getElementById("message").value.trim();

        // Get error elements
        var nameError = document.getElementById("nameError");
        var emailError = document.getElementById("emailError");
        var phoneError = document.getElementById("phoneError");
        var addressError = document.getElementById("addressError");
        var messageError = document.getElementById("messageError");
        var successMsg = document.getElementById("successMessage");

        // Reset previous messages
        nameError.classList.remove("show");
        emailError.classList.remove("show");
        phoneError.classList.remove("show");
        addressError.classList.remove("show");
        messageError.classList.remove("show");
        successMsg.classList.add("hidden");

        var isValid = true;

        // Validate Name
        if (nameInput.length < 3) {
            nameError.textContent = "Please enter your full name (at least 3 characters).";
            nameError.classList.add("show");
            isValid = false;
        }

        // Validate Email
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput)) {
            emailError.textContent = "Please enter a valid email address.";
            emailError.classList.add("show");
            isValid = false;
        }

        // Validate Phone
        var phonePattern = /^[0-9+\-\s]{8,15}$/;
        if (!phonePattern.test(phoneInput)) {
            phoneError.textContent = "Please enter a valid phone number (8 to 15 digits).";
            phoneError.classList.add("show");
            isValid = false;
        }

        // Validate Address
        if (addressInput.length < 5) {
            addressError.textContent = "Please enter your address (at least 5 characters).";
            addressError.classList.add("show");
            isValid = false;
        }

        // Validate Message
        if (messageInput.length < 10) {
            messageError.textContent = "Please enter a message (at least 10 characters).";
            messageError.classList.add("show");
            isValid = false;
        }

        // If all fields are valid
        if (isValid) {
            successMsg.classList.remove("hidden");
            contactForm.reset();
        }
    });
}
