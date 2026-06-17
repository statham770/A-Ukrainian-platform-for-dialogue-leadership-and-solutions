/**
 * SPADSHCHYNA — Navigation
 * Sticky header, active section tracking, mobile menu, smooth scroll
 */

class Navigation {
  constructor() {
    this.header = document.querySelector('.header');
    this.burger = document.querySelector('.header__burger');
    this.mobileMenu = document.querySelector('.mobile-menu');
    this.navLinks = document.querySelectorAll('.nav__link');
    this.mobileLinks = document.querySelectorAll('.mobile-menu__link');
    this.sections = document.querySelectorAll('section[id]');
    this.isMenuOpen = false;
    this.lastScrollY = 0;
  }

  init() {
    this.bindEvents();
    this.handleScroll();
  }

  bindEvents() {
    // Scroll handling
    window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

    // Burger menu
    if (this.burger) {
      this.burger.addEventListener('click', () => this.toggleMenu());
    }

    // Smooth scroll for nav links
    [...this.navLinks, ...this.mobileLinks].forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
          this.scrollToSection(targetId);
          if (this.isMenuOpen) this.closeMenu();
        }
      });
    });

    // Close menu on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isMenuOpen) {
        this.closeMenu();
      }
    });

    // Scroll indicator click
    const scrollIndicator = document.querySelector('.hero__scroll-indicator');
    if (scrollIndicator) {
      scrollIndicator.addEventListener('click', () => {
        this.scrollToSection('#manifesto');
      });
    }
  }

  handleScroll() {
    const scrollY = window.scrollY;

    // Sticky header background
    if (scrollY > 50) {
      this.header.classList.add('header--scrolled');
    } else {
      this.header.classList.remove('header--scrolled');
    }

    // Active section tracking
    this.updateActiveSection(scrollY);

    this.lastScrollY = scrollY;
  }

  updateActiveSection(scrollY) {
    let currentSection = '';
    const offset = window.innerHeight / 3;

    this.sections.forEach(section => {
      const sectionTop = section.offsetTop - offset;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.id;
      }
    });

    this.navLinks.forEach(link => {
      link.classList.remove('nav__link--active');
      const href = link.getAttribute('href');
      if (href === `#${currentSection}`) {
        link.classList.add('nav__link--active');
      }
    });
  }

  scrollToSection(targetId) {
    const target = document.querySelector(targetId);
    if (target) {
      const headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height'));
      const top = target.offsetTop - headerHeight;
      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
    }
  }

  toggleMenu() {
    this.isMenuOpen ? this.closeMenu() : this.openMenu();
  }

  openMenu() {
    this.isMenuOpen = true;
    this.burger.classList.add('header__burger--active');
    this.mobileMenu.classList.add('mobile-menu--active');
    document.body.style.overflow = 'hidden';
  }

  closeMenu() {
    this.isMenuOpen = false;
    this.burger.classList.remove('header__burger--active');
    this.mobileMenu.classList.remove('mobile-menu--active');
    document.body.style.overflow = '';
  }
}

window.navigation = new Navigation();
