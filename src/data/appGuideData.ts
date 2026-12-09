export type ScreenCategory =
  | 'semua'
  | 'akses'
  | 'transaksi'
  | 'keuangan'
  | 'printer_laporan'
  | 'tim_pengaturan';

export interface WorkflowStage {
  step: string;
  title: string;
  summary: string;
  screensUsed: string[];
}

export interface AppScreenGuide {
  id: string;
  number: string;
  category: Exclude<ScreenCategory, 'semua'>;
  name: string;
  accessRole: 'Owner & Kasir' | 'Khusus Owner' | 'Khusus Kasir';
  summary: string;
  details: string[];
  outputNote: string;
  screenshotSrc?: string;
}

export const OWNER_WORKFLOW_STEPS: WorkflowStage[] = [
  {
    step: '01',
    title: 'Daftar Akun Konter & Buka Aplikasi',
    summary:
      'Saat pertama kali dibuka, aplikasi menampilkan Splash Screen lalu layar Login/Daftar. Owner cukup isi Email, Password, Nama Toko/Konter, dan Nama Cabang Pertama (default: Pusat).',
    screensUsed: ['Splash Screen', 'Login & Daftar', 'Persetujuan Keamanan'],
  },
  {
    step: '02',
    title: 'Atur Modal Awal, Rekening, Tarif & Printer',
    summary:
      'Masuk ke Pengaturan untuk mengisi Modal Awal kas fisik & rekening bank (BRI, BCA, DANA, PPOB), menyusun Tabel Tarif Admin Custom, serta menyambungkan printer thermal Bluetooth/WiFi + upload logo toko.',
    screensUsed: ['Modal Awal', 'Multi-Rekening', 'Tabel Tarif', 'Pengaturan Cetak'],
  },
  {
    step: '03',
    title: 'Catat Transaksi via Foto Struk, Share m-Banking, atau Manual',
    summary:
      'Tekan tombol + (Scan Struk) atau langsung Share gambar bukti dari BRImo/Livin’/BCA/DANA/WhatsApp ke aplikasi. Layar Review langsung mengisi nominal, admin otomatis dari Memori Harga Mesin Cerdas, dan mutasi kas/bank.',
    screensUsed: ['Scan Struk', 'Review Transaksi', 'Form Tarik Tunai'],
  },
  {
    step: '04',
    title: 'Cetak Struk Thermal Pelanggan',
    summary:
      'Dari layar Review atau Riwayat Transaksi (maupun gambar hasil Share langsung), buka Preview Cetak Thermal untuk mencetak bukti 58mm/80mm berlogo toko lengkap dengan tanda Salinan/Reprint & Kode Perangkat.',
    screensUsed: ['Preview Cetak Thermal'],
  },
  {
    step: '05',
    title: 'Kelola Pindah Saldo, Biaya Operasional & Kasbon',
    summary:
      'Jika setor uang laci ke bank atau tarik modal dari ATM, catat lewat Pindah Saldo 3 Arah. Catat pengeluaran toko di Biaya Operasional dan pantau piutang + cicilan parsial + tagihan WhatsApp di Buku Kasbon.',
    screensUsed: ['Pindah Saldo 3 Arah', 'Biaya Operasional', 'Buku Kasbon'],
  },
  {
    step: '06',
    title: 'Tutup Shift Opname Kas & Laporan PDF/Excel',
    summary:
      'Di akhir hari, jalankan Tutup Shift untuk mencocokkan uang fisik laci vs catatan sistem (PAS/LEBIH/KURANG) lalu salin laporan closing ke WhatsApp. Cek grafik laba & ekspor laporan PDF/Excel di menu Laporan.',
    screensUsed: ['Tutup Shift & Opname', 'Laporan Finansial'],
  },
];

export const CASHIER_WORKFLOW_STEPS: WorkflowStage[] = [
  {
    step: '01',
    title: 'Masuk dengan Akun & PIN Kasir',
    summary:
      'Kasir login menggunakan akun/PIN yang dibuatkan Owner. Sistem otomatis mengunci sesi kasir pada cabang tempat ia bertugas dan menampilkan tur panduan singkat saat pertama kali pakai.',
    screensUsed: ['Login Kasir', 'Tur Panduan Kasir'],
  },
  {
    step: '02',
    title: 'Layani Pelanggan Pakai Scan Struk & Tabel Tarif',
    summary:
      'Saat melayani tarik tunai, transfer, atau PPOB, kasir tinggal foto struk/share gambar m-Banking. Biaya admin mengikuti Tabel Tarif atau Memori Harga Mesin Cerdas yang sudah diatur Owner sehingga minim salah hitung.',
    screensUsed: ['Scan Struk', 'Review Transaksi', 'Tabel Tarif'],
  },
  {
    step: '03',
    title: 'Cetak Struk Thermal untuk Pelanggan',
    summary:
      'Setelah transaksi tersimpan, kasir bisa langsung mencetak struk thermal 58mm/80mm melalui printer Bluetooth atau WiFi konter yang sudah terhubung.',
    screensUsed: ['Preview Cetak Thermal'],
  },
  {
    step: '04',
    title: 'Cek Ulang Struk di Riwayat Shift Kasir',
    summary:
      'Menu Riwayat Shift Kasir memungkinkan karyawan mencari ulang struk berdasarkan nama penerima, rekening, produk, atau nomor referensi shift mereka sendiri—tanpa bisa melihat total laba bersih Owner maupun cabang lain.',
    screensUsed: ['Riwayat Shift Kasir'],
  },
  {
    step: '05',
    title: 'Serah Terima Shift & Salin Opname ke WA Owner',
    summary:
      'Saat pergantian shift, kasir menghitung uang fisik laci di menu Serah Terima Shift lalu menyalin format laporan serah terima ke WhatsApp Owner (privasi laba tetap aman).',
    screensUsed: ['Serah Terima Shift Kasir'],
  },
];

export const GUIDE_CATEGORIES: { id: ScreenCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Layar (20)' },
  { id: 'akses', label: 'Akses & Beranda' },
  { id: 'transaksi', label: 'Transaksi & Mesin Cerdas' },
  { id: 'keuangan', label: 'Kas, Kasbon & Shift' },
  { id: 'printer_laporan', label: 'Printer & Laporan' },
  { id: 'tim_pengaturan', label: 'Cabang & Pengaturan' },
];

export const APP_SCREENS_CATALOG: AppScreenGuide[] = [
  {
    id: 'splash',
    number: '01',
    category: 'akses',
    name: 'Splash Screen & Pengecekan Sesi',
    accessRole: 'Owner & Kasir',
    summary:
      'Layar pembuka animatif yang sekaligus mengecek sesi login cloud & memuat data cabang/kasir sebelum masuk ke aplikasi.',
    details: [
      'Menampilkan identitas "Pembukuan Cerdas. Kasir Pintar."',
      'Memuat konfigurasi Supabase, lisensi kuota perangkat, dan penerima Share Intent Android.',
      'Mengarahkan otomatis ke Beranda (jika sudah login) atau Layar Login.',
    ],
    outputNote: 'Sesi toko & kunci cabang termuat sebelum transaksi dimulai.',
    screenshotSrc: '/images/app/app-splash.png',
  },
  {
    id: 'login',
    number: '02',
    category: 'akses',
    name: 'Login & Pendaftaran Konter Baru',
    accessRole: 'Owner & Kasir',
    summary:
      'Pintu masuk akun Owner maupun karyawan kasir dengan sinkronisasi cloud per konter.',
    details: [
      'Mode Masuk: login menggunakan email & password akun konter.',
      'Mode Daftar Baru: buat akun Owner sekaligus isi Nama Toko & Cabang Pertama (default: Pusat).',
      'Otomatis memisahkan hak akses Owner vs Kasir setelah autentikasi berhasil.',
    ],
    outputNote: 'Data transaksi aman di cloud meski berganti perangkat HP.',
  },
  {
    id: 'keamanan',
    number: '03',
    category: 'akses',
    name: 'Persetujuan Keamanan & Tur Panduan',
    accessRole: 'Owner & Kasir',
    summary:
      'Dialog persetujuan anti-pemalsuan saat pertama kali pakai, diikuti tur panduan interaktif sesuai peran.',
    details: [
      'Menegaskan aturan penggunaan sah dan larangan pemalsuan dokumen perbankan.',
      'Menjelaskan tanda "Salinan/Reprint" dan Kode Identifikasi Perangkat pada setiap struk cetak.',
      'Tur interaktif menyoroti tombol utama aplikasi (terpisah untuk Owner dan Kasir).',
    ],
    outputNote: 'Kepatuhan penggunaan & pengguna baru langsung paham alur menu.',
    screenshotSrc: '/images/app/app-keamanan.jpg',
  },
  {
    id: 'beranda',
    number: '04',
    category: 'akses',
    name: 'Beranda / Dashboard Utama',
    accessRole: 'Owner & Kasir',
    summary:
      'Pusat kendali harian yang merangkum Laba Bersih Hari Ini, posisi saldo token, ID Perangkat, dan filter transaksi cepat.',
    details: [
      'Kartu status paket (FREE/berbayar), sisa saldo token scan, tombol Salin ID Perangkat & Bantuan WA.',
      'Ringkasan Laba Bersih Hari Ini, pemilih Cabang aktif, serta tombol Sinkron manual.',
      'Filter cepat kategori: Semua, Kirim Bank, Tarik Tunai, TopUp E-Wallet, dan lainnya.',
    ],
    outputNote: 'Pemilik langsung tahu kondisi kas, laba hari ini, dan mutasi terbaru.',
    screenshotSrc: '/images/app/app-dashboard.png',
  },
  {
    id: 'scan-ai',
    number: '05',
    category: 'transaksi',
    name: 'Scan Struk Mesin Cerdas',
    accessRole: 'Owner & Kasir',
    summary:
      'Halaman input transaksi utama dengan 3 jalur cepat: Foto Langsung, Pilih Galeri, atau Catat Manual Tanpa Foto.',
    details: [
      'Jepret struk kertas ATM/EDC langsung dari kamera HP atau upload screenshot m-Banking dari galeri.',
      'Mendukung fitur Share langsung dari aplikasi lain (BRImo, Livin’, BCA, DANA, WhatsApp) ke aplikasi.',
      'Menampilkan info transparan: 1x scan potong Rp 100 (bonus 1x cetak struk) + sisa saldo aktif.',
    ],
    outputNote: 'Mengisi otomatis form Review Transaksi dalam hitungan detik.',
    screenshotSrc: '/images/app/app-scan-ai.png',
  },
  {
    id: 'review-tx',
    number: '06',
    category: 'transaksi',
    name: 'Review & Simpan Transaksi',
    accessRole: 'Owner & Kasir',
    summary:
      'Layar pengecekan sebelum transaksi disimpan ke kas—bisa koreksi angka, pilih rekening, atau jadikan kasbon.',
    details: [
      'Pilihan metode admin: Admin Luar (ditambahkan di atas nominal) atau Admin Dalam (dipotong dari nominal).',
      'Menampilkan saran otomatis dari Memori Harga Mesin Cerdas & akses cepat ke Tabel Tarif.',
      'Pilih rekening sumber/tujuan, isi nama penerima/ref/catatan, atau aktifkan toggle Kasbon + tanggal jatuh tempo.',
    ],
    outputNote: 'Mutasi Kas Laci, Rekening Bank, Laba Bersih, dan Piutang tercatat akurat.',
  },
  {
    id: 'tarik-tunai',
    number: '07',
    category: 'transaksi',
    name: 'Form Khusus Tarik Tunai',
    accessRole: 'Owner & Kasir',
    summary:
      'Layar ringkas khusus transaksi tarik tunai kartu/EDC agar pencatatan uang tunai keluar cepat dan tidak keliru arah.',
    details: [
      'Input nominal tarik tunai, biaya bank EDC, dan biaya admin pelanggan dengan pratinjau laba langsung.',
      'Otomatis mengurangi saldo Kas Fisik Laci dan menambah saldo Rekening Bank penerima.',
      'Mendukung pemilihan cabang dan rekening bank tujuan.',
    ],
    outputNote: 'Kas laci berkurang dan saldo rekening bank bertambah sesuai biaya EDC.',
  },
  {
    id: 'tabel-tarif',
    number: '08',
    category: 'transaksi',
    name: 'Tabel Tarif Admin Custom',
    accessRole: 'Owner & Kasir',
    summary:
      'Daftar patokan biaya admin konter berdasarkan rentang nominal transaksi agar harga seragam untuk semua kasir.',
    details: [
      'Atur rentang nominal minimum–maksimum (mis. Rp 10.000–100.000 atau Rp 1.000.000–2.000.000) beserta tarif adminnya.',
      'Dikelompokkan per kategori layanan (Transfer, Tarik Tunai, TopUp E-Wallet, PPOB).',
      'Owner dapat menambah, mengedit, atau menghapus rentang tarif kapan saja.',
    ],
    outputNote: 'Kasir tidak perlu menghafal tarif dan terhindar dari salah pasang admin.',
  },
  {
    id: 'ai-memory',
    number: '09',
    category: 'transaksi',
    name: 'Kelola Memori Harga Mesin Cerdas',
    accessRole: 'Khusus Owner',
    summary:
      'Layar daftar memori harga modal & tarif admin yang dipelajari sistem dari riwayat kebiasaan konter Anda.',
    details: [
      'Menyimpan pola biaya modal dan tarif jual berdasarkan jenis transaksi dan nominal.',
      'Dipakai otomatis saat Scan Struk maupun input manual untuk menyarankan harga secara instan.',
      'Owner dapat memeriksa atau menghapus entri memori yang sudah tidak berlaku.',
    ],
    outputNote: 'Semakin sering dipakai, saran biaya admin dan modal semakin tepat.',
  },
  {
    id: 'riwayat-tx',
    number: '10',
    category: 'transaksi',
    name: 'Riwayat Transaksi & Detail Struk',
    accessRole: 'Khusus Owner',
    summary:
      'Arsip lengkap seluruh transaksi dengan paginasi rapi, pencarian cepat, dan dialog detail untuk cetak ulang.',
    details: [
      'Cari transaksi berdasarkan nama penerima, rekening tujuan, nama produk, atau nomor referensi.',
      'Filter kategori dan paginasi ringan agar ribuan data tetap lancar dibuka.',
      'Ketuk transaksi untuk membuka Detail Transaksi, lihat rincian mutasi, hapus, atau cetak struk.',
    ],
    outputNote: 'Mudah melacak komplain pelanggan atau mencetak ulang bukti lama.',
  },
  {
    id: 'pindah-saldo',
    number: '11',
    category: 'keuangan',
    name: 'Pindah Saldo 3 Arah (Kas ↔ Bank ↔ Bank)',
    accessRole: 'Khusus Owner',
    summary:
      'Mencatat pergerakan modal antar kas laci dan rekening bank agar total saldo cocok tanpa dihitung sebagai omzet/laba palsu.',
    details: [
      'Mode 1 — Setor Kas ke Bank: memindahkan uang tunai laci masuk ke rekening bank.',
      'Mode 2 — Tarik Bank ke Kas: menarik saldo bank/ATM menjadi uang tunai modal di laci.',
      'Mode 3 — Transfer Antar Rekening Bank: pindah saldo antar bank lengkap dengan pencatatan biaya transfer.',
    ],
    outputNote: 'Posisi Kas Fisik dan tiap Rekening Bank tetap sinkron 100%.',
  },
  {
    id: 'modal-biaya',
    number: '12',
    category: 'keuangan',
    name: 'Modal Awal & Biaya Operasional Harian',
    accessRole: 'Khusus Owner',
    summary:
      'Dua layar khusus untuk menetapkan saldo awal toko per cabang serta mencatat pengeluaran operasional konter.',
    details: [
      'Modal Awal: atur saldo awal Kas Fisik dan saldo awal masing-masing rekening per cabang.',
      'Biaya Operasional: catat pengeluaran seperti kertas struk thermal, listrik, internet/kuota, atau makan kasir.',
      'Pengeluaran otomatis mengurangi kas sesuai sumbernya agar laba bersih akhir bulan realistis.',
    ],
    outputNote: 'Laba kotor tidak tercampur dengan modal awal maupun biaya rutin toko.',
  },
  {
    id: 'kasbon',
    number: '13',
    category: 'keuangan',
    name: 'Buku Kasbon, Detail Pelanggan & Tagih WA',
    accessRole: 'Owner & Kasir',
    summary:
      'Manajemen piutang lengkap dari pencatatan hutang pelanggan, cicilan bertahap, hingga pengingat WhatsApp.',
    details: [
      'Daftar kasbon per pelanggan dengan total sisa tagihan, alamat, nomor HP, dan tanggal jatuh tempo.',
      'Pembayaran cicilan parsial (bayar sebagian dulu) atau pelunasan langsung hingga status LUNAS.',
      '1-klik salin & kirim pesan tagihan langsung ke WhatsApp pelanggan + halaman Laporan Rekap Kasbon.',
    ],
    outputNote: 'Piutang pelanggan tertagih rapi dan pemasukan cicilan tercatat jelas.',
  },
  {
    id: 'tutup-shift',
    number: '14',
    category: 'keuangan',
    name: 'Tutup Shift & Opname Kas Laci',
    accessRole: 'Owner & Kasir',
    summary:
      'Audit akhir shift atau tutup toko dengan membandingkan uang fisik nyata di laci terhadap hitungan sistem.',
    details: [
      'Masukkan total uang fisik di laci: sistem langsung menghitung selisih (PAS Rp 0 / LEBIH / KURANG).',
      '1-klik salin laporan ke WhatsApp dengan 2 format berbeda: Laporan Opname Owner & Serah Terima Kasir.',
      'Format Serah Terima Kasir menyembunyikan total laba bersih Owner dan saldo bank toko.',
    ],
    outputNote: 'Pergantian kasir akuntabel dan laporan akhir hari langsung siap dikirim.',
  },
  {
    id: 'cetak-struk',
    number: '15',
    category: 'printer_laporan',
    name: 'Preview & Cetak Struk Thermal',
    accessRole: 'Owner & Kasir',
    summary:
      'Layar pratinjau struk sebelum dikirim ke printer thermal—bisa dari transaksi maupun gambar Share langsung.',
    details: [
      'Menampilkan pratinjau layout struk 58mm/80mm lengkap dengan logo konter dan detail nominal.',
      'Menyertakan penanda Salinan/Reprint dan Kode Identifikasi Perangkat sesuai standar keamanan.',
      'Bisa mencetak struk hasil parsing langsung dari gambar Share tanpa harus mengetik ulang.',
    ],
    outputNote: 'Struk fisik rapi keluar dari printer untuk diserahkan ke pelanggan.',
  },
  {
    id: 'pengaturan-printer',
    number: '16',
    category: 'printer_laporan',
    name: 'Pengaturan Printer Thermal & Identitas Struk',
    accessRole: 'Khusus Owner',
    summary:
      'Pusat koneksi perangkat keras printer serta kustomisasi merek konter yang tercetak di kertas struk.',
    details: [
      'Pilih koneksi Bluetooth Classic (scan & pair perangkat) atau WiFi LAN (IP Address & Port 9100).',
      'Pilih lebar kertas 58mm atau 80mm serta upload Logo Konter dari galeri HP.',
      'Isi Nama Toko, Tagline, Alamat, Nomor HP/WA, 2 Baris Footer, lalu uji dengan tombol Tes Cetak.',
    ],
    outputNote: 'Setiap struk pelanggan tampil profesional membawa nama konter Anda.',
  },
  {
    id: 'laporan-finansial',
    number: '17',
    category: 'printer_laporan',
    name: 'Laporan Finansial, Grafik & Ekspor PDF/Excel',
    accessRole: 'Khusus Owner',
    summary:
      'Analisis kinerja omzet dan keuntungan bersih lengkap dengan grafik, filter fleksibel, dan ekspor dokumen.',
    details: [
      'Filter periode: Semua Data, Hari Ini, 1 Hari Lalu, 7 Hari Terakhir, Bulan Ini, atau Tanggal Custom.',
      'Filter berdasarkan Cabang dan Kasir, disertai pencarian cepat & grafik tren omzet/laba.',
      'Ekspor 1-klik ke PDF atau Excel (.xlsx), salin ringkasan WhatsApp, serta akses Laporan Kasbon khusus.',
    ],
    outputNote: 'Laporan keuangan siap dibaca, dicetak, atau diarsipkan bulanan.',
    screenshotSrc: '/images/app/app-laporan.jpg',
  },
  {
    id: 'cabang-bank',
    number: '18',
    category: 'tim_pengaturan',
    name: 'Manajemen Cabang & Multi-Rekening Bank',
    accessRole: 'Khusus Owner',
    summary:
      'Mengelola daftar cabang konter beserta rekening bank/server PPOB yang dipakai di setiap lokasi.',
    details: [
      'Tambah cabang baru (sesuai kuota slot cabang) dan pilih cabang aktif saat melihat laporan.',
      'Tambahkan beberapa rekening bank/e-wallet/server (BRI, BCA, Mandiri, DANA, dll.) per cabang.',
      'Pantau saldo tiap rekening secara terpisah sehingga jelas mana yang perlu top up modal.',
    ],
    outputNote: 'Operasional banyak cabang terpantau dari satu HP Owner.',
  },
  {
    id: 'kasir-pin',
    number: '19',
    category: 'tim_pengaturan',
    name: 'Manajemen Kasir, PIN & Riwayat Shift Kasir',
    accessRole: 'Owner & Kasir',
    summary:
      'Pengaturan akun staf kasir terkunci per cabang, disertai layar riwayat khusus karyawan yang menjaga privasi laba.',
    details: [
      'Owner dapat membuat akun kasir, menetapkan cabang tugasnya, dan mengatur PIN Owner / PIN Kasir.',
      'Karyawan hanya melihat menu Riwayat Shift Kasir (untuk mencari struk/ref inputannya sendiri).',
      'Karyawan tidak bisa membuka Laporan Laba Bersih Owner, Pengaturan Toko, maupun data cabang lain.',
    ],
    outputNote: 'Keamanan data keuangan Owner terjaga saat konter dijalankan karyawan.',
  },
  {
    id: 'konter-pengaturan',
    number: '20',
    category: 'tim_pengaturan',
    name: 'Dashboard Konter, Isi Saldo, Kode Promo & Pengaturan',
    accessRole: 'Owner & Kasir',
    summary:
      'Pusat manajemen HP karyawan, pengisian saldo token scan, klaim kode referal, profil, serta tema tampilan aplikasi.',
    details: [
      'Dashboard Konter: hubungkan HP karyawan, lihat daftar perangkat aktif, dan isi kuota per HP.',
      'Dialog Isi Saldo: pilih paket Rp 10.000 (100 token) / Rp 20.000 (200 token) atau klaim Kode Teman.',
      'Pengaturan & Profil: atur admin default, aktifkan Mode Terang/Gelap (Dark Mode), dan ulangi Tur Panduan.',
    ],
    outputNote: 'Pengelolaan kuota tim dan preferensi aplikasi praktis dalam satu tempat.',
  },
];

export const BOTTOM_NAV_COMPARISON = {
  ownerTabs: [
    { tab: '1. Beranda', desc: 'Laba hari ini, saldo token, filter cabang & mutasi terbaru' },
    { tab: '2. Laporan', desc: 'Grafik analitik, total laba, ekspor PDF/Excel & kasbon' },
    { tab: '3. + (Scan Struk)', desc: 'Foto struk EDC, upload galeri, atau catat manual' },
    { tab: '4. Tutup Shift', desc: 'Opname kas laci vs sistem & salin laporan WA' },
    { tab: '5. Pengaturan', desc: 'Cabang, rekening, kasir, printer, tarif & isi saldo' },
  ],
  cashierTabs: [
    { tab: '1. Beranda', desc: 'Ringkasan kerja cabang kasir & akses cepat kasbon/tarif' },
    { tab: '2. Riwayat Shift', desc: 'Cari struk & ref transaksi shift kasir sendiri (tanpa laba)' },
    { tab: '3. + (Scan Struk)', desc: 'Foto struk EDC, upload galeri, atau catat manual' },
    { tab: '4. Serah Terima', desc: 'Hitung kas fisik akhir shift & salin laporan serah terima' },
    { tab: '5. Profil & Info', desc: 'Cek kuota HP kasir, gabung konter & ganti tema' },
  ],
};
