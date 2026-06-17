/**
 * SPADSHCHYNA — Internationalization System
 * Handles UA/EN bilingual content switching
 */

class I18n {
  constructor() {
    this.currentLang = localStorage.getItem('spadshchyna-lang') || 'ua';
    this.translations = null;
    this.observers = [];
  }

  async init() {
    try {
      const response = await fetch('./data/content.json');
      this.translations = await response.json();
      this.applyLanguage(this.currentLang);
    } catch (error) {
      console.error('Failed to load translations:', error);
    }
  }

  get(key) {
    if (!this.translations) return key;
    const keys = key.split('.');
    let result = this.translations[this.currentLang];
    for (const k of keys) {
      if (result && result[k] !== undefined) {
        result = result[k];
      } else {
        return key;
      }
    }
    return result;
  }

  switchLanguage() {
    this.currentLang = this.currentLang === 'ua' ? 'en' : 'ua';
    localStorage.setItem('spadshchyna-lang', this.currentLang);
    this.applyLanguage(this.currentLang);
    this.notifyObservers();
  }

  applyLanguage(lang) {
    document.documentElement.lang = lang === 'ua' ? 'uk' : 'en';

    // Update meta
    const meta = this.get('meta');
    if (meta) {
      document.title = meta.title || '';
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && meta.description) {
        metaDesc.content = meta.description;
      }
    }

    // Update all [data-i18n] elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = this.get(key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    // Update all [data-i18n-placeholder] elements
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = this.get(key);
      if (typeof value === 'string') {
        el.placeholder = value;
      }
    });

    // Update language switch button text
    const langBtns = document.querySelectorAll('[data-lang-switch]');
    langBtns.forEach(btn => {
      btn.textContent = lang === 'ua' ? 'EN' : 'UA';
    });

    // Update footer background text
    const footerBg = document.querySelector('.footer::before');
    const audienceBg = document.querySelector('.audience::before');

    // Dynamically update CSS content via data attribute
    const footer = document.querySelector('.footer');
    if (footer) {
      footer.setAttribute('data-bg-text', lang === 'ua' ? 'СПАДЩИНА' : 'HERITAGE');
    }
    const audience = document.querySelector('.audience');
    if (audience) {
      audience.setAttribute('data-bg-text', lang === 'ua' ? 'СПІЛЬНОТА' : 'COMMUNITY');
    }
  }

  onLanguageChange(callback) {
    this.observers.push(callback);
  }

  notifyObservers() {
    this.observers.forEach(cb => cb(this.currentLang));
  }
}

// Export singleton
window.i18n = new I18n();
