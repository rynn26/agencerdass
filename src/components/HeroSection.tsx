import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Download, MessageCircle, Printer, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl, PROMO_CONFIG } from '../config/promoConfig';
import { EASE_OUT_EXPO, SPRING_SNAPPY } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenDownload: () => void;
  latestVersionLabel?: string;
}

type HeroScreenKey = 'dashboard' | 'scan' | 'laporan';

const HERO_SCREENS: {
  key: HeroScreenKey;
  label: string;
  src: string;
  alt: string;
}[] = [
  {
    key: 'dashboard',
    label: 'Beranda',
    src: '/images/app/app-dashboard.png',
    alt: 'Tampilan beranda aplikasi Agen Cerdas menampilkan Laba Bersih Hari Ini, Saldo, dan filter transaksi',
  },
  {
    key: 'scan',
    label: 'Scan Struk',
    src: '/images/app/app-scan-ai.png',
    alt: 'Tampilan Scan Struk Mesin Cerdas Agen Cerdas untuk foto langsung struk EDC, upload galeri, atau catat manual',
  },
  {
    key: 'laporan',
    label: 'Laporan',
    src: '/images/app/app-laporan.jpg',
    alt: 'Tampilan Laporan Finansial menampilkan Total Laba Bersih, Omzet, Kas Laci, Saldo Bank, PDF/Excel, dan Kasbon',
  },
];

export function HeroSection({
  onOpenDownload,
  latestVersionLabel = PROMO_CONFIG.appVersion,
}: HeroSectionProps) {
  const [activeKey, setActiveKey] = useState<HeroScreenKey>('dashboard');

  const waUrl = buildWhatsAppUrl(
    `Halo Admin ${PROMO_CONFIG.appName}, saya ingin konsultasi & coba aplikasi untuk konter/BRILink saya.`
  );

  const activeScreen =
    HERO_SCREENS.find((item) => item.key === activeKey) ?? HERO_SCREENS[0];
  const sideScreens = HERO_SCREENS.filter((item) => item.key !== activeKey);

  return (
    <section className="bg-hero-aura pt-7 pb-10 sm:pt-14 sm:pb-20">
      <div className="mx-auto grid max-w-6xl items-center gap-7 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="min-w-0 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] shadow-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
            </span>
            <span>{latestVersionLabel} · Pencatatan Otomatis Konter &amp; BRILink</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-[2.75rem] sm:leading-[1.1]"
          >
            Foto struk nota, langsung tercatat otomatis. Cuma{' '}
            <span className="whitespace-nowrap text-[#1D4ED8]">Rp 100.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.11, ease: EASE_OUT_EXPO }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base"
          >
            Tidak perlu ngetik manual atau rugi puluhan ribu gara-gara lupa catat. Cukup jepret struk EDC/nota atau share bukti m-Banking—uang laci, saldo rekening, dan laba bersih langsung beres otomatis. Plus bonus cetak struk thermal gratis.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3"
          >
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              onClick={onOpenDownload}
              className="btn-shimmer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:from-[#1E40AF] hover:to-[#1D4ED8]"
            >
              <Download className="h-4 w-4" />
              Ambil 10x Scan Gratis (Rp 0)
            </motion.button>

            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:bg-slate-50"
            >
              <MessageCircle className="h-4 w-4 text-[#059669]" />
              Tanya via WhatsApp
            </motion.a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.19 }}
            className="mt-2.5 text-[11px] font-medium text-slate-500 sm:text-xs"
          >
            {PROMO_CONFIG.apkSize} · Install 1 menit · Tanpa kartu kredit · Catat manual &amp; kasbon Rp 0 selamanya
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-600 sm:mt-6 sm:gap-x-6 sm:gap-y-2.5 sm:pt-5 sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#059669]" />
              Download &amp; 10x Scan Struk: Rp 0
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#059669]" />
              Cetak Struk Thermal: Bonus Rp 0
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#059669]" />
              Tanpa Bulanan · Saldo Utuh Saat Libur
            </span>
          </motion.div>
        </div>

        {/* Right Real App Screenshot Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="relative min-w-0 lg:col-span-6"
        >
          <div className="relative rounded-3xl border border-blue-100/90 bg-[#EFF4FB] p-4 sm:p-6">
            {/* Subtle radial blue/emerald glow backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
            >
              <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-blue-300/30 blur-3xl" />
              <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-emerald-300/25 blur-3xl" />
            </div>

            {/* Floating animated status chip: Top-left */}
            <div
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute -top-4 -left-3 z-20 hidden items-center gap-2.5 rounded-2xl border border-emerald-200/90 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-sm sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-[#059669]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-slate-900">
                  Struk BRImo tercatat
                </p>
                <p className="text-[11px] font-extrabold text-[#059669]">
                  +Rp 5.000 laba bersih
                </p>
              </div>
            </div>

            {/* Floating animated status chip: Bottom-right */}
            <div
              aria-hidden="true"
              className="animate-float-slow-reverse pointer-events-none absolute -right-3 -bottom-4 z-20 hidden items-center gap-2.5 rounded-2xl border border-blue-200/90 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-sm sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
                <Printer className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-slate-900">
                  Kas &amp; Bank Sinkron
                </p>
                <p className="text-[11px] font-extrabold text-[#1D4ED8]">
                  Cetak Thermal Rp 0
                </p>
              </div>
            </div>
            {/* Mobile (< sm): Compact single crisp app screenshot + 3-tab switch */}
            <div className="overflow-hidden sm:hidden">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={activeScreen.key}
                  initial={{ opacity: 0, scale: 0.96, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="mx-auto max-w-[235px] overflow-hidden rounded-[24px] border border-slate-200/90 bg-white shadow-editorial"
                >
                  <img
                    src={activeScreen.src}
                    alt={activeScreen.alt}
                    fetchPriority="high"
                    className="block h-auto w-full"
                  />
                </motion.figure>
              </AnimatePresence>
            </div>

            {/* Desktop / Tablet (sm+): Staggered 3-screen composition */}
            <div className="hidden items-center justify-center gap-3 sm:flex">
              <motion.button
                type="button"
                whileHover={{ y: -4, opacity: 1 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
                onClick={() => setActiveKey(sideScreens[0].key)}
                aria-label={`Tampilkan layar ${sideScreens[0].label}`}
                className="w-[29%] shrink-0 overflow-hidden rounded-[20px] border border-slate-200/90 bg-white opacity-90 shadow-md"
              >
                <img
                  src={sideScreens[0].src}
                  alt={sideScreens[0].alt}
                  className="block h-auto w-full"
                />
              </motion.button>

              <div className="z-10 w-[41%] shrink-0 overflow-hidden rounded-[24px]">
                <AnimatePresence mode="wait">
                  <motion.figure
                    key={activeScreen.key}
                    initial={{ opacity: 0, scale: 0.96, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -4 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-editorial"
                  >
                    <img
                      src={activeScreen.src}
                      alt={activeScreen.alt}
                      fetchPriority="high"
                      className="block h-auto w-full"
                    />
                  </motion.figure>
                </AnimatePresence>
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -4, opacity: 1 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
                onClick={() => setActiveKey(sideScreens[1].key)}
                aria-label={`Tampilkan layar ${sideScreens[1].label}`}
                className="w-[29%] shrink-0 overflow-hidden rounded-[20px] border border-slate-200/90 bg-white opacity-90 shadow-md"
              >
                <img
                  src={sideScreens[1].src}
                  alt={sideScreens[1].alt}
                  className="block h-auto w-full"
                />
              </motion.button>
            </div>

            {/* Interactive Screen Selector Pills with sliding spring indicator */}
            <div className="mt-4 flex justify-center">
              <div
                role="tablist"
                aria-label="Pilih tampilan layar aplikasi"
                className="inline-flex gap-1 rounded-xl border border-slate-200/80 bg-white p-1 shadow-xs"
              >
                {HERO_SCREENS.map((item) => {
                  const active = item.key === activeKey;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveKey(item.key)}
                      className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-screen-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-lg bg-[#1D4ED8]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
