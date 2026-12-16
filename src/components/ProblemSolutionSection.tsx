import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Reveal, SPRING_SNAPPY } from './MotionPrimitives';

const COMPARISONS = [
  {
    aspect: 'Saat jam sibuk',
    before: 'Nota lupa ditulis di buku; malam hari saldo HP dan uang laci selisih, akhirnya harus nombok dari kantong sendiri.',
    after: 'Foto struk EDC atau share screenshot m-Banking; nominal, biaya bank, dan admin tercatat rapi dalam hitungan detik.',
  },
  {
    aspect: 'Kas tunai vs saldo bank',
    before: 'Modal tunai, saldo BRI/BCA, dan uang laba tercampur—omzet terasa ramai tapi uang bersihnya entah ke mana.',
    after: 'Tarik tunai dan transfer otomatis memisahkan Kas Fisik Laci, saldo masing-masing rekening, dan laba bersih nyata.',
  },
  {
    aspect: 'Tutup shift & kasbon',
    before: 'Lembur hitung kalkulator tiap tutup toko dan rugi karena lupa menagih catatan kasbon pelanggan yang terselip.',
    after: 'Tutup Shift langsung cek selisih Rp 0 dan buku kasbon mencatat cicilan per nama + tombol tagih ke WhatsApp.',
  },
];

export function ProblemSolutionSection() {
  const [mobileTab, setMobileTab] = useState<'after' | 'before'>('after');

  return (
    <section className="bg-white py-10 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Hitung-Hitungan Nyata di Konter
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:mt-2 sm:text-4xl">
              Sekali laci selisih Rp 50.000 jauh lebih mahal daripada Rp 100 per nota
            </h2>
          </div>
        </Reveal>

        {/* Mobile-only Switcher */}
        <div
          role="tablist"
          aria-label="Pilih perbandingan"
          className="mt-5 grid grid-cols-2 gap-1 rounded-xl border border-slate-200/80 bg-[#F8F8F6] p-1 lg:hidden"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'after'}
            onClick={() => setMobileTab('after')}
            className={`relative min-w-0 rounded-lg px-2 py-2.5 text-center text-xs leading-snug font-bold transition-colors sm:whitespace-nowrap ${
              mobileTab === 'after' ? 'text-white' : 'text-slate-600'
            }`}
          >
            {mobileTab === 'after' && (
              <motion.span
                layoutId="comparison-mobile-pill"
                transition={SPRING_SNAPPY}
                className="absolute inset-0 rounded-lg bg-[#1D4ED8]"
              />
            )}
            <span className="relative z-10">Pakai Agen Cerdas</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'before'}
            onClick={() => setMobileTab('before')}
            className={`relative min-w-0 rounded-lg px-2 py-2.5 text-center text-xs leading-snug font-bold transition-colors sm:whitespace-nowrap ${
              mobileTab === 'before' ? 'text-white' : 'text-slate-600'
            }`}
          >
            {mobileTab === 'before' && (
              <motion.span
                layoutId="comparison-mobile-pill"
                transition={SPRING_SNAPPY}
                className="absolute inset-0 rounded-lg bg-slate-900"
              />
            )}
            <span className="relative z-10">Cara Lama (Manual)</span>
          </button>
        </div>

        <Reveal delay={0.05}>
          <div className="mt-4 grid gap-6 sm:mt-10 lg:grid-cols-2">
            {/* Before Column */}
            <div
              className={`${
                mobileTab === 'before' ? 'block' : 'hidden'
              } rounded-2xl border border-rose-200/70 bg-[#FFF8F6] p-5 sm:p-8 lg:block`}
            >
              <div className="flex items-center gap-2">
                <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                  Cara Lama (Buku Tulis &amp; Hitung Manual)
                </h3>
              </div>
              <dl className="mt-4 space-y-4 divide-y divide-rose-200/60 sm:mt-6 sm:space-y-5">
                {COMPARISONS.map((item) => (
                  <div key={item.aspect} className="pt-3.5 first:pt-0 sm:pt-4">
                    <dt className="text-xs font-bold tracking-wide text-rose-700/80 uppercase">
                      {item.aspect}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-600 sm:mt-1.5">
                      {item.before}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* After Column */}
            <div
              className={`${
                mobileTab === 'after' ? 'block' : 'hidden'
              } shadow-editorial rounded-2xl border border-blue-200 bg-gradient-to-b from-[#F3F8FF] to-white p-5 sm:p-8 lg:block`}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#059669]" />
                <h3 className="text-base font-extrabold text-[#1D4ED8] sm:text-lg">
                  Pakai Agen Cerdas
                </h3>
              </div>
              <dl className="mt-4 space-y-4 divide-y divide-blue-100 sm:mt-6 sm:space-y-5">
                {COMPARISONS.map((item) => (
                  <div key={item.aspect} className="pt-3.5 first:pt-0 sm:pt-4">
                    <dt className="text-xs font-bold tracking-wide text-[#1D4ED8] uppercase">
                      {item.aspect}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed font-medium text-slate-800 sm:mt-1.5">
                      {item.after}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
