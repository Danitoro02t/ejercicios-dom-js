const inputNumero = document.getElementById('numero');
const btnGenerar = document.getElementById('btnGenerar');
const resultado = document.getElementById('resultado');
const aviso = document.getElementById('aviso');

btnGenerar.addEventListener('click', () => {
  const texto = inputNumero.value.trim();
  const numero = Number(texto);

  resultado.innerHTML = ''; // borrar la tabla anterior

  if (texto === '' || isNaN(numero)) {
    aviso.textContent = 'Escribe un número para generar la tabla.';
    return;
  }
  aviso.textContent = '';

  // Reto extra: tabla HTML con filas y columnas
  const tabla = document.createElement('table');
  tabla.innerHTML = '<thead><tr><th>Número</th><th>×</th><th>Multiplicador</th><th>=</th><th>Resultado</th></tr></thead>';
  const cuerpo = document.createElement('tbody');

  for (let i = 1; i <= 10; i++) {
    const fila = document.createElement('tr');
    [numero, '×', i, '=', numero * i].forEach((valor) => {
      const celda = document.createElement('td');
      celda.textContent = valor;
      fila.appendChild(celda);
    });
    cuerpo.appendChild(fila);
  }

  tabla.appendChild(cuerpo);
  resultado.appendChild(tabla);
});
