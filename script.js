/* ============================================================
   HATUNTEC – script.js
   Funciones: scroll suave a secciones + menú hamburguesa móvil
   ============================================================ */


// ── SCROLL SUAVE A SECCIÓN ────────────────────────────────────
// Nombre "irA" para evitar conflicto con window.scrollTo nativo.
// Recibe el id de la sección y desplaza la página hasta ella,
// dejando un margen para que la cabecera fija no la tape.

function irA(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const headerHeight = document.querySelector('header').offsetHeight;
  const top = section.getBoundingClientRect().top + window.scrollY - headerHeight;

  window.scrollTo({ top: top, behavior: 'smooth' });
}


// ── MENÚ HAMBURGUESA (MÓVIL) ──────────────────────────────────
// Abre y cierra el menú desplegable en pantallas pequeñas.

const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Cierra el menú móvil (llamado desde cada botón del menú)
function closeMobile() {
  mobileMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}


// ── RESALTAR BOTÓN ACTIVO AL HACER SCROLL ─────────────────────
// Detecta qué sección es visible y resalta el botón correspondiente.

const sections = ['inicio', 'soluciones', 'garantia', 'contacto'];
const navBtns  = document.querySelectorAll('.nav-btn');

function setActiveBtn(index) {
  navBtns.forEach((btn, i) => {
    btn.style.background  = i === index ? '#1e7a4f' : '';
    btn.style.color       = i === index ? '#fff'    : '';
    btn.style.borderColor = i === index ? '#1e7a4f' : '';
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const idx = sections.indexOf(entry.target.id);
        if (idx !== -1) setActiveBtn(idx);
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach((id) => {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});
