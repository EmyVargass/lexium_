// Variables de DOM
const formRegistro = document.getElementById('formRegistroCliente');
const btnCrearCuenta = document.getElementById('btnCrearCuenta');
const terminosCheckbox = document.getElementById('terminos');
const pantallaRegistro = document.getElementById('container-registro');
const pantallaConectando = document.getElementById('pantallaConectando');
const pantallaVerificacion = document.getElementById('pantallaVerificacion');
const pantallaExito = document.getElementById('pantallaExito');
const formVerificacion = document.getElementById('formVerificacion');
const reenviarCodigo = document.getElementById('reenviarCodigo');
const btnIniciarSesion = document.getElementById('btnIniciarSesion');

// Validar que checkbox y campos estén llenos para habilitar botón Crear cuenta
function validarFormulario() {
  const nombres = formRegistro.nombres.value.trim();
  const apellidos = formRegistro.apellidos.value.trim();
  const email = formRegistro.email.value.trim();
  const password = formRegistro.password.value;
  const passwordConfirm = formRegistro.passwordConfirm.value;
  const terminos = terminosCheckbox.checked;

  // Validaciones básicas
  const passwordsCoinciden = password === passwordConfirm;
  const camposLlenos = nombres && apellidos && email && password && passwordConfirm;
  const emailValido = /\S+@\S+\.\S+/.test(email);

  btnCrearCuenta.disabled = !(camposLlenos && passwordsCoinciden && terminos && emailValido);
}

// Escuchar inputs para validar en tiempo real
formRegistro.addEventListener('input', validarFormulario);
terminosCheckbox.addEventListener('change', validarFormulario);

// Submit del formulario Registro Cliente
formRegistro.addEventListener('submit', function(e) {
  e.preventDefault();

  // Aquí iría la lógica de creación de cuenta real (API)

  // Mostrar pantalla "Conectando con tu cuenta Google" 4 segundos antes de verificación
  pantallaRegistro.style.display = 'none';
  pantallaConectando.style.display = 'block';

  setTimeout(() => {
    pantallaConectando.style.display = 'none';
    pantallaVerificacion.style.display = 'block';
  }, 4000);
});

// Botones redes sociales
document.getElementById('btnGoogle').addEventListener('click', () => {
  pantallaRegistro.style.display = 'none';
  pantallaConectando.style.display = 'block';
  setTimeout(() => {
    pantallaConectando.style.display = 'none';
    pantallaVerificacion.style.display = 'block';
  }, 4000);
});
document.getElementById('btnApple').addEventListener('click', () => {
  pantallaRegistro.style.display = 'none';
  pantallaConectando.style.display = 'block';
  setTimeout(() => {
    pantallaConectando.style.display = 'none';
    pantallaVerificacion.style.display = 'block';
  }, 4000);
});

// Validar código de 6 dígitos y simular verificación
formVerificacion.addEventListener('submit', e => {
  e.preventDefault();
  const codigo = formVerificacion.codigo.value.trim();
  if (codigo.length === 6 && /^\d{6}$/.test(codigo)) {
    // Simulamos éxito
    pantallaVerificacion.style.display = 'none';
    pantallaExito.style.display = 'block';
  } else {
    alert('Por favor, ingresa un código válido de 6 dígitos.');
  }
});

// Reenviar código
reenviarCodigo.addEventListener('click', e => {
  e.preventDefault();
  alert('Se ha reenviado el código a tu correo.');
  // Aquí iría la llamada para reenviar el código por email
});

// Botón iniciar en pantalla éxito
btnIniciarSesion.addEventListener('click', () => {
  alert('Redirigiendo a la pantalla de inicio de sesión...');
  // Aquí puedes redirigir a login u otra página
  // window.location.href = 'login.html';
});
