import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EASE_OUT_EXPO, Reveal, SPRING_SNAPPY } from './MotionPrimitives';

interface AppScreenItem {
  id: string;
  shortLabel: string;
  title: string;
  description: string;
  highlights: string[];
  src: string;
  alt: string;
}

const APP_SCREENS: AppScreenItem[] = [
  {
    id: 'splash',
    shortLabel: 'Pembuka',
    title: 'Pembukuan Cerdas. Kasir Pintar.',
    description:
      'Tampilan awal yang ringan dan ramah untuk operasional harian agen BRILink, konter pulsa, dan loket PPOB sambil menyiapkan data toko & laci kas.',
    highlights: ['Sinkron Otomatis Saat Dibuka', 'Siap Pakai di HP Android'],
    src: '/images/app/app-splash.png',
    alt: 'Layar pembuka aplikasi Pembukuan Cerdas Kasir Pintar',
  },
  {
    id: 'keamanan',
    shortLabel: 'Keamanan',
    title: 'Aturan Keamanan & Anti-Pemalsuan Struk',
    description:
      'Aplikasi dilengkapi persetujuan penggunaan resmi: setiap struk cetak menyertakan tanda "Salinan/Reprint" dan Kode Identifikasi Perangkat demi keamanan.',
    highlights: ['Tanda Salinan/Reprint di Struk', 'Kode Identifikasi Perangkat'],
    src: '/images/app/app-keamanan.jpg',
    alt: 'Dialog aturan keamanan dan anti-pemalsuan aplikasi Agen Cerdas',
  },
  {
    id: 'dashboard',
    shortLabel: 'Beranda',
    title: 'Beranda Owner & Pantau Cabang',
    description:
      'Lihat Laba Bersih Hari Ini, sisa saldo token, filter cabang, serta riwayat Kirim Bank, Tarik Tunai, dan TopUp E-Wallet langsung dalam satu layar.',
    highlights: ['Multi-Cabang & Sinkronisasi Cloud', 'ID Perangkat & Cek Saldo Token'],
    src: '/images/app/app-dashboard.png',
    alt: 'Layar Beranda aplikasi Agen Cerdas',
  },
  {
    id: 'scan-ai',
    shortLabel: 'Scan Struk',
    title: 'Scan Struk Mesin Cerdas (Foto / Galeri / Manual)',
    description:
      'Jepret struk ATM/EDC, upload screenshot m-Banking, atau catat manual tanpa foto. Biaya 1x scan Rp 100 sudah termasuk bonus 1x cetak struk thermal.',
    highlights: ['Foto Langsung Kamera HP', 'Upload Galeri & Catat Manual'],
    src: '/images/app/app-scan-ai.png',
    alt: 'Layar Scan Struk Mesin Cerdas aplikasi Agen Cerdas',
  },
  {
    id: 'laporan',
    shortLabel: 'Laporan',
    title: 'Laporan Finansial, Ekspor PDF/Excel & Kasbon',
    description:
      'Ringkasan Total Laba Bersih, Omzet, Kas Laci, dan Saldo Bank berdasarkan rentang waktu, cabang, atau kasir, lengkap dengan menu Kasbon & Piutang.',
    highlights: ['Ekspor PDF & Excel 1-Klik', 'Laporan Kasbon & Jatuh Tempo'],
    src: '/images/app/app-laporan.jpg',
    alt: 'Layar Laporan Finansial dan Kasbon aplikasi Agen Cerdas',
  },
];

export function AppGallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeScreen = APP_SCREENS[activeIndex];

  const selectIndex = (nextIdx: number) => {
    setDirection(nextIdx >= activeIndex ? 1 : -1);
    setActiveIndex(nextIdx);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? APP_SCREENS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === APP_SCREENS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-white py-10 sm:py-16">
      <div id="tampilan" className="promo-container scroll-mt-24">
        <Reveal>
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy & Desktop 5-Screen Selector */}
            <div className="min-w-0 lg:col-span-6">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Tampilan Asli Aplikasi
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:mt-2 sm:text-3xl">
                Lihat langsung layar aplikasi di HP Android
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Bukan gambar ilustrasi. Ini layar asli yang langsung Anda pakai di meja konter agar uang laci cocok Rp 0 setiap malam.
              </p>

              {/* Mobile Wrapped Tab Pills (< lg) */}
              <div
                role="tablist"
                aria-label="Pilih tampilan layar aplikasi"
                className="mt-4 flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-[#F8F8F6] p-1.5 lg:hidden"
              >
                {APP_SCREENS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => selectIndex(idx)}
                      className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active ? 'text-white' : 'bg-white/80 text-slate-600 hover:bg-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="gallery-mobile-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-lg bg-[#1D4ED8] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{item.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Vertical Selector List (lg+) */}
              <div className="mt-6 hidden space-y-2 lg:block">
                {APP_SCREENS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      onClick={() => selectIndex(idx)}
                      className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                        active
                          ? 'border-blue-200 bg-[#EFF4FB]/75 shadow-xs'
                          : 'border-slate-200/80 bg-white hover:bg-[#F8F8F6]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-sm font-extrabold ${
                            active ? 'text-[#1D4ED8]' : 'text-slate-900'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-400">
                          0{idx + 1}
                        </span>
                      </div>
                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                            className="overflow-hidden pt-1.5 text-xs leading-relaxed text-slate-600"
                          >
                            {item.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Right Centered Real Screenshot Stage */}
            <div className="min-w-0 lg:col-span-6">
              <div className="w-full min-w-0 rounded-3xl border border-slate-200/80 bg-[#F3F5F8] p-4 sm:p-7">
                <div className="flex items-center justify-between gap-2 pb-3 sm:pb-4">
                  <span className="font-mono text-xs font-semibold text-slate-500">
                    {activeIndex + 1} / {APP_SCREENS.length} · {activeScreen.shortLabel}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={handlePrev}
                      aria-label="Layar sebelumnya"
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={handleNext}
                      aria-label="Layar berikutnya"
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>

                <div className="overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.figure
                      key={activeScreen.id}
                      initial={{ opacity: 0, x: direction * 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -20 }}
                      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                      className="mx-auto max-w-[240px] overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-editorial sm:max-w-[275px] xl:max-w-[310px] 2xl:max-w-[340px]"
                    >
                      <img
                        src={activeScreen.src}
                        alt={activeScreen.alt}
                        loading="lazy"
                        className="block h-auto w-full"
                      />
                    </motion.figure>
                  </AnimatePresence>
                </div>

                {/* Caption below screenshot */}
                <div className="mt-4 rounded-2xl border border-slate-200/80 bg-white p-3.5 sm:p-4">
                  <h3 className="text-sm font-extrabold text-slate-900">
                    {activeScreen.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 lg:hidden">
                    {activeScreen.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {activeScreen.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-[#F8F8F6] px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
