import { motion } from 'motion/react';
import { CheckCircle2, Download, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, PROMO_CONFIG } from '../config/promoConfig';
import { Reveal, SPRING_SNAPPY } from './MotionPrimitives';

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
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1536] via-[#13296B] to-[#1D4ED8] px-5 py-8 text-white shadow-xl sm:px-10 sm:py-14 lg:px-12">
            {/* Ambient Sky & Emerald Glow Orbs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold text-emerald-300 backdrop-blur-xs">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Siap pakai dalam 3 menit
                </span>

                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Cukup foto struk nota, pembukuan konter beres otomatis.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
                  Ambil 10x Scan Struk + cetak struk thermal Rp 0 sekarang. Tidak perlu ngetik manual dan tidak perlu nombok gara-gara lupa catat. Kalau cocok, isi saldo mulai Rp 10.000 saja.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_SNAPPY}
                    onClick={onOpenDownload}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0B1536] shadow-sm transition-colors hover:bg-blue-50"
                  >
                    <Download className="h-4 w-4 text-[#1D4ED8]" />
                    Ambil 10x Scan Gratis (Rp 0)
                  </motion.button>
                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_SNAPPY}
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#047857]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat WhatsApp Admin
                  </motion.a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-xs">
                  <img
                    src="/images/cta-konter-modern.png"
                    alt="Meja konter modern dengan HP Android, printer thermal Bluetooth, dan mesin EDC"
                    loading="lazy"
                    className="aspect-16/10 w-full rounded-xl object-cover"
                  />
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-[#0B1536]/80 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    <span className="whitespace-nowrap text-emerald-300">10x Scan Gratis</span>
                    <span className="whitespace-nowrap text-blue-200">Cetak Thermal Rp 0</span>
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
