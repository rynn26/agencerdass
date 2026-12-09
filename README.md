# Website Promosi — Agen Cerdas

Website promosi berbasis **React + TypeScript + Vite + Tailwind CSS** untuk memperkenalkan dan mendistribusikan aplikasi **Agen Cerdas**.

## Fitur Website
- **Hero & Preview Aplikasi Interaktif**: Menampilkan ringkasan saldo gabungan, pemisahan Kas Fisik vs Rekening Bank, dan mutasi harian.
- **Simulasi Demo Scan Struk & Cetak Thermal 58mm**: Pengunjung bisa memilih 4 contoh transaksi (Tarik Tunai BRI, Transfer Antar Bank, Top Up DANA, Tagihan PLN), melihat simulasi laser Scan Struk, mengatur biaya admin pelanggan untuk melihat perhitungan laba bersih & mutasi kas/bank secara langsung, serta mengganti nama konter pada preview struk thermal.
- **Bento Fitur Lengkap & Cara Kerja**: Menjelaskan Scan Struk, Share dari m-Banking, Memori Harga Mesin Cerdas, Tutup Shift, Kasbon, Cetak Thermal Bluetooth, Multi-Cabang, PIN Owner/Kasir, dan Ekspor PDF/Excel.
- **Harga Token Transparan + Kalkulator Biaya Bulanan**: Sesuai paket aplikasi (Gratis 10x Scan, Saldo Rp 10.000 = 100 Token, Saldo Rp 20.000 = 200 Token) lengkap dengan slider estimasi biaya bulanan.
- **Modal Download APK & Integrasi WhatsApp Admin**: Tombol download APK langsung dan tautan chat WhatsApp terisi otomatis.

## Cara Menjalankan di Lokal

```powershell
cd c:\jualan\aplikasicatatkeuangan\website-promo
npm install
npm run dev
```

## Pengaturan Nomor WhatsApp & Link Download APK

Buka file `src/config/promoConfig.ts`, lalu sesuaikan:
1. `whatsappNumber`: ganti dengan nomor WhatsApp Admin Anda dalam format internasional tanpa tanda `+` (contoh: `'6281234567890'`).
2. `apkDownloadUrl`:
   - Jika hosting sendiri: letakkan file APK Anda di `public/downloads/agen-cerdas-v1.0.0.apk`.
   - Atau arahkan langsung ke link Google Drive / GitHub Releases / cloud storage Anda.

## Build Produksi & Deploy

```powershell
npm run build
```

Hasil build statis tersimpan di folder `dist/`, siap di-deploy ke **Vercel**, **Netlify**, atau **Cloudflare Pages** (cukup arahkan Root Directory ke `website-promo`, build command `npm run build`, output directory `dist`).
