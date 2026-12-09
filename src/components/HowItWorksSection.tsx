import { Reveal } from './MotionPrimitives';

const STEPS = [
  {
    step: '1',
    title: 'Install APK 1 menit (dapat 10x Scan Rp 0)',
    desc: 'Unduh APK Android, isi nama konter serta saldo awal laci dan rekening bank Anda tanpa bayar sepeser pun.',
  },
  {
    step: '2',
    title: 'Foto struk nota atau share dari m-Banking',
    desc: 'Saat melayani pelanggan, cukup jepret foto struk nota EDC atau share screenshot BRImo/BCA/DANA—semua otomatis tercatat tanpa ketik manual.',
  },
  {
    step: '3',
    title: 'Cetak struk & tutup shift selisih Rp 0',
    desc: 'Cetak bukti thermal 58mm/80mm berlogo toko, lalu cek laporan laba bersih harian tanpa lembur kalkulator.',
  },
];

export function HowItWorksSection() {
  return (
    <section className="border-t border-slate-200/70 bg-white py-10 sm:py-20">
      <div id="cara-kerja" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Cara Mulai
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:mt-2 sm:text-3xl">
              Beres dipasang dalam 3 menit — langsung jalan di meja konter
            </h2>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-3 sm:mt-10 md:grid-cols-3 md:gap-6">
          {STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.07}>
              <div className="flex h-full items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F8F8F6] p-4 md:block md:p-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8] font-mono text-xs font-bold text-white">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 md:mt-4 md:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 md:mt-2 md:text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
