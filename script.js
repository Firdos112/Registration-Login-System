"use strict";

const form = document.querySelector("#registration-form");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const message = document.querySelector("#form-message");

function showMessage(text, type) {
  message.textContent = text;
  message.className = `form-message ${type}`;
  message.hidden = false;
}

function clearMessage() {
  message.textContent = "";
  message.className = "form-message";
  message.hidden = true;
}

function validatePasswordMatch() {
  if (confirmPasswordInput.value && passwordInput.value !== confirmPasswordInput.value) {
    confirmPasswordInput.setCustomValidity("Passwords do not match.");
  } else {
    confirmPasswordInput.setCustomValidity("");
  }
}

// Keep the confirmation field's native validity state current as either value changes.
passwordInput.addEventListener("input", validatePasswordMatch);
confirmPasswordInput.addEventListener("input", validatePasswordMatch);
form.addEventListener("input", clearMessage);
form.addEventListener("change", clearMessage);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  validatePasswordMatch();

  if (!form.checkValidity()) {
    const passwordMismatch = confirmPasswordInput.validity.customError;
    showMessage(
      passwordMismatch
        ? "Your passwords do not match. Please check both password fields."
        : "Please complete all required fields with valid information.",
      "error"
    );
    form.reportValidity();
    return;
  }

  showMessage(
    "Registration details look good. This demo does not save or submit your information.",
    "success"
  );
});
