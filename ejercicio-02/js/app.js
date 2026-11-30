const contador = document.getElementById('contador');
const btnSumar = document.getElementById('btnSumar');
const btnReiniciar = document.getElementById('btnReiniciar');

let clics = 0;

function actualizar() {
  contador.textContent = clics;
  // Reto extra: verde al llegar a 10 clics
  contador.classList.toggle('meta', clics >= 10);
}

btnSumar.addEventListener('click', () => {
  clics++;
  actualizar();
});

btnReiniciar.addEventListener('click', () => {
  clics = 0;
  actualizar();
});
