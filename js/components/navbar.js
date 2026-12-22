/**
 * Komponen Navbar: sticky scroll state, mobile drawer & active section highlight
 */
(function (root) {
  'use strict';

  root.JBStore = root.JBStore || {};
  const { WhatsApp } = root.JBStore;

  function initNavbar() {
    const navbar = document.getElementById('site-navbar');
    const toggle = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerWa = document.getElementById('mobile-drawer-wa');

    if (drawerWa) {
      drawerWa.href = WhatsApp.buildUrl(WhatsApp.getGeneralMessage());
      drawerWa.setAttribute('target', '_blank');
      drawerWa.setAttribute('rel', 'noopener noreferrer');
    }

    function closeDrawer() {
      if (!toggle || !drawer) return;
      toggle.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    }

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        drawer.hidden = isOpen;
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth >= 900) closeDrawer();
      });
    }

    if (navbar) {
      const onScroll = () => {
        navbar.classList.toggle('is-scrolled', window.scrollY > 18);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Active section indicator in desktop nav
    const navLinks = Array.from(document.querySelectorAll('.nav-links__item'));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (sections.length && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = '#' + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  root.JBStore.Navbar = { initNavbar };
})(window);
