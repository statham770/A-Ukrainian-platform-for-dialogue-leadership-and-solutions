/**
 * SPADSHCHYNA — Main Application
 * Initializes all modules and manages loading screen
 */

document.addEventListener('DOMContentLoaded', async () => {
  // Initialize i18n first (loads content)
  await window.i18n.init();

  // Initialize navigation
  window.navigation.init();

  // Initialize animations
  window.animations.init();

  // Initialize hero slider
  const heroSlides = document.querySelectorAll('.hero__bg-slide');
  if (heroSlides.length > 1) {
    let currentSlide = 0;
    setInterval(() => {
      heroSlides[currentSlide].classList.remove('active');
      heroSlides[currentSlide].classList.add('prev');
      
      const prevSlide = currentSlide;
      currentSlide = (currentSlide + 1) % heroSlides.length;
      
      heroSlides[currentSlide].classList.remove('prev');
      heroSlides[currentSlide].classList.add('active');
      
      // Reset the prev slide after transition finishes to position it on the right again
      setTimeout(() => {
        heroSlides[prevSlide].classList.remove('prev');
      }, 1200); // matches CSS transition time
    }, 6000); // 6 seconds per slide
  }

  // Initialize program slider
  const sliderContainer = document.querySelector('.programs__slider');
  if (sliderContainer) {
    const slider = new window.Slider(sliderContainer);
    slider.init();

    // Re-init slider on language change
    window.i18n.onLanguageChange(() => {
      slider.updateSlider();
    });
  }

  // Language switcher buttons
  document.querySelectorAll('[data-lang-switch]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.i18n.switchLanguage();
    });
  });

  // Contact form handler
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = window.i18n.currentLang === 'ua' ? 'Надіслано ✓' : 'Sent ✓';
      btn.style.background = '#2a7d3f';
      btn.style.color = '#fff';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.color = '';
        contactForm.reset();
      }, 3000);
    });
  }

  // Hide loading screen
  setTimeout(() => {
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
      loadingScreen.classList.add('loading-screen--hidden');
      setTimeout(() => loadingScreen.remove(), 600);
    }
  }, 1600);
});
