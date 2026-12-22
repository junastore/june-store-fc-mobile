/**
 * ============================================================
 * APP BOOTSTRAPPER — June Store
 * Mengikat konfigurasi global ke DOM, memuat data melalui
 * lapisan API adapter, dan menginisialisasi seluruh komponen.
 * ============================================================
 */
(function (root) {
  'use strict';

  const {
    CONFIG,
    API,
    WhatsApp,
    Navbar,
    Catalog,
    Joki,
    SecurityFlow,
    Testimonials,
    FAQ,
    UI,
  } = root.JBStore;

  function hydrateStoreConfig() {
    document.querySelectorAll('[data-store-name]').forEach((el) => {
      el.textContent = CONFIG.storeName;
    });
    document.querySelectorAll('[data-operating-hours]').forEach((el) => {
      el.textContent = CONFIG.operatingHours;
    });
    document.querySelectorAll('[data-wa-display]').forEach((el) => {
      el.textContent = CONFIG.whatsappDisplay;
    });
    document.querySelectorAll('[data-ig-handle]').forEach((el) => {
      el.textContent = CONFIG.socials.instagramHandle;
    });
    document.querySelectorAll('[data-tiktok-handle]').forEach((el) => {
      el.textContent = CONFIG.socials.tiktokHandle;
    });
    document.querySelectorAll('[data-tg-handle]').forEach((el) => {
      el.textContent = CONFIG.socials.telegramHandle;
    });

    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const generalWaUrl = WhatsApp.buildUrl(WhatsApp.getGeneralMessage());
    ['hero-cta-wa', 'faq-wa-btn', 'footer-wa-link'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = generalWaUrl;
    });

    const ig = document.getElementById('footer-ig-link');
    const tiktok = document.getElementById('footer-tiktok-link');
    const tg = document.getElementById('footer-tg-link');
    if (ig) ig.href = CONFIG.socials.instagram;
    if (tiktok) tiktok.href = CONFIG.socials.tiktok;
    if (tg) tg.href = CONFIG.socials.telegram;

    // Render hero stats bar
    const heroStats = document.getElementById('hero-stats');
    if (heroStats && CONFIG.heroStats) {
      heroStats.innerHTML = CONFIG.heroStats
        .map(
          (stat) => `
            <div class="stat-cell">
              <div class="stat-cell__value">${UI.escapeHtml(stat.value)}</div>
              <div class="stat-cell__label">${UI.escapeHtml(stat.label)}</div>
            </div>
          `
        )
        .join('');
    }
  }

  function initFloatingWhatsApp() {
    WhatsApp.updateFloatingButton();
    const clearBtn = document.getElementById('floating-wa-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        WhatsApp.clearSelectedContext();
      });
    }
  }

  async function bootstrap() {
    hydrateStoreConfig();
    Navbar.initNavbar();
    initFloatingWhatsApp();

    try {
      const [accounts, jokiServices, securityFlow, socialProof, faqs] = await Promise.all([
        API.getAccounts(),
        API.getJokiServices(),
        API.getSecurityFlow(),
        API.getSocialProof(),
        API.getFaqs(),
      ]);

      Catalog.initCatalog(accounts);
      Joki.initJoki(jokiServices);
      SecurityFlow.initSecurityFlow(securityFlow);
      Testimonials.initTestimonials(socialProof);
      FAQ.initFaq(faqs);
    } catch (err) {
      console.error('Gagal memuat data toko:', err);
      Catalog.showToast('Gagal memuat katalog. Muat ulang halaman.');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);
