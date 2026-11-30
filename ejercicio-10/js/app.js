const luces = {
  roja: document.getElementById('luzRoja'),
  amarilla: document.getElementById('luzAmarilla'),
  verde: document.getElementById('luzVerde')
};

const mensajes = {
  roja: 'Detente',
  amarilla: 'Precaución',
  verde: 'Puedes avanzar'
};

const estado = document.getElementById('estado');
const botones = document.querySelectorAll('[data-luz]');

botones.forEach((boton) => {
  boton.addEventListener('click', () => {
    const elegida = boton.dataset.luz;

    // Apagar todas las luces y encender solo la elegida
    Object.values(luces).forEach((luz) => luz.classList.remove('encendida'));
    luces[elegida].classList.add('encendida');

    estado.textContent = mensajes[elegida];
  });
});
