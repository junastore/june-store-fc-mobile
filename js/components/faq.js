/**
 * Komponen FAQ Accordion Aksesibel
 */
(function (root) {
  'use strict';

  root.JBStore = root.JBStore || {};
  const { getIcon, escapeHtml } = root.JBStore.UI;

  function initFaq(faqs) {
    const list = document.getElementById('faq-list');
    if (!list || !faqs) return;

    list.innerHTML = faqs
      .map((item, idx) => {
        const isFirst = idx === 0;
        return `
          <div class="faq-item ${isFirst ? 'is-open' : ''}">
            <button
              type="button"
              class="faq-trigger"
              aria-expanded="${isFirst}"
              aria-controls="${escapeHtml(item.id)}-panel"
              id="${escapeHtml(item.id)}-trigger"
            >
              <span>${escapeHtml(item.question)}</span>
              <span class="faq-trigger__icon" aria-hidden="true">${getIcon('plus')}</span>
            </button>
            <div
              class="faq-panel"
              id="${escapeHtml(item.id)}-panel"
              role="region"
              aria-labelledby="${escapeHtml(item.id)}-trigger"
            >
              <div class="faq-panel__inner">
                <p>${escapeHtml(item.answer)}</p>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    list.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const parent = trigger.closest('.faq-item');
        const currentlyOpen = parent.classList.contains('is-open');

        // Tutup accordion lain agar tetap rapi di layar HP
        list.querySelectorAll('.faq-item').forEach((el) => {
          el.classList.remove('is-open');
          const btn = el.querySelector('.faq-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });

        if (!currentlyOpen) {
          parent.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  root.JBStore.FAQ = { initFaq };
})(window);
