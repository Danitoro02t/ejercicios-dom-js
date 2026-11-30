const inputTarea = document.getElementById('tarea');
const selectPrioridad = document.getElementById('prioridad');
const btnAgregar = document.getElementById('btnAgregar');
const lista = document.getElementById('lista');
const contador = document.getElementById('contador');
const aviso = document.getElementById('aviso');
const info = document.getElementById('info');
const botonesFiltro = document.querySelectorAll('.filtro');

const MENSAJE_INFO = 'Pasa el mouse sobre una tarea para ver su detalle.';
let filtroActual = 'todas';

function actualizarContador() {
  contador.textContent = lista.querySelectorAll('li:not(.completada)').length;
}

function aplicarFiltro() {
  lista.querySelectorAll('li').forEach((li) => {
    const completada = li.classList.contains('completada');
    let visible = true;
    if (filtroActual === 'pendientes') visible = !completada;
    if (filtroActual === 'completadas') visible = completada;
    li.classList.toggle('oculta', !visible);
  });
}

function crearTarea(texto, prioridad) {
  const li = document.createElement('li');

  const nombre = document.createElement('span');
  nombre.className = 'nombre';
  nombre.textContent = texto;

  const etiqueta = document.createElement('span');
  etiqueta.className = `etiqueta ${prioridad}`;
  etiqueta.textContent = prioridad;

  const btnCompletar = document.createElement('button');
  btnCompletar.className = 'btn-completar';
  btnCompletar.textContent = 'Completar';

  const btnEliminar = document.createElement('button');
  btnEliminar.className = 'btn-eliminar';
  btnEliminar.textContent = 'Eliminar';

  btnCompletar.addEventListener('click', () => {
    li.classList.add('completada');
    btnCompletar.disabled = true;
    btnCompletar.textContent = 'Hecha ✔';
    actualizarContador();
    aplicarFiltro();
  });

  // Reto extra: eliminar
  btnEliminar.addEventListener('click', () => {
    li.remove();
    info.textContent = MENSAJE_INFO;
    actualizarContador();
  });

  // Reto extra: mensaje al pasar el mouse
  li.addEventListener('mouseenter', () => {
    const estado = li.classList.contains('completada') ? 'completada' : 'pendiente';
    info.textContent = `"${texto}" · prioridad ${prioridad} · ${estado}`;
  });
  li.addEventListener('mouseleave', () => {
    info.textContent = MENSAJE_INFO;
  });

  li.append(nombre, etiqueta, btnCompletar, btnEliminar);
  return li;
}

function agregarTarea() {
  const texto = inputTarea.value.trim();
  if (texto === '') {
    aviso.textContent = 'Escribe una tarea antes de agregarla.';
    return;
  }
  aviso.textContent = '';

  lista.appendChild(crearTarea(texto, selectPrioridad.value));
  inputTarea.value = '';
  inputTarea.focus();
  actualizarContador();
  aplicarFiltro();
}

btnAgregar.addEventListener('click', agregarTarea);
inputTarea.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') agregarTarea();
});

// Reto extra: filtros
botonesFiltro.forEach((boton) => {
  boton.addEventListener('click', () => {
    filtroActual = boton.dataset.filtro;
    botonesFiltro.forEach((b) => b.classList.remove('activo'));
    boton.classList.add('activo');
    aplicarFiltro();
  });
});
