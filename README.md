# June Store — Landing Page & Katalog FC Mobile

Website landing page dan katalog mobile-first bertema gelap stadion sepak bola modern dengan aksen hijau neon (`#00E676`) untuk layanan **Jual-Beli (JB) akun**, **jasa joki/OVR**, dan **rekber FC Mobile**.

## Struktur File (Siap Database / CMS)

```text
fc-mobile-jb/
├── index.html                    # Struktur HTML semantik, SEO & Google Fonts
├── assets/images/                # Aset visual stadion & thumbnail katalog (terkompresi cepat)
├── css/styles.css                # Design tokens, tema dark stadium & layout mobile-first
└── js/
    ├── config.js                 # Ubah nama toko, nomor WhatsApp, jam operasional & sosmed
    ├── data.js                   # Data dummy terstruktur (mirip schema DB / CMS)
    ├── services/
    │   ├── api.js                # Data adapter (ganti ke Supabase / REST API / Sanity di sini)
    │   └── whatsapp.js           # Generator pesan otomatis & sinkronisasi Floating WA
    ├── components/
    │   ├── icons.js              # Ikon SVG inline (tanpa ketergantungan CDN ikon)
    │   ├── navbar.js             # Sticky header & mobile drawer
    │   ├── catalog.js            # Grid akun, filter, search, sort & modal detail
    │   ├── joki.js               # Paket jasa + pemilih tier interaktif
    │   ├── securityFlow.js       # 4 langkah transaksi & metode pembayaran
    │   ├── testimonials.js       # Update stok terbaru & ulasan pembeli
    │   └── faq.js                # Accordion FAQ aksesibel
    └── app.js                    # Bootstrapper utama
```

## Cara Kustomisasi Cepat

1. Buka [`js/config.js`](js/config.js), lalu ubah:
   - `storeName`: ganti `"June Store"` dengan nama toko kamu.
   - `whatsappNumber`: ganti nomor WhatsApp format internasional tanpa `+` (misal `'6281234567890'`).
   - `operatingHours`, `socials`, dan `heroStats`.
2. Perbarui stok akun, layanan joki, testimoni, atau FAQ di [`js/data.js`](js/data.js).
3. Ganti gambar thumbnail di folder `assets/images/` dengan screenshot squad asli jika sudah siap produksi.

## Integrasi ke Database / CMS

Seluruh komponen UI tidak membaca data langsung dari `data.js`, melainkan memanggil lapisan [`js/services/api.js`](js/services/api.js):

- **REST API / Backend Sendiri**: ubah `apiMode: 'rest'` dan `apiBaseUrl` di `js/config.js`.
- **Supabase / Firebase / Sanity / Strapi / Google Sheets**: cukup ubah isi fungsi `getAccounts()`, `getJokiServices()`, `getSocialProof()`, dan `getFaqs()` di `js/services/api.js` agar mengembalikan format objek yang sama seperti di `js/data.js`.

## Menjalankan Secara Lokal

Cukup buka `index.html` langsung di browser, atau jalankan static server:

```bash
cd fc-mobile-jb
python3 -m http.server 8080
```
