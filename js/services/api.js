/**
 * ============================================================
 * DATA ADAPTER / API LAYER — June Store
 * Semua komponen UI mengambil data melalui lapisan ini.
 * Untuk menghubungkan ke Supabase, Firebase, Strapi, Sanity,
 * atau REST API backend sendiri, cukup ubah isi fungsi di bawah
 * tanpa perlu menyentuh file komponen UI.
 * ============================================================
 */
(function (root) {
  'use strict';

  root.JBStore = root.JBStore || {};

  const { CONFIG, DATA } = root.JBStore;

  /**
   * Simulasi fetch async (siap diganti dengan `fetch(`${CONFIG.apiBaseUrl}/...`)`).
   * Contoh migrasi Supabase:
   *   const { data, error } = await supabase.from('accounts').select('*').order('posted_at', { ascending: false });
   *   return data;
   */
  async function getAccounts() {
    if (CONFIG.apiMode === 'rest') {
      const res = await fetch(`${CONFIG.apiBaseUrl}/accounts`);
      if (!res.ok) throw new Error('Gagal memuat katalog akun.');
      return res.json();
    }
    return Promise.resolve([...DATA.accounts]);
  }

  async function getJokiServices() {
    if (CONFIG.apiMode === 'rest') {
      const res = await fetch(`${CONFIG.apiBaseUrl}/services`);
      if (!res.ok) throw new Error('Gagal memuat daftar jasa joki.');
      return res.json();
    }
    return Promise.resolve([...DATA.jokiServices]);
  }

  async function getSecurityFlow() {
    return Promise.resolve({
      steps: [...DATA.securitySteps],
      paymentMethods: [...DATA.paymentMethods],
    });
  }

  async function getSocialProof() {
    return Promise.resolve({
      stockFeed: [...DATA.stockFeed],
      testimonials: [...DATA.testimonials],
    });
  }

  async function getFaqs() {
    return Promise.resolve([...DATA.faqs]);
  }

  function formatRupiah(amount) {
    if (typeof amount !== 'number' || Number.isNaN(amount)) return 'Hubungi Admin';
    return 'Rp ' + amount.toLocaleString('id-ID');
  }

  root.JBStore.API = {
    getAccounts,
    getJokiServices,
    getSecurityFlow,
    getSocialProof,
    getFaqs,
    formatRupiah,
  };
})(window);
