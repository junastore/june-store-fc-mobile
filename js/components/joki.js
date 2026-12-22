/**
 * Komponen Layanan Jasa / Joki / Build Squad / Rekber
 * Dilengkapi pemilih tier interaktif di tiap kartu yang otomatis
 * memperbarui harga, estimasi waktu, dan pesan order WhatsApp.
 */
(function (root) {
  'use strict';

  root.JBStore = root.JBStore || {};
  const { API, WhatsApp, UI } = root.JBStore;
  const { getIcon, escapeHtml } = UI;

  function initJoki(services) {
    const grid = document.getElementById('joki-grid');
    if (!grid) return;

    const selectedTierIdx = {};
    services.forEach((svc) => {
      selectedTierIdx[svc.id] = 0;
    });

    function renderCard(svc) {
      const idx = selectedTierIdx[svc.id] || 0;
      const tier = svc.tiers[idx];
      const waUrl = WhatsApp.buildUrl(WhatsApp.getJokiMessage(svc, tier));

      return `
        <article class="joki-card" data-service-id="${escapeHtml(svc.id)}">
          <div class="joki-card__head">
            <span class="joki-card__icon">${getIcon(svc.icon)}</span>
            <span class="joki-card__badge">${escapeHtml(svc.badge)}</span>
          </div>

          <p class="joki-card__code">${escapeHtml(svc.code)}</p>
          <h3 class="joki-card__title">${escapeHtml(svc.title)}</h3>
          <p class="joki-card__desc">${escapeHtml(svc.description)}</p>

          <div class="joki-tiers" role="group" aria-label="Pilih tier ${escapeHtml(svc.title)}">
            ${svc.tiers
              .map(
                (t, i) => `
                  <button
                    type="button"
                    class="joki-tier-btn ${i === idx ? 'is-selected' : ''}"
                    data-svc-id="${escapeHtml(svc.id)}"
                    data-tier-idx="${i}"
                  >
                    <span>${escapeHtml(t.label)}</span>
                    <span class="joki-tier-btn__price">${API.formatRupiah(t.price)}</span>
                  </button>
                `
              )
              .join('')}
          </div>

          <ul class="joki-features">
            ${svc.features
              .map((f) => `<li>${getIcon('check')}<span>${escapeHtml(f)}</span></li>`)
              .join('')}
          </ul>

          <div class="joki-card__footer">
            <div class="joki-price-meta">
              <span class="joki-price-meta__price">${API.formatRupiah(tier.price)}</span>
              <span class="joki-price-meta__eta">Est. ${escapeHtml(tier.eta)}</span>
            </div>
            <a
              href="${waUrl}"
              class="btn btn--primary btn--sm btn--block"
              target="_blank"
              rel="noopener noreferrer"
              data-order-joki="${escapeHtml(svc.id)}"
            >
              ${getIcon('whatsapp')}
              <span>Order Jasa</span>
            </a>
          </div>
        </article>
      `;
    }

    function renderAll() {
      grid.innerHTML = services.map(renderCard).join('');

      grid.querySelectorAll('.joki-tier-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const svcId = btn.dataset.svcId;
          const idx = Number(btn.dataset.tierIdx);
          selectedTierIdx[svcId] = idx;
          const svc = services.find((s) => s.id === svcId);
          if (svc) {
            WhatsApp.setSelectedJoki(svc, svc.tiers[idx]);
          }
          renderAll();
        });
      });

      grid.querySelectorAll('[data-order-joki]').forEach((link) => {
        link.addEventListener('click', () => {
          const svcId = link.dataset.orderJoki;
          const svc = services.find((s) => s.id === svcId);
          if (svc) {
            WhatsApp.setSelectedJoki(svc, svc.tiers[selectedTierIdx[svcId] || 0]);
          }
        });
      });
    }

    renderAll();
  }

  root.JBStore.Joki = { initJoki };
})(window);
