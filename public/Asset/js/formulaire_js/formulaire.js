// Gestion du mot de passe et validation des champs
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('form');
    const inputs = form.querySelectorAll('input');
    const togglePasswordIcon = document.querySelector('.toggle-password');
    const passwordInput = document.getElementById('motdepasse');

    inputs.forEach(input => {
        input.addEventListener('input', () => validateInput(input));
    });
    togglePasswordIcon.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePasswordIcon.classList.toggle('fa-eye-slash');
        togglePasswordIcon.classList.toggle('fa-eye');
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let allValid = true;
        inputs.forEach(input => {
            if (!validateInput(input)) {
                allValid = false;
            }
        });
        if (allValid) {
            alert('Formulaire soumis avec succès !');
        }
    });

    function validateInput(input) {
        const errorMessage = input.parentElement.querySelector('.error-message');
        if (input.checkValidity()) {
            input.classList.remove('invalid');
            errorMessage.style.display = 'none';
            return true;
        } else {
            input.classList.add('invalid');
            errorMessage.textContent = getErrorMessage(input);
            errorMessage.style.display = 'block';
            return false;
        }
    }

    function getErrorMessage(input) {
        if (input.validity.valueMissing) return 'Ce champ est requis.';
        if (input.validity.typeMismatch && input.type === 'email') return 'Veuillez entrer une adresse email valide.';
        if (input.validity.patternMismatch) {
            if (input.type === 'tel') return 'Veuillez entrer un numéro de téléphone valide.';
            if (input.id === 'codepostal') return 'Le code postal doit contenir 5 chiffres.';
        }
        return 'Valeur invalide.';
    }
});

// Initialiser intl-tel-input
const input = document.querySelector("#phone");
const iti = window.intlTelInput(input, {
    initialCountry: "fr",
    separateDialCode: true,
    utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
});

// Initialisation des plugins jQuery (Datepicker et Timepicker)
$(document).ready(function () {
    $("#datepicker").datepicker({ dateFormat: 'dd-mm-yy' });
    $("#timepicker").timepicker({
        timeFormat: 'HH:mm',
        interval: 15,
        minTime: '00:00',
        maxTime: '23:45',
        startTime: '00:00',
        dynamic: false,
        dropdown: true,
        scrollbar: true
    });
});

// Initialiser Quill Editor
var quill = new Quill('#quill-editor', {
    theme: 'snow',
    modules: {
        toolbar: [
            [{ 'header': [1, 2, false] }],
            ['bold', 'italic', 'underline'],
            ['link', 'image'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            [{ 'align': [] }]
        ]
    }
});

// Gestion de Captcha
function onClick(e) {
    e.preventDefault();
    grecaptcha.enterprise.ready(async () => {
        const token = await grecaptcha.enterprise.execute('6Lfq1j0qAAAAAKmHZiqTIdaglZtnc5ZfbqpJcT6c', { action: 'LOGIN' });
    });
}

// Drag & Drop des fichiers
document.addEventListener('DOMContentLoaded', function () {
    var fileDropArea = document.querySelector('.file-drop-area');
    var fileInput = document.querySelector('.file-input');

    fileDropArea.addEventListener('click', function () {
        fileInput.click();
    });

    fileDropArea.addEventListener('dragover', function (event) {
        event.preventDefault();
        fileDropArea.classList.add('dragging');
    });

    fileDropArea.addEventListener('dragleave', function () {
        fileDropArea.classList.remove('dragging');
    });

    fileDropArea.addEventListener('drop', function (event) {
        event.preventDefault();
        fileDropArea.classList.remove('dragging');
        fileInput.files = event.dataTransfer.files;
    });

    fileInput.addEventListener('change', function () {
        console.log('Fichiers sélectionnés:', fileInput.files);
    });
});
