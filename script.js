// === Mostrar bloques al hacer scroll ===
function mostrarBloques() {
  const bloques = document.querySelectorAll('.bloque');
  const triggerBottom = window.innerHeight * 0.85;

  bloques.forEach(bloque => {
    const boxTop = bloque.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      bloque.classList.add('mostrar');
    }
  });
}

// === Mostrar cita final al hacer scroll ===
function mostrarCitaFinal() {
  const cita = document.getElementById('cita-final');
  if (!cita) return;

  const rect = cita.getBoundingClientRect();
  const trigger = window.innerHeight * 0.9;

  if (rect.top < trigger) {
    cita.classList.add('mostrar');
  }
}

// Escuchar el scroll
window.addEventListener('scroll', mostrarCitaFinal, { passive: true });
mostrarCitaFinal();


// === Ocultar flechas al hacer scroll ===
function manejarScrollFlechas() {
  const y = window.scrollY || window.pageYOffset;
  const arrows = document.querySelector('.scroll-arrows');
  if (y > 50) {
    arrows.style.opacity = '0';
    arrows.style.pointerEvents = 'none';
  } else {
    arrows.style.opacity = '0.9';
    arrows.style.pointerEvents = 'auto';
  }
}

// === Inicialización ===
document.addEventListener('DOMContentLoaded', () => {
  mostrarBloques();
  manejarScrollFlechas();

  window.addEventListener('scroll', () => {
    mostrarBloques();
    manejarScrollFlechas();
  }, { passive: true });
});

// Mostrar imágenes al hacer scroll
function mostrarImagenes() {
  document.querySelectorAll('.bloque-img').forEach(img => {
    const rect = img.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      img.classList.add('mostrar');
    }
  });
}

window.addEventListener('scroll', mostrarImagenes, { passive: true });
mostrarImagenes();
