const inputProducto = document.getElementById('producto');
const btnAgregar = document.getElementById('btnAgregar');
const lista = document.getElementById('lista');
const aviso = document.getElementById('aviso');

function agregarProducto() {
  const producto = inputProducto.value.trim();

  // Reto extra: aviso dentro de la página (sin alert)
  if (producto === '') {
    aviso.textContent = 'Escribe el nombre de un producto antes de agregarlo.';
    return;
  }
  aviso.textContent = '';

  const li = document.createElement('li');
  li.textContent = producto;
  lista.appendChild(li); // se agrega al final, sin borrar los anteriores

  inputProducto.value = '';
  inputProducto.focus();
}

btnAgregar.addEventListener('click', agregarProducto);

// Bonus: también se puede agregar con Enter
inputProducto.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') agregarProducto();
});
