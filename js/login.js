// 1. Escuchar el evento de envío (submit) del formulario
document.getElementById('loginForm').addEventListener('submit', function(e) { 
    // Evita que el formulario se envíe de la forma tradicional (recargando la página)
    e.preventDefault(); 
    
    // Captura los elementos de los inputs (correo y contraseña)
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    // Limpia los errores visuales y mensajes previos antes de volver a validar
    resetValidation();

    // Bandera (flag) para determinar si el formulario es válido o no
    let isValid = true;

    // 2. Validación del campo Email
    // Verifica si está vacío (quitando espacios con trim()) O si NO cumple con el formato de correo
    if (!email.value.trim() || !isValidEmail(email.value)) {
        setInvalid(email); // Aplica la clase de error visual al input
        isValid = false;   // Cambia el estado a inválido
    }

    // 3. Validación del campo Contraseña
    // Verifica únicamente que el campo no esté vacío
    if (!password.value.trim()) {
        setInvalid(password); // Aplica la clase de error visual al input
        isValid = false;      // Cambia el estado a inválido
    }

    // 4. Acciones si el formulario pasa todas las validaciones
    if (isValid) {
        // Muestra en pantalla el mensaje visual de éxito
        const successMessage = document.querySelector('.success-message');
        successMessage.style.display = 'block';

        // Guarda el correo de forma persistente en el navegador para usarlo en la página de inicio
        localStorage.setItem('userEmail', email.value);

        // Espera 2000 milisegundos (2 segundos) y redirige al usuario a 'index.html'
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
});

//Funciones de Soporte (Helpers)

// Valida el formato del email usando una Expresión Regular (RegEx)
function isValidEmail(email) {
  // Comprueba que el texto tenga una estructura estándar: texto@texto.texto
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Agrega una clase CSS de Bootstrap o estilos personalizados para marcar el input en rojo
function setInvalid(element) {
  element.classList.add('is-invalid');
}

// Restablece el estado visual del formulario
function resetValidation() {
  // Busca todos los elementos con error y les remueve la clase 'is-invalid'
  document.querySelectorAll('.is-invalid').forEach(element => {
    element.classList.remove('is-invalid');
  });
  // Oculta el mensaje de éxito en caso de que estuviera visible
  document.querySelector('.success-message').style.display = 'none';
}