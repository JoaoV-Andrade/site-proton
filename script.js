/* ============================================================= */
/*  Proton CRM — Interações (JavaScript puro / vanilla)           */
/* ============================================================= */

(function () {
  'use strict';

  /* -----------------------------------------------------------
   *  1. Menu hambúrguer (mobile)
   * --------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMenu() {
    hamburger.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Abrir menu');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  function toggleMenu() {
    const isOpen = hamburger.classList.toggle('is-open');
    mobileMenu.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', toggleMenu);

    // Fecha ao clicar em um link do menu mobile
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Fecha com a tecla Esc
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* -----------------------------------------------------------
   *  2. Scroll suave nos links âncora
   *     (reforça o scroll-behavior do CSS e compensa a navbar)
   * --------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* -----------------------------------------------------------
   *  3. Sombra/realce na navbar ao rolar
   * --------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  function onScroll() {
    if (window.scrollY > 8) navbar.classList.add('is-scrolled');
    else navbar.classList.remove('is-scrolled');
  }
  if (navbar) {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* -----------------------------------------------------------
   *  4. Acordeão do FAQ (acessível)
   * --------------------------------------------------------- */
  const triggers = document.querySelectorAll('.accordion__trigger');

  triggers.forEach(function (trigger) {
    const item = trigger.closest('.accordion__item');
    const panel = item.querySelector('.accordion__panel');

    trigger.addEventListener('click', function () {
      const isOpen = item.classList.contains('is-open');

      // Fecha todos os outros (comportamento de acordeão)
      triggers.forEach(function (other) {
        const otherItem = other.closest('.accordion__item');
        const otherPanel = otherItem.querySelector('.accordion__panel');
        otherItem.classList.remove('is-open');
        other.setAttribute('aria-expanded', 'false');
        otherPanel.hidden = true;
      });

      // Abre o atual, se estava fechado
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
  });

  /* -----------------------------------------------------------
   *  5. Animações de "reveal" ao rolar (IntersectionObserver)
   * --------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    // Sem animação: apenas mostra tudo
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el) { observer.observe(el); });
  }

  /* -----------------------------------------------------------
   *  6. Ano atual no rodapé
   * --------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -----------------------------------------------------------
   *  7. Busca + filtro por categoria (página de Integrações)
   *     Só roda se os elementos existirem (guardas).
   * --------------------------------------------------------- */
  const grid = document.getElementById('integrationsGrid');
  const searchInput = document.getElementById('integrationsSearch');
  const chipsWrap = document.getElementById('filterChips');
  const emptyMsg = document.getElementById('integrationsEmpty');

  if (grid) {
    const cards = Array.prototype.slice.call(grid.querySelectorAll('.integration-card'));
    let activeFilter = 'todas';

    function applyFilters() {
      const term = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let visibleCount = 0;

      cards.forEach(function (card) {
        const category = (card.getAttribute('data-category') || '').toLowerCase();
        const name = (card.getAttribute('data-name') || '').toLowerCase();
        const text = (card.textContent || '').toLowerCase();

        const matchesCategory = activeFilter === 'todas' || category === activeFilter;
        const matchesTerm = !term || name.indexOf(term) !== -1 || text.indexOf(term) !== -1;

        const show = matchesCategory && matchesTerm;
        card.hidden = !show;
        if (show) visibleCount++;
      });

      if (emptyMsg) emptyMsg.hidden = visibleCount !== 0;
    }

    if (chipsWrap) {
      const chips = Array.prototype.slice.call(chipsWrap.querySelectorAll('.filter-chip'));
      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          activeFilter = chip.getAttribute('data-filter') || 'todas';
          chips.forEach(function (c) {
            const isActive = c === chip;
            c.classList.toggle('is-active', isActive);
            c.setAttribute('aria-pressed', String(isActive));
          });
          applyFilters();
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }
  }

  /* -----------------------------------------------------------
   *  8. Inicializa os ícones Lucide (CDN)
   * --------------------------------------------------------- */
  window.addEventListener('load', function () {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  });
})();
