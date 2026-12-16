import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Download,
  Info,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  isPlaceholderApkUrl,
  PROMO_CONFIG,
} from '../config/promoConfig';
import {
  deriveApkFileName,
  FALLBACK_RELEASE,
  parseChangelogLines,
  type WebAppRelease,
} from '../services/releasesService';
import { SPRING_SMOOTH } from './MotionPrimitives';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  latestRelease?: WebAppRelease;
}

export function DownloadModal({
  isOpen,
  onClose,
  latestRelease,
}: DownloadModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const release = latestRelease ?? FALLBACK_RELEASE;
  const versionLabel = `v${release.versionName}`;
  const apkUrl = release.apkUrl || PROMO_CONFIG.apkDownloadUrl;
  const apkFileName = deriveApkFileName(release);
  const changelogPreview = parseChangelogLines(release.changelog).slice(0, 4);
  const isPlaceholder = isPlaceholderApkUrl(apkUrl);
  const waSendApkUrl = buildWhatsAppUrl(
    `Halo Admin ${PROMO_CONFIG.appName}, mohon kirimkan file APK versi terbaru (${versionLabel}) ke WhatsApp saya.`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={SPRING_SMOOTH}
            className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela download"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-mark.png"
                alt={`Logo ${PROMO_CONFIG.appName}`}
                className="h-9 w-9 shrink-0 rounded-xl border border-slate-200 bg-white object-contain p-0.5 shadow-2xs"
              />
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#1D4ED8]">
                <Smartphone className="h-3.5 w-3.5" />
                Android APK · {versionLabel} (Build {release.buildNumber})
              </div>
            </div>

            <h3
              id="download-modal-title"
              className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl"
            >
              Download {PROMO_CONFIG.appName}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Ukuran {PROMO_CONFIG.apkSize} · Minimal {PROMO_CONFIG.minAndroid} · Langsung dapat{' '}
              <strong className="text-slate-900">
                {PROMO_CONFIG.freeScanQuota}x Token Scan Struk Gratis
              </strong>
              .
            </p>

            {changelogPreview.length > 0 && (
              <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/50 p-3.5 text-xs text-slate-700">
                <p className="font-bold text-[#1D4ED8]">
                  Pembaruan {versionLabel}:
                </p>
                <ul className="mt-1.5 space-y-1">
                  {changelogPreview.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-4 space-y-2.5 rounded-xl border border-slate-200/80 bg-[#F8F8F6] p-4 text-xs text-slate-600 sm:text-sm">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                <span>1. Tekan tombol Download File APK atau minta file langsung via WhatsApp Admin.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                <span>2. Buka file APK dari notifikasi browser atau folder Download di HP Anda.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                <span>
                  3. Izinkan <em>Install Unknown Apps</em> bila diminta sistem Android, lalu klik Install.
                </span>
              </div>
            </div>

            {isPlaceholder && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  <strong>Catatan Pengelola Web:</strong> Link APK saat ini memakai path contoh (
                  <code className="font-mono">{PROMO_CONFIG.apkDownloadUrl}</code>). Taruh file APK di{' '}
                  <code className="font-mono">public/downloads/</code> atau ganti URL di{' '}
                  <code className="font-mono">src/config/promoConfig.ts</code>.
                </span>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2.5">
              <motion.a
                whileTap={{ scale: 0.98 }}
                href={apkUrl}
                download={apkFileName}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#1D4ED8] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1E40AF]"
              >
                <Download className="h-4 w-4" />
                Download File APK ({versionLabel})
              </motion.a>

              <motion.a
                whileTap={{ scale: 0.98 }}
                href={waSendApkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                <MessageCircle className="h-4 w-4 text-[#059669]" />
                Kirim File APK via WhatsApp Admin
              </motion.a>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
              Gratis Rp 0 · Tanpa kartu kredit · Bebas iklan · Data aman di cloud
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
