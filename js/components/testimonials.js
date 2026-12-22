/**
 * Komponen Update Stok Terbaru & Testimoni Pembeli Terverifikasi
 */
(function (root) {
  'use strict';

  root.JBStore = root.JBStore || {};
  const { escapeHtml } = root.JBStore.UI;

  function getInitials(name) {
    return String(name || 'JB')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0] || '')
      .join('')
      .toUpperCase();
  }

  function initTestimonials(data) {
    const feedTrack = document.getElementById('stock-feed-track');
    const grid = document.getElementById('testimonials-grid');

    if (feedTrack && data.stockFeed) {
      feedTrack.innerHTML = data.stockFeed
        .map((item) => {
          const variant = String(item.type || 'restock').toLowerCase();
          return `
            <span class="feed-chip">
              <span class="feed-chip__tag feed-chip__tag--${escapeHtml(variant)}">${escapeHtml(item.type)}</span>
              <span>${escapeHtml(item.text)}</span>
              <span class="feed-chip__time">• ${escapeHtml(item.time)}</span>
            </span>
          `;
        })
        .join('');
    }

    if (grid && data.testimonials) {
      grid.innerHTML = data.testimonials
        .map((rev) => {
          const stars = '★'.repeat(Math.max(1, Math.min(5, rev.rating || 5)));
          return `
            <article class="testi-card">
              <div class="testi-card__top">
                <span class="testi-card__stars" aria-label="Rating ${rev.rating} dari 5">${stars}</span>
                <span class="testi-card__proof">${escapeHtml(rev.proofTag)}</span>
              </div>

              <p class="testi-card__quote">&ldquo;${escapeHtml(rev.quote)}&rdquo;</p>

              <div class="testi-card__footer">
                <div class="testi-card__buyer">
                  <span class="testi-avatar" aria-hidden="true">${escapeHtml(getInitials(rev.name))}</span>
                  <div>
                    <div class="testi-card__name">${escapeHtml(rev.name)}</div>
                    <div class="testi-card__meta">${escapeHtml(rev.city)} • ${escapeHtml(rev.date)}</div>
                  </div>
                </div>
                <div class="testi-card__item">
                  <span>${escapeHtml(rev.item)}</span>
                  <span class="testi-card__price">${escapeHtml(rev.price)}</span>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }
  }

  root.JBStore.Testimonials = { initTestimonials };
})(window);
