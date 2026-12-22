/**
 * ============================================================
 * WHATSAPP ORDER BUILDER — June Store
 * Mengelola template pesan otomatis & status item terpilih
 * sehingga tombol WhatsApp mengambang selalu membawa konteks
 * ID akun / paket jasa terakhir yang dilihat pembeli.
 * ============================================================
 */
(function (root) {
  'use strict';

  root.JBStore = root.JBStore || {};

  const { CONFIG, API } = root.JBStore;

  let selectedContext = null;

  function buildUrl(message) {
    const cleanPhone = String(CONFIG.whatsappNumber || '').replace(/[^0-9]/g, '');
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }

  function getGeneralMessage() {
    return [
      `Halo Admin ${CONFIG.storeName},`,
      `Saya mau cek stok akun FC Mobile ready / tanya layanan joki terbaru.`,
      `Mohon info ketersediaannya ya. Terima kasih!`,
    ].join('\n');
  }

  function getAccountMessage(account) {
    const statusText = account.status === 'ready' ? 'READY' : 'SOLD (Tanya Alternatif)';
    const lines = [
      `Halo Admin ${CONFIG.storeName}, saya tertarik dengan akun berikut:`,
      ``,
      `• ID Akun: ${account.id}`,
      `• Judul: ${account.title}`,
      `• OVR / Coins / Gems: ${account.ovr} OVR | ${account.coins} | ${account.gems}`,
      `• Login/Bind: ${account.login}`,
      `• Harga: ${API.formatRupiah(account.price)}`,
      `• Status di Web: ${statusText}`,
      ``,
      account.status === 'ready'
        ? `Apakah masih tersedia dan bisa dibantu rekber / cek video terbarunya?`
        : `Apakah ada stok serupa yang masih ready?`,
    ];
    return lines.join('\n');
  }

  function getJokiMessage(service, tier) {
    const chosenTier = tier ? tier.label : 'Konsultasi Paket';
    const priceText = tier ? API.formatRupiah(tier.price) : service.priceLabel;
    const etaText = tier ? tier.eta : service.eta;
    return [
      `Halo Admin ${CONFIG.storeName}, saya mau order layanan berikut:`,
      ``,
      `• Layanan: ${service.title} (${service.id})`,
      `• Paket Pilihan: ${chosenTier}`,
      `• Estimasi Harga: ${priceText}`,
      `• Estimasi Waktu: ${etaText}`,
      ``,
      `Mohon info slot pengerjaan & cara pembayarannya. Terima kasih!`,
    ].join('\n');
  }

  function updateFloatingButton() {
    const fab = document.getElementById('floating-wa-btn');
    const hint = document.getElementById('floating-wa-hint');
    const hintTitle = document.getElementById('floating-wa-hint-title');
    if (!fab) return;

    if (selectedContext) {
      fab.href = buildUrl(selectedContext.message);
      fab.setAttribute('aria-label', `Order ${selectedContext.label} lewat WhatsApp`);
      if (hint && hintTitle) {
        hintTitle.textContent = selectedContext.label;
        hint.hidden = false;
      }
    } else {
      fab.href = buildUrl(getGeneralMessage());
      fab.setAttribute('aria-label', `Chat Admin ${CONFIG.storeName} di WhatsApp`);
      if (hint) hint.hidden = true;
    }
  }

  function setSelectedAccount(account) {
    if (!account) return;
    selectedContext = {
      type: 'account',
      id: account.id,
      label: `${account.id} • OVR ${account.ovr}`,
      message: getAccountMessage(account),
    };
    updateFloatingButton();
  }

  function setSelectedJoki(service, tier) {
    if (!service) return;
    const priceSuffix = tier ? ` • ${API.formatRupiah(tier.price)}` : '';
    selectedContext = {
      type: 'joki',
      id: service.id,
      label: `${service.code}${priceSuffix}`,
      message: getJokiMessage(service, tier),
    };
    updateFloatingButton();
  }

  function clearSelectedContext() {
    selectedContext = null;
    updateFloatingButton();
  }

  root.JBStore.WhatsApp = {
    buildUrl,
    getGeneralMessage,
    getAccountMessage,
    getJokiMessage,
    setSelectedAccount,
    setSelectedJoki,
    clearSelectedContext,
    updateFloatingButton,
  };
})(window);
