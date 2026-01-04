document.addEventListener('DOMContentLoaded', function() {
    const formProgress = document.getElementById('formProgress');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const toStep2 = document.getElementById('toStep2');
    const toStep3 = document.getElementById('toStep3');
    const submitForm = document.getElementById('submitForm');

    function showStep(element) {
        step1.style.display = 'none';
        step2.style.display = 'none';
        step3.style.display = 'none';
        element.style.display = 'block';
    }

    toStep2.addEventListener('click', function(event) {
        event.preventDefault();
        showStep(step2);
        formProgress.value = 1;
    });

    toStep3.addEventListener('click', function(event) {
        event.preventDefault();
        showStep(step3);
        formProgress.value = 2;
    });

    submitForm.addEventListener('click', function(event) {
        event.preventDefault();
        formProgress.value = 3;
        alert('Formular abgeschickt!');
    });
});
