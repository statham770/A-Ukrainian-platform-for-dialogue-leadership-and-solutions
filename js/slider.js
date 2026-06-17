/**
 * SPADSHCHYNA — Program Slider
 * Custom slider/carousel for program cards
 */

class Slider {
  constructor(container) {
    this.container = container;
    if (!this.container) return;

    this.track = this.container.querySelector('.programs__slider-track');
    this.cards = this.container.querySelectorAll('.card--program');
    this.prevBtn = this.container.querySelector('[data-slider-prev]');
    this.nextBtn = this.container.querySelector('[data-slider-next]');
    this.dotsContainer = this.container.querySelector('.programs__slider-dots');

    this.currentIndex = 0;
    this.cardsPerView = this.getCardsPerView();
    this.totalSlides = Math.max(0, this.cards.length - this.cardsPerView + 1);
    this.startX = 0;
    this.isDragging = false;
  }

  init() {
    if (!this.container || !this.track || this.cards.length === 0) return;

    this.createDots();
    this.bindEvents();
    this.updateSlider();
  }

  getCardsPerView() {
    const width = window.innerWidth;
    if (width >= 1024) return 2;
    if (width >= 768) return 1;
    return 1;
  }

  createDots() {
    if (!this.dotsContainer) return;
    this.dotsContainer.innerHTML = '';
    for (let i = 0; i < this.totalSlides; i++) {
      const dot = document.createElement('button');
      dot.className = `programs__slider-dot ${i === 0 ? 'programs__slider-dot--active' : ''}`;
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => this.goToSlide(i));
      this.dotsContainer.appendChild(dot);
    }
  }

  bindEvents() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }

    // Touch events
    this.track.addEventListener('touchstart', (e) => this.onTouchStart(e), { passive: true });
    this.track.addEventListener('touchmove', (e) => this.onTouchMove(e), { passive: true });
    this.track.addEventListener('touchend', () => this.onTouchEnd());

    // Mouse drag
    this.track.addEventListener('mousedown', (e) => this.onMouseDown(e));
    this.track.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this.track.addEventListener('mouseup', () => this.onMouseUp());
    this.track.addEventListener('mouseleave', () => this.onMouseUp());

    // Resize
    window.addEventListener('resize', () => {
      this.cardsPerView = this.getCardsPerView();
      this.totalSlides = Math.max(0, this.cards.length - this.cardsPerView + 1);
      if (this.currentIndex >= this.totalSlides) {
        this.currentIndex = Math.max(0, this.totalSlides - 1);
      }
      this.createDots();
      this.updateSlider();
    });
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.updateSlider();
    }
  }

  next() {
    if (this.currentIndex < this.totalSlides - 1) {
      this.currentIndex++;
      this.updateSlider();
    }
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.updateSlider();
  }

  updateSlider() {
    if (!this.track || this.cards.length === 0) return;

    const containerWidth = this.container.offsetWidth;
    const gap = parseInt(getComputedStyle(this.track).gap) || 24;
    
    // Calculate and enforce exact card width
    const availableWidth = containerWidth - (gap * (this.cardsPerView - 1));
    const cardWidth = availableWidth / this.cardsPerView;
    
    this.cards.forEach(card => {
      card.style.minWidth = `${cardWidth}px`;
      card.style.maxWidth = `${cardWidth}px`;
    });

    const offset = this.currentIndex * (cardWidth + gap);
    this.track.style.transform = `translateX(-${offset}px)`;

    // Update dots
    const dots = this.dotsContainer?.querySelectorAll('.programs__slider-dot');
    dots?.forEach((dot, i) => {
      dot.classList.toggle('programs__slider-dot--active', i === this.currentIndex);
    });

    // Update buttons
    if (this.prevBtn) {
      this.prevBtn.style.opacity = this.currentIndex === 0 ? '0.4' : '1';
    }
    if (this.nextBtn) {
      this.nextBtn.style.opacity = this.currentIndex >= this.totalSlides - 1 ? '0.4' : '1';
    }
  }

  // Touch handling
  onTouchStart(e) {
    this.startX = e.touches[0].clientX;
    this.isDragging = true;
  }

  onTouchMove(e) {
    if (!this.isDragging) return;
    this.currentX = e.touches[0].clientX;
  }

  onTouchEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;
    const diff = this.startX - (this.currentX || this.startX);
    if (Math.abs(diff) > 50) {
      if (diff > 0) this.next();
      else this.prev();
    }
  }

  // Mouse handling
  onMouseDown(e) {
    this.startX = e.clientX;
    this.isDragging = true;
    this.track.style.cursor = 'grabbing';
  }

  onMouseMove(e) {
    if (!this.isDragging) return;
    this.currentX = e.clientX;
  }

  onMouseUp() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.track.style.cursor = 'grab';
    const diff = this.startX - (this.currentX || this.startX);
    if (Math.abs(diff) > 50) {
      if (diff > 0) this.next();
      else this.prev();
    }
  }
}

window.Slider = Slider;
