import { nav_bar, footer } from "../index.js";

nav_bar();
footer();
const form = document.getElementById("registration-form");

// Get form fields
const name = document.getElementById("full-name");
const email = document.getElementById("email");
const age = document.getElementById("age");
const phone = document.getElementById("phone");
const travel = document.getElementById("travel-type");


// Show error message
function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.classList.add("invalid");
}


// Remove error message
function clearError(input, errorId) {
    document.getElementById(errorId).textContent = "";
    input.classList.remove("invalid");
}


// Focus and blur events
const inputs = [name, email, age, phone, travel];

inputs.forEach(function(input) {

    input.addEventListener("focus", function() {
        input.classList.add("focused");
    });

    input.addEventListener("blur", function() {
        input.classList.remove("focused");
    });

});


// Change event
travel.addEventListener("change", function() {
    clearError(travel, "travel-error");
});


// Form submit event
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let valid = true;

    document.getElementById("success-message").textContent = "";

    // Name validation
    clearError(name, "name-error");

    if (name.value.trim() === "") {
        showError(name, "name-error", "Please enter your name.");
        valid = false;
    }
    else if (!/^[A-Za-z ]+$/.test(name.value.trim())) {
        showError(name, "name-error", "Name should contain letters only.");
        valid = false;
    }


    // Email validation
    clearError(email, "email-error");

    if (email.value.trim() === "") {
        showError(email, "email-error", "Please enter your email.");
        valid = false;
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showError(email, "email-error", "Please enter a valid email.");
        valid = false;
    }


    // Age validation
    clearError(age, "age-error");

    if (age.value === "") {
        showError(age, "age-error", "Please enter your age.");
        valid = false;
    }
    else if (Number(age.value) < 18 || Number(age.value) > 100) {
        showError(age, "age-error", "Age must be between 18 and 100.");
        valid = false;
    }


    // Phone validation
    clearError(phone, "phone-error");

    if (phone.value.trim() === "") {
        showError(phone, "phone-error", "Please enter your phone number.");
        valid = false;
    }
    else if (!/^[0-9]{10,15}$/.test(phone.value.trim())) {
        showError(phone, "phone-error", "Enter 10 to 15 digits.");
        valid = false;
    }


    // Gender validation
    const gender = document.querySelector('input[name="gender"]:checked');

    document.getElementById("gender-error").textContent = "";

    if (gender === null) {
        document.getElementById("gender-error").textContent =
            "Please select your gender.";
        valid = false;
    }


    // Travel type validation
    clearError(travel, "travel-error");

    if (travel.value === "") {
        showError(travel, "travel-error", "Please select a travel type.");
        valid = false;
    }


    // Final result
    if (valid === true) {
        alert("Registration successful!");

        document.getElementById("success-message").textContent =
            "Your form has been submitted successfully.";

        form.reset();
    }
    else {
        alert("Please correct the errors in the form.");
    }

});
