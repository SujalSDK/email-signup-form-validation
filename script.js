let isEmailValid = false;
let isPasswordValid = false;

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const statusMsg = document.getElementById("statusMsg");

// Email validation (> 3 characters, contains "@" and ".")
function validateEmail() {
  const value = emailInput.value.trim();
  if (value.length > 3 && value.includes("@") && value.includes(".")) {
    emailError.textContent = "";
    isEmailValid = true;
  } else {
    emailError.textContent = "Make sure email is more than 3 characters and has @ and a .";
    isEmailValid = false;
  }
  checkOverallStatus();
}

// Password validation (> 8 characters)
function validatePassword() {
  const value = passwordInput.value;
  if (value.length > 8) {
    passwordError.textContent = "";
    isPasswordValid = true;
  } else {
    passwordError.textContent = "Make sure password is more than 8 characters.";
    isPasswordValid = false;
  }
  checkOverallStatus();
}

// Show green text when both pass
function checkOverallStatus() {
  if (isEmailValid && isPasswordValid) {
    statusMsg.textContent = "All good to go!";
  } else {
    statusMsg.textContent = "";
  }
}

// Form submission & confirmation dialog
function handleSubmit(event) {
  event.preventDefault();

  validateEmail();
  validatePassword();

  if (!isEmailValid || !isPasswordValid) {
    return;
  }

  const isConfirmed = confirm("Are you sure you want to sign up?");

  if (isConfirmed) {
    alert("Successful signup!");
  } else {
    document.getElementById("signupForm").reset();
    emailError.textContent = "";
    passwordError.textContent = "";
    statusMsg.textContent = "";
    isEmailValid = false;
    isPasswordValid = false;
    window.location.href = window.location.href;
  }
}