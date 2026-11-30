const inputPresupuesto = document.getElementById('presupuesto');
const inputNombre = document.getElementById('nombreGasto');
const inputValor = document.getElementById('valorGasto');
const btnAgregar = document.getElementById('btnAgregar');
const listaGastos = document.getElementById('listaGastos');
const aviso = document.getElementById('aviso');

const resInicial = document.getElementById('resInicial');
const resGastado = document.getElementById('resGastado');
const resRestante = document.getElementById('resRestante');
const alerta = document.getElementById('alerta');

const gastos = [];

const formato = (n) => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('es-CO');

function actualizarResumen() {
  const inicial = Number(inputPresupuesto.value) || 0;
  const gastado = gastos.reduce((total, g) => total + g.valor, 0);
  const restante = inicial - gastado;

  resInicial.textContent = formato(inicial);
  resGastado.textContent = formato(gastado);
  resRestante.textContent = formato(restante);

  // Reto extra
  const superado = restante < 0;
  resRestante.classList.toggle('negativo', superado);
  alerta.textContent = superado ? 'Has superado tu presupuesto' : '';
}

btnAgregar.addEventListener('click', () => {
  const nombre = inputNombre.value.trim();
  const valor = Number(inputValor.value);

  if (inputPresupuesto.value.trim() === '') {
    aviso.textContent = 'Primero escribe tu presupuesto inicial.';
    return;
  }
  if (nombre === '') {
    aviso.textContent = 'Escribe el nombre del gasto.';
    return;
  }
  if (inputValor.value.trim() === '' || isNaN(valor) || valor <= 0) {
    aviso.textContent = 'Escribe un valor válido para el gasto.';
    return;
  }
  aviso.textContent = '';

  gastos.push({ nombre, valor });

  const li = document.createElement('li');
  const spanNombre = document.createElement('span');
  const spanValor = document.createElement('strong');
  spanNombre.textContent = nombre;
  spanValor.textContent = formato(valor);
  li.append(spanNombre, spanValor);
  listaGastos.appendChild(li);

  inputNombre.value = '';
  inputValor.value = '';
  inputNombre.focus();
  actualizarResumen();
});

// Si cambia el presupuesto, el resumen se recalcula
inputPresupuesto.addEventListener('input', actualizarResumen);
