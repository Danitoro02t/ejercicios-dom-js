const inNombre = document.getElementById('inNombre');
const inProfesion = document.getElementById('inProfesion');
const inFoto = document.getElementById('inFoto');
const avisoFoto = document.getElementById('avisoFoto');

const nombre = document.getElementById('nombre');
const profesion = document.getElementById('profesion');
const foto = document.getElementById('foto');

// Imagen por defecto (SVG incrustado, no necesita internet)
const FOTO_DEFECTO = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<rect width="100" height="100" fill="#d5d8dc"/>' +
  '<circle cx="50" cy="38" r="18" fill="#fff"/>' +
  '<ellipse cx="50" cy="90" rx="32" ry="24" fill="#fff"/></svg>'
);
foto.src = FOTO_DEFECTO;

inNombre.addEventListener('input', () => {
  nombre.textContent = inNombre.value.trim() || 'Tu nombre';
});

inProfesion.addEventListener('input', () => {
  profesion.textContent = inProfesion.value.trim() || 'Tu profesión';
});

function esUrlValida(texto) {
  try {
    const url = new URL(texto);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

inFoto.addEventListener('input', () => {
  const url = inFoto.value.trim();
  avisoFoto.textContent = '';

  if (url === '') {
    foto.src = FOTO_DEFECTO;
  } else if (esUrlValida(url)) {
    foto.src = url;
  } else {
    avisoFoto.textContent = 'La URL debe empezar por http:// o https://';
  }
});

// Si la imagen no carga, volvemos a la imagen por defecto
foto.addEventListener('error', () => {
  if (foto.src !== FOTO_DEFECTO) {
    avisoFoto.textContent = 'No se pudo cargar la imagen de esa URL.';
    foto.src = FOTO_DEFECTO;
  }
});
