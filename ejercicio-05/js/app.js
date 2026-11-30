const inputTarea = document.getElementById('tarea');
const resultado = document.getElementById('resultado');

// keydown es el evento recomendado para detectar teclas
inputTarea.addEventListener('keydown', (evento) => {
  if (evento.key !== 'Enter') return; // otras teclas: no pasa nada especial

  const tarea = inputTarea.value.trim();
  if (tarea === '') return;

  resultado.textContent = `Nueva tarea: ${tarea}`;
  inputTarea.value = '';
});
