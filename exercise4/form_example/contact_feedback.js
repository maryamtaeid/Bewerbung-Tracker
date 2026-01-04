const form = document.getElementById("contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const feedbackArea = document.getElementById("feedbackArea");
const charCount = document.getElementById("charCount");

let hideMessageTimeoutId = null;

// Bonus: Live-Zeichen zählen
messageInput.addEventListener("input", () => {
  charCount.textContent = messageInput.value.length;
});

function showMessage(text, type = "success") {
  feedbackArea.innerHTML = "";

  const box = document.createElement("div");
  box.className = type === "error" ? "error" : "success";
  box.textContent = text;

  feedbackArea.appendChild(box);

  // Wenn schon ein Timeout läuft, erst stoppen
  if (hideMessageTimeoutId) {
    clearTimeout(hideMessageTimeoutId);
  }

  // Erfolgsmeldung nach 3 Sekunden ausblenden
  hideMessageTimeoutId = setTimeout(() => {
    feedbackArea.innerHTML = "";
    hideMessageTimeoutId = null;
  }, 3000);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  console.log("Form submit:", { name, email, message });

  // einfache Validierung
  if (!name || !email || !message) {
    showMessage("Bitte fülle alle Felder aus.", "error");
    return;
  }

  showMessage(`Danke für deine Nachricht, ${name}! ✅`);

  // optional: Formular leeren
  form.reset();
  charCount.textContent = "0";
});
