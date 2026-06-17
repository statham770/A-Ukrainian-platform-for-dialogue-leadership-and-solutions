/**
 * SPADSHCHYNA — Animations
 * Scroll reveal, parallax, counter animation
 */

class Animations {
  constructor() {
    this.revealElements = [];
    this.countersAnimated = false;
  }

  init() {
    this.setupScrollReveal();
    this.setupParallax();
    this.setupCounters();
  }

  setupScrollReveal() {
    this.revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      this.revealElements.forEach(el => observer.observe(el));
    } else {
      // Fallback: show all
      this.revealElements.forEach(el => el.classList.add('reveal--visible'));
    }
  }

  setupParallax() {
    const hero = document.querySelector('.hero');
    const heroVideo = document.querySelector('.hero__video-wrapper');

    if (!hero || !heroVideo) return;

    // Use transform for smooth parallax (better performance than bg position)
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroHeight = hero.offsetHeight;
      if (scrollY < heroHeight) {
        const speed = 0.3;
        heroVideo.style.transform = `translateY(${scrollY * speed}px)`;
      }
    }, { passive: true });
  }

  setupCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          this.animateCounter(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  }

  animateCounter(el) {
    const target = el.getAttribute('data-counter');
    const suffix = target.replace(/[0-9]/g, '');
    const end = parseInt(target);
    const duration = 2000;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easedProgress * end);

      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target;
      }
    };

    requestAnimationFrame(updateCounter);
  }
}

window.animations = new Animations();
