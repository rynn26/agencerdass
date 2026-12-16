import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Gift,
  Printer,
  ScanLine,
  SlidersHorizontal,
  Sparkles,
  Store,
} from 'lucide-react';
import { Reveal, SPRING_SNAPPY } from './MotionPrimitives';

interface FeaturesBentoSectionProps {
  onOpenGuide: () => void;
}

type FeatureCategory = 'semua' | 'keuangan' | 'tim' | 'laporan';

interface OperationalModule {
  id: string;
  category: Exclude<FeatureCategory, 'semua'>;
  title: string;
  summary: string;
  bullets: string[];
  snippetLabel: string;
  snippetValue: string;
  snippetHighlight?: 'emerald' | 'blue' | 'amber';
}

const OPERATIONAL_MODULES: OperationalModule[] = [
  {
    id: 'kas-rekening',
    category: 'keuangan',
    title: 'Kas Fisik, Multi-Rekening & Pindah Saldo 3 Arah',
    summary:
      'Pantau uang tunai di laci terpisah dari saldo BRI, BCA, Mandiri, DANA, atau server PPOB di tiap cabang.',
    bullets: [
      'Setor tunai dari kas laci ke bank atau tarik tunai modal dari bank ke laci',
      'Transfer saldo antar rekening bank (termasuk pencatatan biaya transfer bank)',
      'Pengaturan modal awal per cabang agar arus kas tetap sinkron tanpa mengacaukan laba',
    ],
    snippetLabel: 'Laci Tunai vs Rekening',
    snippetValue: '3 Arah Mutasi Saldo',
    snippetHighlight: 'blue',
  },
  {
    id: 'opname-shift',
    category: 'keuangan',
    title: 'Opname Kas, Biaya Operasional & Tutup Shift WA',
    summary:
      'Hitung uang fisik nyata saat tutup toko atau ganti shift karyawan dan langsung bandingkan dengan catatan sistem.',
    bullets: [
      'Status opname otomatis: PAS (Rp 0), LEBIH, atau KURANG saat input uang fisik',
      'Catat biaya operasional harian (kertas thermal, listrik, kuota, makan kasir)',
      '1-klik salin laporan Closing ke WhatsApp Owner (mode kasir tetap menjaga privasi laba)',
    ],
    snippetLabel: 'Audit Opname Kas',
    snippetValue: 'Selisih Rp 0 · Siap Kirim WA',
    snippetHighlight: 'emerald',
  },
  {
    id: 'kasbon',
    category: 'keuangan',
    title: 'Buku Kasbon, Cicilan Parsial & Rekap Piutang',
    summary:
      'Catat pelanggan langganan yang transfer atau isi pulsa bayar belakangan agar tidak ada tagihan terlewat.',
    bullets: [
      'Halaman detail piutang khusus per nama pelanggan lengkap dengan riwayatnya',
      'Terima pembayaran cicilan bertahap (parsial) hingga status otomatis LUNAS',
      'Laporan khusus rekap kasbon aktif untuk memudahkan penagihan berkala',
    ],
    snippetLabel: 'Pak Hendra · Cicilan 2x',
    snippetValue: 'Sisa Rp 150.000',
    snippetHighlight: 'amber',
  },
  {
    id: 'multi-cabang',
    category: 'tim',
    title: 'Multi-Cabang, PIN Owner/Kasir & Privasi Shift',
    summary:
      'Kelola beberapa cabang konter dalam satu akun Owner dengan pembatasan akses yang rapi untuk setiap karyawan.',
    bullets: [
      'Pemisahan PIN Owner & PIN Kasir; kasir terkunci di cabang tempat ia bertugas',
      'Rekening bank dan mutasi transaksi dipisahkan per masing-masing cabang',
      'Menu Riwayat Shift Kasir: karyawan bisa cari struk shift sendiri tanpa melihat laba Owner',
    ],
    snippetLabel: 'Kontrol Akses',
    snippetValue: 'PIN Owner · Kunci Cabang',
    snippetHighlight: 'blue',
  },
  {
    id: 'konter-hp',
    category: 'tim',
    title: 'Dashboard Konter & Kelola HP Karyawan',
    summary:
      'Owner dapat menghubungkan beberapa perangkat HP kasir ke dalam satu manajemen konter secara terpusat.',
    bullets: [
      'Pantau daftar perangkat HP karyawan yang aktif dan riwayat order kuotanya',
      'Isi kuota Scan Struk untuk HP karyawan langsung dari dashboard Owner tanpa repot salin ID',
      'Dukung klaim Kode Promo atau Kode Teman untuk tambahan bonus kuota scan',
    ],
    snippetLabel: 'Manajemen Perangkat',
    snippetValue: 'Terhubung ke Dashboard Konter',
    snippetHighlight: 'emerald',
  },
  {
    id: 'laporan-cloud',
    category: 'laporan',
    title: 'Grafik Analitik, Ekspor PDF/Excel & Cloud Aman',
    summary:
      'Evaluasi performa omzet dan keuntungan bersih harian hingga bulanan, sekaligus aman ketika ganti HP baru.',
    bullets: [
      'Grafik tren omzet & laba, filter cabang/tanggal/kategori, dan cari nama/nomor ref',
      'Ekspor laporan transaksi & kasbon 1-klik ke format PDF atau Excel (.xlsx)',
      'Cloud Sync terisolasi per konter, tersedia Mode Terang & Gelap (Dark Mode) + Tur Panduan',
    ],
    snippetLabel: 'Format Laporan',
    snippetValue: 'Grafik · .PDF · .XLSX',
    snippetHighlight: 'blue',
  },
];

const CATEGORY_TABS: { id: FeatureCategory; label: string }[] = [
  { id: 'semua', label: 'Semua (6)' },
  { id: 'keuangan', label: 'Keuangan & Shift' },
  { id: 'tim', label: 'Cabang & Kasir' },
  { id: 'laporan', label: 'Laporan & Cloud' },
];

export function FeaturesBentoSection({ onOpenGuide }: FeaturesBentoSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FeatureCategory>('semua');
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>('kas-rekening');

  const visibleModules = OPERATIONAL_MODULES.filter((mod) =>
    activeCategory === 'semua' ? true : mod.category === activeCategory
  );

  return (
    <section className="bg-[#FAF8F5] py-10 sm:py-24">
      <div id="fitur" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Fitur Lengkap Operasional Konter
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:mt-2 sm:text-4xl">
              Semua kebutuhan meja kasir BRILink &amp; PPOB dalam satu aplikasi
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:mt-3 sm:text-base">
              Cukup foto struk nota, Mesin Cerdas otomatis mencatat nominal, biaya admin, kas laci vs multi-rekening, tutup shift opname, sampai cetak struk berlogo konter sendiri.
            </p>
          </div>
        </Reveal>

        {/* Showcase Row 1 */}
        <Reveal delay={0.05}>
          <div className="mt-8 grid items-center gap-6 sm:mt-12 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                <ScanLine className="h-3.5 w-3.5" />
                Scan Struk &amp; Tarif AI
              </div>
              <h3 className="mt-3 text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Pencatatan otomatis cukup foto struk nota, Share m-Banking &amp; Tabel Tarif
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3">
                Foto struk EDC, pilih dari galeri, atau <strong>Share langsung</strong> bukti transfer BRImo, Livin&apos;, BCA Mobile, DANA, dan WhatsApp—semua terisi otomatis sebelum Anda simpan.
              </p>
              <div className="mt-4 space-y-2.5 sm:mt-5">
                {[
                  {
                    icon: Sparkles,
                    iconBox: 'bg-blue-50 text-[#1D4ED8]',
                    title: 'Memori Harga Mesin Cerdas',
                    desc: 'Otomatis mengingat tarif admin & harga modal dari riwayat konter Anda.',
                  },
                  {
                    icon: SlidersHorizontal,
                    iconBox: 'bg-blue-50 text-[#1D4ED8]',
                    title: 'Tabel Tarif Admin Custom',
                    desc: 'Atur biaya admin per rentang nominal agar kasir tidak salah tarif.',
                  },
                  {
                    icon: ClipboardCheck,
                    iconBox: 'bg-emerald-50 text-[#059669]',
                    title: 'Layar Review Transaksi',
                    desc: 'Koreksi nominal, pilih rekening, atau tandai kasbon dalam satu layar.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.iconBox}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900 sm:text-sm">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="shadow-editorial rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <span className="min-w-0 text-xs font-bold text-slate-900">
                    Alur Scan Struk + Tabel Tarif &amp; Mesin Cerdas
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8]">
                    Otomatis
                  </span>
                </div>

                <div className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
                  <div className="flex flex-col gap-2 rounded-xl bg-[#FAF8F5] px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-900">
                        1. Terima Share / Foto Struk
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        BRImo / BCA / EDC · Transfer Rp 2.000.000
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 self-start whitespace-nowrap rounded-lg border border-slate-200/80 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 tabular-nums sm:self-center">
                      0,8 dtk
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 rounded-xl bg-[#FAF8F5] px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-900">
                        2. Cocokkan Tabel Tarif &amp; Price Memory
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        Range Rp 1,5–2,5 jt · Biaya Bank Rp 6.500
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 self-start whitespace-nowrap rounded-lg bg-blue-50 px-2.5 py-1 font-mono text-xs font-bold text-[#1D4ED8] tabular-nums sm:self-center">
                      Admin Rp 15.000
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-emerald-950">
                        3. Masuk Kas Laci, Rekening &amp; Laba Bersih
                      </p>
                      <p className="mt-0.5 text-[11px] text-emerald-800">
                        Kas Fisik +Rp 2.015.000 · BRI -Rp 2.006.500
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 self-start whitespace-nowrap rounded-lg border border-emerald-200 bg-white/90 px-2.5 py-1 font-mono text-xs font-extrabold text-[#059669] tabular-nums sm:self-center">
                      +Rp 8.500
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Showcase Row 2 */}
        <Reveal delay={0.05}>
          <div className="mt-10 grid items-center gap-6 sm:mt-16 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 order-2 lg:order-1 lg:col-span-6">
              <div className="shadow-editorial overflow-hidden rounded-2xl border border-slate-200/80 bg-white aspect-[4/3]">
                <img
                  src="/images/thermal-printer-showcase.jpg"
                  alt="Printer struk thermal Bluetooth 58mm mencetak bukti transaksi konter"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="min-w-0 order-1 lg:order-2 lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#059669]">
                <Printer className="h-3.5 w-3.5" />
                Cetak Struk Thermal
              </div>
              <h3 className="mt-3 text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Cetak struk thermal Bluetooth &amp; WiFi LAN pakai logo konter sendiri
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3">
                Sambungkan printer lewat <strong>Bluetooth Classic</strong> maupun <strong>WiFi LAN (IP &amp; Port 9100)</strong>, atur tampilan struk sesuka Anda, dan cek Preview sebelum mencetak.
              </p>
              <div className="mt-4 space-y-2.5 sm:mt-5">
                {[
                  {
                    icon: Printer,
                    iconBox: 'bg-emerald-50 text-[#059669]',
                    title: 'Ukuran 58mm & 80mm (ESC/POS)',
                    desc: 'Cocok untuk printer Eppos, Panda, VSC, Iware, dan Zjiang.',
                  },
                  {
                    icon: Store,
                    iconBox: 'bg-blue-50 text-[#1D4ED8]',
                    title: 'Logo & Identitas Toko',
                    desc: 'Tampilkan nama konter, tagline, alamat, nomor WA, dan catatan footer.',
                  },
                  {
                    icon: Gift,
                    iconBox: 'bg-emerald-50 text-[#059669]',
                    title: 'Bonus Cetak Gratis (Rp 0)',
                    desc: 'Setiap 1 token Scan Struk sudah termasuk cetak struk thermal gratis.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.iconBox}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900 sm:text-sm">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Showcase Row 3: 6 Detailed Operational Modules */}
        <div className="mt-10 border-t border-slate-200/80 pt-8 sm:mt-16 sm:pt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Rincian modul keuangan, kasbon, tim &amp; laporan
              </h3>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                <span className="sm:hidden">Ketuk judul fitur untuk melihat detail lengkapnya.</span>
                <span className="hidden sm:inline">
                  Pilih kategori di bawah untuk melihat detail tiap fitur yang tersedia di dalam aplikasi.
                </span>
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori fitur aplikasi"
              className="grid w-full grid-cols-2 gap-1 rounded-xl border border-slate-200/80 bg-white p-1 sm:inline-flex sm:w-auto"
            >
              {CATEGORY_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative min-w-0 rounded-lg px-2 py-2 text-center text-xs leading-snug font-semibold transition-colors sm:whitespace-nowrap sm:px-3 sm:py-1.5 ${
                      isSelected ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="features-category-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-lg bg-[#1D4ED8]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-5">
            {visibleModules.map((mod) => {
              const isExpanded = expandedModuleId === mod.id;
              const badgeColor =
                mod.snippetHighlight === 'emerald'
                  ? 'bg-emerald-50 text-[#059669]'
                  : mod.snippetHighlight === 'amber'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-blue-50 text-[#1D4ED8]';

              return (
                <motion.article
                  key={mod.id}
                  layout
                  whileHover={{ y: -2 }}
                  transition={SPRING_SNAPPY}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition-shadow hover:shadow-md sm:p-6"
                >
                  <div>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedModuleId(isExpanded ? null : mod.id)}
                      className="flex w-full items-start justify-between gap-3 text-left sm:hidden"
                    >
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-900">{mod.title}</h4>
                        <span
                          className={`mt-1.5 inline-block rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${badgeColor}`}
                        >
                          {mod.snippetValue}
                        </span>
                      </div>
                      <ChevronDown
                        className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isExpanded ? 'rotate-180 text-[#1D4ED8]' : ''
                        }`}
                      />
                    </button>

                    <h4 className="hidden text-base font-extrabold text-slate-900 sm:block sm:text-lg">
                      {mod.title}
                    </h4>

                    <div className={`${isExpanded ? 'block' : 'hidden'} sm:block`}>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm">
                        {mod.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-700 sm:mt-4 sm:space-y-2 sm:pt-4 sm:text-[13px]">
                        {mod.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 hidden items-center justify-between gap-3 rounded-xl bg-[#F8F8F6] px-3.5 py-2.5 text-xs sm:flex">
                    <span className="min-w-0 font-medium text-slate-600">{mod.snippetLabel}</span>
                    <span className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 font-mono font-bold ${badgeColor}`}>
                      {mod.snippetValue}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Link to Dedicated Full App Guide */}
          <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-blue-200/80 bg-white px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-slate-900">
                Ingin melihat penjelasan lengkap semua 20 layar &amp; alur Owner vs Kasir?
              </p>
              <p className="text-xs text-slate-600">
                Pelajari setiap menu mulai dari daftar akun, Scan Struk, kasbon, pindah saldo, hingga tutup shift.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenGuide}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1E40AF] sm:text-sm"
            >
              Buka Panduan Lengkap
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
