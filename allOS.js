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
    // Логика переключения вкладок
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Сбрасываем активные состояния со всех вкладок и контента
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Активируем нажатую вкладку
            tab.classList.add('active');

            // Показываем соответствующий блок контента
            const targetId = tab.getAttribute('data-tab');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});