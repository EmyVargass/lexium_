const paso1 = document.getElementById('paso1');
const paso2 = document.getElementById('paso2');
const fallido = document.getElementById('registroFallido');
const verificacion = document.getElementById('pantallaVerificacion');
const exito = document.getElementById('pantallaExito');

document.getElementById('formPaso1').addEventListener('submit', e => {
  e.preventDefault();

  const cedulaInput = document.getElementById('cedula');
  const cedulaValida = cedulaInput.checkValidity();

  if (!cedulaValida) {
    alert(cedulaInput.title);
    cedulaInput.focus();
    return;
  }

  paso1.classList.add('hidden');
  paso2.classList.remove('hidden');
});

document.getElementById('formPaso2').addEventListener('submit', e => {
  e.preventDefault();
  const pass = document.getElementById('pass').value;
  const confirm = document.getElementById('passConfirm').value;
  const terminos = document.getElementById('terminos').checked;

  if (pass !== confirm || !terminos) {
    paso2.classList.add('hidden');
    fallido.classList.remove('hidden');
  } else {
    paso2.classList.add('hidden');
    verificacion.classList.remove('hidden');
  }
});

document.getElementById('btnCorregir').addEventListener('click', () => {
  fallido.classList.add('hidden');
  paso2.classList.remove('hidden');
});

document.getElementById('formVerificacion').addEventListener('submit', e => {
  e.preventDefault();
  const codigo = document.getElementById('codigo').value.trim();
  if (/^[0-9]{6}$/.test(codigo)) {
    verificacion.classList.add('hidden');
    exito.classList.remove('hidden');
  } else {
    alert('Código inválido. Debe ser de 6 dígitos numéricos.');
  }
});

document.getElementById('reenviarCodigo').addEventListener('click', e => {
  e.preventDefault();
  alert('Código reenviado.');
});

document.getElementById('btnIniciar').addEventListener('click', () => {
  alert('Redirigiendo al inicio...');
  // window.location.href = 'pagina-inicio.html'; // Aquí pones la URL de inicio
});
