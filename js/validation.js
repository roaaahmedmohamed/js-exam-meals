export class FormValidator {
  constructor() {
    // Select input fields from the form by their IDs
    this.nameInput = document.getElementById("name"); // Name field
    this.emailInput = document.getElementById("email"); // Email field
    this.phoneInput = document.getElementById("phone"); // Phone number field
    this.ageInput = document.getElementById("age"); // Age field
    this.passwordInput = document.getElementById("password"); // Password field
    this.repasswordInput = document.getElementById("repassword"); // Confirm password field
    this.submitBtn = document.getElementById("submitBtn"); // Submit button

    // Define regular expressions for form validation
    this.nameRegex = /^[a-zA-Z ]+$/; // Only letters and spaces allowed
    this.emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/; // Basic email format validation
    this.phoneRegex = /^01[0125][0-9]{8}$/; // Egyptian mobile numbers starting with 010, 011, 012, 015
    this.ageRegex = /^(1[8-9]|[2-5][0-9]|60)$/; // Valid age between 18 and 60
    this.passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    // Password must be at least 8 characters, contain letters and numbers

    // Call method to attach event listeners to form inputs
    this.addEvents();
  }

  validateInput(input, regex, alertId) {
    // Select the alert element by its ID
    let alert = document.getElementById(alertId);

    // Test the input value against the provided regex
    if (regex.test(input.value)) {
      // If valid:
      alert.classList.add("d-none"); // Hide the alert message
      input.classList.add("is-valid"); // Add Bootstrap valid class
      input.classList.remove("is-invalid"); // Remove invalid class
      return true; // Return true for valid input
    } else {
      // If invalid:
      alert.classList.remove("d-none"); // Show the alert message
      input.classList.add("is-invalid"); // Add Bootstrap invalid class
      input.classList.remove("is-valid"); // Remove valid class
      return false; // Return false for invalid input
    }
  }

  validateRepassword() {
    // Select the alert element for re-entered password
    let repassAlert = document.getElementById("repassAlert");

    // Check if re-entered password matches the original password and is not empty
    if (
      this.repasswordInput.value === this.passwordInput.value &&
      this.repasswordInput.value !== ""
    ) {
      // If valid:
      repassAlert.classList.add("d-none"); // Hide the alert message
      this.repasswordInput.classList.add("is-valid"); // Add Bootstrap valid class
      this.repasswordInput.classList.remove("is-invalid"); // Remove invalid class
      return true; // Return true for valid input
    } else {
      // If invalid:
      repassAlert.classList.remove("d-none"); // Show the alert message
      this.repasswordInput.classList.add("is-invalid"); // Add Bootstrap invalid class
      this.repasswordInput.classList.remove("is-valid"); // Remove valid class
      return false; // Return false for invalid input
    }
  }

  checkAllInputs() {
    // Validate each input field individually using regex or matching function
    let nameValid = this.validateInput(
      this.nameInput,
      this.nameRegex,
      "nameAlert"
    );
    let emailValid = this.validateInput(
      this.emailInput,
      this.emailRegex,
      "emailAlert"
    );
    let phoneValid = this.validateInput(
      this.phoneInput,
      this.phoneRegex,
      "phoneAlert"
    );
    let ageValid = this.validateInput(this.ageInput, this.ageRegex, "ageAlert");
    let passwordValid = this.validateInput(
      this.passwordInput,
      this.passwordRegex,
      "passAlert"
    );
    let repassValid = this.validateRepassword(); // Check if re-entered password matches

    // Enable submit button only if all fields are valid
    if (
      nameValid &&
      emailValid &&
      phoneValid &&
      ageValid &&
      passwordValid &&
      repassValid
    ) {
      this.submitBtn.removeAttribute("disabled"); // Enable the button
    } else {
      this.submitBtn.setAttribute("disabled", true); // Keep button disabled if any field is invalid
    }
  }

  clearForm() {
    // Select all input fields in the form
    const inputs = document.querySelectorAll("input");

    // Loop through each input and clear its value and validation classes
    inputs.forEach((input) => {
      input.value = ""; // Clear the input value
      input.classList.remove("is-valid"); // Remove Bootstrap valid class
      input.classList.remove("is-invalid"); // Remove Bootstrap invalid class
    });

    // Select all alert messages and hide them
    const alerts = document.querySelectorAll(".alert");
    alerts.forEach((alert) => alert.classList.add("d-none")); // Hide all alerts

    // Disable the submit button after clearing the form
    this.submitBtn.setAttribute("disabled", true);
  }

  addEvents() {
    // Add keyup event listener to all input fields
    // This allows real-time validation as the user types
    document.querySelectorAll("input").forEach((input) => {
      input.addEventListener("keyup", () => {
        this.checkAllInputs(); // Validate all inputs whenever a key is released
      });
    });

    // Add click event listener to the submit button
    // When the user clicks submit, the form will be cleared
    this.submitBtn.addEventListener("click", () => {
      this.clearForm(); // Reset all inputs and alerts
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new FormValidator();
});
