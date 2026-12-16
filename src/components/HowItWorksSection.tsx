import { Reveal } from './MotionPrimitives';

const STEPS = [
  {
    step: '1',
    title: 'Install APK 1 menit (dapat 10x Scan Rp 0)',
    desc: 'Unduh APK Android, isi nama konter serta saldo awal laci dan rekening bank Anda tanpa bayar sepeser pun.',
    image: '/images/step-1-install.png',
    alt: 'Ilustrasi 3D smartphone Android aman siap pakai untuk pembukuan konter',
    headerBg: 'bg-[#EEF5FF]',
    badgeBg: 'bg-[#1D4ED8]',
  },
  {
    step: '2',
    title: 'Foto struk nota atau share dari m-Banking',
    desc: 'Saat melayani pelanggan, cukup jepret foto struk nota EDC atau share screenshot BRImo/BCA/DANA—semua otomatis tercatat tanpa ketik manual.',
    image: '/images/step-2-scan-ai.png',
    alt: 'Ilustrasi 3D scan struk nota dengan kamera HP secara otomatis',
    headerBg: 'bg-[#FFF7ED]',
    badgeBg: 'bg-[#D97706]',
  },
  {
    step: '3',
    title: 'Cetak struk & tutup shift selisih Rp 0',
    desc: 'Cetak bukti thermal 58mm/80mm berlogo toko, lalu cek laporan laba bersih harian tanpa lembur kalkulator.',
    image: '/images/step-3-thermal-shift.png',
    alt: 'Ilustrasi 3D printer thermal Bluetooth dan grafik laba konter meningkat',
    headerBg: 'bg-[#ECFDF5]',
    badgeBg: 'bg-[#059669]',
  },
];

export function HowItWorksSection() {
  return (
    <section className="border-t border-slate-200/70 bg-white py-12 sm:py-20">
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

        <div className="mt-7 grid gap-4 sm:mt-10 md:grid-cols-3 md:gap-6">
          {STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.07}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-[#FAF8F5] shadow-2xs transition-all hover:-translate-y-1 hover:shadow-md">
                <div className={`relative overflow-hidden ${item.headerBg}`}>
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-16/10 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3 left-3 inline-flex h-8 w-8 items-center justify-center rounded-full ${item.badgeBg} font-mono text-xs font-bold text-white shadow-sm`}
                  >
                    {item.step}
                  </span>
                </div>

                <div className="flex-1 p-5 sm:p-6">
                  <h3 className="text-base font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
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
