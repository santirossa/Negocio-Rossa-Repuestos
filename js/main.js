/* ============================================================
   ROSSA REPUESTOS – JavaScript Principal
   Funcionalidades:
   1. Hero Carousel (auto-play + controles)
   2. Menú hamburguesa (mobile)
   3. Animaciones al scroll (IntersectionObserver)
   4. Link activo en navbar
   5. Navbar con efecto scroll
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. HERO CAROUSEL
     ---------------------------------------------------------- */
  const slidesContainer = document.querySelector('.hero__slides');
  const slides = document.querySelectorAll('.hero__slide');
  const dots = document.querySelectorAll('.hero__dot');
  const prevBtn = document.querySelector('.hero__arrow--prev');
  const nextBtn = document.querySelector('.hero__arrow--next');
  let currentSlide = 0;
  let autoPlayInterval = null;

  function goToSlide(index) {
    if (!slidesContainer || slides.length === 0) return;
    currentSlide = (index + slides.length) % slides.length;
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Actualizar dots
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
  }

  // Event listeners del carousel
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoPlay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoPlay(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goToSlide(i); startAutoPlay(); });
  });

  // Iniciar autoplay si hay slides
  if (slides.length > 0) {
    startAutoPlay();
  }

  /* ----------------------------------------------------------
     2. MENÚ HAMBURGUESA (mobile)
     ---------------------------------------------------------- */
  const hamburger = document.querySelector('.navbar__hamburger');
  const navMenu = document.querySelector('.navbar__menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Cerrar menú al hacer click en un link
    navMenu.querySelectorAll('.navbar__link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ----------------------------------------------------------
     3. ANIMACIONES AL SCROLL (IntersectionObserver)
     ---------------------------------------------------------- */
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if (animatedElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Solo animar una vez
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  }

  /* ----------------------------------------------------------
     4. LINK ACTIVO EN NAVBAR
     ---------------------------------------------------------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar__link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ----------------------------------------------------------
     5. NAVBAR SCROLL EFFECT
     ---------------------------------------------------------- */
  const navbar = document.querySelector('.navbar');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  /* ----------------------------------------------------------
     6. FORMULARIO DE CONTACTO – Mensaje de éxito tras enviar
     ---------------------------------------------------------- */
  // Detectar si volvemos de FormSubmit con ?enviado=1
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('enviado') === '1') {
    const formEl = document.querySelector('.contact__form form');
    const successEl = document.getElementById('form-success');
    if (formEl && successEl) {
      formEl.style.display = 'none';
      successEl.style.display = 'block';
    }
  }

});
