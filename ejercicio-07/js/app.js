const inputPassword = document.getElementById('password');
const ayuda = document.getElementById('ayuda');
const nivel = document.getElementById('nivel');

inputPassword.addEventListener('input', () => {
  const largo = inputPassword.value.length;

  if (largo === 0) {
    ayuda.textContent = 'Escribe al menos 6 caracteres.';
    ayuda.className = '';
    nivel.style.width = '0';
  } else if (largo < 6) {
    ayuda.textContent = 'Contraseña muy corta';
    ayuda.className = 'corta';
    nivel.style.width = '33%';
    nivel.style.background = '#c0392b';
  } else if (largo <= 9) {
    ayuda.textContent = 'Contraseña aceptable';
    ayuda.className = 'aceptable';
    nivel.style.width = '66%';
    nivel.style.background = '#f1c40f';
  } else {
    ayuda.textContent = 'Contraseña fuerte';
    ayuda.className = 'fuerte';
    nivel.style.width = '100%';
    nivel.style.background = '#27ae60';
  }
});
