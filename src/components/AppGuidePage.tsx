import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Download,
  Eye,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, PROMO_CONFIG } from '../config/promoConfig';
import {
  APP_SCREENS_CATALOG,
  AppScreenGuide,
  BOTTOM_NAV_COMPARISON,
  CASHIER_WORKFLOW_STEPS,
  GUIDE_CATEGORIES,
  OWNER_WORKFLOW_STEPS,
  ScreenCategory,
} from '../data/appGuideData';
import { SPRING_SMOOTH, SPRING_SNAPPY } from './MotionPrimitives';

interface AppGuidePageProps {
  onBack: () => void;
  onOpenDownload: () => void;
}

export function AppGuidePage({ onBack, onOpenDownload }: AppGuidePageProps) {
  const [workflowRole, setWorkflowRole] = useState<'owner' | 'kasir'>('owner');
  const [selectedCategory, setSelectedCategory] = useState<ScreenCategory>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedScreenId, setExpandedScreenId] = useState<string | null>('splash');
  const [previewScreen, setPreviewScreen] = useState<AppScreenGuide | null>(null);

  const waUrl = buildWhatsAppUrl(
    `Halo Admin ${PROMO_CONFIG.appName}, saya sudah baca panduan aplikasinya dan ingin bertanya/setup untuk konter saya.`
  );

  const activeWorkflow =
    workflowRole === 'owner' ? OWNER_WORKFLOW_STEPS : CASHIER_WORKFLOW_STEPS;

  const filteredScreens = APP_SCREENS_CATALOG.filter((item) => {
    const matchesCategory =
      selectedCategory === 'semua' ? true : item.category === selectedCategory;
    if (!matchesCategory) return false;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;

    return (
      item.name.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.details.some((d) => d.toLowerCase().includes(q)) ||
      item.accessRole.toLowerCase().includes(q)
    );
  });

  return (
    <main className="bg-[#FAF8F5] pb-24 sm:pb-24">
      {/* Top Guide Hero */}
      <section className="border-b border-slate-200/80 bg-white pt-6 pb-8 sm:pt-10 sm:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8F8F6] px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </button>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wide text-[#1D4ED8] uppercase sm:text-sm">
                Dokumentasi Lengkap Produk
              </p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Panduan Semua Layar &amp; Alur Aplikasi
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Penjelasan lengkap alur penggunaan harian untuk Pemilik (Owner) dan Karyawan (Kasir), beserta fungsi detail seluruh 20 layar di dalam aplikasi Android {PROMO_CONFIG.appName}.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="rounded-xl border border-slate-200 bg-[#F8F8F6] px-3 py-1.5 font-mono text-xs font-semibold text-slate-700">
                20 Layar Aplikasi
              </span>
              <span className="rounded-xl border border-slate-200 bg-[#F8F8F6] px-3 py-1.5 font-mono text-xs font-semibold text-slate-700">
                Mode Owner &amp; Kasir
              </span>
              <span className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-semibold text-[#1D4ED8]">
                {PROMO_CONFIG.appVersion}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section A: End-to-End Workflow (Owner vs Kasir) */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Alur Operasional Harian dari Buka sampai Tutup Toko
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Pilih peran di bawah untuk melihat urutan langkah kerja dari awal hingga tutup shift.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Pilih peran alur kerja"
              className="grid w-full grid-cols-2 gap-1.5 rounded-xl border border-slate-200/80 bg-[#FAF8F5] p-1.5 sm:inline-flex sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={workflowRole === 'owner'}
                onClick={() => setWorkflowRole('owner')}
                className={`relative min-w-0 rounded-lg px-2.5 py-2.5 text-center text-xs leading-snug font-bold transition-colors sm:whitespace-nowrap sm:px-4 sm:py-2 sm:text-sm ${
                  workflowRole === 'owner' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {workflowRole === 'owner' && (
                  <motion.span
                    layoutId="guide-workflow-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-lg bg-[#1D4ED8]"
                  />
                )}
                <span className="relative z-10">
                  <span className="sm:hidden">Pemilik (Owner)</span>
                  <span className="hidden sm:inline">Alur Pemilik (Owner)</span>
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={workflowRole === 'kasir'}
                onClick={() => setWorkflowRole('kasir')}
                className={`relative min-w-0 rounded-lg px-2.5 py-2.5 text-center text-xs leading-snug font-bold transition-colors sm:whitespace-nowrap sm:px-4 sm:py-2 sm:text-sm ${
                  workflowRole === 'kasir' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {workflowRole === 'kasir' && (
                  <motion.span
                    layoutId="guide-workflow-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-lg bg-slate-900"
                  />
                )}
                <span className="relative z-10">
                  <span className="sm:hidden">Karyawan (Kasir)</span>
                  <span className="hidden sm:inline">Alur Karyawan (Kasir)</span>
                </span>
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            {activeWorkflow.map((stage) => (
              <article
                key={stage.step}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8F8F6] p-4 sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#1D4ED8] font-mono text-xs font-bold text-white">
                      {stage.step}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-slate-400 uppercase">
                      {workflowRole === 'owner' ? 'Owner' : 'Kasir'}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold text-slate-900 sm:text-base">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3">
                  {stage.screensUsed.map((scr) => (
                    <span
                      key={scr}
                      className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-slate-200/70"
                    >
                      {scr}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section B: Complete 20-Screen Catalog */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Katalog Lengkap 20 Layar Aplikasi
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Cari fitur atau pilih kategori layar untuk membaca detail fungsi, hak akses, dan hasil outputnya.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari layar (mis. kasbon, shift, printer)..."
              aria-label="Cari layar atau fitur aplikasi"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3.5 pl-10 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        {/* Category Tabs (wrapped cleanly on mobile, zero horizontal clipping) */}
        <div
          role="tablist"
          aria-label="Filter kategori layar aplikasi"
          className="mt-4 flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-white p-1.5 sm:inline-flex"
        >
          {GUIDE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-[#F8F8F6] text-slate-600 hover:bg-slate-100 hover:text-slate-900 sm:bg-transparent'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {filteredScreens.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm font-bold text-slate-900">
              Tidak ditemukan layar yang cocok dengan &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('semua');
              }}
              className="mt-3 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white"
            >
              Tampilkan Semua 20 Layar
            </button>
          </div>
        ) : (
          <div className="mt-5 grid gap-3 sm:gap-5 md:grid-cols-2">
            {filteredScreens.map((screen) => {
              const isExpanded = expandedScreenId === screen.id;
              const roleBadgeStyle =
                screen.accessRole === 'Khusus Owner'
                  ? 'bg-blue-50 text-[#1D4ED8]'
                  : screen.accessRole === 'Khusus Kasir'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-emerald-50 text-[#059669]';

              return (
                <article
                  key={screen.id}
                  className="min-w-0 flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6"
                >
                  <div>
                    {/* Mobile Accordion Trigger (< md) */}
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedScreenId(isExpanded ? null : screen.id)
                      }
                      className="flex w-full items-start justify-between gap-3 text-left md:hidden"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-slate-400">
                            #{screen.number}
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${roleBadgeStyle}`}
                          >
                            {screen.accessRole}
                          </span>
                        </div>
                        <h3 className="mt-1 text-sm font-extrabold text-slate-900">
                          {screen.name}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isExpanded ? 'rotate-180 text-[#1D4ED8]' : ''
                        }`}
                      />
                    </button>

                    {/* Desktop Header (md+) */}
                    <div className="hidden md:block">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-slate-400">
                          LAYAR #{screen.number}
                        </span>
                        <span
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${roleBadgeStyle}`}
                        >
                          {screen.accessRole}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-base font-extrabold text-slate-900 sm:text-lg">
                        {screen.name}
                      </h3>
                    </div>

                    {/* Expandable Details on mobile, always visible on md+ */}
                    <div className={`${isExpanded ? 'block' : 'hidden'} md:block`}>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {screen.summary}
                      </p>

                      <ul className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                        {screen.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8F8F6] px-3.5 py-2.5 text-xs">
                        <span className="font-medium text-slate-600">
                          <strong className="text-slate-800">Hasil:</strong>{' '}
                          {screen.outputNote}
                        </span>
                        {screen.screenshotSrc && (
                          <button
                            type="button"
                            onClick={() => setPreviewScreen(screen)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8] border border-blue-200 hover:bg-blue-50"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Lihat Screenshot
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Section C: Bottom Navigation Comparison (Owner vs Kasir) */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-8">
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Perbedaan 5 Menu Bawah: Mode Owner vs Mode Kasir
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Menu navigasi bawah aplikasi otomatis menyesuaikan siapa yang login demi menjaga keamanan data laba konter.
          </p>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-blue-200/80 bg-[#EFF4FB]/60 p-4 sm:p-5">
              <p className="text-sm font-extrabold text-[#1D4ED8]">
                Mode Pemilik (Owner)
              </p>
              <ul className="mt-3 space-y-2.5 text-xs sm:text-sm">
                {BOTTOM_NAV_COMPARISON.ownerTabs.map((t) => (
                  <li key={t.tab} className="rounded-xl bg-white px-3.5 py-2.5">
                    <span className="font-bold text-slate-900">{t.tab}</span>
                    <span className="mt-0.5 block text-xs text-slate-600">
                      {t.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8F8F6] p-4 sm:p-5">
              <p className="text-sm font-extrabold text-slate-900">
                Mode Karyawan (Kasir Terkunci Cabang)
              </p>
              <ul className="mt-3 space-y-2.5 text-xs sm:text-sm">
                {BOTTOM_NAV_COMPARISON.cashierTabs.map((t) => (
                  <li key={t.tab} className="rounded-xl bg-white px-3.5 py-2.5">
                    <span className="font-bold text-slate-900">{t.tab}</span>
                    <span className="mt-0.5 block text-xs text-slate-600">
                      {t.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Bottom Action CTA */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#0F172A] px-6 py-9 text-white sm:flex-row sm:items-center sm:px-10 sm:py-12">
          <div className="max-w-xl">
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Siap mencoba langsung seluruh alurnya di HP konter Anda?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Gratis 10x Scan Struk + cetak thermal tanpa langganan bulanan. Butuh dibantu setup cabang atau printer Bluetooth? Hubungi Admin lewat WhatsApp.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:shrink-0">
            <button
              type="button"
              onClick={onOpenDownload}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100"
            >
              <Download className="h-4 w-4" />
              Download APK Gratis
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#059669] px-5 py-3 text-sm font-bold text-white hover:bg-[#047857]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat WhatsApp Admin
            </a>
          </div>
        </div>
      </section>

      {/* Real Screenshot Lightbox Preview Modal */}
      <AnimatePresence>
        {previewScreen && previewScreen.screenshotSrc && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Screenshot ${previewScreen.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setPreviewScreen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={SPRING_SMOOTH}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewScreen(null)}
                aria-label="Tutup preview screenshot"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] font-bold text-[#1D4ED8]">
                LAYAR #{previewScreen.number}
              </p>
              <h3 className="mt-1 pr-8 text-base font-extrabold text-slate-900">
                {previewScreen.name}
              </h3>

              <figure className="mx-auto mt-4 max-w-[260px] overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-editorial">
                <img
                  src={previewScreen.screenshotSrc}
                  alt={previewScreen.name}
                  className="block h-auto w-full"
                />
              </figure>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
