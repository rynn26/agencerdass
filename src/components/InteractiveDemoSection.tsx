import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Minus,
  Plus,
  Printer,
  RotateCcw,
  ScanLine,
} from 'lucide-react';
import { formatRupiah, formatSignedRupiah } from '../config/promoConfig';
import {
  calculateReceiptMutation,
  DEMO_RECEIPT_PRESETS,
  DemoReceiptPreset,
} from '../data/demoReceipts';
import { PopValue, Reveal, SPRING_SNAPPY } from './MotionPrimitives';

interface InteractiveDemoSectionProps {
  onOpenDownload: () => void;
}

export function InteractiveDemoSection({ onOpenDownload }: InteractiveDemoSectionProps) {
  const [selectedPreset, setSelectedPreset] = useState<DemoReceiptPreset>(
    DEMO_RECEIPT_PRESETS[0]
  );
  const [customerAdmin, setCustomerAdmin] = useState<number>(
    DEMO_RECEIPT_PRESETS[0].defaultCustomerAdmin
  );
  const [konterName, setKonterName] = useState<string>('KONTER BERKAH CELL');
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'done'>('done');
  const [printState, setPrintState] = useState<'idle' | 'printing' | 'printed'>('idle');
  const [activeMobileStep, setActiveMobileStep] = useState<1 | 2 | 3>(2);
  const scanTimerRef = useRef<number | null>(null);
  const printTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
      if (printTimerRef.current) window.clearTimeout(printTimerRef.current);
    };
  }, []);

  const handleSelectPreset = (preset: DemoReceiptPreset) => {
    if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
    if (printTimerRef.current) window.clearTimeout(printTimerRef.current);

    setSelectedPreset(preset);
    setCustomerAdmin(preset.defaultCustomerAdmin);
    setPrintState('idle');
    setScanState('scanning');

    scanTimerRef.current = window.setTimeout(() => {
      setScanState('done');
    }, 850);
  };

  const handleReplayScan = () => {
    if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
    setScanState('scanning');
    setActiveMobileStep(1);
    scanTimerRef.current = window.setTimeout(() => {
      setScanState('done');
      setActiveMobileStep(2);
    }, 850);
  };

  const handleSimulatePrint = () => {
    if (printTimerRef.current) window.clearTimeout(printTimerRef.current);
    setPrintState('printing');
    printTimerRef.current = window.setTimeout(() => {
      setPrintState('printed');
    }, 500);
  };

  const mutation = calculateReceiptMutation(selectedPreset, customerAdmin);
  const sanitizedKonterName = (konterName.trim() || 'KONTER ANDA').toUpperCase();

  return (
    <section className="bg-white py-8 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div
            id="demo"
            className="scroll-mt-20 min-w-0 rounded-3xl border border-slate-200/80 bg-[#F3F5F8] p-4 sm:p-6 lg:p-7"
          >
            {/* Compact Header */}
            <div className="max-w-2xl">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Coba pencatatan otomatis dari foto struk nota dalam 1 detik
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Pilih 1 contoh nota, atur biaya admin, lalu tulis nama konter Anda sendiri—lihat bagaimana foto struk langsung berubah jadi catatan kas, laba bersih, dan struk thermal.
              </p>
            </div>

            {/* Single Toolbar Row: Preset Switcher + Replay Scan */}
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="tablist"
                aria-label="Pilih contoh jenis struk transaksi"
                className="grid w-full grid-cols-2 gap-1 rounded-xl border border-slate-200/80 bg-white/85 p-1 sm:inline-flex sm:w-auto"
              >
                {DEMO_RECEIPT_PRESETS.map((preset) => {
                  const isSelected = preset.id === selectedPreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectPreset(preset)}
                      className={`relative min-w-0 rounded-lg px-2 py-2 text-center text-xs leading-snug font-semibold transition-colors sm:whitespace-nowrap sm:px-3 sm:py-1.5 sm:text-sm ${
                        isSelected ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="demo-preset-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-lg bg-[#1D4ED8] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{preset.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleReplayScan}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#1D4ED8]" />
                Putar Ulang Scan Struk
              </motion.button>
            </div>

            {/* Mobile-only 3-Step Panel Switcher */}
            <div
              role="tablist"
              aria-label="Pilih panel simulasi"
              className="mt-3 grid grid-cols-3 gap-1 rounded-xl border border-slate-200/80 bg-white p-1 lg:hidden"
            >
              {(
                [
                  { step: 1, label: '1. Foto' },
                  { step: 2, label: '2. Scan AI' },
                  { step: 3, label: '3. Struk' },
                ] as const
              ).map((item) => {
                const active = activeMobileStep === item.step;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveMobileStep(item.step)}
                    className={`relative min-w-0 whitespace-nowrap rounded-lg px-1.5 py-2 text-[11px] font-bold transition-colors sm:text-xs ${
                      active ? 'text-white' : 'text-slate-600'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="demo-mobile-step-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-lg bg-slate-900"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 3 Compact White Studio Panels */}
            <div className="mt-4 grid gap-4 lg:mt-5 lg:grid-cols-12">
              {/* Panel 1: Source Receipt Slip */}
              <div
                className={`${
                  activeMobileStep === 1 ? 'flex' : 'hidden'
                } min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs lg:col-span-4 lg:flex`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="whitespace-nowrap text-xs font-bold text-slate-900">
                      1. Foto Struk
                    </span>
                    <span className="shrink-0 whitespace-nowrap rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      EDC / Share
                    </span>
                  </div>

                  <div className="relative mt-3 overflow-hidden rounded-xl bg-slate-100/90 p-3">
                    {scanState === 'scanning' && (
                      <div
                        aria-hidden="true"
                        className="animate-scan-beam pointer-events-none absolute right-2 left-2 z-20 h-0.5 rounded-full bg-[#1D4ED8] shadow-[0_0_12px_3px_rgba(29,78,216,0.45)]"
                      />
                    )}

                    <div className="rounded-lg border border-slate-200/80 bg-white p-3.5 font-mono text-[11px] text-slate-800 shadow-xs">
                      <div className="border-b border-dashed border-slate-300 pb-1.5 text-center">
                        <p className="font-bold text-slate-900">{selectedPreset.bankOrProvider}</p>
                        <p className="text-[10px] text-slate-500">{selectedPreset.timestamp}</p>
                      </div>
                      <div className="mt-2.5 space-y-1">
                        {selectedPreset.rawSlipLines.map((line) => (
                          <div key={line.label} className="flex justify-between gap-2">
                            <span className="text-slate-500">{line.label}</span>
                            <span className="text-right font-semibold text-slate-900 tabular-nums">
                              {line.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2 rounded-xl bg-[#F8F8F6] px-3 py-2 text-xs">
                    {scanState === 'scanning' ? (
                      <>
                        <ScanLine className="h-4 w-4 shrink-0 animate-pulse text-[#1D4ED8]" />
                        <span className="font-semibold text-[#1D4ED8]">
                          Mesin Cerdas membaca nominal &amp; referensi...
                        </span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                        <span className="font-semibold text-slate-700">
                          Terbaca otomatis dalam 0,8 detik
                        </span>
                      </>
                    )}
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveMobileStep(2)}
                    className="w-full rounded-xl bg-[#1D4ED8] py-2 text-xs font-bold text-white lg:hidden"
                  >
                    Lihat Hasil Mesin Cerdas →
                  </motion.button>
                </div>
              </div>

              {/* Panel 2: Smart Engine Accounting Result */}
              <div
                className={`${
                  activeMobileStep === 2 ? 'flex' : 'hidden'
                } min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs lg:col-span-4 lg:flex`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="whitespace-nowrap text-xs font-bold text-slate-900">
                      2. Pembukuan Mesin Cerdas
                    </span>
                    <span className="shrink-0 whitespace-nowrap rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#059669]">
                      Memori Harga
                    </span>
                  </div>

                  {scanState === 'scanning' ? (
                    <div className="mt-3 space-y-2.5 rounded-xl bg-[#F8F8F6] p-3.5">
                      <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
                      <div className="h-7 w-full animate-pulse rounded bg-slate-200" />
                      <div className="h-20 w-full animate-pulse rounded bg-slate-200" />
                      <p className="text-center text-xs font-medium text-slate-500">
                        Menghitung mutasi kas &amp; tarif admin...
                      </p>
                    </div>
                  ) : (
                    <div className="mt-3 space-y-3">
                      <div className="rounded-xl bg-[#F8F8F6] p-3">
                        <p className="text-sm font-bold text-slate-900">
                          {selectedPreset.transactionType}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                          {selectedPreset.refNumber} · {selectedPreset.accountLabel}
                        </p>

                        <div className="mt-2.5 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-2.5 text-xs">
                          <div>
                            <span className="block text-[11px] text-slate-500">Nominal Pokok</span>
                            <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                              {formatRupiah(selectedPreset.nominal)}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="block text-[11px] text-slate-500">Biaya Bank / Modal</span>
                            <span className="font-mono text-sm font-bold text-rose-600 tabular-nums">
                              -{formatRupiah(selectedPreset.bankOrModalFee)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Admin Fee Stepper */}
                      <div className="rounded-xl border border-slate-200/90 p-3">
                        <div className="flex items-center justify-between gap-3 text-xs">
                          <span className="min-w-0 font-semibold text-slate-700">
                            Biaya Admin Pelanggan
                          </span>
                          <PopValue
                            valueKey={customerAdmin}
                            className="shrink-0 whitespace-nowrap font-mono text-sm font-bold text-[#1D4ED8] tabular-nums"
                          >
                            {formatRupiah(customerAdmin)}
                          </PopValue>
                        </div>

                        <div className="mt-2 flex items-center gap-1.5">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            aria-label="Kurangi biaya admin seribu rupiah"
                            onClick={() => setCustomerAdmin((prev) => Math.max(0, prev - 1000))}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </motion.button>

                          <div className="grid flex-1 grid-cols-4 gap-1">
                            {selectedPreset.adminPresetOptions.map((opt) => (
                              <motion.button
                                key={opt}
                                type="button"
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setCustomerAdmin(opt)}
                                className={`rounded-lg py-1 font-mono text-[11px] font-semibold tabular-nums transition-colors ${
                                  customerAdmin === opt
                                    ? 'bg-[#1D4ED8] text-white'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                              >
                                {opt / 1000}rb
                              </motion.button>
                            ))}
                          </div>

                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            aria-label="Tambah biaya admin seribu rupiah"
                            onClick={() => setCustomerAdmin((prev) => prev + 1000)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </motion.button>
                        </div>

                        <p className="mt-1.5 text-[11px] leading-snug text-slate-500">
                          {selectedPreset.aiMemoryMatchNote}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Net Profit + Cash/Bank Mutation Chips */}
                <div className="mt-3 space-y-2">
                  <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/80 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="min-w-0 text-xs font-bold text-emerald-900">Laba Bersih Konter</span>
                      <PopValue
                        valueKey={`${selectedPreset.id}-${mutation.netProfit}`}
                        className="shrink-0 whitespace-nowrap font-mono text-base font-extrabold text-[#059669] tabular-nums"
                      >
                        {formatSignedRupiah(mutation.netProfit)}
                      </PopValue>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2 border-t border-emerald-200/60 pt-2 text-xs">
                      <div className="rounded-lg bg-white/90 px-2.5 py-1">
                        <span className="block text-[10px] text-slate-500">Mutasi Kas Laci</span>
                        <PopValue
                          valueKey={`${selectedPreset.id}-${mutation.kasFisikDelta}`}
                          className={`font-mono font-bold tabular-nums ${
                            mutation.kasFisikDelta >= 0 ? 'text-[#059669]' : 'text-amber-700'
                          }`}
                        >
                          {formatSignedRupiah(mutation.kasFisikDelta)}
                        </PopValue>
                      </div>
                      <div className="rounded-lg bg-white/90 px-2.5 py-1 text-right">
                        <span className="block truncate text-[10px] text-slate-500">
                          {selectedPreset.accountLabel}
                        </span>
                        <PopValue
                          valueKey={`${selectedPreset.id}-${mutation.rekeningDelta}`}
                          className={`font-mono font-bold tabular-nums ${
                            mutation.rekeningDelta >= 0 ? 'text-[#059669]' : 'text-amber-700'
                          }`}
                        >
                          {formatSignedRupiah(mutation.rekeningDelta)}
                        </PopValue>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveMobileStep(3)}
                    className="w-full rounded-xl bg-slate-900 py-2 text-xs font-bold text-white lg:hidden"
                  >
                    Lanjut Preview Struk Thermal →
                  </motion.button>
                </div>
              </div>

              {/* Panel 3: Authentic 58mm Thermal Receipt Preview */}
              <div
                className={`${
                  activeMobileStep === 3 ? 'flex' : 'hidden'
                } min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs lg:col-span-4 lg:flex`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="whitespace-nowrap text-xs font-bold text-slate-900">
                      3. Struk Thermal
                    </span>
                    <span className="shrink-0 whitespace-nowrap rounded-lg bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                      Bonus Cetak
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <label
                      htmlFor="konter-name-input"
                      className="block text-[11px] font-medium text-slate-600"
                    >
                      Tulis nama konter Anda (langsung muncul di struk):
                    </label>
                    <input
                      id="konter-name-input"
                      type="text"
                      maxLength={28}
                      value={konterName}
                      onChange={(e) => setKonterName(e.target.value)}
                      placeholder="Contoh: KONTER MAJU JAYA"
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F8F8F6] px-3 py-1.5 text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="mt-3 rounded-xl bg-slate-100/90 p-3 pb-4">
                    <div
                      key={`${selectedPreset.id}-${printState}`}
                      className={`thermal-paper-edge mx-auto max-w-[244px] rounded-t-sm bg-[#FFFDF9] px-3.5 py-3 font-mono text-[11px] leading-snug text-slate-800 shadow-md ${
                        printState === 'printing' || printState === 'printed'
                          ? 'animate-paper-feed'
                          : ''
                      }`}
                    >
                      <div className="border-b border-dashed border-slate-300 pb-1.5 text-center">
                        <p className="text-xs font-bold text-slate-950">{sanitizedKonterName}</p>
                        <p className="text-[10px] text-slate-500">AGEN BRILINK &amp; KONTER PPOB</p>
                        <p className="text-[10px] text-slate-400">{selectedPreset.timestamp}</p>
                      </div>

                      <div className="my-2 space-y-1 border-b border-dashed border-slate-300 pb-2">
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500">TRANSAKSI</span>
                          <span className="text-right font-semibold text-slate-900">
                            {selectedPreset.tabLabel}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500">NO. REF</span>
                          <span className="tabular-nums">{selectedPreset.refNumber}</span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500">NOMINAL</span>
                          <span className="font-semibold tabular-nums">
                            {formatRupiah(selectedPreset.nominal)}
                          </span>
                        </div>
                        <div className="flex justify-between gap-2">
                          <span className="text-slate-500">ADMIN</span>
                          <span className="font-semibold tabular-nums">
                            {formatRupiah(customerAdmin)}
                          </span>
                        </div>
                      </div>

                      <div className="flex justify-between gap-3 text-xs font-bold text-slate-950">
                        <span>TOTAL BAYAR</span>
                        <PopValue
                          valueKey={mutation.totalPelangganBayar}
                          className="shrink-0 whitespace-nowrap tabular-nums"
                        >
                          {formatRupiah(mutation.totalPelangganBayar)}
                        </PopValue>
                      </div>

                      <div className="mt-2 border-t border-dashed border-slate-300 pt-1.5 text-center text-[10px] text-slate-500">
                        <p className="font-bold text-slate-700">STATUS: BERHASIL</p>
                        <p>Simpan struk sebagai bukti sah.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleSimulatePrint}
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:text-sm"
                  >
                    <Printer className="h-4 w-4" />
                    {printState === 'printing'
                      ? 'Mengirim ke Printer Bluetooth...'
                      : 'Simulasi Cetak Thermal'}
                  </motion.button>
                  {printState === 'printed' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2.5 rounded-xl border border-emerald-200 bg-emerald-50/85 p-3 text-center"
                    >
                      <p className="text-[11px] font-bold text-emerald-950">
                        Struk atas nama {sanitizedKonterName} siap!
                      </p>
                      <button
                        type="button"
                        onClick={onOpenDownload}
                        className="mt-1 text-[11px] font-extrabold text-[#1D4ED8] hover:underline"
                      >
                        Cetak beneran di HP Anda — Ambil 10x Scan Gratis (Rp 0) →
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
