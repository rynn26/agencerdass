import { motion } from 'motion/react';
import { Download, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, PROMO_CONFIG } from '../config/promoConfig';
import { Reveal } from './MotionPrimitives';

interface FinalCtaSectionProps {
  onOpenDownload: () => void;
}

export function FinalCtaSection({ onOpenDownload }: FinalCtaSectionProps) {
  const waUrl = buildWhatsAppUrl(
    `Halo Admin ${PROMO_CONFIG.appName}, saya siap coba aplikasinya dan ingin dibantu setup awal.`
  );

  return (
    <section className="bg-white pb-10 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl bg-[#0F172A] px-5 py-8 text-white sm:px-12 sm:py-16">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Cukup foto struk nota, pembukuan konter beres otomatis.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Ambil 10x Scan Struk + cetak struk thermal Rp 0 sekarang. Tidak perlu ngetik manual dan tidak perlu nombok gara-gara lupa catat. Kalau cocok, isi saldo mulai Rp 10.000 saja.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenDownload}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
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
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#047857]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat WhatsApp Admin
                </motion.a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
