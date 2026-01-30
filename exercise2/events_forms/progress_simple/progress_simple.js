document.addEventListener('DOMContentLoaded', function() {
    const formProgress = document.getElementById('formProgress');
    const nameField = document.getElementById('nameField');
    const emailField = document.getElementById('emailField');
    const passwordField = document.getElementById('passwordField');

    function updateProgress() {
        let filledFields = 0;

        if (nameField.value !== '') filledFields++;
        if (emailField.value !== '') filledFields++;
        if (passwordField.value !== '') filledFields++;

        formProgress.value = filledFields;
    }

    nameField.addEventListener('input', updateProgress);
    emailField.addEventListener('input', updateProgress);
    passwordField.addEventListener('input', updateProgress);
});
