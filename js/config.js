/**
 * ============================================================
 * KONFIGURASI TOKO — June Store
 * Ubah file ini saja untuk mengganti nama toko, nomor WhatsApp,
 * jam operasional, tautan media sosial, dan statistik utama.
 * ============================================================
 */
(function (root) {
  'use strict';

  root.JBStore = root.JBStore || {};

  root.JBStore.CONFIG = {
    storeName: 'June Store',
    storeTagline: 'Marketplace Akun & Jasa FC Mobile Terpercaya',
    shortCode: 'JS',
    // Format internasional tanpa tanda '+' atau spasi (contoh: '6281234567890')
    whatsappNumber: '6281234567890',
    whatsappDisplay: '+62 812-3456-7890',
    operatingHours: 'Setiap Hari, 09.00 – 23.00 WIB',
    responseTime: '± 3–5 Menit',
    location: 'Indonesia • Layanan Online 100%',
    apiMode: 'mock', // Ubah ke 'rest' atau 'supabase' di js/services/api.js
    apiBaseUrl: '/api/v1',
    socials: {
      instagram: 'https://instagram.com/namatokojb',
      instagramHandle: '@namatokojb',
      tiktok: 'https://tiktok.com/@namatokojb',
      tiktokHandle: '@namatokojb',
      telegram: 'https://t.me/namatokojb',
      telegramHandle: 't.me/namatokojb',
    },
    heroStats: [
      { value: '2.400+', label: 'Transaksi Selesai' },
      { value: '100%', label: 'Full Data & Anti-HB' },
      { value: '4.9/5', label: 'Rating Pembeli' },
      { value: '< 5 Mnt', label: 'Respon Admin' },
    ],
  };
})(window);
