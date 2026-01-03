const form = document.getElementById("newsletter");
const mailInput = document.getElementById("mail");
const nameInput = document.getElementById("name");
const mailError = document.getElementById("mailError");
const successMessage = document.getElementById("success");

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{1,}$/;

form.addEventListener("submit", function (event) {
    const email = mailInput.value.trim();
    const name = nameInput.value.trim();    

    mailError.textContent = "";
    successMessage.hidden = true;
    successMessage.textContent = "";

    if (!emailRegex.test(email)) {
        event.preventDefault();
        mailError.textContent = "Ungültige E-Mail-Adresse. Format: example@mail.com";
        return;
    }
    event.preventDefault();
    successMessage.hidden = false;
    successMessage.textContent = "Erfolgreich angemeldet!";
    localStorage.setItem("newsletterName", email);
    localStorage.setItem("newsletterName", name );
    form.reset();

    setTimeout(() => {
        successMessage.hidden = true;
        successMessage.textContent = "";
    }, 3000);

    localStorage.setItem("newsletterMail", email);
});

mailInput.addEventListener("input", () => {
    const email = mailInput.value.trim();
    const name = nameInput.value.trim();
    if (emailRegex.test(email)) {
        mailError.textContent = "";
    }
    successMessage.textContent = "";
    successMessage.hidden = true;
});


const localStorageMail = localStorage.getItem("newsletterMail");
if (localStorage.getItem("newsletterMail")) {
    console.log(localStorageMail);
    const p = document.getElementById("current-subscriber");
    p.textContent += localStorageMail;
}
