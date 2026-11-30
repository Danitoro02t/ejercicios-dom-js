const form = document.getElementById('formRegistro');
const exito = document.getElementById('exito');

const campos = {
  nombre: { input: document.getElementById('nombre'), error: document.getElementById('errNombre') },
  correo: { input: document.getElementById('correo'), error: document.getElementById('errCorreo') },
  edad:   { input: document.getElementById('edad'),   error: document.getElementById('errEdad') }
};

// Muestra (o limpia) el error de un campo. Devuelve true si el campo es válido.
function marcar(campo, mensaje) {
  campo.error.textContent = mensaje;
  campo.input.classList.toggle('invalido', mensaje !== '');
  return mensaje === '';
}

function validarNombre() {
  const nombre = campos.nombre.input.value.trim();
  return marcar(campos.nombre, nombre === '' ? 'Escribe tu nombre' : '');
}

function validarCorreo() {
  const correo = campos.correo.input.value.trim();
  if (correo === '') return marcar(campos.correo, 'Escribe tu correo');
  if (!correo.includes('@')) return marcar(campos.correo, 'Escribe un correo válido');
  return marcar(campos.correo, '');
}

function validarEdad() {
  const texto = campos.edad.input.value.trim();
  const edad = Number(texto);
  if (texto === '') return marcar(campos.edad, 'Escribe tu edad');
  if (isNaN(edad) || edad < 18) return marcar(campos.edad, 'Debes tener 18 años o más');
  return marcar(campos.edad, '');
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault(); // evita que la página se recargue
  exito.textContent = '';

  // Se validan los tres campos (sin cortar en el primero) para mostrar todos los errores
  const ok = [validarNombre(), validarCorreo(), validarEdad()].every(Boolean);

  if (ok) {
    exito.textContent = 'Registro completado correctamente ✅';
    form.reset();
  }
});
