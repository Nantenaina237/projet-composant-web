document.addEventListener('DOMContentLoaded', function() {
    // Fonction de validation
    function validateField(fieldId, errorId, validationFn, errorMessage) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(errorId);

        field.addEventListener('input', function() {
            if (validationFn(field.value)) {
                errorElement.textContent = '';
            } else {
                errorElement.textContent = errorMessage;
            }
        });
    }

    // Validation pour le champ Nom d'utilisateur
    validateField('username', 'username-error', function(value) {
        // Exemples de validation : non vide et uniquement lettres
        return /^[a-zA-Z]+$/.test(value) && value.trim() !== '';
    }, 'Le nom d\'utilisateur ne doit contenir que des lettres.');

    // Validation pour le champ Prénom
    validateField('prenom', 'prenom-error', function(value) {
        // Exemples de validation : non vide et uniquement lettres
        return /^[a-zA-Z]+$/.test(value) && value.trim() !== '';
    }, 'Le prénom ne doit contenir que des lettres.');
});
// message Succès
document.getElementById('btn-success').addEventListener('click', function() {
  Swal.fire({
    title: 'Succès !',
    text: 'Votre action a été réalisée avec succès.',
    icon: 'success',
    confirmButtonText: 'OK',
    showConfirmButton: false
  });
});
// message Echec

document.getElementById('btn-danger').addEventListener('click', function() {
  Swal.fire({
    title: 'Echec !',
    text: 'Une erreur s\'est produite lors de votre action.',
    icon: 'error',
    confirmButtonText: 'OK',
    showConfirmButton: false
  });
});

// message Info

document.getElementById('btn-info').addEventListener('click', function() {
  Swal.fire({
    title: 'Info !',
    text: 'Une information importante.',
    icon: 'info',
    confirmButtonText: 'OK',
    showConfirmButton: false
  });
});

// message Warning
document.getElementById('btn-warning').addEventListener('click', function() {
  Swal.fire({
    title: 'Attention !',
    text: 'Une attention est requise.',
    icon: 'warning',
    confirmButtonText: 'OK',
    showConfirmButton: false
  });
});
