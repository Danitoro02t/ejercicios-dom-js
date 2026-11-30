const texto = document.getElementById('texto');
const vistaPrevia = document.getElementById('vistaPrevia');

// El evento "input" se dispara con cada letra que se escribe o se borra
texto.addEventListener('input', () => {
  vistaPrevia.textContent = texto.value;
});
