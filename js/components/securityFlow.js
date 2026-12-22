/**
 * Komponen Alur Transaksi 4 Langkah & Metode Pembayaran Resmi
 */
(function (root) {
  'use strict';

  root.JBStore = root.JBStore || {};
  const { escapeHtml } = root.JBStore.UI;

  function initSecurityFlow(data) {
    const stepsGrid = document.getElementById('security-steps-grid');
    const paymentBadges = document.getElementById('payment-badges');

    if (stepsGrid && data.steps) {
      stepsGrid.innerHTML = data.steps
        .map(
          (item) => `
            <article class="step-card">
              <div class="step-card__num">${escapeHtml(item.step)}</div>
              <h3 class="step-card__title">${escapeHtml(item.title)}</h3>
              <p class="step-card__desc">${escapeHtml(item.description)}</p>
              <p class="step-card__note">${escapeHtml(item.note)}</p>
            </article>
          `
        )
        .join('');
    }

    if (paymentBadges && data.paymentMethods) {
      paymentBadges.innerHTML = data.paymentMethods
        .map(
          (pm) => `
            <span class="payment-pill">
              ${escapeHtml(pm.name)}
              <small>${escapeHtml(pm.type)}</small>
            </span>
          `
        )
        .join('');
    }
  }

  root.JBStore.SecurityFlow = { initSecurityFlow };
})(window);
