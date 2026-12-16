import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Clock, Download, Sparkles, TrendingUp } from 'lucide-react';
import { formatRupiah, PROMO_CONFIG } from '../config/promoConfig';
import { PopValue, Reveal, SPRING_SMOOTH, SPRING_SNAPPY } from './MotionPrimitives';

interface SavingsCalculatorSectionProps {
  onOpenDownload: () => void;
}

const TX_PRESETS = [25, 60, 120, 200] as const;
const ADMIN_PRESETS = [3000, 5000, 7500] as const;

export function SavingsCalculatorSection({
  onOpenDownload,
}: SavingsCalculatorSectionProps) {
  const [txPerDay, setTxPerDay] = useState(60);
  const [avgAdmin, setAvgAdmin] = useState(5000);

  const dailyProfit = txPerDay * avgAdmin;
  const dailyAppCost = txPerDay * PROMO_CONFIG.tokenPriceIdr;
  const costRatioPct = ((PROMO_CONFIG.tokenPriceIdr / avgAdmin) * 100).toFixed(1);
  const savedHoursPerMonth = Math.max(
    1,
    Math.round((txPerDay * 0.75 * 30) / 60)
  );
  const netProfitFillPct = Math.max(
    85,
    Math.min(99, Math.round((1 - dailyAppCost / dailyProfit) * 100))
  );

  return (
    <section className="bg-white py-12 sm:py-24">
      <div
        id="kalkulator"
        className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#1D4ED8]">
              <Calculator className="h-3.5 w-3.5" />
              Kalkulator Transparan ala Konter
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Hitung sendiri untungnya dibanding biaya token Rp 100
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Geser jumlah transaksi harian konter Anda untuk melihat perbandingan laba admin harian, biaya scan AI, dan waktu rekap yang dihemat tiap bulan.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="mt-8">
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-[#FAF8F5] shadow-editorial lg:grid-cols-12">
            {/* Left Controls */}
            <div className="border-b border-slate-200/80 bg-white p-5 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="tx-per-day-slider"
                  className="text-sm font-extrabold text-slate-900"
                >
                  Jumlah transaksi per hari
                </label>
                <span className="rounded-xl bg-blue-50 px-3 py-1 font-mono text-sm font-extrabold text-[#1D4ED8] tabular-nums">
                  <PopValue valueKey={txPerDay}>{txPerDay} nota/hari</PopValue>
                </span>
              </div>

              <input
                id="tx-per-day-slider"
                type="range"
                min={10}
                max={300}
                step={5}
                value={txPerDay}
                onChange={(e) => setTxPerDay(Number(e.target.value))}
                className="mt-4 h-2.5 w-full cursor-pointer appearance-none rounded-full bg-blue-100 accent-[#1D4ED8]"
              />

              <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-400">
                <span>10 nota</span>
                <span>150 nota</span>
                <span>300 nota</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {TX_PRESETS.map((preset) => {
                  const active = txPerDay === preset;
                  return (
                    <motion.button
                      key={preset}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => setTxPerDay(preset)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                        active
                          ? 'bg-[#1D4ED8] text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {preset} nota
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-7 border-t border-slate-200/80 pt-6">
                <p className="text-sm font-extrabold text-slate-900">
                  Rata-rata untung admin per transaksi
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Umumnya konter mengambil admin Rp 3.000–Rp 10.000 per transaksi.
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {ADMIN_PRESETS.map((preset) => {
                    const active = avgAdmin === preset;
                    return (
                      <motion.button
                        key={preset}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_SNAPPY}
                        onClick={() => setAvgAdmin(preset)}
                        className={`rounded-xl py-2.5 text-xs font-extrabold transition-colors sm:text-sm ${
                          active
                            ? 'bg-[#1D4ED8] text-white shadow-xs'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {formatRupiah(preset)}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Dynamic Breakdown */}
            <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6">
              <div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-200/80 bg-white p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#059669]">
                      <TrendingUp className="h-3.5 w-3.5" />
                      Laba Admin / Hari
                    </div>
                    <p className="mt-1.5 font-mono text-xl font-extrabold text-slate-900 sm:text-2xl">
                      <PopValue valueKey={`profit-${dailyProfit}`}>
                        {formatRupiah(dailyProfit)}
                      </PopValue>
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      ≈ {formatRupiah(dailyProfit * 30)} / bulan
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-200/80 bg-white p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Biaya Scan Struk / Hari
                    </div>
                    <p className="mt-1.5 font-mono text-xl font-extrabold text-slate-900 sm:text-2xl">
                      <PopValue valueKey={`cost-${dailyAppCost}`}>
                        {formatRupiah(dailyAppCost)}
                      </PopValue>
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Hanya <strong>{costRatioPct}%</strong> dari laba admin
                    </p>
                  </div>
                </div>

                {/* Animated Visual Ratio Bar */}
                <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-4">
                  <div className="flex items-center justify-between gap-3 text-xs font-bold">
                    <span className="min-w-0 text-slate-700">
                      Porsi keuntungan yang tetap masuk kantong Anda
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-mono text-[#059669]">
                      {(100 - Number(costRatioPct)).toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-blue-100">
                    <motion.div
                      animate={{ width: `${netProfitFillPct}%` }}
                      transition={SPRING_SMOOTH}
                      className="h-full rounded-full bg-gradient-to-r from-[#059669] to-[#10B981]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-600">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                    <span>
                      Estimasi hemat waktu rekap:{' '}
                      <strong className="text-slate-900">
                        <PopValue valueKey={`hours-${savedHoursPerMonth}`}>
                          ± {savedHoursPerMonth} jam / bulan
                        </PopValue>
                      </strong>{' '}
                      (tidak perlu salin buku tulis malam hari).
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  Catat manual, kasbon, &amp; cetak struk thermal tetap <strong>Rp 0</strong>.
                </p>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_SNAPPY}
                  onClick={onOpenDownload}
                  className="btn-shimmer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:from-[#1E40AF] hover:to-[#1D4ED8]"
                >
                  <Download className="h-4 w-4" />
                  Coba 10x Scan Gratis Sekarang
                </motion.button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
