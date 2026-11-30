const inputPeso = document.getElementById('peso');
const inputEstatura = document.getElementById('estatura');
const btnCalcular = document.getElementById('btnCalcular');
const resultado = document.getElementById('resultado');

function mostrarError(mensaje) {
  resultado.textContent = mensaje;
  resultado.className = 'error';
}

btnCalcular.addEventListener('click', () => {
  const peso = parseFloat(inputPeso.value);
  const estatura = parseFloat(inputEstatura.value);

  const pesoValido = !isNaN(peso) && peso > 0;
  const estaturaValida = !isNaN(estatura) && estatura > 0;

  if (!pesoValido && !estaturaValida) return mostrarError('Escribe tu peso y tu estatura.');
  if (!pesoValido) return mostrarError('Falta tu peso en kilogramos.');
  if (!estaturaValida) return mostrarError('Falta tu estatura en metros (ej: 1.75).');

  const imc = peso / (estatura * estatura);

  // Reto extra: color según el rango
  let clase;
  if (imc < 18.5) clase = 'bajo';
  else if (imc < 25) clase = 'normal';
  else if (imc < 30) clase = 'sobrepeso';
  else clase = 'obesidad';

  resultado.textContent = `Tu IMC es ${imc.toFixed(2)}`;
  resultado.className = clase;
});
