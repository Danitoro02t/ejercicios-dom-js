const principal = document.getElementById('principal');
const titulo = document.getElementById('titulo');
const miniaturas = document.querySelectorAll('.mini');

miniaturas.forEach((mini) => {
  mini.addEventListener('click', () => {
    principal.src = mini.src;
    principal.alt = mini.alt;
    titulo.textContent = mini.dataset.titulo;

    // Reto extra: quitar "activa" de todas y ponerla solo en la elegida
    miniaturas.forEach((m) => m.classList.remove('activa'));
    mini.classList.add('activa');
  });
});
