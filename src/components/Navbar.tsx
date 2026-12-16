import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Menu, MessageCircle, X } from 'lucide-react';
import type { ActiveView } from '../App';
import { buildWhatsAppUrl, PROMO_CONFIG } from '../config/promoConfig';
import { EASE_OUT_EXPO, ScrollProgressBar } from './MotionPrimitives';

interface NavbarProps {
  activeView: ActiveView;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateGuide: () => void;
  onOpenDownload: () => void;
}

const HOME_NAV_LINKS = [
  { id: 'demo', label: 'Simulasi' },
  { id: 'tampilan', label: 'Tampilan' },
  { id: 'fitur', label: 'Fitur' },
  { id: 'harga', label: 'Harga' },
  { id: 'pembaruan', label: 'Pembaruan' },
  { id: 'faq', label: 'FAQ' },
];

export function Navbar({
  activeView,
  onNavigateHome,
  onNavigateGuide,
  onOpenDownload,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const waUrl = buildWhatsAppUrl(
    `Halo Admin ${PROMO_CONFIG.appName}, saya ingin bertanya soal aplikasi pembukuan untuk konter/BRILink saya.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Clean Brand Lockup */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap text-slate-900"
        >
          <img
            src="/images/logo-mark.png"
            alt={`Logo ${PROMO_CONFIG.appName}`}
            className="h-8 w-8 rounded-lg border border-slate-200/80 bg-white object-contain p-0.5 shadow-2xs"
          />
          <span className="text-sm font-extrabold tracking-tight sm:text-[15px]">
            {PROMO_CONFIG.appName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-6 md:flex">
          {HOME_NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome(item.id);
              }}
              className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#panduan"
            onClick={(e) => {
              e.preventDefault();
              onNavigateGuide();
            }}
            className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-sm font-semibold transition-colors ${
              activeView === 'guide'
                ? 'bg-blue-50 text-[#1D4ED8]'
                : 'text-slate-600 hover:text-[#1D4ED8]'
            }`}
          >
            Panduan
          </a>
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <MessageCircle className="h-4 w-4 text-[#059669]" />
            Chat WA
          </a>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenDownload}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1E40AF]"
          >
            <Download className="h-4 w-4" />
            Download APK
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      {/* Scroll Progress Hairline */}
      <ScrollProgressBar />

      {/* Animated Mobile Dropdown */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-slate-200/80 bg-white md:hidden"
          >
            <div className="px-4 py-4">
              <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
                {HOME_NAV_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      onNavigateHome(item.id);
                    }}
                    className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#panduan"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onNavigateGuide();
                  }}
                  className={`rounded-xl px-3 py-2.5 text-sm font-bold ${
                    activeView === 'guide'
                      ? 'bg-blue-50 text-[#1D4ED8]'
                      : 'text-[#1D4ED8] hover:bg-blue-50/70'
                  }`}
                >
                  Panduan Lengkap Semua Layar
                </a>
              </nav>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800"
                >
                  <MessageCircle className="h-4 w-4 text-[#059669]" />
                  Chat WA
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDownload();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Download APK
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
