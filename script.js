(function() {
  'use strict';
  
  document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.querySelector('.sn-wrapper');
    const toggleBtn = document.querySelector('.sn-toggle-btn');
    const overlay = document.querySelector('.sn-overlay');
    const closeBtn = document.querySelector('.sn-close-btn');
    const navLinks = document.querySelectorAll('.sn-nav-link');
    const panel = document.querySelector('.sn-panel');
    
    if (!wrapper || !toggleBtn) return;

    function openMenu() {
      wrapper.classList.add('sn-active');
      toggleBtn.setAttribute('aria-expanded', 'true');
      panel.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // Блокируем скролл страницы
    }

    function closeMenu() {
      wrapper.classList.remove('sn-active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      panel.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; // Возвращаем скролл
    }

    function toggleMenu() {
      wrapper.classList.contains('sn-active') ? closeMenu() : openMenu();
    }

    // Слушатели событий
    toggleBtn.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', closeMenu);
    closeBtn.addEventListener('click', closeMenu);
    
    navLinks.forEach(link => link.addEventListener('click', closeMenu));

    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wrapper.classList.contains('sn-active')) {
        closeMenu();
      }
    });

    // Подсветка активной ссылки (сравнивает href с текущим URL)
    const currentPath = window.location.pathname;
    navLinks.forEach(link => {
      if (link.getAttribute('href') === currentPath) {
        link.classList.add('sn-active-link');
      }
    });
  });
})();

document.addEventListener('DOMContentLoaded', () => {
    // Плавная прокрутка для якорных ссылок (если понадобятся)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Анимация появления карточек при прокрутке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Наблюдаем за карточками
    document.querySelectorAll('.os-type-card, .feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});