// ¿Qué pasa? Al hacer clic en "Saludar" se lee el input y se muestra el saludo.
const inputNombre = document.getElementById('nombre');
const btnSaludar = document.getElementById('btnSaludar');
const resultado = document.getElementById('resultado');

btnSaludar.addEventListener('click', () => {
  const nombre = inputNombre.value.trim();

  if (nombre === '') {
    resultado.textContent = 'Por favor, primero escribe tu nombre 🙂';
    resultado.className = 'error';
    return;
  }

  resultado.textContent = `¡Hola, ${nombre}! Bienvenida.`;
  resultado.className = 'exito';
});
