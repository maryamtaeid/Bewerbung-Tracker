const form = document.getElementById("myForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");

function showError(inputEl, errorEl, message) {
  errorEl.textContent = message;
  errorEl.style.display = "inline";
  inputEl.setAttribute("aria-invalid", "true");
}

function hideError(inputEl, errorEl) {
  errorEl.style.display = "none";
  inputEl.setAttribute("aria-invalid", "false");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let valid = true;

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username) {
    showError(usernameInput, usernameError, "Bitte Benutzernamen eingeben.");
    valid = false;
  } else {
    hideError(usernameInput, usernameError);
  }

  if (!password) {
    showError(passwordInput, passwordError, "Bitte Passwort eingeben.");
    valid = false;
  } else {
    hideError(passwordInput, passwordError);
  }

  if (!valid) {
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  console.log("Formular ist gültig und kann gesendet werden!");
  alert("Formular ist gültig ✅");
});
