const selectColor = document.getElementById('color');
const tarjeta = document.getElementById('tarjeta');

const colores = {
  azul: '#aed6f1',
  verde: '#abebc6',
  amarillo: '#f9e79f',
  rosa: '#f5b7b1'
};

selectColor.addEventListener('change', () => {
  tarjeta.style.backgroundColor = colores[selectColor.value] || '#fff';
});
