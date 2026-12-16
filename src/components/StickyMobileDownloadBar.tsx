import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Download } from 'lucide-react';
import { PROMO_CONFIG } from '../config/promoConfig';
import type { WebAppRelease } from '../services/releasesService';
import { SPRING_SMOOTH, SPRING_SNAPPY } from './MotionPrimitives';

interface StickyMobileDownloadBarProps {
  latestRelease: WebAppRelease;
  isModalOpen: boolean;
  onOpenDownload: () => void;
}

export function StickyMobileDownloadBar({
  latestRelease,
  isModalOpen,
  onOpenDownload,
}: StickyMobileDownloadBarProps) {
  const { scrollY } = useScroll();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > 420;
    if (shouldShow !== scrolledPastHero) {
      setScrolledPastHero(shouldShow);
    }
  });

  const visible = scrolledPastHero && !isModalOpen;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={SPRING_SMOOTH}
          className="fixed right-3 bottom-3 left-3 z-40 md:hidden"
        >
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src="/images/logo-mark.png"
                alt={`Logo ${PROMO_CONFIG.appName}`}
                className="h-9 w-9 shrink-0 rounded-xl border border-slate-200/80 bg-white object-contain p-0.5"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold text-slate-900">
                  {PROMO_CONFIG.appName}
                </p>
                <p className="truncate text-[11px] font-medium text-slate-500">
                  v{latestRelease.versionName} · {PROMO_CONFIG.apkSize} · Gratis
                </p>
              </div>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SNAPPY}
              onClick={onOpenDownload}
              className="btn-shimmer inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#1E40AF]"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
