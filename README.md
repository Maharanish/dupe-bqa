# Velvetique — demo beauty store

Nama toko diatur di satu tempat: `src/data/brand.js` (`STORE_NAME`).

Replika tata letak dan alur belanja dari rekaman layar referensi, dengan merek fiktif.
Semua nama brand, selebriti, produk dan harga adalah data contoh.

## Menjalankan di komputer

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil build ke folder dist/
```

## Deploy ke Vercel

1. Push folder ini ke GitHub (repo `dupe-bqa`):
   ```bash
   git add .
   git commit -m "Demo store"
   git push -u origin main
   ```
2. Buka https://vercel.com/new, pilih repo `dupe-bqa`, klik **Deploy**.
   Vercel otomatis mendeteksi Vite (Build: `npm run build`, Output: `dist`).
3. Setiap `git push` berikutnya akan deploy ulang otomatis.

`vercel.json` sudah berisi rewrite agar semua URL (mis. `/women/brands`) tidak 404 saat di-refresh.

## Struktur

- `src/data` — kategori, brand (Global / KSE / Korea), selebriti & video, produk (dibangkitkan deterministik), banner
- `src/lib` — keranjang & wishlist (localStorage), filter/sort, resolusi halaman listing
- `src/components` — header, mega menu, kartu produk, carousel, drawer keranjang, quick view
- `src/pages` — home, listing, produk, brand, selebriti, TV, wishlist, gift card, keranjang, checkout

## Catatan demo

- Kode kupon contoh: `DEMO10` (diskon 10%).
- Checkout tidak punya kolom kartu/pembayaran; pesanan hanya simulasi.
