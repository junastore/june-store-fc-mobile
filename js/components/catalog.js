/**
 * Komponen Katalog Akun Ready + Filter + Sort + Search + Detail Modal
 */
(function (root) {
  'use strict';

  root.JBStore = root.JBStore || {};
  const { API, WhatsApp, UI } = root.JBStore;
  const { getIcon, escapeHtml } = UI;

  let allAccounts = [];
  let state = {
    category: 'all',
    search: '',
    sort: 'newest',
    onlyReady: false,
  };
  let lastTriggerEl = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function renderAccountCard(acc) {
    const isSold = acc.status === 'sold';
    const isSultan = acc.primaryCategory === 'Sultan';
    const statusLabel = isSold ? 'SOLD' : 'READY';
    const statusClass = isSold ? 'status-badge--sold' : 'status-badge--ready';

    return `
      <article class="account-card ${isSold ? 'is-sold' : ''}" data-account-id="${escapeHtml(acc.id)}">
        <div class="account-card__media">
          <img
            src="${escapeHtml(acc.image)}"
            alt="${escapeHtml(acc.title)}"
            class="account-card__img"
            loading="lazy"
          />
          <div class="account-card__media-scrim" aria-hidden="true"></div>
          <div class="account-card__top-meta">
            <span class="status-badge ${statusClass}">${statusLabel}</span>
            <span class="id-tag">${escapeHtml(acc.id)}</span>
          </div>
          <div class="account-card__ovr-overlay">
            <div class="ovr-badge">
              <span class="ovr-badge__num">${escapeHtml(acc.ovr)}</span>
              <span class="ovr-badge__label">OVR</span>
            </div>
            <span class="category-chip ${isSultan ? 'category-chip--sultan' : ''}">${escapeHtml(acc.primaryCategory)}</span>
          </div>
        </div>

        <div class="account-card__body">
          <h3 class="account-card__title">${escapeHtml(acc.title)}</h3>

          <div class="account-card__specs">
            <div class="spec-cell">
              <span class="spec-cell__label">OVR</span>
              <span class="spec-cell__value">${escapeHtml(acc.ovr)}</span>
            </div>
            <div class="spec-cell">
              <span class="spec-cell__label">Coins</span>
              <span class="spec-cell__value">${escapeHtml(acc.coins)}</span>
            </div>
            <div class="spec-cell">
              <span class="spec-cell__label">Gems</span>
              <span class="spec-cell__value">${escapeHtml(acc.gems)}</span>
            </div>
          </div>

          <div class="account-card__login">
            ${getIcon('lock')}
            <span>${escapeHtml(acc.login)}</span>
          </div>

          <div class="account-card__footer">
            <div class="price-row">
              <span class="price-row__current">${API.formatRupiah(acc.price)}</span>
              ${acc.originalPrice ? `<span class="price-row__old">${API.formatRupiah(acc.originalPrice)}</span>` : ''}
            </div>
            <button
              type="button"
              class="btn ${isSold ? 'btn--ghost' : 'btn--primary'} btn--sm btn--block"
              data-open-detail="${escapeHtml(acc.id)}"
            >
              ${isSold ? 'Lihat Detail / Stok Serupa' : 'Detail & Order'}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function getFilteredAccounts() {
    const q = state.search.trim().toLowerCase();

    const filtered = allAccounts.filter((acc) => {
      if (state.category !== 'all' && !acc.categories.includes(state.category)) {
        return false;
      }
      if (state.onlyReady && acc.status !== 'ready') {
        return false;
      }
      if (q) {
        const playersText = (acc.keyPlayers || []).map((p) => p.name).join(' ');
        const haystack = `${acc.id} ${acc.title} ${acc.subtitle} ${acc.login} ${acc.primaryCategory} ${playersText}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...filtered];
    switch (state.sort) {
      case 'ovr-desc':
        sorted.sort((a, b) => b.ovr - a.ovr || b.price - a.price);
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => {
          if (a.status !== b.status) return a.status === 'ready' ? -1 : 1;
          return new Date(b.postedAt) - new Date(a.postedAt);
        });
        break;
    }
    return sorted;
  }

  function renderGrid() {
    const grid = document.getElementById('catalog-grid');
    const empty = document.getElementById('catalog-empty');
    const counter = document.getElementById('catalog-counter');
    if (!grid) return;

    const list = getFilteredAccounts();
    const readyCount = list.filter((a) => a.status === 'ready').length;

    if (counter) {
      counter.textContent = `${list.length} akun (${readyCount} ready)`;
    }

    if (list.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;
    grid.innerHTML = list.map(renderAccountCard).join('');

    grid.querySelectorAll('[data-open-detail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const acc = allAccounts.find((item) => item.id === btn.dataset.openDetail);
        if (acc) openDetailModal(acc, btn);
      });
    });
  }

  function openDetailModal(acc, triggerEl) {
    const backdrop = document.getElementById('account-modal');
    const content = document.getElementById('account-modal-content');
    if (!backdrop || !content) return;

    lastTriggerEl = triggerEl || document.activeElement;
    WhatsApp.setSelectedAccount(acc);

    const isSold = acc.status === 'sold';
    const waUrl = WhatsApp.buildUrl(WhatsApp.getAccountMessage(acc));

    content.innerHTML = `
      <div class="modal-hero">
        <img src="${escapeHtml(acc.image)}" alt="${escapeHtml(acc.title)}" />
        <div class="modal-hero__scrim" aria-hidden="true"></div>
        <div class="modal-hero__content">
          <div class="modal-hero__badges">
            <span class="status-badge ${isSold ? 'status-badge--sold' : 'status-badge--ready'}">${isSold ? 'SOLD' : 'READY'}</span>
            <span class="id-tag">${escapeHtml(acc.id)}</span>
            <span class="category-chip ${acc.primaryCategory === 'Sultan' ? 'category-chip--sultan' : ''}">${escapeHtml(acc.primaryCategory)}</span>
          </div>
          <h3 class="modal-hero__title" id="modal-account-title">${escapeHtml(acc.title)}</h3>
        </div>
      </div>

      <div class="modal-body">
        <p style="color: var(--text-secondary); font-size: 14px;">${escapeHtml(acc.subtitle)}</p>

        <div class="modal-stats-grid">
          <div class="modal-stat">
            <div class="modal-stat__label">Team OVR</div>
            <div class="modal-stat__value" style="color: var(--accent);">${escapeHtml(acc.ovr)}</div>
          </div>
          <div class="modal-stat">
            <div class="modal-stat__label">Coins</div>
            <div class="modal-stat__value">${escapeHtml(acc.coins)}</div>
          </div>
          <div class="modal-stat">
            <div class="modal-stat__label">Gems</div>
            <div class="modal-stat__value">${escapeHtml(acc.gems)}</div>
          </div>
          <div class="modal-stat">
            <div class="modal-stat__label">Divisi</div>
            <div class="modal-stat__value" style="font-size: 13.5px;">${escapeHtml(acc.division)}</div>
          </div>
        </div>

        <div class="modal-meta-line">
          <span><strong>Login / Bind:</strong> ${escapeHtml(acc.login)}</span>
          <span><strong>Formasi:</strong> ${escapeHtml(acc.formation)}</span>
          <span><strong>Level:</strong> ${escapeHtml(acc.level)}</span>
          <span><strong>Proteksi:</strong> ${escapeHtml(acc.warranty)}</span>
        </div>

        <div class="modal-block">
          <h4>Pemain Kunci di Squad</h4>
          <div class="player-chips">
            ${(acc.keyPlayers || [])
              .map(
                (p) => `
                  <span class="player-chip">
                    <span class="player-chip__pos">${escapeHtml(p.pos)}</span>
                    <span>${escapeHtml(p.name)}</span>
                    <span class="player-chip__ovr">${escapeHtml(p.ovr)}</span>
                  </span>
                `
              )
              .join('')}
          </div>
        </div>

        <div class="modal-columns">
          <div class="modal-block">
            <h4>Highlight Akun</h4>
            <ul class="modal-list">
              ${(acc.highlights || [])
                .map((h) => `<li>${getIcon('check')}<span>${escapeHtml(h)}</span></li>`)
                .join('')}
            </ul>
          </div>
          <div class="modal-block">
            <h4>Checklist Keamanan</h4>
            <ul class="modal-list">
              ${(acc.securityChecklist || [])
                .map((s) => `<li>${getIcon('check')}<span>${escapeHtml(s)}</span></li>`)
                .join('')}
            </ul>
          </div>
        </div>
      </div>

      <div class="modal-cta-bar">
        <div>
          <div class="modal-price-label">${isSold ? 'Terjual di harga' : 'Harga Netto'}</div>
          <div class="modal-price-value">${API.formatRupiah(acc.price)}</div>
        </div>
        <div class="modal-cta-actions">
          <button type="button" class="btn btn--outline btn--sm" id="modal-copy-id">
            ${getIcon('copy')}
            <span>Salin ID</span>
          </button>
          <a href="${waUrl}" class="btn btn--primary btn--sm" target="_blank" rel="noopener noreferrer">
            ${getIcon('whatsapp')}
            <span>${isSold ? 'Cari Akun Serupa' : 'Order via WhatsApp'}</span>
          </a>
        </div>
      </div>
    `;

    backdrop.hidden = false;
    document.body.classList.add('modal-open');

    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();

    const copyBtn = document.getElementById('modal-copy-id');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(acc.id).then(() => {
            showToast(`ID akun ${acc.id} berhasil disalin!`);
          }).catch(() => showToast(`ID Akun: ${acc.id}`));
        } else {
          showToast(`ID Akun: ${acc.id}`);
        }
      });
    }
  }

  function closeDetailModal() {
    const backdrop = document.getElementById('account-modal');
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function setFilterCategory(category) {
    state.category = category || 'all';
    document.querySelectorAll('#catalog-filters .filter-tab').forEach((tab) => {
      const active = tab.dataset.filter === state.category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    renderGrid();
  }

  function initCatalog(accounts) {
    allAccounts = accounts || [];

    // Filter tabs
    document.querySelectorAll('#catalog-filters .filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        setFilterCategory(tab.dataset.filter);
      });
    });

    // Search
    const searchInput = document.getElementById('catalog-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderGrid();
      });
    }

    // Sort
    const sortSelect = document.getElementById('catalog-sort');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderGrid();
      });
    }

    // Only Ready toggle
    const readyToggle = document.getElementById('filter-only-ready');
    if (readyToggle) {
      readyToggle.addEventListener('change', (e) => {
        state.onlyReady = e.target.checked;
        renderGrid();
      });
    }

    // Reset button
    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state = { category: 'all', search: '', sort: 'newest', onlyReady: false };
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'newest';
        if (readyToggle) readyToggle.checked = false;
        setFilterCategory('all');
      });
    }

    // Empty state WA link
    const emptyWaBtn = document.getElementById('empty-wa-btn');
    if (emptyWaBtn) {
      emptyWaBtn.href = WhatsApp.buildUrl(WhatsApp.getGeneralMessage());
    }

    // Footer jump filter links
    document.querySelectorAll('[data-jump-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        setFilterCategory(link.dataset.jumpFilter);
      });
    });

    // Modal close events
    const backdrop = document.getElementById('account-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeDetailModal);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeDetailModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDetailModal();
    });

    renderGrid();
  }

  root.JBStore.Catalog = {
    initCatalog,
    setFilterCategory,
    showToast,
  };
})(window);
