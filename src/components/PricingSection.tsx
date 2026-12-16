import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Download, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, PROMO_CONFIG } from '../config/promoConfig';
import { Reveal, SPRING_SNAPPY } from './MotionPrimitives';

interface PricingSectionProps {
  onOpenDownload: () => void;
}

export function PricingSection({ onOpenDownload }: PricingSectionProps) {
  const [mobileTier, setMobileTier] = useState<'free' | '10rb' | '20rb' | 'custom'>('20rb');

  return (
    <section className="bg-[#FAF8F5] py-10 sm:py-24">
      <div id="harga" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Harga Super Ringan · Tanpa Langganan
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:mt-2 sm:text-4xl">
              Lebih murah dari uang parkir. Cuma Rp 100 per nota.
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:mt-3 sm:text-base">
              Dari 1 transaksi tarik tunai atau transfer, agen biasa untung admin Rp 5.000–Rp 15.000. Di sini biaya Scan Struk{' '}
              <strong className="text-slate-900">cuma Rp 100 saja</strong>—tanpa tagihan bulanan, tidak hangus kalau konter libur, dan catat manual tetap Rp 0.
            </p>
          </div>
        </Reveal>

        {/* Symmetrical 2x2 / 4-col Bonus Grid */}
        <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-4 sm:mt-6 sm:p-5">
          <p className="text-xs font-extrabold text-slate-800 sm:text-sm">
            Bayar Rp 100 untuk Scan Struk, gratis 4 fitur pendukung:
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: 'Cetak Thermal' },
              { label: 'Memori Harga AI' },
              { label: 'Backup Cloud' },
              { label: 'Ekspor PDF/Excel' },
            ].map((bonus) => (
              <div
                key={bonus.label}
                className="flex flex-col justify-between gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50/60 px-3 py-2.5"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-950">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#059669]" />
                  <span className="leading-snug">{bonus.label}</span>
                </div>
                <span className="inline-flex self-start rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-extrabold text-[#059669] shadow-2xs">
                  Rp 0
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile-only 4-Tab Package Selector */}
        <div
          role="tablist"
          aria-label="Pilih paket saldo token"
          className="mt-5 grid grid-cols-4 gap-1 rounded-xl border border-slate-200/80 bg-white p-1 md:hidden"
        >
          {(
            [
              { id: 'free', label: 'Gratis' },
              { id: '10rb', label: '10rb' },
              { id: '20rb', label: '20rb ★' },
              { id: 'custom', label: 'Custom' },
            ] as const
          ).map((tab) => {
            const active = mobileTier === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileTier(tab.id)}
                className={`relative whitespace-nowrap rounded-lg py-2 text-xs font-bold transition-colors ${
                  active ? 'text-white' : 'text-slate-600'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pricing-mobile-tier"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-lg bg-[#1D4ED8]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 4 Elevated White Cards */}
        <Reveal delay={0.05}>
          <div className="mt-4 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Tier 1: Free */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={SPRING_SNAPPY}
              className={`${
                mobileTier === 'free' ? 'flex' : 'hidden'
              } min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow hover:shadow-md sm:p-6 md:flex`}
            >
              <div>
                  <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">Coba Gratis</span>
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#059669]">
                    Nol Risiko
                  </span>
                </div>

                <div className="mt-3.5 flex items-baseline gap-1.5 sm:mt-4">
                  <span className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums xl:text-3xl">
                    Rp 0
                  </span>
                  <span className="text-xs text-slate-500">dapat 10 token awal</span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3">
                  Tes langsung di meja konter Anda hari ini. Tidak cocok? Anda tidak rugi sepeser pun.
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 sm:mt-6 sm:space-y-2.5 sm:pt-5">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Langsung dapat 10x Scan Struk + 10x Cetak Struk gratis</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Catat manual, buku kasbon &amp; tutup shift tetap gratis</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Data aman di Cloud + ekspor PDF/Excel</span>
                  </li>
                </ul>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onOpenDownload}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 sm:mt-8"
              >
                <Download className="h-4 w-4" />
                Coba Gratis (Rp 0)
              </motion.button>
            </motion.div>

            {/* Tier 2: Rp 10.000 */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={SPRING_SNAPPY}
              className={`${
                mobileTier === '10rb' ? 'flex' : 'hidden'
              } min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow hover:shadow-md sm:p-6 md:flex`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">Isi Saldo 10rb</span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700">
                    100 Token
                  </span>
                </div>

                <div className="mt-3.5 flex items-baseline gap-1.5 sm:mt-4">
                  <span className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums xl:text-3xl">
                    Rp 10.000
                  </span>
                  <span className="font-mono text-xs text-slate-500">Rp 100 / nota</span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3">
                  Modal seharga 1 gelas es teh untuk merapikan 100 transaksi lengkap dengan cetak struknya.
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 sm:mt-6 sm:space-y-2.5 sm:pt-5">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>100x Scan Struk (cuma Rp 100 / nota)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Sudah termasuk bonus 100x cetak struk thermal gratis</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Saldo awet terus, tidak pernah hangus bulanan</span>
                  </li>
                </ul>
              </div>

              <motion.a
                whileTap={{ scale: 0.97 }}
                href={buildWhatsAppUrl(
                  `Halo Admin ${PROMO_CONFIG.appName}, saya ingin order Paket Isi Saldo Rp 10.000 (100 Token Scan Struk + Bonus Cetak).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 sm:mt-8"
              >
                <MessageCircle className="h-4 w-4 text-[#059669]" />
                Order 10rb via WA
              </motion.a>
            </motion.div>

            {/* Tier 3: Rp 20.000 */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={SPRING_SNAPPY}
              className={`${
                mobileTier === '20rb' ? 'flex' : 'hidden'
              } shadow-editorial relative min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-blue-200 bg-white p-5 transition-shadow hover:shadow-xl sm:p-6 md:flex`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-[#1D4ED8]"
              />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1D4ED8] uppercase">Isi Saldo 20rb</span>
                  <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8]">
                    Paling Laris
                  </span>
                </div>

                <div className="mt-3.5 flex items-baseline gap-1.5 sm:mt-4">
                  <span className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums xl:text-3xl">
                    Rp 20.000
                  </span>
                  <span className="font-mono text-xs text-slate-500">200 Token</span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3">
                  Cukup 20 ribu — 200 nota selesai otomatis plus cetak struk berlogo konter sendiri.
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 sm:mt-6 sm:space-y-2.5 sm:pt-5">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>200x Scan Struk (cuma Rp 100 / nota)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Sudah termasuk bonus 200x cetak struk berlogo toko</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Prioritas dibantu setting printer Bluetooth &amp; multi-kasir via WA</span>
                  </li>
                </ul>
              </div>

              <motion.a
                whileTap={{ scale: 0.97 }}
                href={buildWhatsAppUrl(
                  `Halo Admin ${PROMO_CONFIG.appName}, saya ingin order Paket Isi Saldo Rp 20.000 (200 Token Scan Struk + Bonus Cetak).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#1D4ED8] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] sm:mt-8"
              >
                <MessageCircle className="h-4 w-4" />
                Order 20rb via WA
              </motion.a>
            </motion.div>

            {/* Tier 4: Paket Custom */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={SPRING_SNAPPY}
              className={`${
                mobileTier === 'custom' ? 'flex' : 'hidden'
              } min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow hover:shadow-md sm:p-6 md:flex`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">Paket Custom</span>
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white">
                    Multi-Cabang
                  </span>
                </div>

                <div className="mt-3.5 flex items-baseline gap-1.5 sm:mt-4">
                  <span className="font-mono text-2xl font-extrabold text-slate-900 xl:text-3xl">
                    Fleksibel
                  </span>
                  <span className="text-xs text-slate-500">sesuai kebutuhan</span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3">
                  Cocok untuk agen bertransaksi tinggi, banyak cabang/HP kasir, atau ingin atur kuota sendiri.
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 sm:mt-6 sm:space-y-2.5 sm:pt-5">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Bebas pilih nominal token besar atau Akses Unlimited</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Tambah slot cabang &amp; perangkat HP kasir sesuai kebutuhan tim</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                    <span>Bantuan setup printer thermal, tabel tarif &amp; konsultasi langsung</span>
                  </li>
                </ul>
              </div>

              <motion.a
                whileTap={{ scale: 0.97 }}
                href={buildWhatsAppUrl(
                  `Halo Admin ${PROMO_CONFIG.appName}, saya ingin konsultasi Paket Custom (kuota khusus / unlimited / multi-cabang).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-900 bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:mt-8"
              >
                <MessageCircle className="h-4 w-4" />
                Tanya Custom via WA
              </motion.a>
            </motion.div>
          </div>
        </Reveal>

        {/* Zero-Risk & Referral Notice */}
        <div className="mt-5 flex flex-col justify-between gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 sm:mt-8 sm:flex-row sm:items-center sm:px-6 sm:py-4">
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            <strong className="text-slate-900">Tanpa tagihan bulanan &amp; tanpa autodebet:</strong> saldo hanya berkurang Rp 100 saat ada pelanggan transaksi (saat Anda sudah untung admin). Konter libur? Saldo utuh 100%. Punya Kode Teman atau butuh Akses Unlimited Cabang?
          </p>
          <a
            href={buildWhatsAppUrl(
              `Halo Admin ${PROMO_CONFIG.appName}, saya ingin tanya soal Akses Unlimited atau penambahan cabang.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#1D4ED8] hover:underline sm:text-sm"
          >
            Tanya Paket Unlimited via WA
          </a>
        </div>
      </div>
    </section>
  );
}
